/* ------------------------------------------------------------------ */
/*  Casino & Offer Types — shared (safe for client + server import)    */
/* ------------------------------------------------------------------ */

export type CasinoCategory = "exclusive" | "crypto" | "fiat" | "new";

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
  featured_on_home: boolean;
  sort_order: number;
  active: boolean;
}

export interface CasinoWithOffers extends Casino {
  offers: CasinoOffer[];
}
