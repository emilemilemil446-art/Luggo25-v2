import { NextResponse } from "next/server";
import type {
  AffiliateStatsFile,
  CasinoMeta,
  StatEntry,
} from "@/data/affiliate-stats";
import {
  buildBrandSummaries,
  buildDailyFtds,
  buildKpis,
  newEntryId,
  readCasinos,
  readStats,
  writeStats,
} from "@/lib/affiliate-stats";

export const dynamic = "force-dynamic";

/* ---------- GET ---------- */

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const casinoId = searchParams.get("casino_id");
  const raw = searchParams.get("raw") === "true";

  const file = readStats();
  const now = new Date();

  if (raw) {
    // full dump for the entry form / debugging
    return NextResponse.json(file);
  }

  if (casinoId) {
    const entries = file.entries
      .filter((e) => e.casino_id === casinoId)
      .sort((a, b) => b.period_end.localeCompare(a.period_end));
    return NextResponse.json({
      casino_id: casinoId,
      cpa_default_eur: file.cpa_default_eur,
      meta: file.casino_meta[casinoId] ?? {},
      entries,
    });
  }

  const casinos = readCasinos();
  const summaries = buildBrandSummaries(file, casinos, now);
  const kpis = buildKpis(file, summaries, now);
  const daily = buildDailyFtds(file, 30, now);

  return NextResponse.json({
    kpis,
    summaries,
    daily_ftds: daily,
    cpa_default_eur: file.cpa_default_eur,
    last_updated_at: file.last_updated_at,
  });
}

/* ---------- helpers for mutation ---------- */

interface StatEntryInput {
  casino_id?: unknown;
  period_start?: unknown;
  period_end?: unknown;
  clicks?: unknown;
  signups?: unknown;
  ftds?: unknown;
  note?: unknown;
  mock?: unknown;
}

function parseEntryInput(body: StatEntryInput): StatEntry | string {
  if (typeof body.casino_id !== "string" || !body.casino_id) {
    return "casino_id required";
  }
  const start = typeof body.period_start === "string" ? body.period_start : "";
  const end = typeof body.period_end === "string" ? body.period_end : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) return "period_start must be YYYY-MM-DD";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(end)) return "period_end must be YYYY-MM-DD";
  if (end < start) return "period_end must be >= period_start";

  const num = (v: unknown, name: string): number | string => {
    const n = typeof v === "number" ? v : Number(v);
    if (!Number.isFinite(n) || n < 0) return `${name} must be a non-negative number`;
    return Math.round(n);
  };
  const clicks = num(body.clicks, "clicks");
  if (typeof clicks === "string") return clicks;
  const signups = num(body.signups, "signups");
  if (typeof signups === "string") return signups;
  const ftds = num(body.ftds, "ftds");
  if (typeof ftds === "string") return ftds;

  if (signups > clicks) return "signups cannot exceed clicks";
  if (ftds > signups) return "ftds cannot exceed signups";

  const now = new Date();
  return {
    id: newEntryId(body.casino_id, now),
    casino_id: body.casino_id,
    period_start: start,
    period_end: end,
    clicks,
    signups,
    ftds,
    logged_at: now.toISOString(),
    note: typeof body.note === "string" ? body.note : undefined,
    mock: body.mock === true,
  };
}

/* ---------- POST — add a stat entry ---------- */

export async function POST(request: Request) {
  let body: StatEntryInput;
  try {
    body = (await request.json()) as StatEntryInput;
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const parsed = parseEntryInput(body);
  if (typeof parsed === "string") {
    return NextResponse.json({ error: parsed }, { status: 400 });
  }

  // reject unknown casino
  const casinos = readCasinos();
  if (!casinos.some((c) => c.id === parsed.casino_id)) {
    return NextResponse.json(
      { error: `unknown casino_id: ${parsed.casino_id}` },
      { status: 404 },
    );
  }

  const file = readStats();
  file.entries.push(parsed);
  file.last_updated_at = new Date().toISOString();
  writeStats(file);

  return NextResponse.json({ ok: true, entry: parsed });
}

/* ---------- PATCH — update per-casino meta (status, cpa, position) ---------- */

interface MetaPatchBody {
  casino_id?: unknown;
  meta?: unknown;
  cpa_default_eur?: unknown;
}

export async function PATCH(request: Request) {
  let body: MetaPatchBody;
  try {
    body = (await request.json()) as MetaPatchBody;
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const file = readStats();

  if (typeof body.cpa_default_eur === "number" && body.cpa_default_eur >= 0) {
    file.cpa_default_eur = Math.round(body.cpa_default_eur);
  }

  if (typeof body.casino_id === "string" && body.casino_id) {
    const casinos = readCasinos();
    if (!casinos.some((c) => c.id === body.casino_id)) {
      return NextResponse.json(
        { error: `unknown casino_id: ${body.casino_id}` },
        { status: 404 },
      );
    }
    const metaIn = (body.meta ?? {}) as CasinoMeta;
    const prev: CasinoMeta = file.casino_meta[body.casino_id] ?? {};
    const next: CasinoMeta = { ...prev };
    if (typeof metaIn.position_label === "string") {
      next.position_label = metaIn.position_label;
    }
    if (
      metaIn.status === "active" ||
      metaIn.status === "paused" ||
      metaIn.status === "hidden"
    ) {
      next.status = metaIn.status;
    }
    if (typeof metaIn.cpa_eur === "number" && metaIn.cpa_eur >= 0) {
      next.cpa_eur = Math.round(metaIn.cpa_eur);
    }
    if (typeof metaIn.priority === "boolean") {
      next.priority = metaIn.priority;
    }
    file.casino_meta[body.casino_id] = next;
  }

  file.last_updated_at = new Date().toISOString();
  writeStats(file);
  return NextResponse.json({
    ok: true,
    cpa_default_eur: file.cpa_default_eur,
    casino_meta: file.casino_meta,
  });
}

/* ---------- DELETE — remove a stat entry by id ---------- */

interface DeleteBody {
  id?: unknown;
}

export async function DELETE(request: Request) {
  let body: DeleteBody;
  try {
    body = (await request.json()) as DeleteBody;
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }
  if (typeof body.id !== "string" || !body.id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }
  const file = readStats();
  const before = file.entries.length;
  file.entries = file.entries.filter((e) => e.id !== body.id);
  if (file.entries.length === before) {
    return NextResponse.json({ error: "entry not found" }, { status: 404 });
  }
  file.last_updated_at = new Date().toISOString();
  writeStats(file);
  return NextResponse.json({ ok: true, removed: body.id });
}
