import { NextResponse } from "next/server";
import { getUserFromRequest, isAdmin } from "@/lib/supabase-server";
import { exportEntriesCSV } from "@/lib/giveaway/service";

export const dynamic = "force-dynamic";

/** GET /api/admin/giveaway/[id]/export — export entries as CSV */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getUserFromRequest(request);
  if (!user) return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ error: "Admin access required" }, { status: 403 });

  try {
    const { id: giveawayId } = await params;
    const csv = await exportEntriesCSV(giveawayId);

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="giveaway-${giveawayId}-entries.csv"`,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Export failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
