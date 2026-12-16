import { NextResponse } from "next/server";
import { getUserFromRequest, isAdmin } from "@/lib/supabase-server";
import { drawWinner, adminOverrideWinner, announceWinner } from "@/lib/giveaway/service";
import type { AdminOverrideBody } from "@/lib/giveaway/types";

export const dynamic = "force-dynamic";

/**
 * POST /api/admin/giveaway/[id]/draw
 *
 * Body options:
 *   {} — random draw
 *   { override: true, user_id: "...", notes: "..." } — admin override
 *   { announce: true } — announce existing winner
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  try {
    const { id: giveawayId } = await params;
    const body = await request.json().catch(() => ({}));

    // Announce existing winner
    if (body.announce === true) {
      await announceWinner(giveawayId, user.id);
      return NextResponse.json({ announced: true });
    }

    // Admin override
    if (body.override === true) {
      const { user_id, notes } = body as AdminOverrideBody & { override: boolean };
      if (!user_id || !notes) {
        return NextResponse.json(
          { error: "Override requires user_id and notes" },
          { status: 400 }
        );
      }
      const winner = await adminOverrideWinner(giveawayId, user_id, user.id, notes);
      return NextResponse.json({ winner });
    }

    // Random draw
    const winner = await drawWinner(giveawayId, user.id);
    return NextResponse.json({ winner });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Draw failed";
    const is400 = ["not found", "already drawn", "must be active", "No entries"].some((s) =>
      message.toLowerCase().includes(s.toLowerCase())
    );
    return NextResponse.json({ error: message }, { status: is400 ? 400 : 500 });
  }
}
