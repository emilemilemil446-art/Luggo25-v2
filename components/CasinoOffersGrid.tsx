"use client";

import { useMemo, useState } from "react";
import type { Casino, CasinoOffer } from "@/data/casinos";
import { OfferCard } from "@/components/OfferCard";

type CategoryTab = "all" | "exclusive" | "crypto" | "fiat" | "new";

interface Props {
  casinos: Casino[];
  offers: CasinoOffer[];
}

const TABS: { id: CategoryTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "exclusive", label: "Exclusive" },
  { id: "crypto", label: "Crypto" },
  { id: "fiat", label: "Fiat" },
  { id: "new", label: "New" },
];

export function CasinoOffersGrid({ casinos, offers }: Props) {
  const [tab, setTab] = useState<CategoryTab>("all");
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
    return enriched
      .filter(({ casino }) => (tab === "all" ? true : casino.category === tab))
      .filter(({ offer, casino }) =>
        q.length === 0
          ? true
          : casino.name.toLowerCase().includes(q) ||
            offer.bonus_text.toLowerCase().includes(q) ||
            offer.title.toLowerCase().includes(q)
      )
      .sort((a, b) => (b.casino.score ?? 0) - (a.casino.score ?? 0));
  }, [enriched, tab, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Casino categories"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-[var(--radius-button)] border px-4 py-2 text-sm font-medium transition-all ${
                tab === t.id
                  ? "border-gold bg-gold text-bg-primary"
                  : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-gold hover:text-gold"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-72">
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
              ? `No offers match "${query}" in this category.`
              : "No offers in this category yet."}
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
