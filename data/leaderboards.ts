/* ------------------------------------------------------------------ */
/*  Leaderboard Types — shared (safe for client + server import)       */
/* ------------------------------------------------------------------ */

export interface LeaderboardEntry {
  rank: number;
  username: string;
  wagered: number;
  profit: number;
  casino: string;
}
