"use client";

import { useState, useEffect } from "react";
import { GiveawayCard } from "@/components/giveaway/GiveawayCard";
import type { GiveawayWithMeta } from "@/lib/giveaway/types";

export default function GiveawayPage() {
  const [giveaways, setGiveaways] = useState<GiveawayWithMeta[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/giveaway")
      .then((r) => r.json())
      .then((data) => setGiveaways(data.giveaways || []))
      .catch(() => setGiveaways([]))
      .finally(() => setLoading(false));
  }, []);

  const now = new Date();
  const active = giveaways.filter(
    (g) => new Date(g.starts_at) <= now && new Date(g.ends_at) > now
  );
  const upcoming = giveaways.filter((g) => new Date(g.starts_at) > now);

  // The most valuable active giveaway is featured
  const featured =
    active.length > 0
      ? active.reduce((best, g) =>
          (g.prize_value ?? 0) > (best.prize_value ?? 0) ? g : best
        )
      : null;
  const standard = active.filter((g) => g.id !== featured?.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Header */}
      <div className="mb-12 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
          </svg>
          Giveaway Club
        </div>
        <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
          Win Premium Prizes
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
          Enter our exclusive giveaways for free. New prizes drop every week.
          Join the community and get your chance to win.
        </p>
      </div>

      {loading && (
        <div className="flex flex-col items-center gap-4 py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
          <p className="text-sm text-text-dim">Loading giveaways...</p>
        </div>
      )}

      {!loading && active.length === 0 && upcoming.length === 0 && (
        <div className="rounded-xl border border-border-subtle bg-bg-card p-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold/20 bg-gold/10">
            <svg className="h-7 w-7 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary">
            No Active Giveaways
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Check back soon — new giveaways are posted regularly.
          </p>
          <a
            href="/giveaway/history"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-light"
          >
            View past winners
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      )}

      {!loading && (
        <>
          {/* Featured giveaway */}
          {featured && (
            <section className="mb-12">
              <GiveawayCard giveaway={featured} featured />
            </section>
          )}

          {/* Active giveaways grid */}
          {standard.length > 0 && (
            <section className="mb-16">
              <h2 className="mb-6 text-lg font-semibold text-text-primary">
                Active Giveaways
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {standard.map((g) => (
                  <GiveawayCard key={g.id} giveaway={g} />
                ))}
              </div>
            </section>
          )}

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <section>
              <h2 className="mb-6 text-lg font-semibold text-text-primary">
                Coming Soon
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((g) => (
                  <GiveawayCard key={g.id} giveaway={g} />
                ))}
              </div>
            </section>
          )}

          {/* Link to history */}
          {(active.length > 0 || upcoming.length > 0) && (
            <div className="mt-12 text-center">
              <a
                href="/giveaway/history"
                className="inline-flex items-center gap-2 rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
              >
                View Past Winners
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}
