import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Casinos",
  description:
    "In-depth reviews of the best online casinos. Honest ratings, payment methods, game selection, and more.",
};

const casinos = [
  { id: 1, name: "Stake", rating: 4.9, games: "5,000+", established: "2017", cryptoFriendly: true },
  { id: 2, name: "Roobet", rating: 4.7, games: "3,500+", established: "2019", cryptoFriendly: true },
  { id: 3, name: "BC.Game", rating: 4.8, games: "8,000+", established: "2017", cryptoFriendly: true },
  { id: 4, name: "Duelbits", rating: 4.6, games: "4,000+", established: "2020", cryptoFriendly: true },
  { id: 5, name: "Shuffle", rating: 4.8, games: "2,500+", established: "2023", cryptoFriendly: true },
  { id: 6, name: "Rollbit", rating: 4.5, games: "3,000+", established: "2020", cryptoFriendly: true },
];

export default function CasinosPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Casinos</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Casino <span className="text-gold">Reviews</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Honest, in-depth reviews from real players. No paid placements, no BS.
        </p>
      </div>

      {/* Casino list */}
      <div className="space-y-4">
        {casinos.map((casino, i) => (
          <div
            key={casino.id}
            className="group flex flex-col gap-6 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 transition-all hover:border-border-gold card-glow hover:card-glow-hover sm:flex-row sm:items-center"
          >
            {/* Rank */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-secondary">
              <span className={`text-lg font-bold ${i < 3 ? "text-gold" : "text-text-muted"}`}>
                #{i + 1}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold">{casino.name}</h2>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-text-secondary">
                <span>{casino.games} games</span>
                <span>Est. {casino.established}</span>
                {casino.cryptoFriendly && (
                  <span className="text-gold">Crypto-friendly</span>
                )}
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gold">{casino.rating}</p>
                <p className="text-xs text-text-muted">Rating</p>
              </div>
              <button className="rounded-[var(--radius-button)] border border-border-gold px-6 py-2.5 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary">
                Full Review
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
