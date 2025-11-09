import express, { Request, Response } from "express";
import { fetchYieldData, fetchAllocationsData } from "../services/graphService";
import { logger } from "../utils/logger";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const data = await fetchYieldData();
    res.status(200).json({ success: true, data });
  } catch (error) {
    logger.error("Error fetching yield data:", error);
    res.status(500).json({ 
      success: false, 
      error: "Failed to fetch yield data" 
    });
  }
});

router.get("/allocations", async (req: Request, res: Response) => {
  try {
    const data = await fetchAllocationsData();
    res.status(200).json({ success: true, data });
  } catch (error) {
    logger.error("Error fetching allocations data:", error);
    res.status(500).json({ 
      success: false, 
      error: "Failed to fetch allocations data" 
    });
  }
});

export default router;

