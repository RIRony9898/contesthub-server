import express from "express";
import controller from "./leaderboard.controller.mjs";

const router = express.Router();

router.get("/", controller.leaderboard);

export default router;
