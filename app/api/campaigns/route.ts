import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import {
  getCelsiusCampaign,
  computeStatus,
  STAKEPRIX_DEFAULT,
} from "@/data/campaigns";
import type { Campaign } from "@/data/campaigns";

export const dynamic = "force-dynamic";

/* ------------------------------------------------------------------ */
/*  Manual campaigns storage (server-only — fs is safe in API routes)  */
/* ------------------------------------------------------------------ */

const MANUAL_CAMPAIGNS_PATH = path.join(
  process.cwd(),
  "data",
  "manual-campaigns.json"
);

function getManualCampaigns(): Campaign[] {
  try {
    const raw = fs.readFileSync(MANUAL_CAMPAIGNS_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Omit<Campaign, "source">[];
    return parsed.map((c) => ({ ...c, source: "manual" as const }));
  } catch {
    // If file doesn't exist, seed with StakePrix default
    return [{ ...STAKEPRIX_DEFAULT, source: "manual" }];
  }
}

function saveManualCampaigns(campaigns: Campaign[]): void {
  const toSave = campaigns.map(({ source: _source, ...rest }) => rest);
  fs.writeFileSync(MANUAL_CAMPAIGNS_PATH, JSON.stringify(toSave, null, 2));
}

function getAllCampaigns(): Campaign[] {
  const celsius = getCelsiusCampaign();
  const manual = getManualCampaigns();
  return [celsius, ...manual]
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((c) => ({ ...c, status: computeStatus(c) }));
}

function getHomepageCampaigns(): Campaign[] {
  return getAllCampaigns()
    .filter((c) => c.visible_on_home)
    .slice(0, 6);
}

/* ------------------------------------------------------------------ */
/*  GET — read campaigns                                               */
/* ------------------------------------------------------------------ */

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const homepage = searchParams.get("homepage");

  const data = homepage === "true" ? getHomepageCampaigns() : getAllCampaigns();

  return NextResponse.json({ campaigns: data });
}

/* ------------------------------------------------------------------ */
/*  POST — create manual campaign (never touches Celsius)              */
/* ------------------------------------------------------------------ */

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.description || !body.start_date || !body.end_date) {
      return NextResponse.json(
        { error: "Missing required fields: name, description, start_date, end_date" },
        { status: 400 }
      );
    }

    const manual = getManualCampaigns();
    const id =
      body.id ||
      `${(body.name || "campaign").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;

    if (manual.some((c) => c.id === id)) {
      return NextResponse.json(
        { error: "Campaign with this ID already exists" },
        { status: 409 }
      );
    }

    const newCampaign: Campaign = {
      id,
      type: body.type || "wager_race",
      tier: body.tier || "standard",
      name: body.name,
      description: body.description,
      status: "live",
      start_date: body.start_date,
      end_date: body.end_date,
      logo_url: body.logo_url,
      cta_text: body.cta_text || "Learn More",
      cta_url: body.cta_url || "#",
      visible_on_home: body.visible_on_home ?? true,
      sort_order: body.sort_order ?? manual.length + 2,
      metadata: body.metadata || {},
      source: "manual",
    };

    manual.push(newCampaign);
    saveManualCampaigns(manual);

    return NextResponse.json({ campaign: newCampaign }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

/* ------------------------------------------------------------------ */
/*  PUT — update manual campaign (rejects api source)                  */
/* ------------------------------------------------------------------ */

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing campaign id" }, { status: 400 });
    }

    const manual = getManualCampaigns();
    const idx = manual.findIndex((c) => c.id === id);

    if (idx === -1) {
      // Check if it's the Celsius campaign
      const celsius = getCelsiusCampaign();
      if (celsius.id === id) {
        return NextResponse.json(
          { error: "Cannot edit API-sourced campaign (Celsius)" },
          { status: 403 }
        );
      }
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    manual[idx] = { ...manual[idx], ...updates, source: "manual" };
    saveManualCampaigns(manual);

    return NextResponse.json({ campaign: manual[idx] });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

/* ------------------------------------------------------------------ */
/*  DELETE — delete manual campaign (rejects api source)               */
/* ------------------------------------------------------------------ */

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing campaign id" }, { status: 400 });
    }

    const celsius = getCelsiusCampaign();
    if (celsius.id === id) {
      return NextResponse.json(
        { error: "Cannot delete API-sourced campaign (Celsius)" },
        { status: 403 }
      );
    }

    const manual = getManualCampaigns();
    const filtered = manual.filter((c) => c.id !== id);

    if (filtered.length === manual.length) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    saveManualCampaigns(filtered);

    return NextResponse.json({ deleted: id });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
