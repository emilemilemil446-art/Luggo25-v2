// =============================================================
// Giveaway Club — TypeScript Types
// =============================================================

export type GiveawayType = "daily" | "weekly" | "monthly" | "special";
export type GiveawayStatus = "draft" | "active" | "drawing" | "completed" | "cancelled";
export type EntrySource = "free" | "promo_code" | "campaign_activity" | "admin_manual";
export type DrawMethod = "random" | "admin_override";
export type EntryRuleType = "free" | "promo_code" | "campaign_activity";
export type AuditAction =
  | "create"
  | "edit"
  | "delete"
  | "add_entry"
  | "remove_entry"
  | "draw"
  | "announce"
  | "admin_override";

// ----- Core tables -----

export interface Giveaway {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  prize_description: string;
  prize_value: number | null;
  prize_image_url: string | null;
  type: GiveawayType;
  starts_at: string;
  ends_at: string;
  drawn_at: string | null;
  max_entries_per_user: number;
  sponsor_name: string | null;
  sponsor_logo_url: string | null;
  sponsor_link: string | null;
  status: GiveawayStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface GiveawayEntry {
  id: string;
  giveaway_id: string;
  user_id: string;
  entry_source: EntrySource;
  entry_count: number;
  notes: string | null;
  added_by: string | null;
  created_at: string;
}

export interface GiveawayWinner {
  id: string;
  giveaway_id: string;
  user_id: string;
  entry_id: string | null;
  drawn_at: string;
  draw_method: DrawMethod;
  draw_seed: string | null;
  draw_proof: string | null;
  announced: boolean;
  admin_notes: string | null;
}

export interface GiveawayEntryRule {
  id: string;
  giveaway_id: string;
  rule_type: EntryRuleType;
  rule_config: Record<string, unknown>;
  extra_entries: number;
  description: string;
  active: boolean;
  created_at: string;
}

export interface GiveawayAuditLog {
  id: string;
  giveaway_id: string | null;
  actor_id: string;
  action: string;
  details: Record<string, unknown>;
  created_at: string;
}

// ----- API / composite types -----

export interface GiveawayWithMeta extends Giveaway {
  entry_count: number;
  rules?: GiveawayEntryRule[];
  user_entries?: GiveawayEntry[];
  winner?: GiveawayWinner | null;
}

export interface GiveawayHistoryItem extends Giveaway {
  winner_user_id: string | null;
  winner_drawn_at: string | null;
  total_entries: number;
}

export interface ParticipantRow {
  entry_id: string;
  user_id: string;
  entry_source: EntrySource;
  entry_count: number;
  notes: string | null;
  created_at: string;
}

// ----- Request bodies -----

export interface CreateGiveawayBody {
  title: string;
  slug: string;
  description?: string;
  prize_description: string;
  prize_value?: number;
  prize_image_url?: string;
  type: GiveawayType;
  starts_at: string;
  ends_at: string;
  max_entries_per_user?: number;
  sponsor_name?: string;
  sponsor_logo_url?: string;
  sponsor_link?: string;
  status?: GiveawayStatus;
  rules?: Omit<GiveawayEntryRule, "id" | "giveaway_id" | "created_at">[];
}

export interface UpdateGiveawayBody extends Partial<CreateGiveawayBody> {
  id: string;
}

export interface EnterGiveawayBody {
  source?: EntrySource;
  promo_code?: string;
}

export interface AddManualEntryBody {
  user_id: string;
  notes?: string;
  entry_count?: number;
}

export interface AdminOverrideBody {
  user_id: string;
  notes: string;
}
