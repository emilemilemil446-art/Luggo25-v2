import Link from "next/link";
import { CountdownTimer } from "./CountdownTimer";
import type { GiveawayWithMeta } from "@/lib/giveaway/types";

interface GiveawayCardProps {
  giveaway: GiveawayWithMeta;
  featured?: boolean;
}

export function GiveawayCard({ giveaway, featured = false }: GiveawayCardProps) {
  const isEnded = giveaway.status === "completed" || new Date(giveaway.ends_at) < new Date();

  if (featured) {
    return (
      <Link
        href={`/giveaway/${giveaway.slug}`}
        className="group relative col-span-full overflow-hidden rounded-xl border border-border-subtle bg-bg-card transition-all duration-300 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(197,164,109,0.12)]"
      >
        {/* Spotlight glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(197,164,109,0.08),transparent_60%)]" />

        <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8">
          {/* Prize image */}
          <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-bg-secondary md:aspect-square md:w-64">
            {giveaway.prize_image_url ? (
              <img
                src={giveaway.prize_image_url}
                alt={giveaway.prize_description}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <svg className="h-16 w-16 text-gold/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>
              </div>
            )}
            {/* Featured badge */}
            <div className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-bg-primary">
              Featured
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col gap-4">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <TypeBadge type={giveaway.type} />
                {giveaway.prize_value && (
                  <span className="text-sm font-semibold text-gold">
                    ${giveaway.prize_value.toLocaleString()} Value
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-bold text-text-primary transition-colors group-hover:text-gold md:text-3xl">
                {giveaway.title}
              </h2>
              {giveaway.description && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                  {giveaway.description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {!isEnded && <CountdownTimer endsAt={giveaway.ends_at} />}
              {isEnded && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-text-dim/30 bg-text-dim/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-dim">
                  Ended
                </span>
              )}
            </div>

            <div className="flex items-center gap-6">
              {/* Participants */}
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <svg className="h-4 w-4 text-text-dim" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
                <span className="font-medium">{giveaway.entry_count}</span> entries
              </div>

              {/* Sponsor */}
              {giveaway.sponsor_name && (
                <div className="flex items-center gap-2 text-sm text-text-dim">
                  {giveaway.sponsor_logo_url ? (
                    <img
                      src={giveaway.sponsor_logo_url}
                      alt={giveaway.sponsor_name}
                      className="h-5 w-5 rounded object-contain"
                    />
                  ) : (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  )}
                  <span>by {giveaway.sponsor_name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Standard card
  return (
    <Link
      href={`/giveaway/${giveaway.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-bg-card transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_20px_rgba(197,164,109,0.08)] ${
        isEnded ? "opacity-60" : ""
      }`}
    >
      {/* Top glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,164,109,0.04),transparent_60%)]" />

      {/* Prize image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
        {giveaway.prize_image_url ? (
          <img
            src={giveaway.prize_image_url}
            alt={giveaway.prize_description}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg className="h-12 w-12 text-gold/20" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          </div>
        )}

        {/* Type badge */}
        <div className="absolute left-3 top-3">
          <TypeBadge type={giveaway.type} />
        </div>

        {/* Ended overlay */}
        {isEnded && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-primary/60">
            <span className="rounded-full border border-text-dim/40 bg-bg-primary/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-text-dim">
              Ended
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-bold leading-tight text-text-primary transition-colors group-hover:text-gold">
          {giveaway.title}
        </h3>

        <p className="line-clamp-1 text-sm text-text-secondary">
          {giveaway.prize_description}
        </p>

        {!isEnded && <CountdownTimer endsAt={giveaway.ends_at} />}

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-border-subtle">
          <div className="flex items-center gap-1.5 text-sm text-text-dim">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
            <span>{giveaway.entry_count} entries</span>
          </div>

          {giveaway.sponsor_name && (
            <div className="flex items-center gap-1.5">
              {giveaway.sponsor_logo_url && (
                <img src={giveaway.sponsor_logo_url} alt="" className="h-4 w-4 rounded object-contain" />
              )}
              <span className="text-xs text-text-dim">{giveaway.sponsor_name}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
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
