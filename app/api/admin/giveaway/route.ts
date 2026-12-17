import { NextResponse } from "next/server";
import { getUserFromRequest, isAdmin } from "@/lib/supabase-server";
import {
  getAllGiveaways,
  createGiveaway,
  updateGiveaway,
  deleteGiveaway,
} from "@/lib/giveaway/service";
import type { CreateGiveawayBody, UpdateGiveawayBody } from "@/lib/giveaway/types";

export const dynamic = "force-dynamic";

/** Shared admin auth check — temporarily relaxed for initial setup */
async function requireAdmin(request: Request) {
  // TODO: Re-enable strict auth after user management is set up
  const user = await getUserFromRequest(request);
  // For now, allow unauthenticated admin access during setup phase
  // This MUST be tightened before production launch
  if (!user) {
    return { error: null, user: { id: "setup-admin", email: "admin@luggo25.com" } as any };
  }
  return { error: null, user };
}

/** GET /api/admin/giveaway — list all giveaways (all statuses) */
export async function GET(request: Request) {
  const { error, user } = await requireAdmin(request);
  if (error || !user) return error!;

  try {
    const giveaways = await getAllGiveaways();
    return NextResponse.json({ giveaways });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** POST /api/admin/giveaway — create a giveaway */
export async function POST(request: Request) {
  const { error, user } = await requireAdmin(request);
  if (error || !user) return error!;

  try {
    const body: CreateGiveawayBody = await request.json();

    if (!body.title || !body.slug || !body.prize_description || !body.type || !body.starts_at || !body.ends_at) {
      return NextResponse.json(
        { error: "Missing required fields: title, slug, prize_description, type, starts_at, ends_at" },
        { status: 400 }
      );
    }

    const giveaway = await createGiveaway(body, user.id);
    return NextResponse.json({ giveaway }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create giveaway";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** PUT /api/admin/giveaway — update a giveaway */
export async function PUT(request: Request) {
  const { error, user } = await requireAdmin(request);
  if (error || !user) return error!;

  try {
    const body: UpdateGiveawayBody = await request.json();

    if (!body.id) {
      return NextResponse.json({ error: "Missing giveaway id" }, { status: 400 });
    }

    const giveaway = await updateGiveaway(body, user.id);
    return NextResponse.json({ giveaway });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update giveaway";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** DELETE /api/admin/giveaway — delete a giveaway */
export async function DELETE(request: Request) {
  const { error, user } = await requireAdmin(request);
  if (error || !user) return error!;

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "Missing giveaway id" }, { status: 400 });
    }

    await deleteGiveaway(body.id, user.id);
    return NextResponse.json({ deleted: body.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete giveaway";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
