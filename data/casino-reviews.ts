/* ------------------------------------------------------------------ */
/*  Casino Review Types — shared (safe for client + server import)      */
/* ------------------------------------------------------------------ */

export interface PaymentMethod {
  name: string;
  type: "crypto" | "fiat";
}

export interface CasinoReview {
  casino_id: string;
  rating: number;
  pros: string[];
  cons: string[];
  review_text: string;
  payment_methods: PaymentMethod[];
  withdrawal_speed: string;
  game_providers: string[];
  updated_at: string;
}
