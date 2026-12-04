/* ------------------------------------------------------------------ */
/*  Campaign Types & Data — shared types (safe for client + server)    */
/* ------------------------------------------------------------------ */

export type CampaignType =
  | "wager_race"
  | "bonus_hunt"
  | "giveaway"
  | "monthly_competition"
  | "exclusive_casino"
  | "special_event";

export type CampaignStatus = "live" | "upcoming" | "ended";

export type CardTier = "featured" | "standard" | "compact";

export type CampaignSource = "api" | "manual";

export interface Campaign {
  id: string;
  type: CampaignType;
  tier: CardTier;
  name: string;
  description: string;
  status: CampaignStatus;
  start_date: string; // ISO 8601
  end_date: string; // ISO 8601
  logo_url?: string;
  cta_text: string;
  cta_url: string;
  visible_on_home: boolean;
  sort_order: number;
  metadata: Record<string, unknown>;
  source: CampaignSource;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Compute live status from dates at request time. */
export function computeStatus(campaign: Campaign): CampaignStatus {
  const now = Date.now();
  const start = new Date(campaign.start_date).getTime();
  const end = new Date(campaign.end_date).getTime();

  if (now < start) return "upcoming";
  if (now > end) return "ended";
  return "live";
}

/* ------------------------------------------------------------------ */
/*  Celsius Campaign — auto-fetched (API source)                       */
/*  Read-only. Future: proxied from legacy luggo25.com wager race API. */
/* ------------------------------------------------------------------ */

export function getCelsiusCampaign(): Campaign {
  return {
    id: "celsius-wager-race-dec-2026",
    type: "wager_race",
    tier: "featured",
    name: "Celsius Wager Race",
    description:
      "Compete for the top spot on the Celsius Casino leaderboard. Wager on slots and live games to climb the ranks and claim your share of the prize pool.",
    status: "live",
    start_date: "2026-12-01T00:00:00Z",
    end_date: "2026-12-31T23:59:59Z",
    cta_text: "Join the Race",
    cta_url: "https://celsius.casino/?ref=luggo25",
    visible_on_home: true,
    sort_order: 1,
    metadata: {
      platform: "Celsius Casino",
      prize_pool: "Leaderboard rewards",
      game_types: ["slots", "live_casino"],
    },
    source: "api",
  };
}

/* ------------------------------------------------------------------ */
/*  StakePrix seed data (default if no manual-campaigns.json exists)   */
/* ------------------------------------------------------------------ */

export const STAKEPRIX_DEFAULT: Omit<Campaign, "source"> = {
  id: "stakeprix-wager-race-dec-2026",
  type: "wager_race",
  tier: "featured",
  name: "StakePrix Wager Race",
  description:
    "December Wager Race on StakePrix — climb the leaderboard and win exclusive prizes. Updated manually via admin.",
  status: "live",
  start_date: "2026-12-01T00:00:00Z",
  end_date: "2026-12-31T23:59:59Z",
  cta_text: "Join StakePrix",
  cta_url: "https://stakeprix.com/?ref=luggo25",
  visible_on_home: true,
  sort_order: 2,
  metadata: {
    platform: "StakePrix",
    prize_pool: "Monthly prizes",
  },
};
