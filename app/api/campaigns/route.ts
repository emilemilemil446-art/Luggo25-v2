import { NextResponse } from "next/server";
import { getHomepageCampaigns, getAllCampaigns } from "@/data/campaigns";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("homepage");

  const data = homepage === "true" ? getHomepageCampaigns() : getAllCampaigns();

  return NextResponse.json({ campaigns: data });
}
