import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";

export const dynamic = "force-dynamic";

const CASINOS_PATH = path.join(process.cwd(), "data", "casinos.json");
const CAMPAIGNS_PATH = path.join(process.cwd(), "data", "manual-campaigns.json");

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

interface CampaignFile {
  campaigns: unknown[];
}

function readCasinos(): CasinoData {
  const raw = fs.readFileSync(CASINOS_PATH, "utf-8");
  return JSON.parse(raw);
}

function readCampaigns(): CampaignFile {
  try {
    const raw = fs.readFileSync(CAMPAIGNS_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { campaigns: [] };
  }
}

/* GET /api/admin/stats — dashboard overview */
export async function GET() {
  const casinoData = readCasinos();
  const campaignData = readCampaigns();

  const totalCasinos = casinoData.casinos.length;
  const activeOffers = casinoData.offers.filter((o) => o.active).length;
  const featuredCount = casinoData.offers.filter(
    (o) => o.featured_on_home && o.active
  ).length;
  const totalCampaigns = campaignData.campaigns.length;
  const missingAffiliateUrls = casinoData.offers.filter(
    (o) => o.active && !o.affiliate_url
  ).length;
  const missingLogos = casinoData.casinos.filter(
    (c) => c.active && !c.logo_url
  ).length;

  return NextResponse.json({
    total_casinos: totalCasinos,
    active_offers: activeOffers,
    featured_count: featuredCount,
    total_campaigns: totalCampaigns,
    missing_affiliate_urls: missingAffiliateUrls,
    missing_logos: missingLogos,
  });
}
