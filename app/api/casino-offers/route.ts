import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";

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

/* GET /api/casino-offers?all=true */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const showAll = searchParams.get("all") === "true";

  const data = readData();
  const offers = (showAll ? data.offers : data.offers.filter((o) => o.active))
    .sort((a, b) => a.sort_order - b.sort_order);

  const enriched = offers.map((offer) => {
    const casino = data.casinos.find((c) => c.id === offer.casino_id);
    return { ...offer, casino_name: casino?.name, casino_score: casino?.score, casino_logo: casino?.logo_url };
  });

  return NextResponse.json({ offers: enriched });
}

/* POST /api/casino-offers — create offer */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    if (!body.casino_id || !body.title) {
      return NextResponse.json({ error: "casino_id and title required" }, { status: 400 });
    }

    if (!data.casinos.some((c) => c.id === body.casino_id)) {
      return NextResponse.json({ error: "Casino not found" }, { status: 404 });
    }

    const id = body.id || `${body.casino_id}-${Date.now()}`;
    if (data.offers.some((o) => o.id === id)) {
      return NextResponse.json({ error: "Offer ID exists" }, { status: 409 });
    }

    const offer: CasinoOffer = {
      id,
      casino_id: body.casino_id,
      title: body.title,
      bonus_text: body.bonus_text || "",
      tags: body.tags || ["welcome"],
      bonus_terms: body.bonus_terms || "",
      promo_code: body.promo_code || "",
      affiliate_url: body.affiliate_url || "",
      cta_text: body.cta_text || "Claim Bonus",
      featured_on_home: body.featured_on_home ?? false,
      sort_order: body.sort_order ?? data.offers.length + 1,
      active: body.active ?? true,
    };

    data.offers.push(offer);
    writeData(data);

    return NextResponse.json({ offer }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

/* PUT /api/casino-offers — update offer (id in body) */
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    const idx = data.offers.findIndex((o) => o.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Offer not found" }, { status: 404 });
    }

    data.offers[idx] = { ...data.offers[idx], ...body };
    writeData(data);

    return NextResponse.json({ offer: data.offers[idx] });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

/* DELETE /api/casino-offers — delete offer (id in body) */
export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const data = readData();

    data.offers = data.offers.filter((o) => o.id !== body.id);
    writeData(data);

    return NextResponse.json({ deleted: body.id });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
