import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import { OfferCard } from "@/components/OfferCard";

export const dynamic = "force-dynamic";

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const categoryLabel: Record<string, string> = {
  exclusive: "Exclusive",
  crypto: "Crypto",
  fiat: "Fiat",
};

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

function findCasino(slug: string): Casino | undefined {
  const data = readCasinos();
  return data.casinos.find((c) => c.slug === slug && c.active);
}

export async function generateMetadata(
  { params }: PageProps,
): Promise<Metadata> {
  const { slug } = await params;
  const casino = findCasino(slug);
  if (!casino) {
    return {
      title: "Casino not found",
      description: "This casino is not available.",
    };
  }
  return {
    title: `${casino.name} Review`,
    description:
      casino.description ||
      `Read the LUGGO25 review of ${casino.name} and claim the latest bonus.`,
  };
}

export default async function CasinoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = readCasinos();
  const casino = data.casinos.find((c) => c.slug === slug && c.active);

  if (!casino) {
    notFound();
  }

  // Offers for this casino
  const casinoOffers = data.offers
    .filter((o) => o.casino_id === casino.id && o.active)
    .sort((a, b) => a.sort_order - b.sort_order);

  // Primary offer = first featured_on_home, fallback to first sorted
  const primaryOffer =
    casinoOffers.find((o) => o.featured_on_home) ?? casinoOffers[0];

  // Similar casinos — same category, excluding current
  const similar = data.casinos
    .filter(
      (c) =>
        c.active && c.id !== casino.id && c.category === casino.category,
    )
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  const rating = (casino.score / 20).toFixed(1);
  const stars = Math.round((casino.score / 100) * 5);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-2 text-sm text-text-muted">
        <Link href="/" className="transition-colors hover:text-gold">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/casino-offers"
          className="transition-colors hover:text-gold"
        >
          Casino Offers
        </Link>
        <span>/</span>
        <span className="text-text-primary">{casino.name}</span>
      </div>

      {/* Hero */}
      <section className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 card-glow lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          {/* Logo */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-bg-secondary overflow-hidden">
            {casino.logo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={casino.logo_url}
                alt={casino.name}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-3xl font-bold text-gold">
                {casino.name.charAt(0)}
              </span>
            )}
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-serif text-3xl font-bold sm:text-4xl">
                {casino.name}
              </h1>
              <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                {categoryLabel[casino.category] ?? casino.category}
              </span>
              {casino.has_sportsbook && (
                <span className="rounded-[var(--radius-badge)] border border-border-subtle px-2.5 py-0.5 text-xs text-text-secondary">
                  Sportsbook
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`h-5 w-5 ${
                      i < stars ? "text-gold" : "text-text-muted"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-text-secondary">
                {rating} / 5
              </span>
              <span className="text-xs text-text-muted">
                · Score {casino.score}/100
              </span>
            </div>
            {primaryOffer && (
              <p className="mt-3 text-lg text-gold">
                {primaryOffer.bonus_text}
              </p>
            )}
          </div>

          {/* Primary CTA */}
          {primaryOffer && (
            <div className="shrink-0">
              <a
                href={primaryOffer.affiliate_url}
                target="_blank"
                rel="noopener nofollow sponsored"
                className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {primaryOffer.cta_text || "Claim Offer"}
              </a>
              {primaryOffer.promo_code && (
                <p className="mt-3 text-center text-xs">
                  <span className="text-text-muted">Code: </span>
                  <code className="rounded border border-border-subtle bg-bg-secondary px-2 py-0.5 font-mono text-gold">
                    {primaryOffer.promo_code}
                  </code>
                </p>
              )}
            </div>
          )}
        </div>

        {/* Description */}
        {casino.description && (
          <div className="mt-8 border-t border-border-subtle pt-6">
            <p className="leading-relaxed text-text-secondary">
              {casino.description}
            </p>
          </div>
        )}
      </section>

      {/* All offers */}
      {casinoOffers.length > 0 && (
        <section className="mt-12">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            All offers from{" "}
            <span className="text-gold">{casino.name}</span>
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            {casinoOffers.length} active offer
            {casinoOffers.length === 1 ? "" : "s"} — verified by the LUGGO25
            team.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {casinoOffers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={{
                  ...offer,
                  casino_name: casino.name,
                  casino_score: casino.score,
                  casino_logo: casino.logo_url,
                }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Casino details */}
      <section className="mt-12">
        <h2 className="font-serif text-2xl font-bold sm:text-3xl">
          Casino <span className="text-gold">Details</span>
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              License
            </p>
            <p className="mt-2 text-sm font-medium">
              {casino.license || "—"}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Category
            </p>
            <p className="mt-2 text-sm font-medium">
              {categoryLabel[casino.category] ?? casino.category}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Sportsbook
            </p>
            <p className="mt-2 text-sm font-medium">
              {casino.has_sportsbook ? "Yes" : "No"}
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Website
            </p>
            {casino.website_url ? (
              <a
                href={casino.website_url}
                target="_blank"
                rel="noopener nofollow"
                className="mt-2 block truncate text-sm font-medium text-gold transition-colors hover:text-gold-light"
              >
                {casino.website_url.replace(/^https?:\/\//, "")}
              </a>
            ) : (
              <p className="mt-2 text-sm font-medium">—</p>
            )}
          </div>
        </div>

        {casino.payment_methods.length > 0 && (
          <div className="mt-6 rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Payment Methods
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {casino.payment_methods.map((pm) => (
                <span
                  key={pm}
                  className="rounded-[var(--radius-badge)] border border-border-subtle bg-bg-secondary px-3 py-1 text-xs font-medium text-text-secondary"
                >
                  {pm}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Similar casinos */}
      {similar.length > 0 && (
        <section className="mt-12">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Similar <span className="text-gold">Casinos</span>
            </h2>
            <Link
              href="/casinos"
              className="text-sm font-medium text-gold transition-colors hover:text-gold-light"
            >
              All casinos &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((c) => (
              <Link
                key={c.id}
                href={`/casinos/${c.slug}`}
                className="group flex flex-col rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow hover:card-glow-hover"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-bg-secondary overflow-hidden">
                  {c.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={c.logo_url}
                      alt={c.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-lg font-bold text-gold">
                      {c.name.charAt(0)}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-bold transition-colors group-hover:text-gold">
                  {c.name}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  Score {c.score}/100
                </p>
                <p className="mt-2 text-sm text-text-secondary line-clamp-2 flex-1">
                  {c.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
