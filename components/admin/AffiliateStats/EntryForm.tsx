"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Casino } from "@/data/casinos";
import type { StatEntry } from "@/data/affiliate-stats";
import { fmtInt, fmtRelative } from "./format";

interface Props {
  casinos: Casino[];
  initialCasinoId: string | null;
}

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "ok"; at: number }
  | { kind: "err"; msg: string };

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function EntryForm({ casinos, initialCasinoId }: Props) {
  const router = useRouter();
  const sortedCasinos = useMemo(
    () =>
      [...casinos]
        .filter((c) => c.active)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [casinos],
  );

  const [casinoId, setCasinoId] = useState<string>(
    initialCasinoId && sortedCasinos.some((c) => c.id === initialCasinoId)
      ? initialCasinoId
      : sortedCasinos[0]?.id ?? "",
  );
  const [periodStart, setPeriodStart] = useState<string>(todayIso());
  const [periodEnd, setPeriodEnd] = useState<string>(todayIso());
  const [clicks, setClicks] = useState<string>("");
  const [signups, setSignups] = useState<string>("");
  const [ftds, setFtds] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const [recent, setRecent] = useState<StatEntry[]>([]);
  const [recentLoading, setRecentLoading] = useState<boolean>(false);

  async function loadRecent(id: string) {
    if (!id) {
      setRecent([]);
      return;
    }
    setRecentLoading(true);
    try {
      const res = await fetch(
        `/api/affiliate-stats?casino_id=${encodeURIComponent(id)}`,
      );
      if (res.ok) {
        const data = (await res.json()) as { entries: StatEntry[] };
        setRecent(data.entries.slice(0, 8));
      } else {
        setRecent([]);
      }
    } catch {
      setRecent([]);
    } finally {
      setRecentLoading(false);
    }
  }

  useEffect(() => {
    void loadRecent(casinoId);
  }, [casinoId]);

  const lastAt =
    recent.length > 0 ? recent[0].logged_at : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!casinoId) {
      setStatus({ kind: "err", msg: "Select a casino first." });
      return;
    }
    const clicksN = Number(clicks);
    const signupsN = Number(signups);
    const ftdsN = Number(ftds);
    if (!Number.isFinite(clicksN) || clicksN < 0) {
      setStatus({ kind: "err", msg: "Clicks must be a non-negative number." });
      return;
    }
    if (!Number.isFinite(signupsN) || signupsN < 0) {
      setStatus({ kind: "err", msg: "Signups must be a non-negative number." });
      return;
    }
    if (!Number.isFinite(ftdsN) || ftdsN < 0) {
      setStatus({ kind: "err", msg: "FTDs must be a non-negative number." });
      return;
    }
    if (signupsN > clicksN) {
      setStatus({ kind: "err", msg: "Signups can't exceed clicks." });
      return;
    }
    if (ftdsN > signupsN) {
      setStatus({ kind: "err", msg: "FTDs can't exceed signups." });
      return;
    }

    setStatus({ kind: "saving" });
    try {
      const res = await fetch("/api/affiliate-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          casino_id: casinoId,
          period_start: periodStart,
          period_end: periodEnd,
          clicks: clicksN,
          signups: signupsN,
          ftds: ftdsN,
          note: note || undefined,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus({
          kind: "err",
          msg: data.error ?? `save failed (${res.status})`,
        });
        return;
      }
      setStatus({ kind: "ok", at: Date.now() });
      setClicks("");
      setSignups("");
      setFtds("");
      setNote("");
      await loadRecent(casinoId);
      router.refresh();
    } catch (e) {
      setStatus({
        kind: "err",
        msg: e instanceof Error ? e.message : "unknown error",
      });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this entry? This can't be undone.")) return;
    const res = await fetch("/api/affiliate-stats", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      await loadRecent(casinoId);
      router.refresh();
    } else {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus({
        kind: "err",
        msg: data.error ?? `delete failed (${res.status})`,
      });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 lg:col-span-3"
      >
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Casino
          </label>
          <select
            value={casinoId}
            onChange={(e) => setCasinoId(e.target.value)}
            className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
          >
            {sortedCasinos.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {lastAt && (
            <p className="mt-1 text-xs text-text-muted">
              Last entry {fmtRelative(lastAt)}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
              Period start
            </label>
            <input
              type="date"
              value={periodStart}
              onChange={(e) => {
                setPeriodStart(e.target.value);
                if (e.target.value > periodEnd) setPeriodEnd(e.target.value);
              }}
              className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
              Period end
            </label>
            <input
              type="date"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              min={periodStart}
              className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
              Clicks
            </label>
            <input
              type="number"
              min={0}
              value={clicks}
              onChange={(e) => setClicks(e.target.value)}
              placeholder="0"
              className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
              Signups
            </label>
            <input
              type="number"
              min={0}
              value={signups}
              onChange={(e) => setSignups(e.target.value)}
              placeholder="0"
              className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
              FTDs
            </label>
            <input
              type="number"
              min={0}
              value={ftds}
              onChange={(e) => setFtds(e.target.value)}
              placeholder="0"
              className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-muted">
            Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. imported from Celsius dashboard 2026-12-13"
            className="w-full rounded border border-border-subtle bg-bg-secondary px-3 py-2 text-sm"
            maxLength={200}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status.kind === "saving"}
            className="rounded-[var(--radius-button)] bg-gold px-5 py-2 text-sm font-semibold text-black hover:bg-gold-light disabled:opacity-60"
          >
            {status.kind === "saving" ? "Saving…" : "Save entry"}
          </button>
          {status.kind === "ok" && (
            <span className="text-xs text-green-400">Saved ✓</span>
          )}
          {status.kind === "err" && (
            <span className="text-xs text-red-300">{status.msg}</span>
          )}
        </div>
      </form>

      <aside className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 lg:col-span-2">
        <h3 className="mb-3 text-sm font-semibold">
          Recent entries · {sortedCasinos.find((c) => c.id === casinoId)?.name ?? "—"}
        </h3>
        {recentLoading ? (
          <p className="text-xs text-text-muted">Loading…</p>
        ) : recent.length === 0 ? (
          <p className="text-xs text-text-muted">
            No entries yet for this brand.
          </p>
        ) : (
          <ul className="space-y-2 text-xs">
            {recent.map((e) => (
              <li
                key={e.id}
                className="flex items-start justify-between gap-3 border-b border-border-subtle/40 pb-2 last:border-b-0 last:pb-0"
              >
                <div>
                  <div className="font-mono">
                    {e.period_start}
                    {e.period_start !== e.period_end && ` → ${e.period_end}`}
                  </div>
                  <div className="text-text-muted">
                    {fmtInt(e.clicks)} clicks · {fmtInt(e.signups)} signups ·{" "}
                    <span className="text-gold">{fmtInt(e.ftds)} FTDs</span>
                    {e.mock && (
                      <span className="ml-1 rounded bg-yellow-500/20 px-1 text-[9px] uppercase text-yellow-200">
                        mock
                      </span>
                    )}
                  </div>
                  {e.note && (
                    <div className="mt-0.5 italic text-text-muted">{e.note}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(e.id)}
                  className="text-xs text-red-300 hover:underline"
                  aria-label="Delete entry"
                >
                  del
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
