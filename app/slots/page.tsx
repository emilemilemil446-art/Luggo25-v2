import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Slots",
  description:
    "Discover the hottest slot games. Reviews, RTP data, volatility ratings, and big win potential.",
};

const slots = [
  { id: 1, name: "Gates of Olympus", provider: "Pragmatic Play", rtp: "96.50%", volatility: "High", maxWin: "5,000x" },
  { id: 2, name: "Sugar Rush", provider: "Pragmatic Play", rtp: "96.50%", volatility: "High", maxWin: "5,000x" },
  { id: 3, name: "Sweet Bonanza", provider: "Pragmatic Play", rtp: "96.48%", volatility: "High", maxWin: "21,100x" },
  { id: 4, name: "Fruit Party", provider: "Pragmatic Play", rtp: "96.47%", volatility: "High", maxWin: "5,000x" },
  { id: 5, name: "Wanted Dead or a Wild", provider: "Hacksaw Gaming", rtp: "96.38%", volatility: "Extreme", maxWin: "12,500x" },
  { id: 6, name: "Chaos Crew", provider: "Hacksaw Gaming", rtp: "96.40%", volatility: "Extreme", maxWin: "10,000x" },
  { id: 7, name: "Book of Dead", provider: "Play'n GO", rtp: "96.21%", volatility: "High", maxWin: "5,000x" },
  { id: 8, name: "Starlight Princess", provider: "Pragmatic Play", rtp: "96.50%", volatility: "High", maxWin: "5,000x" },
];

export default function SlotsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Slots</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Slot <span className="text-gold">Database</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Every slot reviewed with real data. RTP, volatility, max win, and
          honest assessments.
        </p>
      </div>

      {/* Provider filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {["All Providers", "Pragmatic Play", "Hacksaw Gaming", "Play'n GO", "Nolimit City", "Push Gaming"].map(
          (filter) => (
            <button
              key={filter}
              className={`rounded-[var(--radius-badge)] border px-4 py-2 text-sm font-medium transition-colors ${
                filter === "All Providers"
                  ? "border-gold bg-gold-muted text-gold"
                  : "border-border-subtle text-text-secondary hover:border-border-gold hover:text-gold"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      {/* Slots grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="group rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
          >
            {/* Image placeholder */}
            <div className="aspect-[4/3] bg-bg-secondary" />

            <div className="p-4">
              <p className="text-xs font-medium text-gold">{slot.provider}</p>
              <h2 className="mt-1 font-bold">{slot.name}</h2>

              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border-subtle pt-3">
                <div>
                  <p className="text-xs text-text-muted">RTP</p>
                  <p className="text-sm font-semibold">{slot.rtp}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Volatility</p>
                  <p className="text-sm font-semibold">{slot.volatility}</p>
                </div>
                <div>
                  <p className="text-xs text-text-muted">Max Win</p>
                  <p className="text-sm font-semibold text-gold">{slot.maxWin}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
