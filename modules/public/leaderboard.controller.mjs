import mongo from "../../../MongoDB.mjs";

const leaderboard = async (req, res) => {
  try {
    const db = await mongo();
    // Aggregate winners from contests collection
    const pipeline = [
      { $match: { winner: { $exists: true, $ne: null } } },
      {
        $group: {
          _id: "$winner.email",
          wins: { $sum: 1 },
          totalPrize: { $sum: "$prizeMoney" },
          name: { $first: "$winner.name" },
          photo: { $first: "$winner.photo" },
        },
      },
      { $sort: { wins: -1, totalPrize: -1 } },
      { $limit: 50 },
    ];

    const data = await db.collection("contests").aggregate(pipeline).toArray();
    res.json({ success: true, data });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch leaderboard" });
  }
};

export default { leaderboard };
