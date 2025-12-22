import { creatorservice } from "./creator.service.mjs";

export const creatorController = {
  // Create contest
  async create(req, res) {
    try {
      const {
        price,
        prizeMoney,
        type,
        description,
        taskInstruction,
        deadline,
        name,
        imageLink,
      } = req.body;

      let imageUrl = imageLink || null;

      // Upload image to Cloudinary if file is provided
      if (req.file) {
        try {
          const uploadResult = await uploadToCloudinary(
            req.file.buffer,
            "contests"
          );
          imageUrl = uploadResult.secure_url;
        } catch (uploadError) {
          console.error("Image upload failed:", uploadError);
          return res.status(500).json({ message: "Failed to upload image" });
        }
      }

      const Contest = await creatorservice.createContest({
        price: parseFloat(price),
        prizeMoney: parseFloat(prizeMoney),
        type,
        description,
        taskInstruction,
        deadline: new Date(deadline),
        name,
        imageUrl,
      });

      res.status(201).json({
        success: true,
        data: Contest,
        message: "Successfully created contest",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Failed to create contest", error });
    }
  },

  // List / Paginated
  async list(req, res) {
    try {
      const { status, type, search, page, limit } = req.query;

      const contest = await creatorservice.getContest(
        {
          status,
          type,
          search,
        },
        {
          page,
          limit,
        }
      );

      res.json(contest);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contest", error });
    }
  },

  // Update contest
  async update(req, res) {
    try {
      const { id } = req.params;
      const {
        price,
        prizeMoney,
        type,
        description,
        taskInstruction,
        deadline,
        name,
      } = req.body;
      const updated = await creatorservice.updateContest(id, {
        price,
        prizeMoney,
        type,
        description,
        taskInstruction,
        deadline,
        name,
      });
      res.status(201).json({
        success: true,
        data: updated,
        message: "Successfully update contest",
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to update contest", error });
    }
  },

  // Delete contest
  async remove(req, res) {
    try {
      const { id } = req.params;
      const del = await creatorservice.deleteContest(id);
      res.json({ message: "contest deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete contest", error });
    }
  },
  // List submissions for a contest
  async submissions(req, res) {
    try {
      const { contestId } = req.query;
      const db = await (await import("../../MongoDB.mjs")).default();
      if (!contestId)
        return res.status(400).json({ message: "contestId is required" });
      const contest = await db
        .collection("contests")
        .findOne({ _id: new (await import("mongodb")).ObjectId(contestId) });
      const registrations = contest?.registrations || [];
      res.json({ success: true, data: registrations });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to fetch submissions", error });
    }
  },

  // Declare winner for a contest
  async declareWinner(req, res) {
    try {
      const { id } = req.params; // contest id
      const { registrationId } = req.body;
      const db = await (await import("../../MongoDB.mjs")).default();
      const contestObjectId = new (await import("mongodb")).ObjectId(id);
      const contest = await db
        .collection("contests")
        .findOne({ _id: contestObjectId });
      if (!contest)
        return res.status(404).json({ message: "Contest not found" });

      // Check if deadline has passed
      const now = new Date();
      const deadline = new Date(contest.deadline);
      if (now < deadline) {
        return res
          .status(400)
          .json({ message: "Cannot declare winner before deadline" });
      }

      // Check if winner already declared
      if (contest.winner) {
        return res
          .status(400)
          .json({ message: "Winner already declared for this contest" });
      }

      // find registration
      const reg = (contest.registrations || []).find(
        (r) =>
          String(r._id || r.sessionId) === String(registrationId) ||
          String(r.userId) === String(registrationId)
      );
      if (!reg)
        return res.status(404).json({ message: "Registration not found" });
      const winner = {
        name: reg.username || reg.email,
        email: reg.userEmail || reg.email,
        photo: reg.photo || "",
      };
      await db
        .collection("contests")
        .updateOne({ _id: contestObjectId }, { $set: { winner } });
      res.json({ success: true, data: winner });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to declare winner", error });
    }
  },
};
