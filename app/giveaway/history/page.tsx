"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { WinnerDisplay } from "@/components/giveaway/WinnerDisplay";
import type { GiveawayHistoryItem } from "@/lib/giveaway/types";

export default function GiveawayHistoryPage() {
  const [history, setHistory] = useState<GiveawayHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/giveaway/history")
      .then((r) => r.json())
      .then((data) => setHistory(data.giveaways || []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-text-dim">
        <Link href="/giveaway" className="transition-colors hover:text-gold">
          Giveaways
        </Link>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="text-text-secondary">History</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          Past Giveaways
        </h1>
        <p className="mt-3 text-base text-text-secondary">
          See who won and what prizes were up for grabs.
        </p>
      </div>

      {loading && (
        <div className="flex flex-col items-center gap-4 py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
          <p className="text-sm text-text-dim">Loading history...</p>
        </div>
      )}

      {!loading && history.length === 0 && (
        <div className="rounded-xl border border-border-subtle bg-bg-card p-12 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold/20 bg-gold/10">
            <svg className="h-7 w-7 text-gold/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary">
            No Past Giveaways Yet
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Completed giveaways and their winners will appear here.
          </p>
        </div>
      )}

      {!loading && history.length > 0 && (
        <div className="space-y-6">
          {history.map((g) => (
            <div
              key={g.id}
              className="group rounded-xl border border-border-subtle bg-bg-card transition-all hover:border-gold/20"
            >
              <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center">
                {/* Prize image thumbnail */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-bg-secondary md:h-28 md:w-28">
                  {g.prize_image_url ? (
                    <img
                      src={g.prize_image_url}
                      alt={g.prize_description}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <svg className="h-10 w-10 text-gold/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full border border-text-dim/30 bg-text-dim/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-text-dim">
                      {g.type}
                    </span>
                    {g.prize_value && (
                      <span className="text-xs font-semibold text-gold/70">
                        ${g.prize_value.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {g.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {g.prize_description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-text-dim">
                    <span>
                      {g.total_entries} {g.total_entries === 1 ? "entry" : "entries"}
                    </span>
                    {g.drawn_at && (
                      <span>
                        Drawn{" "}
                        {new Date(g.drawn_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </div>
                </div>

                {/* Winner */}
                <div className="shrink-0 md:w-56">
                  {g.winner_user_id ? (
                    <WinnerDisplay
                      username={g.winner_user_id}
                      prize={g.prize_description}
                      drawnAt={g.winner_drawn_at || undefined}
                    />
                  ) : (
                    <div className="rounded-lg border border-text-dim/20 bg-bg-secondary px-4 py-3 text-center text-xs text-text-dim">
                      No winner announced
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
