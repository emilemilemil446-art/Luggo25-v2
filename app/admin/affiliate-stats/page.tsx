import type { Metadata } from "next";
import Link from "next/link";
import {
  buildBrandSummaries,
  buildDailyFtds,
  buildKpis,
  readCasinos,
  readStats,
} from "@/lib/affiliate-stats";
import { KpiHeader } from "@/components/admin/AffiliateStats/KpiHeader";
import { BrandTable } from "@/components/admin/AffiliateStats/BrandTable";
import {
  FtdBarChart,
  FtdLineChart,
  TrafficSharePie,
} from "@/components/admin/AffiliateStats/Charts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Affiliate Stats · Admin",
};

export default function AffiliateStatsPage() {
  const file = readStats();
  const casinos = readCasinos();
  const now = new Date();
  const summaries = buildBrandSummaries(file, casinos, now);
  const kpis = buildKpis(file, summaries, now);
  const daily = buildDailyFtds(file, 30, now);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Affiliate Stats</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Consolidated performance across every brand on luggo25.com. Clicks,
            signups, FTDs and est. revenue per window.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/affiliate-stats/entry"
            className="rounded-[var(--radius-button)] bg-gold px-4 py-2 text-sm font-semibold text-black hover:bg-gold-light"
          >
            Log stats
          </Link>
          <Link
            href="/admin"
            className="rounded-[var(--radius-button)] border border-border-subtle px-4 py-2 text-sm text-text-secondary hover:border-border-gold"
          >
            ← Back to admin
          </Link>
        </div>
      </div>

      <div className="space-y-8">
        <KpiHeader kpis={kpis} summaries={summaries} />

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <FtdLineChart points={daily} summaries={summaries} />
          </div>
          <div className="lg:col-span-2">
            <TrafficSharePie summaries={summaries} />
          </div>
        </div>

        <FtdBarChart summaries={summaries} />

        <BrandTable summaries={summaries} />

        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 text-xs text-text-muted">
          <p className="mb-1 font-semibold text-text-secondary">
            Data sourcing
          </p>
          <p>
            Stats are entered manually via the{" "}
            <Link
              href="/admin/affiliate-stats/entry"
              className="text-gold hover:underline"
            >
              entry form
            </Link>
            . Each brand has its own external affiliate dashboard; there is no
            unified API. Paste the daily / weekly numbers once per cadence and
            the dashboard computes trends, revenue estimates and best/worst
            brand. CPA per brand is editable inline in the table.
          </p>
          <p className="mt-2">
            See{" "}
            <code>docs/affiliate-stats-dashboard.md</code> for the roadmap on
            webhook / PostBack integration with programs that support it.
          </p>
        </div>
      </div>
    </div>
  );
}
