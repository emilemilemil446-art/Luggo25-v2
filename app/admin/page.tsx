import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import type { Campaign } from "@/data/campaigns";
import { STAKEPRIX_DEFAULT, getCelsiusCampaign } from "@/data/campaigns";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function readCasinos(): CasinoData {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "casinos.json"),
      "utf-8",
    );
    return JSON.parse(raw) as CasinoData;
  } catch {
    return { casinos: [], offers: [] };
  }
}

function readManualCampaigns(): Campaign[] {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "manual-campaigns.json"),
      "utf-8",
    );
    const parsed = JSON.parse(raw) as Omit<Campaign, "source">[];
    return parsed.map((c) => ({ ...c, source: "manual" as const }));
  } catch {
    return [{ ...STAKEPRIX_DEFAULT, source: "manual" as const }];
  }
}

export default function AdminDashboardPage() {
  const { casinos, offers } = readCasinos();
  const manualCampaigns = readManualCampaigns();
  const celsius = getCelsiusCampaign();

  const activeCasinos = casinos.filter((c) => c.active).length;
  const activeOffers = offers.filter((o) => o.active).length;
  const featuredOffers = offers.filter(
    (o) => o.active && o.featured_on_home,
  ).length;
  const totalCampaigns = manualCampaigns.length + 1; // +celsius (auto)
  const liveCampaigns =
    manualCampaigns.filter((c) => c.visible_on_home).length +
    (celsius.visible_on_home ? 1 : 0);

  const stats = [
    { label: "Casinos", value: `${activeCasinos}`, sub: `${casinos.length} total` },
    { label: "Active Offers", value: `${activeOffers}`, sub: `${offers.length} total` },
    { label: "Featured on Home", value: `${featuredOffers}`, sub: "max 4 shown" },
    { label: "Campaigns", value: `${liveCampaigns}/${totalCampaigns}`, sub: "live / total" },
  ];

  const tiles: Array<{
    icon: string;
    label: string;
    href: string;
    desc: string;
    status: string;
    live: boolean;
  }> = [
    {
      icon: "🎰",
      label: "Casinos",
      href: "/admin/casinos",
      desc: "Add, edit, and reorder casino reviews",
      status: `${activeCasinos} active`,
      live: true,
    },
    {
      icon: "🏆",
      label: "Featured Campaigns",
      href: "/admin/campaigns",
      desc: "Manual campaigns shown on the homepage",
      status: `${liveCampaigns} live`,
      live: true,
    },
    {
      icon: "📈",
      label: "Affiliate Stats",
      href: "/admin/affiliate-stats",
      desc: "Consolidated clicks / signups / FTDs / revenue across every brand",
      status: `${activeCasinos} brands`,
      live: true,
    },
    {
      icon: "📊",
      label: "Leaderboards",
      href: "/admin/leaderboards",
      desc: "Wager-race data sources (Celsius, StakePrix)",
      status: "Integration pending",
      live: false,
    },
    {
      icon: "📰",
      label: "News",
      href: "/admin/news",
      desc: "Publish articles to the news feed",
      status: "Not built yet",
      live: false,
    },
    {
      icon: "🎥",
      label: "Clips",
      href: "/admin/clips",
      desc: "Upload stream highlights",
      status: "Not built yet",
      live: false,
    },
    {
      icon: "⚙️",
      label: "Settings",
      href: "/admin/settings",
      desc: "Site config and integrations",
      status: "Not built yet",
      live: false,
    },
  ];

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Overview of LUGGO25 content and integrations
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow"
          >
            <p className="text-sm text-text-muted">{stat.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-2xl font-bold">{stat.value}</p>
              <span className="text-xs text-text-muted">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Admin sections */}
      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold">Manage</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((tile) => {
            const inner = (
              <div
                className={`flex h-full flex-col rounded-[var(--radius-card)] border bg-bg-card p-5 transition-all card-glow ${
                  tile.live
                    ? "border-border-subtle hover:border-border-gold hover:card-glow-hover"
                    : "border-border-subtle/60 opacity-80"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-2xl">{tile.icon}</div>
                    <h3 className="mt-3 text-sm font-bold">{tile.label}</h3>
                  </div>
                  <span
                    className={`rounded-[var(--radius-badge)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      tile.live
                        ? "bg-gold-muted text-gold"
                        : "border border-border-subtle bg-bg-secondary text-text-muted"
                    }`}
                  >
                    {tile.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-text-muted flex-1">
                  {tile.desc}
                </p>
                <div className="mt-4 text-xs font-medium text-gold">
                  {tile.live ? "Open →" : "Preview only"}
                </div>
              </div>
            );

            if (tile.live) {
              return (
                <Link key={tile.label} href={tile.href}>
                  {inner}
                </Link>
              );
            }
            return (
              <div
                key={tile.label}
                className="cursor-not-allowed"
                aria-disabled
                title={tile.status}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add quick-shortcut */}
      <div className="mt-10 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow">
        <h3 className="text-sm font-bold">Quick add</h3>
        <p className="mt-1 text-xs text-text-muted">
          Jump straight to the most common admin tasks
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/casinos/new"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-5 py-2.5 text-sm font-bold text-bg-primary transition-transform hover:scale-[1.01]"
          >
            + Add Casino
          </Link>
          <Link
            href="/admin/casinos"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold-muted"
          >
            Manage Offers
          </Link>
          <Link
            href="/admin/campaigns"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold-muted"
          >
            Manage Campaigns
          </Link>
        </div>
      </div>
    </div>
  );
}
