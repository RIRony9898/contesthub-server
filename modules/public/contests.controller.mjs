import { ObjectId } from "mongodb";
import mongo from "../../../MongoDB.mjs";

const listPublic = async (req, res) => {
  try {
    const { type, page = 1, limit = 12, search, sort } = req.query;
    const db = await mongo();
    const filter = { approved: true };
    if (type && type !== "All") filter.type = type;
    if (search) filter.$text = { $search: search };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const cursor = db
      .collection("contests")
      .find(filter)
      .skip(skip)
      .limit(parseInt(limit));
    if (sort === "participants") cursor.sort({ participants: -1 });
    else cursor.sort({ createdAt: -1 });

    const data = await cursor.toArray();
    const total = await db.collection("contests").countDocuments(filter);

    // Normalize id
    const normalized = data.map((d) => ({ ...d, id: d._id }));

    res.json({
      success: true,
      data: normalized,
      pagination: { total, page: parseInt(page), limit: parseInt(limit) },
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to list contests" });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const db = await mongo();
    const contest = await db
      .collection("contests")
      .findOne({ _id: new ObjectId(id) });
    if (!contest) return res.status(404).json({ message: "Contest not found" });
    contest.id = contest._id;
    res.json({ success: true, data: contest });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch contest" });
  }
};

export default { listPublic, getById };
