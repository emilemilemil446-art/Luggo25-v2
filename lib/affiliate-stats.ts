/* ------------------------------------------------------------------ */
/*  Affiliate-stats server helpers                                     */
/*                                                                     */
/*  Read / write data/affiliate-stats.json, aggregate windowed totals, */
/*  and derive dashboard KPIs + per-brand summaries.                   */
/* ------------------------------------------------------------------ */

import fs from "fs";
import path from "path";
import type { Casino } from "@/data/casinos";
import type {
  AffiliateStatsFile,
  BrandSummary,
  CasinoMeta,
  DailyBrandPoint,
  DashboardKpis,
  StatEntry,
  StatStatus,
  WindowTotals,
} from "@/data/affiliate-stats";

const STATS_PATH = path.join(process.cwd(), "data", "affiliate-stats.json");
const CASINOS_PATH = path.join(process.cwd(), "data", "casinos.json");

interface CasinoFile {
  casinos: Casino[];
}

export function readStats(): AffiliateStatsFile {
  try {
    const raw = fs.readFileSync(STATS_PATH, "utf-8");
    const parsed = JSON.parse(raw) as AffiliateStatsFile;
    return {
      cpa_default_eur: parsed.cpa_default_eur ?? 150,
      casino_meta: parsed.casino_meta ?? {},
      entries: parsed.entries ?? [],
      last_updated_at: parsed.last_updated_at ?? null,
    };
  } catch {
    return {
      cpa_default_eur: 150,
      casino_meta: {},
      entries: [],
      last_updated_at: null,
    };
  }
}

export function writeStats(data: AffiliateStatsFile): void {
  fs.writeFileSync(STATS_PATH, JSON.stringify(data, null, 2));
}

export function readCasinos(): Casino[] {
  try {
    const raw = fs.readFileSync(CASINOS_PATH, "utf-8");
    const parsed = JSON.parse(raw) as CasinoFile;
    return parsed.casinos ?? [];
  } catch {
    return [];
  }
}

/* ---------- date helpers ---------- */

/** Days since the UTC date in `isoDate` (YYYY-MM-DD) relative to `now`. */
export function daysAgo(isoDate: string, now: Date = new Date()): number {
  const d = new Date(`${isoDate}T00:00:00Z`).getTime();
  const nowUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  return Math.floor((nowUtc - d) / 86_400_000);
}

export function todayUtcIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/* ---------- aggregation ---------- */

function emptyWindow(): WindowTotals {
  return {
    clicks: 0,
    signups: 0,
    ftds: 0,
    revenue_eur: 0,
    click_to_signup: 0,
    signup_to_ftd: 0,
  };
}

function finalizeWindow(w: WindowTotals, cpaEur: number): WindowTotals {
  return {
    clicks: w.clicks,
    signups: w.signups,
    ftds: w.ftds,
    revenue_eur: w.ftds * cpaEur,
    click_to_signup: w.clicks > 0 ? w.signups / w.clicks : 0,
    signup_to_ftd: w.signups > 0 ? w.ftds / w.signups : 0,
  };
}

/**
 * Sum entries whose period_end falls within [maxDaysAgo, 0] days from now.
 * `maxDaysAgo = 0` means today only; `6` means last 7 days inclusive.
 */
function sumWindow(
  entries: StatEntry[],
  maxDaysAgo: number,
  now: Date,
): WindowTotals {
  const w = emptyWindow();
  for (const e of entries) {
    const d = daysAgo(e.period_end, now);
    if (d >= 0 && d <= maxDaysAgo) {
      w.clicks += e.clicks;
      w.signups += e.signups;
      w.ftds += e.ftds;
    }
  }
  return w;
}

/* ---------- derived views ---------- */

export function buildBrandSummaries(
  file: AffiliateStatsFile,
  casinos: Casino[],
  now: Date = new Date(),
): BrandSummary[] {
  const byCasino = new Map<string, StatEntry[]>();
  for (const e of file.entries) {
    const arr = byCasino.get(e.casino_id) ?? [];
    arr.push(e);
    byCasino.set(e.casino_id, arr);
  }

  const active = casinos.filter((c) => c.active);
  const summaries: BrandSummary[] = active.map((c) => {
    const meta: CasinoMeta = file.casino_meta[c.id] ?? {};
    const cpa = meta.cpa_eur ?? file.cpa_default_eur;
    const status: StatStatus = meta.status ?? "active";
    const entries = byCasino.get(c.id) ?? [];
    const d1Raw = sumWindow(entries, 0, now);
    const d7Raw = sumWindow(entries, 6, now);
    const d30Raw = sumWindow(entries, 29, now);
    const lastEntry = entries
      .map((e) => e.logged_at)
      .sort()
      .pop() ?? null;
    return {
      casino_id: c.id,
      name: c.name,
      slug: c.slug,
      logo_url: c.logo_url,
      position_label: meta.position_label ?? "—",
      status,
      priority: Boolean(meta.priority),
      cpa_eur: cpa,
      windows: {
        d1: finalizeWindow(d1Raw, cpa),
        d7: finalizeWindow(d7Raw, cpa),
        d30: finalizeWindow(d30Raw, cpa),
      },
      last_entry_at: lastEntry,
      has_any_data: entries.length > 0,
      any_mock: entries.some((e) => e.mock === true),
    };
  });

  // Sort by 30d revenue desc, priority brands rise on tie-break
  summaries.sort((a, b) => {
    const r = b.windows.d30.revenue_eur - a.windows.d30.revenue_eur;
    if (r !== 0) return r;
    if (a.priority !== b.priority) return a.priority ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return summaries;
}

export function buildKpis(
  file: AffiliateStatsFile,
  summaries: BrandSummary[],
  now: Date = new Date(),
): DashboardKpis {
  const totalClicks30d = summaries.reduce(
    (acc, s) => acc + s.windows.d30.clicks,
    0,
  );
  const totalFtds30d = summaries.reduce(
    (acc, s) => acc + s.windows.d30.ftds,
    0,
  );

  // revenue month-to-date: filter entries whose period_end is in current UTC month
  const curYear = now.getUTCFullYear();
  const curMonth = now.getUTCMonth();
  let revenueMtd = 0;
  const cpaFor = (id: string) =>
    file.casino_meta[id]?.cpa_eur ?? file.cpa_default_eur;
  for (const e of file.entries) {
    const d = new Date(`${e.period_end}T00:00:00Z`);
    if (d.getUTCFullYear() === curYear && d.getUTCMonth() === curMonth) {
      revenueMtd += e.ftds * cpaFor(e.casino_id);
    }
  }

  const reporting = summaries.filter((s) => s.has_any_data);
  let best: BrandSummary | null = null;
  let worst: BrandSummary | null = null;
  for (const s of reporting) {
    if (!best || s.windows.d30.revenue_eur > best.windows.d30.revenue_eur) {
      best = s;
    }
    if (!worst || s.windows.d30.revenue_eur < worst.windows.d30.revenue_eur) {
      worst = s;
    }
  }

  return {
    total_clicks_30d: totalClicks30d,
    total_ftds_30d: totalFtds30d,
    revenue_mtd_eur: revenueMtd,
    best_brand_id: best?.casino_id ?? null,
    worst_brand_id: worst?.casino_id ?? null,
    brands_tracked: summaries.length,
    brands_reporting: reporting.length,
    last_updated_at: file.last_updated_at,
    any_mock: summaries.some((s) => s.any_mock),
  };
}

/**
 * Daily FTDs per brand for the chart (last N days, oldest first).
 * Caller filters to top brands if the UI prefers that.
 */
export function buildDailyFtds(
  file: AffiliateStatsFile,
  days: number,
  now: Date = new Date(),
): DailyBrandPoint[] {
  const out: DailyBrandPoint[] = [];
  for (const e of file.entries) {
    const d = daysAgo(e.period_end, now);
    if (d >= 0 && d <= days - 1) {
      out.push({
        date: e.period_end,
        casino_id: e.casino_id,
        ftds: e.ftds,
      });
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------- id generator for new entries ---------- */

export function newEntryId(casinoId: string, now: Date = new Date()): string {
  const ts = now.toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${casinoId}-${ts}-${suffix}`;
}
