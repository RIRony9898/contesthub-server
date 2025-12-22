import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongo from "./MongoDB.mjs";
import { errorHandler } from "./middlewares/error.middleware.mjs";
import adminRouter from "./modules/admin/admin.route.mjs";
import authin from "./modules/auth/login.mjs";
import authout from "./modules/auth/logout.mjs";
import creator from "./modules/creator/creator.route.mjs";
import payments from "./modules/payments/payment.route.mjs";
import publicContests from "./modules/public/contests.route.mjs";
import publicLeaderboard from "./modules/public/leaderboard.route.mjs";
import submissionsRouter from "./modules/submissions/submissions.route.mjs";
dotenv.config();
const app = express();
let db;
(async () => {
  try {
    db = await mongo();
  } catch (err) {
    console.error(" MongoDB connection error:", err);
  }
})();

app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "x-user",
      "authorization",
    ],
  })
);
// Mount payments BEFORE body parsers so Stripe webhook can receive raw body
try {
  console.log("Mounting payments at /api/payments");
  app.use("/api/payments", payments);
} catch (e) {
  console.error("Failed mounting payments:", e);
}

// JSON body parser for other routes
app.use(express.json());

app.get("/", async (req, res) => {
  res.send("ContestHub API Server");
});
// Mount remaining routers
try {
  console.log("Mounting authin at /api/auth");
  app.use("/api/auth", authin);
} catch (e) {
  console.error("Failed mounting authin:", e);
}
try {
  console.log("Mounting authout at /api/auth");
  app.use("/api/auth", authout);
} catch (e) {
  console.error("Failed mounting authout:", e);
}
try {
  console.log("Mounting creator at /api/creator");
  app.use("/api/creator", creator);
} catch (e) {
  console.error("Failed mounting creator:", e);
}
try {
  console.log("Mounting public contests at /api/public/contests");
  app.use("/api/public/contests", publicContests);
} catch (e) {
  console.error("Failed mounting public contests:", e);
}
try {
  console.log("Mounting public leaderboard at /api/public/leaderboard");
  app.use("/api/public/leaderboard", publicLeaderboard);
} catch (e) {
  console.error("Failed mounting public leaderboard:", e);
}
try {
  console.log("Mounting admin router at /api/admin");
  app.use("/api/admin", adminRouter);
} catch (e) {
  console.error("Failed mounting admin router:", e);
}
try {
  console.log("Mounting submissions router at /api/submissions");
  app.use("/api/submissions", submissionsRouter);
} catch (e) {
  console.error("Failed mounting submissions router:", e);
}
try {
  console.log("Mounting users router at /api/users");
  app.use("/api/users", usersRouter);
} catch (e) {
  console.error("Failed mounting users router:", e);
}

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Global Error Handler (must be last)
app.use(errorHandler);

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
});

export default app;
