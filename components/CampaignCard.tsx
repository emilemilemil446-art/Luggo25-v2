import Link from "next/link";
import type { Campaign } from "@/data/campaigns";

/* ------------------------------------------------------------------ */
/*  Status Badge                                                       */
/* ------------------------------------------------------------------ */

function StatusBadge({ status }: { status: Campaign["status"] }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-0.5 text-xs font-semibold text-red-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
        </span>
        LIVE
      </span>
    );
  }

  if (status === "upcoming") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-2.5 py-0.5 text-xs font-semibold text-gold">
        UPCOMING
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-text-dim/30 bg-text-dim/10 px-2.5 py-0.5 text-xs font-semibold text-text-dim opacity-50">
      ENDED
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Featured Card (8-col span on desktop)                              */
/* ------------------------------------------------------------------ */

function FeaturedCard({ campaign }: { campaign: Campaign }) {
  const isEnded = campaign.status === "ended";

  return (
    <div
      className={`group relative col-span-full overflow-hidden rounded-xl border border-border-subtle bg-bg-card transition-all duration-300 hover:border-border-gold hover:shadow-[0_0_30px_rgba(197,164,109,0.10)] lg:col-span-4 ${
        isEnded ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      {/* Subtle radial glow behind card content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,164,109,0.06),transparent_70%)]" />

      <div className="relative p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <StatusBadge status={campaign.status} />
          {typeof campaign.metadata?.platform === "string" && (
            <span className="text-xs font-medium tracking-wider text-text-dim uppercase">
              {campaign.metadata.platform}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display text-xl font-bold tracking-tight sm:text-2xl">
          {campaign.name}
        </h3>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-text-secondary">
          {campaign.description}
        </p>

        {typeof campaign.metadata?.prize_pool === "string" && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-bg-secondary px-3 py-1.5">
            <svg
              className="h-4 w-4 text-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m5.25-6.624V2.721"
              />
            </svg>
            <span className="text-xs font-medium text-text-secondary">
              {campaign.metadata.prize_pool}
            </span>
          </div>
        )}

        <div className="mt-6">
          <Link
            href={campaign.cta_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-all hover:shadow-[0_0_20px_rgba(197,164,109,0.25)] active:scale-[0.98]"
          >
            {campaign.cta_text}
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Standard Card (4-col span on desktop)                              */
/* ------------------------------------------------------------------ */

function StandardCard({ campaign }: { campaign: Campaign }) {
  const isEnded = campaign.status === "ended";

  return (
    <div
      className={`group relative col-span-full overflow-hidden rounded-xl border border-border-subtle bg-bg-card transition-all duration-300 hover:border-border-gold hover:shadow-[0_0_30px_rgba(197,164,109,0.10)] sm:col-span-1 lg:col-span-4 ${
        isEnded ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between">
          <StatusBadge status={campaign.status} />
        </div>

        <h3 className="mt-4 font-display text-lg font-bold tracking-tight">
          {campaign.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
          {campaign.description}
        </p>

        <div className="mt-5">
          <Link
            href={campaign.cta_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-lg border border-border-gold py-2.5 text-sm font-semibold text-gold transition-all group-hover:bg-gold group-hover:text-bg-primary"
          >
            {campaign.cta_text}
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Compact Card (3 across on desktop)                                 */
/* ------------------------------------------------------------------ */

function CompactCard({ campaign }: { campaign: Campaign }) {
  const isEnded = campaign.status === "ended";

  return (
    <div
      className={`group relative col-span-full overflow-hidden rounded-lg border border-border-subtle bg-bg-card transition-all duration-300 hover:border-border-gold hover:shadow-[0_0_20px_rgba(197,164,109,0.08)] sm:col-span-1 lg:col-span-4 ${
        isEnded ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      <div className="flex items-center gap-4 p-4">
        <div className="shrink-0">
          <StatusBadge status={campaign.status} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold">{campaign.name}</h3>
        </div>
        <Link
          href={campaign.cta_url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-md border border-border-gold px-3 py-1.5 text-xs font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary"
        >
          {campaign.cta_text}
        </Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Exported dispatcher                                                */
/* ------------------------------------------------------------------ */

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  switch (campaign.tier) {
    case "featured":
      return <FeaturedCard campaign={campaign} />;
    case "standard":
      return <StandardCard campaign={campaign} />;
    case "compact":
      return <CompactCard campaign={campaign} />;
    default:
      return <StandardCard campaign={campaign} />;
  }
}
