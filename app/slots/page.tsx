import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Slots",
  description:
    "Slot database coming soon — RTP, volatility and max-win data managed through the LUGGO25 admin.",
};

export default function SlotsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Slots</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Slot <span className="text-gold">Database</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          A curated slot database with RTP, volatility and max-win data is on
          the way — managed through the LUGGO25 admin so every entry is
          verified before it ships.
        </p>
      </div>

      {/* Empty state */}
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow lg:p-16">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold-muted">
          <svg
            className="h-6 w-6 text-gold"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 className="font-serif text-xl font-bold sm:text-2xl">
          Slots coming soon
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">
          The slot catalog is being built out in the admin. In the meantime,
          check out the live casino offers and featured campaigns.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/casino-offers"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            View Casino Offers
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
