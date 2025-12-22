import express from "express";
import { validateRequest } from "../../middlewares/validate.middleware.mjs";
import { creatorController } from "./creator.controller.mjs";

import verifyJWT from "../../middlewares/auth.middleware.mjs";
import rolecheck from "../../utils/Rolecheck.mjs";
import {
  createContestRules,
  idParamRules,
  listContestRules,
  updateContestRules,
} from "./creator.rules.validation.mjs";

const router = express.Router();
//middleware to protect routes
router.use(verifyJWT);
router.use(rolecheck);
router.use(async (req, res, next) => {
  if (req.role !== "creator") {
    return res
      .status(403)
      .json({ message: "Only creator can access this route" });
  }
  next();
});

// CREATE
router.post(
  "/create",
  validateRequest(createContestRules),
  creatorController.create
);

// LIST ROOM + PAGINATION
router.get("/get", validateRequest(listContestRules), creatorController.list);

// UPDATE
router.put(
  "/:id",
  validateRequest({ ...idParamRules, ...updateContestRules }),
  creatorController.update
);

// DELETE
router.delete("/:id", validateRequest(idParamRules), creatorController.remove);

// Submissions for creator's contest
router.get("/submissions", creatorController.submissions);

// Declare winner for a contest (creator only)
router.post("/:id/declare-winner", creatorController.declareWinner);

export default router;
