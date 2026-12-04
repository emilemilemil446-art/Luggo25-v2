import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer, CasinoWithOffers } from "@/data/casinos";

export const dynamic = "force-dynamic";

const DATA_PATH = path.join(process.cwd(), "data", "casinos.json");

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function readData(): CasinoData {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeData(data: CasinoData): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

/* GET /api/casinos?featured=true&category=crypto&all=true */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const featured = searchParams.get("featured");
  const category = searchParams.get("category");
  const showAll = searchParams.get("all") === "true";

  const data = readData();

  let casinos = showAll ? data.casinos : data.casinos.filter((c) => c.active);
  if (category && category !== "all") {
    casinos = casinos.filter((c) => c.category === category);
  }

  // Build combined response
  const result: CasinoWithOffers[] = casinos.map((casino) => ({
    ...casino,
    offers: data.offers
      .filter((o) => o.casino_id === casino.id && (showAll || o.active))
      .sort((a, b) => a.sort_order - b.sort_order),
  }));

  if (featured === "true") {
    // Return offers marked featured_on_home, max 4
    const featuredOffers = data.offers
      .filter((o) => o.featured_on_home && o.active)
      .sort((a, b) => a.sort_order - b.sort_order)
      .slice(0, 4);

    const featuredWithCasino = featuredOffers.map((offer) => {
      const casino = data.casinos.find((c) => c.id === offer.casino_id);
      return { ...offer, casino: casino || null };
    });

    return NextResponse.json({ offers: featuredWithCasino });
  }

  // Sort by score descending
  result.sort((a, b) => b.score - a.score);

  return NextResponse.json({ casinos: result });
}

/* POST /api/casinos — create casino */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    if (!body.name || !body.slug) {
      return NextResponse.json({ error: "name and slug required" }, { status: 400 });
    }

    if (data.casinos.some((c) => c.id === body.slug)) {
      return NextResponse.json({ error: "Casino already exists" }, { status: 409 });
    }

    const casino: Casino = {
      id: body.slug,
      name: body.name,
      slug: body.slug,
      logo_url: body.logo_url || "",
      description: body.description || "",
      website_url: body.website_url || "",
      category: body.category || "new",
      score: body.score || 0,
      payment_methods: body.payment_methods || [],
      has_sportsbook: body.has_sportsbook || false,
      license: body.license || "",
      active: body.active ?? true,
    };

    data.casinos.push(casino);
    writeData(data);

    return NextResponse.json({ casino }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

/* PUT /api/casinos — update casino (id in body) */
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    const idx = data.casinos.findIndex((c) => c.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Casino not found" }, { status: 404 });
    }

    data.casinos[idx] = { ...data.casinos[idx], ...body };
    writeData(data);

    return NextResponse.json({ casino: data.casinos[idx] });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

/* DELETE /api/casinos — delete casino + its offers (id in body) */
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    data.casinos = data.casinos.filter((c) => c.id !== body.id);
    data.offers = data.offers.filter((o) => o.casino_id !== body.id);
    writeData(data);

    return NextResponse.json({ deleted: body.id });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
