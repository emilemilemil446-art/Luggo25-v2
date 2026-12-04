import { getCelsiusCampaign, computeStatus, STAKEPRIX_DEFAULT } from "@/data/campaigns";
import type { Campaign } from "@/data/campaigns";
import { CampaignCard } from "@/components/CampaignCard";
import fs from "fs";
import path from "path";

function getHomepageCampaigns(): Campaign[] {
  const celsius = getCelsiusCampaign();

  let manual: Campaign[];
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "manual-campaigns.json"),
      "utf-8"
    );
    const parsed = JSON.parse(raw) as Omit<Campaign, "source">[];
    manual = parsed.map((c) => ({ ...c, source: "manual" as const }));
  } catch {
    manual = [{ ...STAKEPRIX_DEFAULT, source: "manual" }];
  }

  return [celsius, ...manual]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((c) => ({ ...c, status: computeStatus(c) }))
    .filter((c) => c.visible_on_home)
    .slice(0, 6);
}

export function FeaturedCampaigns() {
  const campaigns = getHomepageCampaigns();

  if (campaigns.length === 0) return null;

  return (
    <section id="featured-campaigns" className="bg-bg-secondary py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)] scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section header */}
        <div className="mb-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Featured <span className="text-gold">Campaigns</span>
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Active wager races and competitions from our partner casinos
          </p>
        </div>

        {/* Campaign grid: 12-col base */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-8">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </div>
    </section>
  );
}
