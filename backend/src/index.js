// Dependencies Import
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import "dotenv/config";

// Database Import
import { connectDB } from "./database/connectDB.js";

// Routes Import
import authRoutes from "./routes/auth.routes.js";

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const PORT = process.env.PORT || 9000;
const app = express();

// Middlewares
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);

// App Run
app.listen(PORT, () => {
  console.log(`Server is Running on PORT: ${PORT}`);
  connectDB();
});
