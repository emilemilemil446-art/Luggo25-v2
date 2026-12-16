import { NextResponse } from "next/server";
import { getUserFromRequest, isAdmin } from "@/lib/supabase-server";
import { getParticipants, addManualEntry, removeEntry } from "@/lib/giveaway/service";
import type { AddManualEntryBody } from "@/lib/giveaway/types";

export const dynamic = "force-dynamic";

/** GET /api/admin/giveaway/[id]/entries — list all entries for a giveaway */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  try {
    const { id: giveawayId } = await params;
    const participants = await getParticipants(giveawayId);
    return NextResponse.json({ entries: participants });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** POST /api/admin/giveaway/[id]/entries — add manual entry */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  try {
    const { id: giveawayId } = await params;
    const body: AddManualEntryBody = await request.json();

    if (!body.user_id) {
      return NextResponse.json({ error: "user_id is required" }, { status: 400 });
    }

    const entry = await addManualEntry(
      giveawayId,
      body.user_id,
      user.id,
      body.notes,
      body.entry_count
    );
    return NextResponse.json({ entry }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add entry";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/** DELETE /api/admin/giveaway/[id]/entries — remove an entry */
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  try {
    // params.id is the giveaway id, but we need the entry_id from body
    await params; // consume params (giveaway context)
    const body = await request.json();

    if (!body.entry_id || !body.reason) {
      return NextResponse.json(
        { error: "entry_id and reason are required" },
        { status: 400 }
      );
    }

    await removeEntry(body.entry_id, user.id, body.reason);
    return NextResponse.json({ deleted: body.entry_id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to remove entry";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
