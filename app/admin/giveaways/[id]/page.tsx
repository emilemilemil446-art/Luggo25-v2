"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import type {
  Giveaway,
  GiveawayType,
  GiveawayStatus,
  ParticipantRow,
  GiveawayAuditLog,
} from "@/lib/giveaway/types";

export default function AdminGiveawayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [giveaway, setGiveaway] = useState<Giveaway | null>(null);
  const [participants, setParticipants] = useState<ParticipantRow[]>([]);
  const [auditLog, setAuditLog] = useState<GiveawayAuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [drawingWinner, setDrawingWinner] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"edit" | "participants" | "audit">("edit");

  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    prize_description: "",
    prize_value: "",
    prize_image_url: "",
    type: "weekly" as GiveawayType,
    starts_at: "",
    ends_at: "",
    max_entries_per_user: "1",
    sponsor_name: "",
    sponsor_logo_url: "",
    sponsor_link: "",
    status: "draft" as GiveawayStatus,
  });

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        // Load giveaway
        const gRes = await fetch(`/api/giveaway/${id}?admin=true`);
        const gData = await gRes.json();
        const g = gData.giveaway as Giveaway;
        if (g) {
          setGiveaway(g);
          setForm({
            title: g.title,
            slug: g.slug,
            description: g.description || "",
            prize_description: g.prize_description,
            prize_value: g.prize_value?.toString() || "",
            prize_image_url: g.prize_image_url || "",
            type: g.type,
            starts_at: toLocalDatetime(g.starts_at),
            ends_at: toLocalDatetime(g.ends_at),
            max_entries_per_user: g.max_entries_per_user.toString(),
            sponsor_name: g.sponsor_name || "",
            sponsor_logo_url: g.sponsor_logo_url || "",
            sponsor_link: g.sponsor_link || "",
            status: g.status,
          });
        }

        // Load participants
        const pRes = await fetch(`/api/giveaway/${id}/participants`);
        if (pRes.ok) {
          const pData = await pRes.json();
          setParticipants(pData.participants || []);
        }

        // Load audit log
        const aRes = await fetch(`/api/giveaway/${id}/audit`);
        if (aRes.ok) {
          const aData = await aRes.json();
          setAuditLog(aData.log || []);
        }
      } catch {
        setError("Failed to load giveaway");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);

    const body = {
      id,
      title: form.title,
      slug: form.slug,
      description: form.description || undefined,
      prize_description: form.prize_description,
      prize_value: form.prize_value ? Number(form.prize_value) : undefined,
      prize_image_url: form.prize_image_url || undefined,
      type: form.type,
      starts_at: new Date(form.starts_at).toISOString(),
      ends_at: new Date(form.ends_at).toISOString(),
      max_entries_per_user: Number(form.max_entries_per_user) || 1,
      sponsor_name: form.sponsor_name || undefined,
      sponsor_logo_url: form.sponsor_logo_url || undefined,
      sponsor_link: form.sponsor_link || undefined,
      status: form.status,
    };

    try {
      const res = await fetch(`/api/giveaway/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setSuccess("Giveaway updated");
        setTimeout(() => setSuccess(null), 3000);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to update");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  async function handleDraw() {
    if (!confirm("Draw a winner? This action is final.")) return;
    setDrawingWinner(true);
    setError(null);
    try {
      const res = await fetch(`/api/giveaway/${id}/draw`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setSuccess(`Winner drawn: ${data.winner?.user_id || "drawn"}`);
        setForm((prev) => ({ ...prev, status: "completed" }));
      } else {
        setError(data.error || "Failed to draw winner");
      }
    } catch {
      setError("Draw failed");
    } finally {
      setDrawingWinner(false);
    }
  }

  function handleExportCSV() {
    const header = "entry_id,user_id,entry_source,entry_count,notes,created_at";
    const rows = participants.map((p) =>
      [
        p.entry_id,
        p.user_id,
        p.entry_source,
        p.entry_count,
        `"${(p.notes || "").replace(/"/g, '""')}"`,
        p.created_at,
      ].join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `giveaway-${form.slug}-entries.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
      </div>
    );
  }

  if (!giveaway) {
    return (
      <div className="py-20 text-center">
        <p className="text-text-secondary">Giveaway not found</p>
      </div>
    );
  }

  const tabs = [
    { key: "edit" as const, label: "Edit" },
    {
      key: "participants" as const,
      label: `Participants (${participants.length})`,
    },
    { key: "audit" as const, label: "Audit Log" },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-text-dim">
        <Link href="/admin/giveaways" className="transition-colors hover:text-gold">
          Giveaways
        </Link>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="text-text-secondary">{giveaway.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-text-primary">{giveaway.title}</h1>
        <div className="flex items-center gap-3">
          {form.status === "active" && (
            <button
              type="button"
              onClick={handleDraw}
              disabled={drawingWinner}
              className="inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-gold px-5 py-2.5 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light disabled:opacity-60"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m5.25-6.624V2.721" />
              </svg>
              {drawingWinner ? "Drawing..." : "Draw Winner"}
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={participants.length === 0}
            className="inline-flex items-center gap-2 rounded-[var(--radius-button)] border border-border-gold px-4 py-2.5 text-sm font-medium text-gold transition-colors hover:bg-gold/10 disabled:opacity-40"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-6 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
          {success}
        </div>
      )}

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-lg border border-border-subtle bg-bg-secondary p-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-bg-card text-gold shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "edit" && (
        <form onSubmit={handleSave} className="space-y-6">
          <section className="rounded-xl border border-border-subtle bg-bg-card p-6">
            <div className="space-y-5">
              <FieldGroup label="Title">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                />
              </FieldGroup>

              <div className="grid gap-5 sm:grid-cols-2">
                <FieldGroup label="Slug">
                  <input
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
                <FieldGroup label="Status">
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </FieldGroup>
              </div>

              <FieldGroup label="Description">
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 resize-none"
                />
              </FieldGroup>

              <div className="grid gap-5 sm:grid-cols-2">
                <FieldGroup label="Type">
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="special">Special</option>
                  </select>
                </FieldGroup>
                <FieldGroup label="Max Entries Per User">
                  <input
                    name="max_entries_per_user"
                    type="number"
                    value={form.max_entries_per_user}
                    onChange={handleChange}
                    min="1"
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
              </div>

              <FieldGroup label="Prize Description">
                <input
                  name="prize_description"
                  value={form.prize_description}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                />
              </FieldGroup>

              <div className="grid gap-5 sm:grid-cols-2">
                <FieldGroup label="Prize Value ($)">
                  <input
                    name="prize_value"
                    type="number"
                    value={form.prize_value}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
                <FieldGroup label="Prize Image URL">
                  <input
                    name="prize_image_url"
                    value={form.prize_image_url}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <FieldGroup label="Starts At">
                  <input
                    name="starts_at"
                    type="datetime-local"
                    value={form.starts_at}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
                <FieldGroup label="Ends At">
                  <input
                    name="ends_at"
                    type="datetime-local"
                    value={form.ends_at}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <FieldGroup label="Sponsor Name">
                  <input
                    name="sponsor_name"
                    value={form.sponsor_name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
                <FieldGroup label="Sponsor Logo URL">
                  <input
                    name="sponsor_logo_url"
                    value={form.sponsor_logo_url}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
                <FieldGroup label="Sponsor Link">
                  <input
                    name="sponsor_link"
                    value={form.sponsor_link}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                  />
                </FieldGroup>
              </div>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-gold px-6 py-2.5 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light active:scale-[0.97] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      )}

      {activeTab === "participants" && (
        <div className="rounded-xl border border-border-subtle bg-bg-card">
          {participants.length === 0 ? (
            <div className="p-8 text-center text-sm text-text-dim">
              No participants yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border-subtle bg-bg-secondary/50">
                    <th className="px-5 py-3 font-semibold text-text-dim">User ID</th>
                    <th className="px-5 py-3 font-semibold text-text-dim">Source</th>
                    <th className="px-5 py-3 font-semibold text-text-dim">Entries</th>
                    <th className="px-5 py-3 font-semibold text-text-dim">Notes</th>
                    <th className="px-5 py-3 font-semibold text-text-dim">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {participants.map((p) => (
                    <tr key={p.entry_id} className="transition-colors hover:bg-bg-secondary/30">
                      <td className="px-5 py-3 font-mono text-xs text-text-secondary">
                        {p.user_id.slice(0, 8)}...
                      </td>
                      <td className="px-5 py-3">
                        <SourceBadge source={p.entry_source} />
                      </td>
                      <td className="px-5 py-3 text-text-primary font-medium">
                        {p.entry_count}
                      </td>
                      <td className="px-5 py-3 text-text-dim text-xs">
                        {p.notes || "-"}
                      </td>
                      <td className="px-5 py-3 text-text-dim text-xs">
                        {new Date(p.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === "audit" && (
        <div className="rounded-xl border border-border-subtle bg-bg-card">
          {auditLog.length === 0 ? (
            <div className="p-8 text-center text-sm text-text-dim">
              No audit events.
            </div>
          ) : (
            <div className="divide-y divide-border-subtle">
              {auditLog.map((log) => (
                <div key={log.id} className="flex items-start gap-4 px-5 py-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-secondary">
                    <AuditIcon action={log.action} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">
                      {formatAction(log.action)}
                    </p>
                    {Object.keys(log.details).length > 0 && (
                      <pre className="mt-1 text-xs text-text-dim overflow-x-auto">
                        {JSON.stringify(log.details, null, 2)}
                      </pre>
                    )}
                    <p className="mt-1 text-xs text-text-dim">
                      {new Date(log.created_at).toLocaleString("en-US")}
                      {" - "}
                      <span className="font-mono">{log.actor_id.slice(0, 8)}...</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FieldGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-text-secondary">
        {label}
      </span>
      {children}
    </label>
  );
}

function SourceBadge({ source }: { source: string }) {
  const styles: Record<string, string> = {
    free: "border-green-500/30 bg-green-500/10 text-green-400",
    promo_code: "border-purple-500/30 bg-purple-500/10 text-purple-400",
    campaign_activity: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    admin_manual: "border-gold/30 bg-gold/10 text-gold",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
        styles[source] || styles.free
      }`}
    >
      {source.replace(/_/g, " ")}
    </span>
  );
}

function AuditIcon({ action }: { action: string }) {
  const cls = "h-4 w-4 text-text-dim";
  switch (action) {
    case "create":
      return (
        <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
      );
    case "draw":
    case "announce":
      return (
        <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872" />
        </svg>
      );
    case "delete":
      return (
        <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
        </svg>
      );
  }
}

function formatAction(action: string): string {
  const labels: Record<string, string> = {
    create: "Giveaway created",
    edit: "Giveaway edited",
    delete: "Giveaway deleted",
    add_entry: "Entry added manually",
    remove_entry: "Entry removed",
    draw: "Winner drawn",
    announce: "Winner announced",
    admin_override: "Winner override",
  };
  return labels[action] || action;
}

function toLocalDatetime(iso: string): string {
  const d = new Date(iso);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}
