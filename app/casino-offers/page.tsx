import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import { CasinoOffersGrid } from "@/components/CasinoOffersGrid";

export const metadata: Metadata = {
  title: "Casino Offers",
  description:
    "Exclusive casino bonuses and offers hand-picked by the LUGGO25 team. Find the best deals from top-rated casinos.",
};

export const dynamic = "force-dynamic";

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function getData(): CasinoData {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "casinos.json"),
      "utf-8"
    );
    return JSON.parse(raw) as CasinoData;
  } catch {
    return { casinos: [], offers: [] };
  }
}

export default function CasinoOffersPage() {
  const { casinos, offers } = getData();
  const activeCasinos = casinos.filter((c) => c.active);
  const activeOffers = offers.filter((o) => o.active);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Casino Offers</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Casino <span className="text-gold">Offers</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Hand-picked bonuses from {activeCasinos.length} top-rated casinos.
          Every offer is verified by the LUGGO25 team.
        </p>
      </div>

      <CasinoOffersGrid casinos={activeCasinos} offers={activeOffers} />
    </div>
  );
}
