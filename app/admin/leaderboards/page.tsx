import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manage Leaderboards",
};

export default function AdminLeaderboardsPage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Leaderboard Management
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Configure the data sources for the public /leaderboards page
        </p>
      </div>

      {/* Status card */}
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-muted">
            <svg
              className="h-5 w-5 text-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="font-bold">Leaderboard integration pending</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Live wager leaderboards from Celsius and StakePrix are owned by
              the backend track. Once the data pipeline is wired up, this page
              will show sync status, data-source config and a manual override
              for rankings. No fake data is populated by design.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-3">
              <Link
                href="/leaderboards"
                className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold-muted"
              >
                View public page
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-subtle px-5 py-2.5 text-sm font-semibold text-text-secondary transition-colors hover:border-border-gold hover:text-gold"
              >
                Back to dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Data sources */}
      <div className="mt-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
          Planned data sources
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              name: "Celsius Casino",
              desc: "Monthly $2,000 wager race leaderboard",
              status: "Pending",
            },
            {
              name: "StakePrix",
              desc: "Monthly wager race / prize pool",
              status: "Pending",
            },
          ].map((src) => (
            <div
              key={src.name}
              className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold">{src.name}</h4>
                <span className="rounded-[var(--radius-badge)] border border-border-subtle bg-bg-secondary px-2.5 py-0.5 text-xs font-semibold text-text-muted">
                  {src.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-text-secondary">{src.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
