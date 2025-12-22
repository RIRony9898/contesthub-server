import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongo from "./MongoDB.mjs";
import { errorHandler } from "./middlewares/error.middleware.mjs";
import authin from "./modules/auth/login.mjs";
import authout from "./modules/auth/logout.mjs";
import creator from "./modules/creator/creator.route.mjs";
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
app.use(express.json());

app.get("/", async (req, res) => {
  res.send("ContestHub API Server");
});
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
