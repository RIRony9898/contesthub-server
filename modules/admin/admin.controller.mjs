import { ObjectId } from "mongodb";
import mongo from "../../MongoDB.mjs";

const listUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query;
    const db = await mongo();
    const filter = {};
    if (search)
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [data, total] = await Promise.all([
      db
        .collection("user_roles")
        .find(filter)
        .skip(skip)
        .limit(parseInt(limit))
        .toArray(),
      db.collection("user_roles").countDocuments(filter),
    ]);
    res.json({
      success: true,
      data,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to list users" });
  }
};

const changeUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!role) return res.status(400).json({ message: "Role is required" });
    const db = await mongo();
    const result = await db
      .collection("user_roles")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: { role } },
        { returnDocument: "after" }
      );
    res.json({ success: true, data: result.value });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to update user role" });
  }
};

const listContests = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const db = await mongo();
    const filter = {};
    if (status && status !== "all") filter.status = status;
    if (search)
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { type: { $regex: search, $options: "i" } },
      ];
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [data, total] = await Promise.all([
      db
        .collection("contests")
        .find(filter)
        .skip(skip)
        .limit(parseInt(limit))
        .toArray(),
      db.collection("contests").countDocuments(filter),
    ]);
    res.json({
      success: true,
      data,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to list contests" });
  }
};

const updateContestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { approved, status } = req.body;
    const db = await mongo();
    const result = await db
      .collection("contests")
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $set: {
            approved: approved === true || approved === "true",
            status:
              status ||
              (approved === true || approved === "true"
                ? "Confirmed"
                : "Rejected"),
          },
        },
        { returnDocument: "after" }
      );
    res.json({ success: true, data: result.value });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to update contest status" });
  }
};

const deleteContest = async (req, res) => {
  try {
    const { id } = req.params;
    const db = await mongo();
    const result = await db
      .collection("contests")
      .deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0)
      return res.status(404).json({ message: "Contest not found" });
    res.json({ success: true, message: "Contest deleted" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete contest" });
  }
};

export default {
  listUsers,
  changeUserRole,
  listContests,
  updateContestStatus,
  deleteContest,
};
