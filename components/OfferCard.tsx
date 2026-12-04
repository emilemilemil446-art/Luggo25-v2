import type { CasinoOffer } from "@/data/casinos";

interface OfferCardProps {
  offer: CasinoOffer & {
    casino_name?: string;
    casino_score?: number;
    casino_logo?: string;
  };
}

export function OfferCard({ offer }: OfferCardProps) {
  const name = offer.casino_name ?? "Casino";
  const score = offer.casino_score ?? 0;
  const stars = Math.round((score / 100) * 5);
  const hasLogo = offer.casino_logo && offer.casino_logo.length > 0;

  return (
    <div className="group flex flex-col rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6 transition-all duration-200 hover:border-border-gold card-glow hover:card-glow-hover">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-bg-secondary overflow-hidden">
        {hasLogo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={offer.casino_logo!} alt={name} className="h-full w-full object-contain" />
        ) : (
          <span className="text-lg font-bold text-gold">{name.charAt(0)}</span>
        )}
      </div>

      <span className="mb-3 inline-block w-fit rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
        {offer.title}
      </span>

      <h3 className="text-lg font-bold">{name}</h3>
      <p className="mt-1 text-sm text-gold">{offer.bonus_text}</p>

      {score > 0 && (
        <div className="mt-4 flex items-center gap-1.5">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className={`h-4 w-4 ${i < stars ? "text-gold" : "text-text-muted"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-text-secondary">{(score / 20).toFixed(1)}</span>
        </div>
      )}

      {offer.bonus_terms && (
        <p className="mt-3 text-xs text-text-muted line-clamp-2">{offer.bonus_terms}</p>
      )}

      {offer.promo_code && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          <span className="text-text-muted">Code:</span>
          <code className="rounded border border-border-subtle bg-bg-secondary px-2 py-0.5 font-mono text-gold">
            {offer.promo_code}
          </code>
        </div>
      )}

      <a
        href={offer.affiliate_url}
        target="_blank"
        rel="noopener nofollow sponsored"
        className="mt-6 block w-full rounded-[var(--radius-button)] border border-border-gold py-2.5 text-center text-sm font-semibold text-gold transition-all group-hover:bg-gold group-hover:text-bg-primary"
      >
        {offer.cta_text || "Claim Offer"}
      </a>
    </div>
  );
}
