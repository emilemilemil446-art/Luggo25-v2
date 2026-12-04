"use client";

import { useState } from "react";
import { campaigns as seedCampaigns } from "@/data/campaigns";
import type { Campaign } from "@/data/campaigns";

function computeStatus(campaign: Campaign): Campaign["status"] {
  const now = Date.now();
  const start = new Date(campaign.start_date).getTime();
  const end = new Date(campaign.end_date).getTime();
  if (now < start) return "upcoming";
  if (now > end) return "ended";
  return "live";
}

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

export default function AdminCampaignsPage() {
  const [campaignList, setCampaignList] = useState<Campaign[]>(
    seedCampaigns
      .map((c) => ({ ...c, status: computeStatus(c) }))
      .sort((a, b) => a.sort_order - b.sort_order)
  );

  function toggleVisibility(id: string) {
    setCampaignList((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, visible_on_home: !c.visible_on_home } : c
      )
    );
  }

  function moveUp(index: number) {
    if (index === 0) return;
    setCampaignList((prev) => {
      const next = [...prev];
      const temp = next[index - 1].sort_order;
      next[index - 1] = {
        ...next[index - 1],
        sort_order: next[index].sort_order,
      };
      next[index] = { ...next[index], sort_order: temp };
      return next.sort((a, b) => a.sort_order - b.sort_order);
    });
  }

  function moveDown(index: number) {
    if (index === campaignList.length - 1) return;
    setCampaignList((prev) => {
      const next = [...prev];
      const temp = next[index + 1].sort_order;
      next[index + 1] = {
        ...next[index + 1],
        sort_order: next[index].sort_order,
      };
      next[index] = { ...next[index], sort_order: temp };
      return next.sort((a, b) => a.sort_order - b.sort_order);
    });
  }

  const visibleCount = campaignList.filter((c) => c.visible_on_home).length;

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-2xl font-bold sm:text-3xl">Campaigns</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Manage featured campaigns shown on the homepage. Max 6 visible.
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 flex items-center gap-6">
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
      </div>

      {visibleCount > 6 && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          More than 6 campaigns are marked visible. Only the first 6 by sort order will appear on the homepage.
        </div>
      )}

      {/* Campaign list */}
      <div className="overflow-hidden rounded-xl border border-border-subtle">
        {/* Table header */}
        <div className="hidden grid-cols-[3rem_1fr_8rem_6rem_8rem_6rem] gap-4 border-b border-border-subtle bg-bg-secondary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-text-dim lg:grid">
          <span>Order</span>
          <span>Campaign</span>
          <span>Tier</span>
          <span>Status</span>
          <span className="text-center">Homepage</span>
          <span className="text-center">Sort</span>
        </div>

        {campaignList.map((campaign, i) => (
          <div
            key={campaign.id}
            className="grid grid-cols-1 gap-2 border-b border-border-subtle bg-bg-card px-6 py-4 last:border-0 lg:grid-cols-[3rem_1fr_8rem_6rem_8rem_6rem] lg:items-center lg:gap-4"
          >
            {/* Sort order number */}
            <span className="hidden text-sm font-bold text-text-dim lg:block">
              {campaign.sort_order}
            </span>

            {/* Name + description */}
            <div className="min-w-0">
              <p className="truncate font-bold">{campaign.name}</p>
              <p className="mt-0.5 truncate text-xs text-text-dim">
                {campaign.type.replace(/_/g, " ")} &middot;{" "}
                {new Date(campaign.start_date).toLocaleDateString()} &ndash;{" "}
                {new Date(campaign.end_date).toLocaleDateString()}
              </p>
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
                onClick={() => toggleVisibility(campaign.id)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ${
                  campaign.visible_on_home ? "bg-gold" : "bg-bg-secondary"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-white transition-transform duration-200 ${
                    campaign.visible_on_home ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Sort buttons */}
            <div className="flex items-center justify-center gap-1">
              <button
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-bg-secondary hover:text-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-dim"
                aria-label="Move up"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <button
                onClick={() => moveDown(i)}
                disabled={i === campaignList.length - 1}
                className="rounded-md p-1.5 text-text-dim transition-colors hover:bg-bg-secondary hover:text-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-text-dim"
                aria-label="Move down"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        ))}

        {campaignList.length === 0 && (
          <div className="bg-bg-card px-6 py-12 text-center">
            <p className="text-sm text-text-dim">
              No campaigns yet. Add campaigns in{" "}
              <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-xs text-gold">
                data/campaigns.ts
              </code>{" "}
              or connect Supabase.
            </p>
          </div>
        )}
      </div>

      {/* Note about persistence */}
      <div className="mt-6 rounded-lg border border-border-subtle bg-bg-secondary px-4 py-3">
        <p className="text-xs text-text-dim">
          Changes made here are client-side only and will reset on refresh.
          Supabase integration will persist changes in a future update.
        </p>
      </div>
    </div>
  );
}
