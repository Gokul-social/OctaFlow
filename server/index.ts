import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import yieldRoutes from "./routes/yield";
import impactRoutes from "./routes/impact";
import healthRoutes from "./routes/health";
import { connectDB } from "./services/dbService";
import { logger } from "./utils/logger";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/yield", yieldRoutes);
app.use("/api/impact", impactRoutes);
app.use("/api/health", healthRoutes);

// Connect to MongoDB (optional - server works without it)
connectDB().catch((error) => {
  logger.warn("MongoDB connection failed, continuing without database:", error.message);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  logger.info(`🚀 OctaFlow backend running on port ${PORT}`);
});

