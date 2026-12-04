"use client";

import { useMemo, useState } from "react";
import type { Casino, CasinoOffer, CasinoCategory, OfferTag } from "@/data/casinos";
import { OfferCard } from "@/components/OfferCard";

type FilterId = "all" | CasinoCategory | OfferTag;
type FilterScope = "casino" | "offer";

interface Props {
  casinos: Casino[];
  offers: CasinoOffer[];
}

const FILTERS: { id: FilterId; label: string; scope: FilterScope | "all" }[] = [
  { id: "all", label: "All", scope: "all" },
  { id: "exclusive", label: "Exclusive", scope: "casino" },
  { id: "crypto", label: "Crypto", scope: "casino" },
  { id: "fiat", label: "Fiat", scope: "casino" },
  { id: "high_roller", label: "High Roller", scope: "offer" },
  { id: "free_spins", label: "Free Spins", scope: "offer" },
  { id: "no_deposit", label: "No Deposit", scope: "offer" },
];

export function CasinoOffersGrid({ casinos, offers }: Props) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");

  const enriched = useMemo(() => {
    const casinoById = new Map(casinos.map((c) => [c.id, c]));
    return offers
      .filter((o) => o.active)
      .map((offer) => {
        const c = casinoById.get(offer.casino_id);
        return c
          ? {
              offer: {
                ...offer,
                casino_name: c.name,
                casino_score: c.score,
                casino_logo: c.logo_url,
              },
              casino: c,
            }
          : null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [casinos, offers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const activeFilter = FILTERS.find((f) => f.id === filter);
    return enriched
      .filter(({ offer, casino }) => {
        if (!activeFilter || activeFilter.scope === "all") return true;
        if (activeFilter.scope === "casino") {
          return casino.category === filter;
        }
        // offer-tag scope
        return (offer.tags ?? []).includes(filter as OfferTag);
      })
      .filter(({ offer, casino }) =>
        q.length === 0
          ? true
          : casino.name.toLowerCase().includes(q) ||
            offer.bonus_text.toLowerCase().includes(q) ||
            offer.title.toLowerCase().includes(q)
      )
      .sort((a, b) => (b.casino.score ?? 0) - (a.casino.score ?? 0));
  }, [enriched, filter, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Casino and offer filters"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-[var(--radius-button)] border px-4 py-2 text-sm font-medium transition-all ${
                filter === f.id
                  ? "border-gold bg-gold text-bg-primary"
                  : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-gold hover:text-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative lg:w-72">
          <label htmlFor="casino-search" className="sr-only">
            Search casinos
          </label>
          <input
            id="casino-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search casinos or bonuses..."
            className="w-full rounded-[var(--radius-button)] border border-border-subtle bg-bg-card px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-border-gold focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-12 text-center">
          <p className="text-text-secondary">
            {query
              ? `No offers match "${query}" in this filter.`
              : "No offers in this filter yet."}
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-text-muted">
            Showing {filtered.length} {filtered.length === 1 ? "offer" : "offers"}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(({ offer }) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
