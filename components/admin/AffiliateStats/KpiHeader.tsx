import type { BrandSummary, DashboardKpis } from "@/data/affiliate-stats";
import { fmtEur, fmtInt, fmtRelative } from "./format";

interface Props {
  kpis: DashboardKpis;
  summaries: BrandSummary[];
}

export function KpiHeader({ kpis, summaries }: Props) {
  const best = summaries.find((s) => s.casino_id === kpis.best_brand_id) ?? null;
  const worst =
    summaries.find((s) => s.casino_id === kpis.worst_brand_id) ?? null;

  const cards = [
    {
      label: "Clicks (30d)",
      value: fmtInt(kpis.total_clicks_30d),
      sub: `${kpis.brands_reporting}/${kpis.brands_tracked} brands reporting`,
    },
    {
      label: "FTDs (30d)",
      value: fmtInt(kpis.total_ftds_30d),
      sub: "first-time depositors",
    },
    {
      label: "Revenue MTD",
      value: fmtEur(kpis.revenue_mtd_eur),
      sub: "est. FTDs × CPA",
    },
    {
      label: "Last update",
      value: fmtRelative(kpis.last_updated_at),
      sub: kpis.last_updated_at
        ? new Date(kpis.last_updated_at).toISOString().replace("T", " ").slice(0, 16)
        : "no entries yet",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 card-glow"
          >
            <p className="text-xs uppercase tracking-wider text-text-muted">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold">{card.value}</p>
            <p className="mt-1 text-xs text-text-muted">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 card-glow">
          <p className="text-xs uppercase tracking-wider text-text-muted">
            Best (30d revenue)
          </p>
          {best ? (
            <>
              <p className="mt-2 text-lg font-bold">
                {best.name}{" "}
                <span className="ml-1 text-xs font-normal text-text-muted">
                  {best.position_label}
                </span>
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {fmtInt(best.windows.d30.ftds)} FTDs · {fmtEur(best.windows.d30.revenue_eur)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-text-muted">no data yet</p>
          )}
        </div>

        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 card-glow">
          <p className="text-xs uppercase tracking-wider text-text-muted">
            Worst (30d revenue)
          </p>
          {worst ? (
            <>
              <p className="mt-2 text-lg font-bold">
                {worst.name}{" "}
                <span className="ml-1 text-xs font-normal text-text-muted">
                  {worst.position_label}
                </span>
              </p>
              <p className="mt-1 text-xs text-text-muted">
                {fmtInt(worst.windows.d30.ftds)} FTDs · {fmtEur(worst.windows.d30.revenue_eur)}
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-text-muted">no data yet</p>
          )}
        </div>
      </div>

      {kpis.any_mock && (
        <div className="rounded-[var(--radius-card)] border border-yellow-500/40 bg-yellow-500/10 p-3 text-xs text-yellow-200">
          <strong>MOCK data present.</strong> Some or all numbers below are seed
          values for demo purposes — delete mock entries from the data file
          before shipping real reports. Real entries never have{" "}
          <code>mock: true</code>.
        </div>
      )}
    </div>
  );
}
