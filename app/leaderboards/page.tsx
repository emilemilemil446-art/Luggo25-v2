import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Leaderboards",
  description:
    "Real wager leaderboards from Celsius, StakePrix and partner casinos — data integration in progress.",
};

export default function LeaderboardsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-text-muted">
        <Link href="/" className="transition-colors hover:text-gold">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Leaderboards</span>
      </div>

      {/* Page header */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Live <span className="text-gold">Leaderboards</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Real-time wager race standings from the casinos Luggo25 partners
          with. Every number verified end-to-end before it ships.
        </p>
      </div>

      {/* Coming-soon card */}
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 card-glow lg:p-14">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold-muted">
            <svg
              className="h-6 w-6 text-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0116.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m5.25-6.624V2.721"
              />
            </svg>
          </div>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Coming soon
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            Live leaderboards from Celsius, StakePrix and partner casinos will
            show here once the data integration is complete. No placeholder
            rankings — the numbers go live when they&apos;re real.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#featured-campaigns"
              className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              View Featured Campaigns
            </Link>
            <Link
              href="/casino-offers"
              className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
            >
              Browse Casino Offers
            </Link>
          </div>
        </div>
      </div>

      {/* What's coming grid */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Celsius Wager Race",
            desc: "Monthly $2,000 leaderboard on Celsius Casino.",
            status: "Integration in progress",
          },
          {
            title: "StakePrix Wager Race",
            desc: "Monthly prize pool on StakePrix. Climb the ranks.",
            status: "Integration in progress",
          },
          {
            title: "Partner Casinos",
            desc: "Additional leaderboards as partner integrations land.",
            status: "Planned",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6"
          >
            <h3 className="font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {item.desc}
            </p>
            <span className="mt-4 inline-block rounded-[var(--radius-badge)] border border-border-subtle bg-bg-secondary px-2.5 py-0.5 text-xs font-semibold text-text-muted">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
