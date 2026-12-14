"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BrandSummary, StatStatus } from "@/data/affiliate-stats";
import { fmtEur, fmtInt, fmtPct, fmtRelative } from "./format";

interface Props {
  summaries: BrandSummary[];
}

const STATUSES: StatStatus[] = ["active", "paused", "hidden"];

export function BrandTable({ summaries }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function patchMeta(
    casinoId: string,
    meta: Partial<BrandSummary & { position_label: string }>,
  ) {
    setBusy(casinoId);
    setMsg(null);
    try {
      const res = await fetch("/api/affiliate-stats", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ casino_id: casinoId, meta }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setMsg(data.error ?? `save failed (${res.status})`);
      } else {
        router.refresh();
      }
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "unknown error");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-3">
      {msg && (
        <div className="rounded border border-red-500/40 bg-red-500/10 p-2 text-xs text-red-200">
          {msg}
        </div>
      )}
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-border-subtle bg-bg-card">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-bg-secondary text-left text-xs uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Position</th>
              <th className="px-4 py-3 text-right">Clicks (24h / 7d / 30d)</th>
              <th className="px-4 py-3 text-right">FTDs (24h / 7d / 30d)</th>
              <th className="px-4 py-3 text-right">C→S / S→FTD (30d)</th>
              <th className="px-4 py-3 text-right">Revenue 30d</th>
              <th className="px-4 py-3">CPA</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Last update</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {summaries.map((s) => {
              const isBusy = busy === s.casino_id;
              return (
                <tr
                  key={s.casino_id}
                  className={`border-t border-border-subtle/50 ${
                    s.status === "hidden" ? "opacity-50" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {s.logo_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={s.logo_url}
                          alt=""
                          className="h-8 w-8 rounded bg-black/40 object-contain"
                        />
                      ) : (
                        <div className="h-8 w-8 rounded bg-black/40" />
                      )}
                      <div>
                        <div className="flex items-center gap-2 font-semibold">
                          {s.name}
                          {s.priority && (
                            <span className="rounded bg-gold-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                              Priority
                            </span>
                          )}
                          {s.any_mock && (
                            <span className="rounded bg-yellow-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-200">
                              Mock
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-text-muted">{s.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-text-secondary">
                    <input
                      type="text"
                      defaultValue={s.position_label}
                      onBlur={(e) => {
                        const v = e.target.value.trim();
                        if (v !== s.position_label) {
                          patchMeta(s.casino_id, { position_label: v });
                        }
                      }}
                      className="w-32 rounded border border-border-subtle bg-bg-secondary px-2 py-1 text-xs"
                      disabled={isBusy}
                    />
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    <div>{fmtInt(s.windows.d1.clicks)}</div>
                    <div className="text-text-muted">{fmtInt(s.windows.d7.clicks)}</div>
                    <div className="text-text-muted">{fmtInt(s.windows.d30.clicks)}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    <div>{fmtInt(s.windows.d1.ftds)}</div>
                    <div className="text-text-muted">{fmtInt(s.windows.d7.ftds)}</div>
                    <div className="text-text-muted">{fmtInt(s.windows.d30.ftds)}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs">
                    <div>{fmtPct(s.windows.d30.click_to_signup)}</div>
                    <div className="text-text-muted">{fmtPct(s.windows.d30.signup_to_ftd)}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-gold">
                    {fmtEur(s.windows.d30.revenue_eur)}
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={0}
                      defaultValue={s.cpa_eur}
                      onBlur={(e) => {
                        const v = Number(e.target.value);
                        if (Number.isFinite(v) && v !== s.cpa_eur) {
                          patchMeta(s.casino_id, {
                            cpa_eur: Math.max(0, Math.round(v)),
                          } as never);
                        }
                      }}
                      className="w-20 rounded border border-border-subtle bg-bg-secondary px-2 py-1 text-xs"
                      disabled={isBusy}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={s.status}
                      onChange={(e) =>
                        patchMeta(s.casino_id, {
                          status: e.target.value as StatStatus,
                        } as never)
                      }
                      className="rounded border border-border-subtle bg-bg-secondary px-2 py-1 text-xs"
                      disabled={isBusy}
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-text-muted">
                    {s.has_any_data ? fmtRelative(s.last_entry_at) : "no data"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          patchMeta(s.casino_id, {
                            priority: !s.priority,
                          } as never)
                        }
                        className="text-xs text-gold hover:underline"
                        disabled={isBusy}
                      >
                        {s.priority ? "unpin" : "pin"}
                      </button>
                      <a
                        href={`/admin/affiliate-stats/entry?casino=${s.casino_id}`}
                        className="text-xs text-gold hover:underline"
                      >
                        log stats →
                      </a>
                    </div>
                  </td>
                </tr>
              );
            })}
            {summaries.length === 0 && (
              <tr>
                <td
                  colSpan={10}
                  className="px-4 py-10 text-center text-sm text-text-muted"
                >
                  No active casinos in <code>data/casinos.json</code>.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-text-muted">
        Edits auto-save on blur. CPA override is per-brand; blank falls back to
        the default CPA at the top of this page.
      </p>
    </div>
  );
}
