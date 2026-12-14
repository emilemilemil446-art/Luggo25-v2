import type { Metadata } from "next";
import Link from "next/link";
import { readCasinos } from "@/lib/affiliate-stats";
import { EntryForm } from "@/components/admin/AffiliateStats/EntryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Log affiliate stats · Admin",
};

interface PageProps {
  searchParams: Promise<{ casino?: string }>;
}

export default async function AffiliateStatsEntryPage({
  searchParams,
}: PageProps) {
  const casinos = readCasinos();
  const params = await searchParams;
  const initial =
    params?.casino && casinos.some((c) => c.id === params.casino)
      ? params.casino
      : null;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Log affiliate stats</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Paste today&apos;s (or this week&apos;s) numbers from each brand&apos;s
            affiliate dashboard. The main view aggregates 24h / 7d / 30d windows.
          </p>
        </div>
        <Link
          href="/admin/affiliate-stats"
          className="rounded-[var(--radius-button)] border border-border-subtle px-4 py-2 text-sm text-text-secondary hover:border-border-gold"
        >
          ← Back to dashboard
        </Link>
      </div>

      <EntryForm casinos={casinos} initialCasinoId={initial} />

      <div className="mt-8 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 text-xs text-text-muted">
        <p className="mb-1 font-semibold text-text-secondary">Tips</p>
        <ul className="list-disc space-y-1 pl-4">
          <li>
            For a single-day entry, leave period-start = period-end. Daily
            entries make the line chart smooth.
          </li>
          <li>
            For a weekly-only affiliate, enter the full week range once and
            treat clicks/signups/FTDs as the week totals.
          </li>
          <li>
            The dashboard won&apos;t double-count — windows filter by{" "}
            <code>period_end</code> inside the window.
          </li>
          <li>
            Need to fix a bad entry? Delete it from the list on the right, then
            re-log.
          </li>
        </ul>
      </div>
    </div>
  );
}
