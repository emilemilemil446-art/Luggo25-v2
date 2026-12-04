import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import { OfferCard } from "@/components/OfferCard";

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function getFeaturedOffers() {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "casinos.json"),
      "utf-8"
    );
    const data = JSON.parse(raw) as CasinoData;
    const offers = data.offers
      .filter((o) => o.featured_on_home && o.active)
      .sort((a, b) => a.sort_order - b.sort_order)
      .slice(0, 4);
    return offers.map((offer) => {
      const casino = data.casinos.find((c) => c.id === offer.casino_id);
      return {
        ...offer,
        casino_name: casino?.name,
        casino_score: casino?.score,
        casino_logo: casino?.logo_url,
      };
    });
  } catch {
    return [];
  }
}

export function FeaturedOffersSection() {
  const offers = getFeaturedOffers();

  if (offers.length === 0) {
    return null;
  }

  return (
    <section className="bg-bg-secondary py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Featured <span className="text-gold">Offers</span>
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Hand-picked deals from top-rated casinos
            </p>
          </div>
          <Link
            href="/casino-offers"
            className="hidden text-sm font-medium text-gold transition-colors hover:text-gold-light sm:block"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link href="/casino-offers" className="text-sm font-medium text-gold">
            View all offers &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
