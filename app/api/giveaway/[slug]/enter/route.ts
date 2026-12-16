import { NextResponse } from "next/server";
import { enterGiveaway, getGiveawayBySlug } from "@/lib/giveaway/service";
import { getUserFromRequest } from "@/lib/supabase-server";
import type { EnterGiveawayBody } from "@/lib/giveaway/types";

export const dynamic = "force-dynamic";

/** POST /api/giveaway/[slug]/enter — enter a giveaway (authenticated) */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const { slug } = await params;

    // Resolve slug to giveaway ID
    const giveaway = await getGiveawayBySlug(slug);
    if (!giveaway) {
      return NextResponse.json({ error: "Giveaway not found" }, { status: 404 });
    }

    const body: EnterGiveawayBody = await request.json().catch(() => ({}));
    const source = body.source || "free";

    // Only allow free and promo_code from user-facing API
    if (source !== "free" && source !== "promo_code" && source !== "campaign_activity") {
      return NextResponse.json({ error: "Invalid entry source" }, { status: 400 });
    }

    const entry = await enterGiveaway(giveaway.id, user.id, source);
    return NextResponse.json({ entry }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to enter";
    // Map known validation errors to 400
    const is400 = [
      "not active",
      "not started",
      "has ended",
      "Maximum entries",
      "Already entered",
    ].some((s) => message.includes(s));

    return NextResponse.json({ error: message }, { status: is400 ? 400 : 500 });
  }
}
