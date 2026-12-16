"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { CountdownTimer } from "@/components/giveaway/CountdownTimer";
import { EntryButton } from "@/components/giveaway/EntryButton";
import { WinnerDisplay } from "@/components/giveaway/WinnerDisplay";
import type { GiveawayWithMeta } from "@/lib/giveaway/types";

export default function GiveawayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [giveaway, setGiveaway] = useState<GiveawayWithMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/giveaway/${slug}`)
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => setGiveaway(data.giveaway))
      .catch(() => setError("Giveaway not found"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
          <p className="text-sm text-text-dim">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !giveaway) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10">
          <svg className="h-7 w-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-text-primary">Giveaway Not Found</h1>
        <p className="mt-2 text-sm text-text-secondary">
          This giveaway may have been removed or doesn&apos;t exist.
        </p>
        <Link
          href="/giveaway"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light"
        >
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Giveaways
        </Link>
      </div>
    );
  }

  const isEnded =
    giveaway.status === "completed" || new Date(giveaway.ends_at) < new Date();
  const hasEntered = (giveaway.user_entries ?? []).length > 0;
  // Simplified auth check: user_entries being present means API returned user data
  const isAuthenticated = giveaway.user_entries !== undefined;
  const hasStarted = new Date(giveaway.starts_at) <= new Date();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8 lg:py-16">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-text-dim">
        <Link href="/giveaway" className="transition-colors hover:text-gold">
          Giveaways
        </Link>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="text-text-secondary">{giveaway.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content - 2 cols */}
        <div className="lg:col-span-2 space-y-8">
          {/* Prize image */}
          <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-bg-card">
            {giveaway.prize_image_url ? (
              <img
                src={giveaway.prize_image_url}
                alt={giveaway.prize_description}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center bg-bg-secondary">
                <svg className="h-20 w-20 text-gold/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={0.75}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
              </div>
            )}
          </div>

          {/* Title + description */}
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <TypeBadge type={giveaway.type} />
              {giveaway.prize_value && (
                <span className="text-sm font-semibold text-gold">
                  ${giveaway.prize_value.toLocaleString()} Value
                </span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-text-primary md:text-4xl">
              {giveaway.title}
            </h1>
            {giveaway.description && (
              <div className="mt-4 text-base leading-relaxed text-text-secondary whitespace-pre-line">
                {giveaway.description}
              </div>
            )}
          </div>

          {/* Prize details */}
          <div className="rounded-xl border border-border-subtle bg-bg-card p-6">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-dim">
              Prize
            </h2>
            <p className="text-lg font-medium text-text-primary">
              {giveaway.prize_description}
            </p>
          </div>

          {/* Winner display */}
          {isEnded && giveaway.winner && (
            <WinnerDisplay
              username={giveaway.winner.user_id}
              prize={giveaway.prize_description}
              drawnAt={giveaway.winner.drawn_at}
            />
          )}

          {/* Entry rules */}
          {giveaway.rules && giveaway.rules.length > 0 && (
            <div className="rounded-xl border border-border-subtle bg-bg-card p-6">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-dim">
                Entry Rules
              </h2>
              <ul className="space-y-3">
                {giveaway.rules.map((rule) => (
                  <li
                    key={rule.id}
                    className="flex items-start gap-3 text-sm text-text-secondary"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-medium text-text-primary">
                        {rule.description}
                      </span>
                      {rule.extra_entries > 1 && (
                        <span className="ml-2 inline-flex rounded bg-gold/10 px-1.5 py-0.5 text-xs font-semibold text-gold">
                          +{rule.extra_entries} entries
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sidebar - 1 col */}
        <div className="space-y-6">
          {/* Entry card */}
          <div className="sticky top-20 space-y-6">
            <div className="rounded-xl border border-border-subtle bg-bg-card p-6">
              {/* Countdown */}
              <div className="mb-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-dim">
                  {isEnded ? "Ended" : hasStarted ? "Ends in" : "Starts in"}
                </p>
                {!isEnded && hasStarted && (
                  <CountdownTimer endsAt={giveaway.ends_at} />
                )}
                {!isEnded && !hasStarted && (
                  <CountdownTimer endsAt={giveaway.starts_at} />
                )}
                {isEnded && (
                  <p className="text-sm text-text-dim">
                    {new Date(giveaway.ends_at).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>

              {/* Entry button */}
              {hasStarted && (
                <EntryButton
                  slug={giveaway.slug}
                  hasEntered={hasEntered}
                  isEnded={isEnded}
                  isAuthenticated={isAuthenticated}
                  className="w-full"
                />
              )}
              {!hasStarted && !isEnded && (
                <div className="rounded-[var(--radius-button)] border border-border-gold bg-gold/5 px-6 py-3 text-center text-sm font-semibold text-gold">
                  Starting Soon
                </div>
              )}

              {/* Participant count */}
              <div className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-bg-secondary px-4 py-3">
                <svg className="h-4 w-4 text-text-dim" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
                <span className="text-sm font-medium text-text-secondary">
                  {giveaway.entry_count}{" "}
                  {giveaway.entry_count === 1 ? "entry" : "entries"}
                </span>
              </div>
            </div>

            {/* Sponsor */}
            {giveaway.sponsor_name && (
              <div className="rounded-xl border border-border-subtle bg-bg-card p-6 text-center">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-dim">
                  Sponsored by
                </p>
                {giveaway.sponsor_logo_url ? (
                  <a
                    href={giveaway.sponsor_link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <img
                      src={giveaway.sponsor_logo_url}
                      alt={giveaway.sponsor_name}
                      className="mx-auto h-10 object-contain transition-opacity hover:opacity-80"
                    />
                  </a>
                ) : (
                  <a
                    href={giveaway.sponsor_link || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-gold transition-colors hover:text-gold-light"
                  >
                    {giveaway.sponsor_name}
                  </a>
                )}
              </div>
            )}

            {/* Timeline */}
            <div className="rounded-xl border border-border-subtle bg-bg-card p-6">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-text-dim">
                Timeline
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-dim">Starts</span>
                  <span className="font-medium text-text-secondary">
                    {new Date(giveaway.starts_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Ends</span>
                  <span className="font-medium text-text-secondary">
                    {new Date(giveaway.ends_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-dim">Max entries</span>
                  <span className="font-medium text-text-secondary">
                    {giveaway.max_entries_per_user} per user
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TypeBadge({ type }: { type: string }) {
  const styles: Record<string, string> = {
    daily: "border-blue-500/40 bg-blue-500/10 text-blue-400",
    weekly: "border-purple-500/40 bg-purple-500/10 text-purple-400",
    monthly: "border-gold/40 bg-gold/10 text-gold",
    special: "border-red-500/40 bg-red-500/10 text-red-400",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${
        styles[type] || styles.special
      }`}
    >
      {type}
    </span>
  );
}
