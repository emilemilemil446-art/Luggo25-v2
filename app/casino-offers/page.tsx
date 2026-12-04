import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Casino Offers",
  description:
    "Exclusive casino bonuses and offers hand-picked by the LUGGO25 team. Find the best deals from top-rated casinos.",
};

const offers = [
  { id: 1, casino: "Stake", bonus: "200% up to $2,000", tag: "Exclusive", rating: 4.9, wager: "35x", minDeposit: "$20" },
  { id: 2, casino: "Roobet", bonus: "150% up to $1,500", tag: "Hot", rating: 4.7, wager: "30x", minDeposit: "$15" },
  { id: 3, casino: "BC.Game", bonus: "300% up to $3,000", tag: "New", rating: 4.8, wager: "40x", minDeposit: "$10" },
  { id: 4, casino: "Duelbits", bonus: "100% up to $1,000", tag: "Popular", rating: 4.6, wager: "25x", minDeposit: "$25" },
  { id: 5, casino: "Shuffle", bonus: "250% up to $2,500", tag: "VIP", rating: 4.8, wager: "35x", minDeposit: "$50" },
  { id: 6, casino: "Rollbit", bonus: "175% up to $1,750", tag: "Trending", rating: 4.5, wager: "30x", minDeposit: "$20" },
];

export default function CasinoOffersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Casino Offers</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Casino <span className="text-gold">Offers</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Every offer is personally reviewed and verified by our team. We only
          feature casinos we trust.
        </p>
      </div>

      {/* Filters placeholder */}
      <div className="mb-8 flex flex-wrap gap-3">
        {["All", "Exclusive", "High Roller", "Free Spins", "No Deposit"].map(
          (filter) => (
            <button
              key={filter}
              className={`rounded-[var(--radius-badge)] border px-4 py-2 text-sm font-medium transition-colors ${
                filter === "All"
                  ? "border-gold bg-gold-muted text-gold"
                  : "border-border-subtle text-text-secondary hover:border-border-gold hover:text-gold"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      {/* Offers grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="group flex flex-col rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 transition-all hover:border-border-gold card-glow hover:card-glow-hover"
          >
            {/* Casino header */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-secondary">
                <span className="text-xl font-bold text-gold">
                  {offer.casino.charAt(0)}
                </span>
              </div>
              <span className="rounded-[var(--radius-badge)] bg-gold-muted px-3 py-1 text-xs font-semibold text-gold">
                {offer.tag}
              </span>
            </div>

            <h2 className="text-xl font-bold">{offer.casino}</h2>
            <p className="mt-1 text-lg font-semibold text-gold">{offer.bonus}</p>

            {/* Details */}
            <div className="mt-4 space-y-2 border-t border-border-subtle pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Wagering</span>
                <span className="font-medium">{offer.wager}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Min. Deposit</span>
                <span className="font-medium">{offer.minDeposit}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Rating</span>
                <span className="font-medium text-gold">{offer.rating}/5.0</span>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <button className="w-full rounded-[var(--radius-button)] border border-border-gold py-3 text-sm font-semibold text-gold transition-all group-hover:bg-gold group-hover:text-bg-primary">
                Claim Offer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
