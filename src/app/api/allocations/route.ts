import { NextResponse } from "next/server";
import { fetchAllocationsData } from "@/lib/graphClient";

export async function GET() {
  try {
    const data = await fetchAllocationsData();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Error in /api/allocations:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch allocations data" },
      { status: 500 }
    );
  }
}

