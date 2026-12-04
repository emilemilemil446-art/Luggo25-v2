/* ------------------------------------------------------------------ */
/*  Campaign Types & Data                                              */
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

/** Return homepage campaigns: visible, sorted, max 6. */
export function getHomepageCampaigns(): Campaign[] {
  return campaigns
    .filter((c) => c.visible_on_home)
    .sort((a, b) => a.sort_order - b.sort_order)
    .slice(0, 6)
    .map((c) => ({ ...c, status: computeStatus(c) }));
}

/** Return all campaigns with computed status. */
export function getAllCampaigns(): Campaign[] {
  return campaigns
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((c) => ({ ...c, status: computeStatus(c) }));
}

/* ------------------------------------------------------------------ */
/*  Seed Data — REAL campaigns only                                    */
/* ------------------------------------------------------------------ */

export const campaigns: Campaign[] = [
  {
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
  },
  {
    id: "stakeprix-wager-race-dec-2026",
    type: "wager_race",
    tier: "featured",
    name: "StakePrix Wager Race",
    description:
      "Race against other players on StakePrix this December. The more you wager, the higher you climb. Top positions take home the biggest rewards.",
    status: "live",
    start_date: "2026-12-01T00:00:00Z",
    end_date: "2026-12-31T23:59:59Z",
    cta_text: "Enter the Race",
    cta_url: "https://stakeprix.com/?ref=luggo25",
    visible_on_home: true,
    sort_order: 2,
    metadata: {
      platform: "StakePrix",
      prize_pool: "Leaderboard rewards",
      game_types: ["slots", "live_casino", "sports"],
    },
  },
  // December High Roller and Giveaway slots intentionally left out —
  // no real data exists yet. Add here when campaigns are confirmed.
];
