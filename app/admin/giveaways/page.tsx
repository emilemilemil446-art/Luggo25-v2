"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Giveaway, GiveawayStatus } from "@/lib/giveaway/types";

function StatusBadge({ status }: { status: GiveawayStatus }) {
  const styles: Record<GiveawayStatus, string> = {
    draft: "border-text-dim/30 bg-text-dim/10 text-text-dim",
    active: "border-green-500/40 bg-green-500/10 text-green-400",
    drawing: "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
    completed: "border-blue-500/40 bg-blue-500/10 text-blue-400",
    cancelled: "border-red-500/40 bg-red-500/10 text-red-400",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider ${styles[status]}`}
    >
      {status === "active" && (
        <span className="relative mr-1.5 flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
        </span>
      )}
      {status}
    </span>
  );
}

export default function AdminGiveawaysPage() {
  const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  function loadGiveaways() {
    setLoading(true);
    fetch("/api/giveaway?admin=true")
      .then((r) => r.json())
      .then((data) => setGiveaways(data.giveaways || []))
      .catch(() => setGiveaways([]))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadGiveaways();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this giveaway? This cannot be undone.")) return;
    setDeleting(id);
    try {
      const res = await fetch(`/api/giveaway/${id}`, { method: "DELETE" });
      if (res.ok) {
        setGiveaways((prev) => prev.filter((g) => g.id !== id));
      }
    } finally {
      setDeleting(null);
    }
  }

  async function handleDraw(id: string) {
    if (!confirm("Draw a winner for this giveaway? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/giveaway/${id}/draw`, { method: "POST" });
      if (res.ok) {
        loadGiveaways();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to draw winner");
      }
    } catch {
      alert("Failed to draw winner");
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Giveaways</h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage giveaways, draw winners, and track entries.
          </p>
        </div>
        <Link
          href="/admin/giveaways/new"
          className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] bg-gold px-5 py-2.5 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light active:scale-[0.97]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          New Giveaway
        </Link>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
        </div>
      )}

      {!loading && giveaways.length === 0 && (
        <div className="rounded-xl border border-border-subtle bg-bg-card p-12 text-center">
          <p className="text-text-secondary">No giveaways yet.</p>
          <Link
            href="/admin/giveaways/new"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light"
          >
            Create your first giveaway
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      )}

      {!loading && giveaways.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-bg-secondary/50">
                  <th className="px-5 py-3.5 font-semibold text-text-dim">Title</th>
                  <th className="px-5 py-3.5 font-semibold text-text-dim">Type</th>
                  <th className="px-5 py-3.5 font-semibold text-text-dim">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-text-dim">Ends</th>
                  <th className="px-5 py-3.5 font-semibold text-text-dim">Prize</th>
                  <th className="px-5 py-3.5 text-right font-semibold text-text-dim">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {giveaways.map((g) => (
                  <tr key={g.id} className="transition-colors hover:bg-bg-secondary/30">
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/giveaways/${g.id}`}
                        className="font-medium text-text-primary transition-colors hover:text-gold"
                      >
                        {g.title}
                      </Link>
                      <div className="mt-0.5 text-xs text-text-dim">/{g.slug}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                        {g.type}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={g.status} />
                    </td>
                    <td className="px-5 py-4 text-text-secondary">
                      {new Date(g.ends_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-text-secondary">{g.prize_description}</span>
                      {g.prize_value && (
                        <span className="ml-2 text-xs font-semibold text-gold">
                          ${g.prize_value.toLocaleString()}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/giveaways/${g.id}`}
                          className="rounded-md px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                        >
                          Edit
                        </Link>
                        {g.status === "active" && (
                          <button
                            type="button"
                            onClick={() => handleDraw(g.id)}
                            className="rounded-md bg-gold/10 px-2.5 py-1.5 text-xs font-medium text-gold transition-colors hover:bg-gold/20"
                          >
                            Draw
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(g.id)}
                          disabled={deleting === g.id}
                          className="rounded-md px-2.5 py-1.5 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-50"
                        >
                          {deleting === g.id ? "..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
