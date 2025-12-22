import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.mjs";
import upload from "../../utils/uploadConfig.mjs";
import usersController from "./users.controller.mjs";

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get user profile
router.get("/:uid/profile", usersController.getProfile);

// Update user profile
router.put(
  "/:uid/profile",
  upload.single("photo"),
  usersController.updateProfile
);

// Get participated contests
router.get("/:uid/participated", usersController.getParticipatedContests);

// Get winning contests
router.get("/:uid/winning", usersController.getWinningContests);

export default router;
