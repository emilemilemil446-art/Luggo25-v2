"use client";

import { useState, useEffect, useCallback } from "react";
import type { Campaign, CampaignType, CardTier } from "@/data/campaigns";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function computeStatus(campaign: Campaign): Campaign["status"] {
  const now = Date.now();
  const start = new Date(campaign.start_date).getTime();
  const end = new Date(campaign.end_date).getTime();
  if (now < start) return "upcoming";
  if (now > end) return "ended";
  return "live";
}

/* ------------------------------------------------------------------ */
/*  Status Pill                                                        */
/* ------------------------------------------------------------------ */

function StatusPill({ status }: { status: Campaign["status"] }) {
  const styles = {
    live: "bg-red-500/10 text-red-400 border-red-500/30",
    upcoming: "bg-gold/10 text-gold border-gold/30",
    ended: "bg-text-dim/10 text-text-dim border-text-dim/30",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase ${styles[status]}`}
    >
      {status}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Source Badge                                                        */
/* ------------------------------------------------------------------ */

function SourceBadge({ source }: { source: "api" | "manual" }) {
  if (source === "api") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-blue-400">
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Auto API
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-400">
      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
      Manual
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Edit/Create Modal                                                  */
/* ------------------------------------------------------------------ */

interface CampaignFormData {
  name: string;
  description: string;
  type: CampaignType;
  tier: CardTier;
  start_date: string;
  end_date: string;
  cta_text: string;
  cta_url: string;
  visible_on_home: boolean;
  sort_order: number;
  metadata: Record<string, unknown>;
}

function CampaignModal({
  campaign,
  onSave,
  onClose,
}: {
  campaign: Campaign | null; // null = create new
  onSave: (data: CampaignFormData, id?: string) => Promise<void>;
  onClose: () => void;
}) {
  const isEdit = campaign !== null;

  const [form, setForm] = useState<CampaignFormData>({
    name: campaign?.name || "",
    description: campaign?.description || "",
    type: campaign?.type || "wager_race",
    tier: campaign?.tier || "standard",
    start_date: campaign?.start_date
      ? campaign.start_date.slice(0, 16)
      : "",
    end_date: campaign?.end_date
      ? campaign.end_date.slice(0, 16)
      : "",
    cta_text: campaign?.cta_text || "",
    cta_url: campaign?.cta_url || "",
    visible_on_home: campaign?.visible_on_home ?? true,
    sort_order: campaign?.sort_order ?? 10,
    metadata: campaign?.metadata || {},
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await onSave(
        {
          ...form,
          start_date: new Date(form.start_date).toISOString(),
          end_date: new Date(form.end_date).toISOString(),
        },
        campaign?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-xl border border-border-subtle bg-bg-card shadow-2xl">
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <h2 className="text-lg font-bold">
            {isEdit ? "Edit Campaign" : "Create Campaign"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-text-dim transition-colors hover:text-white"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[70vh] space-y-4 overflow-y-auto px-6 py-4">
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white placeholder-text-dim focus:border-gold focus:outline-none"
              placeholder="Campaign name"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
              rows={3}
              className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white placeholder-text-dim focus:border-gold focus:outline-none"
              placeholder="Campaign description"
            />
          </div>

          {/* Type + Tier row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                Type
              </label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value as CampaignType })
                }
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              >
                <option value="wager_race">Wager Race</option>
                <option value="bonus_hunt">Bonus Hunt</option>
                <option value="giveaway">Giveaway</option>
                <option value="monthly_competition">Monthly Competition</option>
                <option value="exclusive_casino">Exclusive Casino</option>
                <option value="special_event">Special Event</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                Tier
              </label>
              <select
                value={form.tier}
                onChange={(e) =>
                  setForm({ ...form, tier: e.target.value as CardTier })
                }
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="standard">Standard</option>
                <option value="compact">Compact</option>
              </select>
            </div>
          </div>

          {/* Start + End dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                Start Date
              </label>
              <input
                type="datetime-local"
                value={form.start_date}
                onChange={(e) =>
                  setForm({ ...form, start_date: e.target.value })
                }
                required
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                End Date
              </label>
              <input
                type="datetime-local"
                value={form.end_date}
                onChange={(e) =>
                  setForm({ ...form, end_date: e.target.value })
                }
                required
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* CTA text + URL */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                CTA Text
              </label>
              <input
                type="text"
                value={form.cta_text}
                onChange={(e) =>
                  setForm({ ...form, cta_text: e.target.value })
                }
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white placeholder-text-dim focus:border-gold focus:outline-none"
                placeholder="e.g. Enter the Race"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
                CTA URL
              </label>
              <input
                type="url"
                value={form.cta_url}
                onChange={(e) =>
                  setForm({ ...form, cta_url: e.target.value })
                }
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white placeholder-text-dim focus:border-gold focus:outline-none"
                placeholder="https://..."
              />
            </div>
          </div>

          {/* Sort order */}
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-text-dim">
              Sort Order
            </label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) =>
                setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })
              }
              min={1}
              className="w-32 rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
            />
          </div>

          {/* Visible on home */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, visible_on_home: !form.visible_on_home })
              }
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ${
                form.visible_on_home ? "bg-gold" : "bg-bg-secondary"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                  form.visible_on_home ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
            <span className="text-sm text-text-secondary">Visible on homepage</span>
          </div>
        </form>

        <div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary"
          >
            Cancel
          </button>
          <button
            onClick={(e) => {
              // Trigger the form submit
              const form = (e.target as HTMLElement)
                .closest(".rounded-xl")
                ?.querySelector("form");
              form?.requestSubmit();
            }}
            disabled={saving}
            className="rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-4 py-2 text-sm font-bold text-bg-primary transition-all hover:shadow-[0_0_20px_rgba(197,164,109,0.25)] disabled:opacity-50"
          >
            {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Campaign"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Confirm Delete Modal                                               */
/* ------------------------------------------------------------------ */

function ConfirmDeleteModal({
  campaign,
  onConfirm,
  onClose,
}: {
  campaign: Campaign;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}) {
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    await onConfirm();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-xl border border-border-subtle bg-bg-card shadow-2xl">
        <div className="px-6 py-5">
          <h3 className="text-lg font-bold">Delete Campaign</h3>
          <p className="mt-2 text-sm text-text-secondary">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-white">{campaign.name}</span>?
            This action cannot be undone.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-border-subtle px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-border-subtle px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-bg-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-lg bg-red-500/20 border border-red-500/30 px-4 py-2 text-sm font-bold text-red-400 transition-all hover:bg-red-500/30 disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Admin Page                                                    */
/* ------------------------------------------------------------------ */

export default function AdminCampaignsPage() {
  const [campaignList, setCampaignList] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null | "new">(null);
  const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(null);

  const fetchCampaigns = useCallback(async () => {
    try {
      const res = await fetch("/api/campaigns");
      const data = await res.json();
      setCampaignList(
        (data.campaigns as Campaign[])
          .map((c) => ({ ...c, status: computeStatus(c) }))
          .sort((a, b) => a.sort_order - b.sort_order)
      );
    } catch {
      // Silently fail — will show empty state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  /* Toggle visibility — only for manual campaigns */
  async function toggleVisibility(campaign: Campaign) {
    if (campaign.source === "api") return;
    try {
      await fetch("/api/campaigns", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: campaign.id, visible_on_home: !campaign.visible_on_home }),
      });
      await fetchCampaigns();
    } catch {
      // Silently fail
    }
  }

  /* Sort — only manual campaigns can be re-sorted */
  async function moveUp(index: number) {
    const campaign = campaignList[index];
    if (!campaign || campaign.source === "api" || index === 0) return;

    const prev = campaignList[index - 1];
    if (!prev) return;

    // Swap sort orders
    const promises: Promise<Response>[] = [];

    if (campaign.source === "manual") {
      promises.push(
        fetch("/api/campaigns", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: campaign.id, sort_order: prev.sort_order }),
        })
      );
    }

    if (prev.source === "manual") {
      promises.push(
        fetch("/api/campaigns", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: prev.id, sort_order: campaign.sort_order }),
        })
      );
    }

    await Promise.all(promises);
    await fetchCampaigns();
  }

  async function moveDown(index: number) {
    const campaign = campaignList[index];
    if (!campaign || campaign.source === "api" || index === campaignList.length - 1) return;

    const next = campaignList[index + 1];
    if (!next) return;

    const promises: Promise<Response>[] = [];

    if (campaign.source === "manual") {
      promises.push(
        fetch("/api/campaigns", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: campaign.id, sort_order: next.sort_order }),
        })
      );
    }

    if (next.source === "manual") {
      promises.push(
        fetch("/api/campaigns", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: next.id, sort_order: campaign.sort_order }),
        })
      );
    }

    await Promise.all(promises);
    await fetchCampaigns();
  }

  /* Save (create or edit) */
  async function handleSave(
    data: {
      name: string;
      description: string;
      type: CampaignType;
      tier: CardTier;
      start_date: string;
      end_date: string;
      cta_text: string;
      cta_url: string;
      visible_on_home: boolean;
      sort_order: number;
      metadata: Record<string, unknown>;
    },
    id?: string
  ) {
    if (id) {
      // Edit
      const res = await fetch("/api/campaigns", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...data }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to update campaign");
      }
    } else {
      // Create
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create campaign");
      }
    }
    await fetchCampaigns();
  }

  /* Delete */
  async function handleDelete(campaign: Campaign) {
    const res = await fetch("/api/campaigns", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: campaign.id }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to delete campaign");
    }
    await fetchCampaigns();
  }

  const visibleCount = campaignList.filter((c) => c.visible_on_home).length;
  const apiCount = campaignList.filter((c) => c.source === "api").length;
  const manualCount = campaignList.filter((c) => c.source === "manual").length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Campaigns</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Manage featured campaigns shown on the homepage. Max 6 visible.
          </p>
        </div>
        <button
          onClick={() => setEditingCampaign("new")}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-4 py-2.5 text-sm font-bold text-bg-primary transition-all hover:shadow-[0_0_20px_rgba(197,164,109,0.25)]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Campaign
        </button>
      </div>

      {/* Stats */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="rounded-lg border border-border-subtle bg-bg-card px-4 py-3">
          <p className="text-xs text-text-dim">Total</p>
          <p className="text-lg font-bold">{campaignList.length}</p>
        </div>
        <div className="rounded-lg border border-border-subtle bg-bg-card px-4 py-3">
          <p className="text-xs text-text-dim">Visible on Home</p>
          <p className={`text-lg font-bold ${visibleCount > 6 ? "text-red-400" : "text-gold"}`}>
            {visibleCount} / 6
          </p>
        </div>
        <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
          <p className="text-xs text-blue-400">Auto (API)</p>
          <p className="text-lg font-bold text-blue-400">{apiCount}</p>
        </div>
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
          <p className="text-xs text-emerald-400">Manual</p>
          <p className="text-lg font-bold text-emerald-400">{manualCount}</p>
        </div>
      </div>

      {visibleCount > 6 && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          More than 6 campaigns are marked visible. Only the first 6 by sort order will appear on the homepage.
        </div>
      )}

      {/* Campaign list */}
      <div className="overflow-hidden rounded-xl border border-border-subtle">
        {/* Table header */}
        <div className="hidden grid-cols-[3rem_1fr_5rem_6rem_6rem_8rem_6rem_7rem] gap-4 border-b border-border-subtle bg-bg-secondary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-text-dim lg:grid">
          <span>Order</span>
          <span>Campaign</span>
          <span>Source</span>
          <span>Tier</span>
          <span>Status</span>
          <span className="text-center">Homepage</span>
          <span className="text-center">Sort</span>
          <span className="text-center">Actions</span>
        </div>

        {campaignList.map((campaign, i) => {
          const isApi = campaign.source === "api";

          return (
            <div
              key={campaign.id}
              className={`grid grid-cols-1 gap-2 border-b border-border-subtle px-6 py-4 last:border-0 lg:grid-cols-[3rem_1fr_5rem_6rem_6rem_8rem_6rem_7rem] lg:items-center lg:gap-4 ${
                isApi ? "bg-bg-card/50" : "bg-bg-card"
              }`}
            >
              {/* Sort order number */}
              <span className="hidden text-sm font-bold text-text-dim lg:block">
                {campaign.sort_order}
              </span>

              {/* Name + description + source label */}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-bold">{campaign.name}</p>
                </div>
                <p className="mt-0.5 truncate text-xs text-text-dim">
                  {campaign.type.replace(/_/g, " ")} &middot;{" "}
                  {new Date(campaign.start_date).toLocaleDateString()} &ndash;{" "}
                  {new Date(campaign.end_date).toLocaleDateString()}
                </p>
                {isApi && (
                  <p className="mt-1 text-[10px] text-blue-400/70">
                    Auto-updated via API — read-only
                  </p>
                )}
              </div>

              {/* Source */}
              <div className="flex items-center">
                <SourceBadge source={campaign.source} />
              </div>

              {/* Tier */}
              <span className="text-xs font-medium capitalize text-text-secondary">
                {campaign.tier}
              </span>

              {/* Status */}
              <StatusPill status={campaign.status} />

              {/* Toggle visibility */}
              <div className="flex items-center justify-center">
                <button
                  onClick={() => toggleVisibility(campaign)}
                  disabled={isApi}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 ${
                    isApi
                      ? "cursor-not-allowed opacity-40"
                      : "cursor-pointer"
                  } ${campaign.visible_on_home ? "bg-gold" : "bg-bg-secondary"}`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                      campaign.visible_on_home
                        ? "translate-x-5"
                        : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              {/* Sort buttons */}
              <div className="flex items-center justify-center gap-1">
                <button
                  onClick={() => moveUp(i)}
                  disabled={i === 0 || isApi}
                  className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-bg-secondary hover:text-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-dim"
                  aria-label="Move up"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                  </svg>
                </button>
                <button
                  onClick={() => moveDown(i)}
                  disabled={i === campaignList.length - 1 || isApi}
                  className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-bg-secondary hover:text-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-dim"
                  aria-label="Move down"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-center gap-1">
                {isApi ? (
                  <span className="text-[10px] text-text-dim">Read-only</span>
                ) : (
                  <>
                    <button
                      onClick={() => setEditingCampaign(campaign)}
                      className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-bg-secondary hover:text-gold"
                      aria-label="Edit"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setDeletingCampaign(campaign)}
                      className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-red-500/10 hover:text-red-400"
                      aria-label="Delete"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {campaignList.length === 0 && (
          <div className="bg-bg-card px-6 py-12 text-center">
            <p className="text-sm text-text-dim">
              No campaigns yet. Click &ldquo;New Campaign&rdquo; to create one.
            </p>
          </div>
        )}
      </div>

      {/* Info box */}
      <div className="mt-6 space-y-3">
        <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
          <p className="text-xs text-blue-400/80">
            <strong className="text-blue-400">Celsius campaigns</strong> are
            fetched automatically from the Celsius wager race system and cannot be
            edited here. Changes to Celsius data will appear automatically when the
            API integration is live.
          </p>
        </div>
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
          <p className="text-xs text-emerald-400/80">
            <strong className="text-emerald-400">Manual campaigns</strong>{" "}
            (StakePrix and others) are fully editable. Changes persist to disk and
            survive restarts.
          </p>
        </div>
      </div>

      {/* Edit/Create Modal */}
      {editingCampaign !== null && (
        <CampaignModal
          campaign={editingCampaign === "new" ? null : editingCampaign}
          onSave={handleSave}
          onClose={() => setEditingCampaign(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deletingCampaign !== null && (
        <ConfirmDeleteModal
          campaign={deletingCampaign}
          onConfirm={() => handleDelete(deletingCampaign)}
          onClose={() => setDeletingCampaign(null)}
        />
      )}
    </div>
  );
}
