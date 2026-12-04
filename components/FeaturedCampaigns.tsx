import { getHomepageCampaigns } from "@/data/campaigns";
import { CampaignCard } from "@/components/CampaignCard";

export function FeaturedCampaigns() {
  const campaigns = getHomepageCampaigns();

  if (campaigns.length === 0) return null;

  return (
    <section className="bg-bg-secondary py-16 lg:py-24">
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
