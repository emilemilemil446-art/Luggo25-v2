import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the LUGGO25 community. Forums, leaderboards and discussions coming soon.",
};

export default function CommunityPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Community</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          The <span className="text-gold">Community</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          A place to connect, share wins and discuss strategies. The community
          platform is being built — Discord is live right now.
        </p>
      </div>

      {/* Primary empty state + Discord CTA */}
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow lg:p-16">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold-muted">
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
              d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
            />
          </svg>
        </div>
        <h2 className="font-serif text-xl font-bold sm:text-2xl">
          Community platform coming soon
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">
          Forums, leaderboards and member profiles are in the works. For now,
          the real conversation lives on Discord and Twitch chat.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://twitch.tv/luggo25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Join Live Stream
          </a>
          <Link
            href="/casino-offers"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
          >
            View Casino Offers
          </Link>
        </div>
      </div>

      {/* What's coming */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "💬", label: "Discussion Forums" },
          { icon: "🏆", label: "Leaderboards" },
          { icon: "📊", label: "Win Tracking" },
          { icon: "🎯", label: "Strategy Threads" },
        ].map((feature) => (
          <div
            key={feature.label}
            className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 text-center"
          >
            <div className="text-2xl">{feature.icon}</div>
            <p className="mt-2 text-sm font-medium">{feature.label}</p>
            <p className="mt-1 text-xs text-text-muted">Coming soon</p>
          </div>
        ))}
      </div>
    </div>
  );
}
