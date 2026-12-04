import { NextResponse } from "next/server";
import type { CommunityStats } from "@/data/community";

export const dynamic = "force-dynamic";

/* GET /api/community/stats — placeholder stats, coming soon */
export async function GET() {
  const stats: CommunityStats & { status: string } = {
    total_members: 0,
    online_now: 0,
    total_posts: 0,
    total_wins_shared: 0,
    status: "coming_soon",
  };

  return NextResponse.json({ stats });
}
