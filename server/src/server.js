import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import connectDB from "./config/connectDB.js";
import { corsOption } from "./config/corsOption.js";
import { helmetOption } from "./config/helmet.js";

import authRouter from "./routes/authRoutes.js";
import jobRouter from "./routes/jobRoutes.js";
import userRouter from "./routes/userRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(cors(corsOption));
app.use(helmet(helmetOption));
app.use(cookieParser());

// Health check, answered without touching the database.
app.get("/", (req, res) => res.json({ success: true, message: "API is running" }));

// Connect to MongoDB before handling any request. connectDB caches the
// connection, so on Vercel this runs once per cold start, not per request.
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection failed:", err);
    res.status(500).json({ success: false, message: "Database unavailable" });
  }
});

// Routes
app.use("/api/auth", authRouter);
app.use("/api/jobs", jobRouter);
app.use("/api/user", userRouter);
app.use("/api/profile", profileRoutes);

// On Vercel the app is exported and run as a serverless function (see
// api/index.js); locally it listens on a port as before.
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}

export default app;
