import { ObjectId } from "mongodb";
import mongo from "../../MongoDB.mjs";

const submit = async (req, res) => {
  try {
    const { contestId, submissionLink } = req.body;
    if (!contestId || !submissionLink)
      return res
        .status(400)
        .json({ message: "contestId and submissionLink required" });
    const db = await mongo();
    const contestObjectId = new ObjectId(contestId);
    const submission = {
      participantName: req.user?.username || req.user?.email,
      participantEmail: req.user?.email,
      submissionLink,
      submittedAt: new Date(),
    };
    await db
      .collection("contests")
      .updateOne(
        { _id: contestObjectId },
        { $push: { submissions: submission } }
      );
    // Also store in separate submissions collection
    await db.collection("submissions").insertOne({ contestId, ...submission });
    res.json({ success: true, message: "Submission received" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to submit" });
  }
};

const getSubmissionsForContest = async (req, res) => {
  try {
    const { contestId } = req.params;
    const db = await mongo();

    // Get submissions from submissions collection
    const submissions = await db
      .collection("submissions")
      .find({ contestId })
      .sort({ submittedAt: -1 })
      .toArray();

    res.json({ success: true, data: submissions });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to get submissions" });
  }
};

const declareWinner = async (req, res) => {
  try {
    const { contestId } = req.params;
    const { winnerUid } = req.body;
    const db = await mongo();

    // Update contest with winner
    const result = await db
      .collection("contests")
      .findOneAndUpdate(
        { _id: new ObjectId(contestId) },
        { $set: { winner: winnerUid, status: "Completed" } },
        { returnDocument: "after" }
      );

    res.json({ success: true, data: result.value });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to declare winner" });
  }
};

export default { submit, getSubmissionsForContest, declareWinner };
