import express from "express";
import verifyJWT from "../../middlewares/auth.middleware.mjs";
import rolecheck from "../../utils/Rolecheck.mjs";
import controller from "./admin.controller.mjs";

const router = express.Router();

// Protect all admin routes
router.use(verifyJWT);
router.use(rolecheck);
router.use((req, res, next) => {
  if (req.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Only admin can access this route" });
  }
  next();
});

// Users
router.get("/users", controller.listUsers);
router.put("/users/:id/role", express.json(), controller.changeUserRole);

// Contests
router.get("/contests", controller.listContests);
router.put(
  "/contests/:id/status",
  express.json(),
  controller.updateContestStatus
);
router.delete("/contests/:id", controller.deleteContest);

export default router;
