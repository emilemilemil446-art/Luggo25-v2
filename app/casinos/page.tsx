import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Casinos",
  description:
    "In-depth reviews of the casinos LUGGO25 recommends. Scores, payment methods, licenses and offer counts.",
};

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function readCasinos(): CasinoData {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "casinos.json"),
      "utf-8",
    );
    return JSON.parse(raw) as CasinoData;
  } catch {
    return { casinos: [], offers: [] };
  }
}

const categoryLabel: Record<string, string> = {
  exclusive: "Exclusive",
  crypto: "Crypto",
  fiat: "Fiat",
};

export default function CasinosPage() {
  const { casinos, offers } = readCasinos();
  const active = casinos
    .filter((c) => c.active)
    .sort((a, b) => b.score - a.score);

  const offersByCasino = offers.reduce<Record<string, number>>((acc, o) => {
    if (!o.active) return acc;
    acc[o.casino_id] = (acc[o.casino_id] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Casinos</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Casino <span className="text-gold">Reviews</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Every casino hand-picked by Luggo25 — scored on offers, payouts and
          player experience. Click through to see each casino&apos;s full
          lineup of bonuses.
        </p>
      </div>

      {active.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow">
          <h2 className="font-serif text-xl font-bold">No casinos listed yet</h2>
          <p className="mt-2 text-sm text-text-secondary">
            Add casinos through the admin to make them appear here.
          </p>
          <Link
            href="/admin/casinos"
            className="mt-6 inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
          >
            Open Admin
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {active.map((casino, i) => {
            const rating = (casino.score / 20).toFixed(1);
            const offerCount = offersByCasino[casino.id] ?? 0;
            return (
              <div
                key={casino.id}
                className="group flex flex-col gap-6 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 transition-all hover:border-border-gold card-glow hover:card-glow-hover sm:flex-row sm:items-center"
              >
                {/* Rank */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-secondary">
                  <span
                    className={`text-lg font-bold ${
                      i < 3 ? "text-gold" : "text-text-muted"
                    }`}
                  >
                    #{i + 1}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="text-xl font-bold">{casino.name}</h2>
                    <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2 py-0.5 text-xs font-semibold text-gold">
                      {categoryLabel[casino.category] ?? casino.category}
                    </span>
                    {casino.has_sportsbook && (
                      <span className="rounded-[var(--radius-badge)] border border-border-subtle px-2 py-0.5 text-xs text-text-secondary">
                        Sportsbook
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-2">
                    {casino.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
                    <span>License: {casino.license || "—"}</span>
                    <span>
                      {offerCount} offer{offerCount === 1 ? "" : "s"}
                    </span>
                    {casino.payment_methods.length > 0 && (
                      <span>
                        {casino.payment_methods.slice(0, 4).join(" · ")}
                        {casino.payment_methods.length > 4 ? " …" : ""}
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating + CTA */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gold">{rating}</p>
                    <p className="text-xs text-text-muted">Rating</p>
                  </div>
                  <Link
                    href={`/casinos/${casino.slug}`}
                    className="rounded-[var(--radius-button)] border border-border-gold px-6 py-2.5 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary"
                  >
                    View Casino
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
