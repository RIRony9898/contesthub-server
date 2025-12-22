import express from "express";
import verifyJWT from "../../middlewares/auth.middleware.mjs";
import controller from "./submissions.controller.mjs";

const router = express.Router();

// Participant submissions (requires login)
router.post("/", verifyJWT, express.json(), controller.submit);

export default router;
