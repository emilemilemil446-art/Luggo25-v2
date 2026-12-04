/* ------------------------------------------------------------------ */
/*  News / Blog Types — shared (safe for client + server import)       */
/* ------------------------------------------------------------------ */

export type NewsCategory = "industry" | "slots" | "crypto" | "community" | "guides";

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: NewsCategory;
  image_url: string;
  author: string;
  published_at: string;
  active: boolean;
}
