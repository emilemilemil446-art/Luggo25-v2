import type {
  BrandSummary,
  DailyBrandPoint,
} from "@/data/affiliate-stats";
import { fmtEur, fmtInt } from "./format";

/* Color palette — deterministic by index. Kept warm/gold-forward to match
 * the admin theme. */
const PALETTE = [
  "#C5A46D",
  "#4FA3FF",
  "#E36A6A",
  "#7BD389",
  "#B88BE3",
  "#F2B84B",
  "#5EC7C0",
  "#F0795B",
  "#9BB54A",
  "#C77DFF",
];

function colorFor(idx: number): string {
  return PALETTE[idx % PALETTE.length];
}

/* ---------- Line chart — FTDs/day, top-5 brands stacked ---------- */

interface LineChartProps {
  points: DailyBrandPoint[];
  summaries: BrandSummary[];
}

export function FtdLineChart({ points, summaries }: LineChartProps) {
  // top 5 brands by 30d FTDs
  const top5 = [...summaries]
    .filter((s) => s.windows.d30.ftds > 0)
    .sort((a, b) => b.windows.d30.ftds - a.windows.d30.ftds)
    .slice(0, 5);

  if (top5.length === 0 || points.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
        <h3 className="mb-2 text-sm font-semibold">FTDs per day — top 5 (30d)</h3>
        <p className="text-xs text-text-muted">
          No data yet. Log stats via the entry form to populate this chart.
        </p>
      </div>
    );
  }

  const topIds = new Set(top5.map((b) => b.casino_id));
  const dateKeys = Array.from(new Set(points.map((p) => p.date))).sort();

  // date -> casino -> total (daily entries can be > 1 per casino)
  const bucket = new Map<string, Map<string, number>>();
  for (const d of dateKeys) bucket.set(d, new Map());
  for (const p of points) {
    if (!topIds.has(p.casino_id)) continue;
    const m = bucket.get(p.date)!;
    m.set(p.casino_id, (m.get(p.casino_id) ?? 0) + p.ftds);
  }

  // one series per top brand
  const series = top5.map((b, i) => {
    const values = dateKeys.map((d) => bucket.get(d)!.get(b.casino_id) ?? 0);
    return { id: b.casino_id, name: b.name, color: colorFor(i), values };
  });

  const maxY = Math.max(
    1,
    ...series.flatMap((s) => s.values),
  );

  const W = 720;
  const H = 240;
  const padL = 36;
  const padR = 12;
  const padT = 12;
  const padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const xFor = (i: number): number =>
    dateKeys.length <= 1
      ? padL + innerW / 2
      : padL + (i / (dateKeys.length - 1)) * innerW;
  const yFor = (v: number): number => padT + innerH - (v / maxY) * innerH;

  // y-axis ticks (4)
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(maxY * t));
  const uniqueTicks = Array.from(new Set(ticks));

  return (
    <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">FTDs per day — top 5 (30d)</h3>
        <div className="flex flex-wrap gap-3 text-xs">
          {series.map((s) => (
            <span key={s.id} className="inline-flex items-center gap-1 text-text-secondary">
              <span
                className="inline-block h-2 w-3 rounded"
                style={{ background: s.color }}
              />
              {s.name}
            </span>
          ))}
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        aria-label="FTDs per day line chart"
      >
        {/* grid */}
        {uniqueTicks.map((t) => (
          <g key={t}>
            <line
              x1={padL}
              x2={W - padR}
              y1={yFor(t)}
              y2={yFor(t)}
              stroke="rgba(197,164,109,0.08)"
            />
            <text
              x={padL - 6}
              y={yFor(t) + 3}
              fontSize="10"
              textAnchor="end"
              fill="#7A7872"
            >
              {t}
            </text>
          </g>
        ))}
        {/* x labels — every ~5th */}
        {dateKeys.map((d, i) => {
          if (i % Math.max(1, Math.floor(dateKeys.length / 6)) !== 0) return null;
          return (
            <text
              key={d}
              x={xFor(i)}
              y={H - 10}
              fontSize="9"
              textAnchor="middle"
              fill="#7A7872"
            >
              {d.slice(5)}
            </text>
          );
        })}
        {/* series lines */}
        {series.map((s) => {
          const path = s.values
            .map((v, i) => `${i === 0 ? "M" : "L"} ${xFor(i)} ${yFor(v)}`)
            .join(" ");
          return (
            <path
              key={s.id}
              d={path}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- Bar chart — FTDs this month per brand ---------- */

interface BarChartProps {
  summaries: BrandSummary[];
}

export function FtdBarChart({ summaries }: BarChartProps) {
  const data = summaries
    .filter((s) => s.windows.d30.ftds > 0)
    .map((s, i) => ({
      id: s.casino_id,
      name: s.name,
      ftds: s.windows.d30.ftds,
      revenue: s.windows.d30.revenue_eur,
      color: colorFor(i),
    }));

  if (data.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
        <h3 className="mb-2 text-sm font-semibold">FTDs this month per brand</h3>
        <p className="text-xs text-text-muted">No data yet.</p>
      </div>
    );
  }

  const maxFtds = Math.max(...data.map((d) => d.ftds));

  return (
    <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
      <h3 className="mb-3 text-sm font-semibold">FTDs (30d) per brand</h3>
      <div className="space-y-2">
        {data.map((d) => (
          <div key={d.id} className="flex items-center gap-3 text-xs">
            <div className="w-28 shrink-0 truncate text-text-secondary">
              {d.name}
            </div>
            <div className="relative flex-1">
              <div className="h-5 overflow-hidden rounded bg-bg-secondary">
                <div
                  className="h-full"
                  style={{
                    width: `${(d.ftds / maxFtds) * 100}%`,
                    background: d.color,
                  }}
                />
              </div>
            </div>
            <div className="w-16 shrink-0 text-right font-mono">
              {fmtInt(d.ftds)}
            </div>
            <div className="w-20 shrink-0 text-right font-mono text-gold">
              {fmtEur(d.revenue)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pie / donut chart — traffic share (clicks) ---------- */

interface PieChartProps {
  summaries: BrandSummary[];
}

export function TrafficSharePie({ summaries }: PieChartProps) {
  const data = summaries
    .filter((s) => s.windows.d30.clicks > 0)
    .map((s, i) => ({
      id: s.casino_id,
      name: s.name,
      clicks: s.windows.d30.clicks,
      color: colorFor(i),
    }));

  if (data.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
        <h3 className="mb-2 text-sm font-semibold">Traffic share (30d)</h3>
        <p className="text-xs text-text-muted">No data yet.</p>
      </div>
    );
  }

  const total = data.reduce((acc, d) => acc + d.clicks, 0);

  // donut: cx, cy, inner/outer radius
  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 80;
  const rInner = 48;

  let acc = 0;
  const arcs = data.map((d) => {
    const frac = d.clicks / total;
    const startA = acc * 2 * Math.PI - Math.PI / 2;
    acc += frac;
    const endA = acc * 2 * Math.PI - Math.PI / 2;
    return { ...d, frac, startA, endA };
  });

  function arcPath(startA: number, endA: number): string {
    const large = endA - startA > Math.PI ? 1 : 0;
    const p0 = [cx + rOuter * Math.cos(startA), cy + rOuter * Math.sin(startA)];
    const p1 = [cx + rOuter * Math.cos(endA), cy + rOuter * Math.sin(endA)];
    const p2 = [cx + rInner * Math.cos(endA), cy + rInner * Math.sin(endA)];
    const p3 = [cx + rInner * Math.cos(startA), cy + rInner * Math.sin(startA)];
    return [
      `M ${p0[0]} ${p0[1]}`,
      `A ${rOuter} ${rOuter} 0 ${large} 1 ${p1[0]} ${p1[1]}`,
      `L ${p2[0]} ${p2[1]}`,
      `A ${rInner} ${rInner} 0 ${large} 0 ${p3[0]} ${p3[1]}`,
      "Z",
    ].join(" ");
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
      <h3 className="mb-3 text-sm font-semibold">Traffic share — clicks (30d)</h3>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-40 w-40 shrink-0"
          aria-label="Traffic share donut chart"
        >
          {arcs.map((a) => (
            <path key={a.id} d={arcPath(a.startA, a.endA)} fill={a.color} />
          ))}
          <text
            x={cx}
            y={cy - 2}
            textAnchor="middle"
            fontSize="12"
            fill="#B5B1A9"
          >
            total
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#F5F1E9"
          >
            {fmtInt(total)}
          </text>
        </svg>
        <ul className="grid flex-1 grid-cols-1 gap-x-4 gap-y-1 text-xs sm:grid-cols-2">
          {arcs.map((a) => (
            <li key={a.id} className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-3 rounded"
                style={{ background: a.color }}
              />
              <span className="flex-1 truncate text-text-secondary">
                {a.name}
              </span>
              <span className="font-mono">{(a.frac * 100).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
