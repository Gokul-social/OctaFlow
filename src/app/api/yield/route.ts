import { NextResponse } from "next/server";
import { fetchYieldData } from "@/lib/graphClient";

export async function GET() {
  try {
    const data = await fetchYieldData();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error in /api/yield:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch yield data" },
      { status: 500 }
    );
  }
}

