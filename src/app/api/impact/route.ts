import { NextRequest, NextResponse } from "next/server";
import { calculateImpactScore } from "@/lib/impactUtils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { output, capital, engagement } = body;

    if (
      typeof output !== "number" ||
      typeof capital !== "number" ||
      typeof engagement !== "number"
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid input parameters" },
        { status: 400 }
      );
    }

    const score = calculateImpactScore(output, capital, engagement);
    return NextResponse.json({ success: true, score });
  } catch (error) {
    console.error("Error in /api/impact:", error);
    return NextResponse.json(
      { success: false, error: "Failed to calculate impact score" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Return mock impact data for all programs
    const { mockImpactData } = await import("@/lib/impactUtils");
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

    return NextResponse.json({ success: true, data: impactScores });
  } catch (error) {
    console.error("Error in /api/impact:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch impact data" },
      { status: 500 }
    );
  }
}

