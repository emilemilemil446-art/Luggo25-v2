import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Leaderboards",
};

const leaderboardEntries = [
  { rank: 1, user: "xGambler", wagered: "$1,245,890", profit: "+$89,230", joined: "Jan 2026" },
  { rank: 2, user: "LuckyAce", wagered: "$987,340", profit: "+$67,120", joined: "Mar 2026" },
  { rank: 3, user: "CryptoKing", wagered: "$856,210", profit: "+$45,890", joined: "Feb 2026" },
  { rank: 4, user: "SlotMaster", wagered: "$723,450", profit: "+$34,560", joined: "Apr 2026" },
  { rank: 5, user: "BigWinBob", wagered: "$654,320", profit: "+$28,900", joined: "May 2026" },
  { rank: 6, user: "DiamondHands", wagered: "$543,210", profit: "+$21,340", joined: "Jun 2026" },
  { rank: 7, user: "NightOwl", wagered: "$432,100", profit: "+$18,760", joined: "Jul 2026" },
  { rank: 8, user: "RiskTaker", wagered: "$321,890", profit: "+$15,430", joined: "Aug 2026" },
];

export default function AdminLeaderboardsPage() {
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Leaderboard Management</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Manage weekly and all-time leaderboards
          </p>
        </div>
        <div className="flex gap-3">
          <button className="rounded-[var(--radius-button)] border border-border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold-muted">
            Reset Weekly
          </button>
          <button className="gold-gradient rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-bold text-bg-primary">
            + Add Entry
          </button>
        </div>
      </div>

      {/* Period selector */}
      <div className="mb-6 flex gap-3">
        {["This Week", "Last Week", "This Month", "All Time"].map((period) => (
          <button
            key={period}
            className={`rounded-[var(--radius-badge)] border px-4 py-2 text-sm font-medium transition-colors ${
              period === "This Week"
                ? "border-gold bg-gold-muted text-gold"
                : "border-border-subtle text-text-secondary hover:border-border-gold hover:text-gold"
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Leaderboard table */}
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-subtle card-glow">
        {/* Header */}
        <div className="hidden grid-cols-[3rem_1fr_8rem_8rem_6rem_6rem] gap-4 border-b border-border-subtle bg-bg-card px-6 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted sm:grid">
          <span>#</span>
          <span>Player</span>
          <span className="text-right">Wagered</span>
          <span className="text-right">Profit</span>
          <span>Joined</span>
          <span className="text-right">Actions</span>
        </div>

        {/* Rows */}
        {leaderboardEntries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex flex-col gap-2 border-b border-border-subtle px-6 py-4 transition-colors hover:bg-bg-card/50 sm:grid sm:grid-cols-[3rem_1fr_8rem_8rem_6rem_6rem] sm:items-center sm:gap-4 ${
              entry.rank <= 3 ? "bg-gold-muted/20" : ""
            }`}
          >
            <span
              className={`text-lg font-bold ${
                entry.rank === 1
                  ? "text-gold"
                  : entry.rank <= 3
                  ? "text-gold-dark"
                  : "text-text-muted"
              }`}
            >
              {entry.rank}
            </span>
            <span className="font-bold">{entry.user}</span>
            <span className="text-right text-sm">{entry.wagered}</span>
            <span className="text-right text-sm font-medium text-success">
              {entry.profit}
            </span>
            <span className="text-sm text-text-muted">{entry.joined}</span>
            <div className="flex justify-end gap-2">
              <button className="rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:text-gold">
                Edit
              </button>
              <button className="rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:text-error">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Config note */}
      <div className="mt-6 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow">
        <h3 className="text-sm font-bold">Automation</h3>
        <p className="mt-2 text-xs text-text-muted">
          Leaderboard data will be automatically synced from Supabase once the
          tracking integration is configured. Manual entries above are for
          initial setup and testing.
        </p>
      </div>
    </div>
  );
}
