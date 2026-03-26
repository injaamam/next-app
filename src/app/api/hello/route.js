import { NextResponse } from "next/server";
import { getDbTime } from "../../../lib/db";

export const runtime = "nodejs";

export async function GET() {
  try {
    const dbTime = await getDbTime();

    return NextResponse.json({
      message: "Hello from backend",
      dbTime,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Database error" },
      { status: 500 },
    );
  }
}
