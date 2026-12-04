import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import type { CasinoReview } from "@/data/casino-reviews";

export const dynamic = "force-dynamic";

const CASINOS_PATH = path.join(process.cwd(), "data", "casinos.json");
const REVIEWS_PATH = path.join(process.cwd(), "data", "casino-reviews.json");

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

interface ReviewData {
  reviews: CasinoReview[];
}

function readCasinos(): CasinoData {
  const raw = fs.readFileSync(CASINOS_PATH, "utf-8");
  return JSON.parse(raw);
}

function readReviews(): ReviewData {
  try {
    const raw = fs.readFileSync(REVIEWS_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { reviews: [] };
  }
}

/* GET /api/casinos/[id] — returns casino + offers + review */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const casinoData = readCasinos();
  const casino = casinoData.casinos.find((c) => c.id === id || c.slug === id);

  if (!casino) {
    return NextResponse.json({ error: "Casino not found" }, { status: 404 });
  }

  const offers = casinoData.offers
    .filter((o) => o.casino_id === casino.id && o.active)
    .sort((a, b) => a.sort_order - b.sort_order);

  const reviewData = readReviews();
  const review = reviewData.reviews.find((r) => r.casino_id === casino.id) || null;

  return NextResponse.json({
    casino,
    offers,
    review,
  });
}
