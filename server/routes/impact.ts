import express, { Request, Response } from "express";
import { calculateImpactScore } from "../services/impactService";
import { logger } from "../utils/logger";

const router = express.Router();

router.post("/", (req: Request, res: Response) => {
  try {
    const { output, capital, engagement } = req.body;

    if (
      typeof output !== "number" ||
      typeof capital !== "number" ||
      typeof engagement !== "number"
    ) {
      return res.status(400).json({
        success: false,
        error: "Invalid input parameters. Expected numbers for output, capital, and engagement.",
      });
    }

    const score = calculateImpactScore(output, capital, engagement);
    res.status(200).json({ success: true, impactScore: score });
  } catch (error) {
    logger.error("Error calculating impact score:", error);
    res.status(500).json({
      success: false,
      error: "Failed to calculate impact score",
    });
  }
});

router.get("/", async (req: Request, res: Response) => {
  try {
    // Return mock impact data for all programs
    // Using inline mock data to avoid cross-folder imports
    const mockImpactData = [
      {
        id: "1",
        programName: "Ecosystem Grants",
        output: 85000,
        capital: 50000,
        engagement: 1500,
      },
      {
        id: "2",
        programName: "Developer Bounties",
        output: 42000,
        capital: 35000,
        engagement: 800,
      },
      {
        id: "3",
        programName: "Community Initiatives",
        output: 28000,
        capital: 28000,
        engagement: 1200,
      },
    ];

    const impactScores = mockImpactData.map((program) => {
      const score = calculateImpactScore(
        program.output,
        program.capital,
        program.engagement
      );
      return {
        ...program,
        score,
      };
    });

    res.status(200).json({ success: true, data: impactScores });
  } catch (error) {
    logger.error("Error fetching impact data:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch impact data",
    });
  }
});

export default router;

