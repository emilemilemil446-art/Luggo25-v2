/* ------------------------------------------------------------------ */
/*  Affiliate Stats Types — shared (safe for client + server import)   */
/* ------------------------------------------------------------------ */

export type StatStatus = "active" | "paused" | "hidden";

/**
 * One logged measurement for a single casino over a given period window.
 * Period is inclusive on both ends; use same start=end for a single-day
 * entry. Clicks / signups / FTDs are totals for that window, not deltas.
 */
export interface StatEntry {
  id: string;
  casino_id: string;
  period_start: string; // YYYY-MM-DD
  period_end: string;   // YYYY-MM-DD
  clicks: number;
  signups: number;
  ftds: number;
  logged_at: string;    // ISO timestamp when operator saved
  note?: string;
  mock?: boolean;       // true for seed/demo data, NEVER for real logged numbers
}

/**
 * Per-casino operator overrides — status, CPA, position label on
 * luggo25.com. All optional — missing fields fall back to defaults.
 */
export interface CasinoMeta {
  position_label?: string; // e.g. "#1 main", "#1 crypto tab", "hidden"
  status?: StatStatus;     // active | paused | hidden
  cpa_eur?: number;        // override of default CPA for this casino
  priority?: boolean;      // operator-flagged priority brand
}

export interface AffiliateStatsFile {
  cpa_default_eur: number;
  casino_meta: Record<string, CasinoMeta>;
  entries: StatEntry[];
  last_updated_at: string | null;
}

/* ---------- Derived / display types ---------- */

export interface WindowTotals {
  clicks: number;
  signups: number;
  ftds: number;
  revenue_eur: number;      // ftds * cpa
  click_to_signup: number;  // 0..1
  signup_to_ftd: number;    // 0..1
}

export interface BrandSummary {
  casino_id: string;
  name: string;
  slug: string;
  logo_url: string;
  position_label: string;
  status: StatStatus;
  priority: boolean;
  cpa_eur: number;
  windows: {
    d1: WindowTotals;
    d7: WindowTotals;
    d30: WindowTotals;
  };
  last_entry_at: string | null;
  has_any_data: boolean;
  any_mock: boolean;
}

export interface DashboardKpis {
  total_clicks_30d: number;
  total_ftds_30d: number;
  revenue_mtd_eur: number;
  best_brand_id: string | null;
  worst_brand_id: string | null;
  brands_tracked: number;
  brands_reporting: number;
  last_updated_at: string | null;
  any_mock: boolean;
}

export interface DailyBrandPoint {
  date: string;   // YYYY-MM-DD
  casino_id: string;
  ftds: number;
}
