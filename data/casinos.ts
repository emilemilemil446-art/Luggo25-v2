/* ------------------------------------------------------------------ */
/*  Casino & Offer Types — shared (safe for client + server import)    */
/* ------------------------------------------------------------------ */

export type CasinoCategory = "exclusive" | "crypto" | "fiat";

export type OfferTag = "welcome" | "free_spins" | "no_deposit" | "high_roller" | "cashback" | "reload";

export type OfferTag =
  | "high_roller"
  | "free_spins"
  | "no_deposit"
  | "welcome"
  | "cashback"
  | "reload"
  | "tournament";

export interface Casino {
  id: string;
  name: string;
  slug: string;
  logo_url: string;
  description: string;
  website_url: string;
  category: CasinoCategory;
  score: number; // 1-100
  payment_methods: string[];
  has_sportsbook: boolean;
  license: string;
  active: boolean;
}

export interface CasinoOffer {
  id: string;
  casino_id: string;
  title: string;
  bonus_text: string;
  bonus_terms: string;
  promo_code: string;
  affiliate_url: string;
  cta_text: string;
  tags: OfferTag[];
  featured_on_home: boolean;
  sort_order: number;
  active: boolean;
  tags?: OfferTag[];
}

export interface CasinoWithOffers extends Casino {
  offers: CasinoOffer[];
}
