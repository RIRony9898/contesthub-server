import mongo from "../../MongoDB.mjs";

const getProfile = async (req, res) => {
  try {
    const { uid } = req.params;
    const db = await mongo();
    const user = await db.collection("user_roles").findOne({ uid });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Get participated contests count
    const participated = await db.collection("contests").countDocuments({
      "participants.uid": uid,
    });

    // Get won contests count and total prize
    const wonContests = await db
      .collection("contests")
      .find({
        winner: uid,
      })
      .toArray();
    const won = wonContests.length;
    const totalPrize = wonContests.reduce(
      (sum, c) => sum + (c.prizeMoney || 0),
      0
    );

    res.json({
      success: true,
      data: {
        ...user,
        participated,
        won,
        totalPrize,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to get profile" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { uid } = req.params;
    const { name, bio, address } = req.body;
    const db = await mongo();

    const updateData = {};
    if (name) updateData.name = name;
    if (bio) updateData.bio = bio;
    if (address) updateData.address = address;

    // Handle photo upload if provided
    if (req.file) {
      updateData.photo = req.file.path; // Assuming multer saves file path
    }

    const result = await db
      .collection("user_roles")
      .findOneAndUpdate(
        { uid },
        { $set: updateData },
        { returnDocument: "after" }
      );

    res.json({ success: true, data: result.value });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to update profile" });
  }
};

const getParticipatedContests = async (req, res) => {
  try {
    const { uid } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const db = await mongo();

    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Find contests where user is a participant
    const contests = await db
      .collection("contests")
      .find({ "participants.uid": uid })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db.collection("contests").countDocuments({
      "participants.uid": uid,
    });

    res.json({
      success: true,
      data: contests,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to get participated contests" });
  }
};

const getWinningContests = async (req, res) => {
  try {
    const { uid } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const db = await mongo();

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const contests = await db
      .collection("contests")
      .find({ winner: uid })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const total = await db
      .collection("contests")
      .countDocuments({ winner: uid });

    res.json({
      success: true,
      data: contests,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to get winning contests" });
  }
};

export default {
  getProfile,
  updateProfile,
  getParticipatedContests,
  getWinningContests,
};
