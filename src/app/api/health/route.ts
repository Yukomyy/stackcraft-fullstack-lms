import { NextResponse } from "next/server";
import { ensureSeeded } from "@/db/client";
import { getPlatformStats } from "@/lib/lms-service";

export const runtime = "nodejs";

export async function GET() {
  try {
    ensureSeeded();
    const stats = getPlatformStats();
    return NextResponse.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      stats,
    });
  } catch (error) {
    console.error("Health check error:", error);
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
