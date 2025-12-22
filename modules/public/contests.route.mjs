import express from "express";
import controller from "./contests.controller.mjs";

const router = express.Router();

// Public listing and detail endpoints
router.get("/", controller.listPublic);
router.get("/:id", controller.getById);

export default router;
