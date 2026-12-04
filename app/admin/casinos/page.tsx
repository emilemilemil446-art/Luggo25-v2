import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";

export const metadata: Metadata = {
  title: "Admin · Casinos",
};

export const dynamic = "force-dynamic";

interface CasinoData {
  casinos: Casino[];
  offers: CasinoOffer[];
}

function getData(): CasinoData {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "casinos.json"),
      "utf-8"
    );
    return JSON.parse(raw) as CasinoData;
  } catch {
    return { casinos: [], offers: [] };
  }
}

export default function AdminCasinosPage() {
  const { casinos, offers } = getData();
  const offersByCasino = new Map<string, CasinoOffer[]>();
  offers.forEach((o) => {
    const list = offersByCasino.get(o.casino_id) ?? [];
    list.push(o);
    offersByCasino.set(o.casino_id, list);
  });
  const featuredCount = offers.filter((o) => o.featured_on_home && o.active).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-text-muted">
            <Link href="/admin" className="transition-colors hover:text-gold">
              Admin
            </Link>
            <span>/</span>
            <span className="text-text-primary">Casinos</span>
          </div>
          <h1 className="font-serif text-2xl font-bold sm:text-3xl">
            Casinos <span className="text-gold">&amp; Offers</span>
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            {casinos.length} casinos · {offers.length} offers ·{" "}
            <span className={featuredCount === 4 ? "text-gold" : "text-yellow-500"}>
              {featuredCount} / 4 featured on homepage
            </span>
          </p>
        </div>
        <a
          href="/admin/casinos/new"
          className="rounded-[var(--radius-button)] border border-border-gold bg-gold px-4 py-2 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light"
        >
          + New Casino
        </a>
      </div>

      {featuredCount !== 4 && (
        <div className="mb-6 rounded-[var(--radius-card)] border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-500">
          Homepage featured cap is 4. Currently {featuredCount} active featured offers.
          {featuredCount > 4 && " Only first 4 by sort_order will show."}
          {featuredCount < 4 && " Add more by toggling an offer to featured."}
        </div>
      )}

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border-subtle bg-bg-secondary text-left">
            <tr>
              <th className="px-4 py-3 font-medium text-text-muted">Casino</th>
              <th className="px-4 py-3 font-medium text-text-muted">Category</th>
              <th className="px-4 py-3 font-medium text-text-muted">Score</th>
              <th className="px-4 py-3 font-medium text-text-muted">Offers</th>
              <th className="px-4 py-3 font-medium text-text-muted">Featured</th>
              <th className="px-4 py-3 font-medium text-text-muted">Status</th>
              <th className="px-4 py-3 font-medium text-text-muted"></th>
            </tr>
          </thead>
          <tbody>
            {casinos.map((c) => {
              const casinoOffers = offersByCasino.get(c.id) ?? [];
              const featured = casinoOffers.filter((o) => o.featured_on_home && o.active).length;
              return (
                <tr
                  key={c.id}
                  className="border-b border-border-subtle last:border-b-0 transition-colors hover:bg-bg-card-hover"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-md bg-bg-secondary">
                        {c.logo_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={c.logo_url} alt={c.name} className="h-full w-full object-contain" />
                        ) : (
                          <span className="text-xs font-bold text-gold">{c.name.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-text-primary">{c.name}</div>
                        <div className="text-xs text-text-muted">{c.slug}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-[var(--radius-badge)] bg-gold/10 px-2 py-0.5 text-xs font-medium text-gold">
                      {c.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-text-secondary">{c.score}</td>
                  <td className="px-4 py-3 text-text-secondary">
                    {casinoOffers.length}
                  </td>
                  <td className="px-4 py-3">
                    {featured > 0 ? (
                      <span className="text-gold">★ {featured}</span>
                    ) : (
                      <span className="text-text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {c.active ? (
                      <span className="inline-flex items-center gap-1 text-green-500">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-text-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-text-muted" /> Off
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <a
                      href={`/admin/casinos/${c.id}`}
                      className="text-sm font-medium text-gold hover:text-gold-light"
                    >
                      Edit →
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-text-muted">
        <span>Showing {casinos.length} of {casinos.length} casinos</span>
        <span>
          Edit via <code className="rounded bg-bg-card px-1.5 py-0.5 text-xs">/admin/casinos/[id]</code>{" "}
          · API: <code className="rounded bg-bg-card px-1.5 py-0.5 text-xs">POST/PUT/DELETE /api/casinos</code>
        </span>
      </div>
    </div>
  );
}
