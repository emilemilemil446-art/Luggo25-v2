import { NextResponse } from "next/server";
import type { LeaderboardEntry } from "@/data/leaderboards";

export const dynamic = "force-dynamic";

/* GET /api/leaderboards?type=wager_race */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "wager_race";

  // Placeholder — live data from wager race API pending
  const entries: LeaderboardEntry[] = [];

  return NextResponse.json({
    type,
    entries,
    status: "Live data from wager race API pending",
  });
}
