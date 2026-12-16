import { NextResponse } from "next/server";
import { getGiveawayBySlug } from "@/lib/giveaway/service";
import { getUserFromRequest } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

/** GET /api/giveaway/[slug] — single giveaway with rules, entry count, user entries */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const user = await getUserFromRequest(request);
    const giveaway = await getGiveawayBySlug(slug, user?.id);

    if (!giveaway) {
      return NextResponse.json({ error: "Giveaway not found" }, { status: 404 });
    }

    // Non-admin users can only see active/completed giveaways
    if (!giveaway || (giveaway.status !== "active" && giveaway.status !== "completed")) {
      return NextResponse.json({ error: "Giveaway not found" }, { status: 404 });
    }

    return NextResponse.json({ giveaway });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
