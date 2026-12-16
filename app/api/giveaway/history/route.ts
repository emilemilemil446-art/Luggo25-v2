import { NextResponse } from "next/server";
import { getGiveawayHistory } from "@/lib/giveaway/service";

export const dynamic = "force-dynamic";

/** GET /api/giveaway/history — completed giveaways with winners */
export async function GET() {
  try {
    const history = await getGiveawayHistory();
    return NextResponse.json({ giveaways: history });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
