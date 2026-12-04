/* ------------------------------------------------------------------ */
/*  Slot Game Types — shared (safe for client + server import)         */
/* ------------------------------------------------------------------ */

export type SlotCategory = "popular" | "new" | "megaways" | "bonus_buy" | "jackpot";

export type SlotVolatility = "low" | "medium" | "high";

export interface SlotGame {
  id: string;
  name: string;
  provider: string;
  category: SlotCategory;
  rtp: number;
  volatility: SlotVolatility;
  max_win: string;
  image_url: string;
  demo_url?: string;
  active: boolean;
}
