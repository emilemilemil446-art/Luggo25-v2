import { NextResponse } from "next/server";
import { getActiveGiveaways } from "@/lib/giveaway/service";

export const dynamic = "force-dynamic";

/** GET /api/giveaway — list active giveaways with entry counts */
export async function GET() {
  try {
    const giveaways = await getActiveGiveaways();
    return NextResponse.json({ giveaways });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
