import express from "express";
import paymentController from "./payment.controller.mjs";

const router = express.Router();

// Create checkout session (protected route - verifyJWT could be added if desired)
router.post("/create-session", express.json(), paymentController.createSession);

// Webhook needs raw body, ensure express.raw used here
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  paymentController.webhook
);

export default router;
