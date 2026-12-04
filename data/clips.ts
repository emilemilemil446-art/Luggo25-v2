/* ------------------------------------------------------------------ */
/*  Clips Types — shared (safe for client + server import)             */
/* ------------------------------------------------------------------ */

export interface Clip {
  id: string;
  title: string;
  game: string;
  multiplier: string;
  duration: string;
  views: number;
  thumbnail_url: string;
  video_url: string;
  streamer: string;
  created_at: string;
}
