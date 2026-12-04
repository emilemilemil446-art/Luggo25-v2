"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Casino, CasinoOffer, CasinoCategory, OfferTag } from "@/data/casinos";

const CATEGORIES: CasinoCategory[] = ["exclusive", "crypto", "fiat"];
const TAG_OPTIONS: OfferTag[] = [
  "welcome",
  "free_spins",
  "no_deposit",
  "high_roller",
  "cashback",
  "reload",
  "tournament",
];

interface Props {
  casino: Casino;
  offers: CasinoOffer[];
}

export function CasinoEditForm({ casino, offers: initialOffers }: Props) {
  const router = useRouter();
  const [c, setC] = useState<Casino>(casino);
  const [offers, setOffers] = useState<CasinoOffer[]>(initialOffers);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function saveCasino() {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/casinos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(c),
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg({ type: "ok", text: "Casino saved." });
      router.refresh();
    } catch (e) {
      setMsg({ type: "err", text: `Save failed: ${e instanceof Error ? e.message : "unknown"}` });
    } finally {
      setSaving(false);
    }
  }

  async function saveOffer(offer: CasinoOffer) {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/casino-offers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(offer),
      });
      if (!res.ok) throw new Error(await res.text());
      setMsg({ type: "ok", text: `Offer "${offer.title}" saved.` });
      router.refresh();
    } catch (e) {
      setMsg({ type: "err", text: `Save failed: ${e instanceof Error ? e.message : "unknown"}` });
    } finally {
      setSaving(false);
    }
  }

  async function deleteOffer(offerId: string) {
    if (!confirm("Delete this offer?")) return;
    setSaving(true);
    try {
      const res = await fetch("/api/casino-offers", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: offerId }),
      });
      if (!res.ok) throw new Error(await res.text());
      setOffers((prev) => prev.filter((o) => o.id !== offerId));
      setMsg({ type: "ok", text: "Offer deleted." });
    } catch (e) {
      setMsg({ type: "err", text: `Delete failed: ${e instanceof Error ? e.message : "unknown"}` });
    } finally {
      setSaving(false);
    }
  }

  async function deleteCasino() {
    if (!confirm(`Delete casino ${c.name}? This cannot be undone.`)) return;
    setSaving(true);
    try {
      const res = await fetch("/api/casinos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: c.id }),
      });
      if (!res.ok) throw new Error(await res.text());
      router.push("/admin/casinos");
    } catch (e) {
      setMsg({ type: "err", text: `Delete failed: ${e instanceof Error ? e.message : "unknown"}` });
    } finally {
      setSaving(false);
    }
  }

  async function addOffer() {
    const newOffer: CasinoOffer = {
      id: `${c.id}-offer-${Date.now()}`,
      casino_id: c.id,
      title: "New Offer",
      bonus_text: "",
      bonus_terms: "",
      promo_code: "",
      affiliate_url: c.website_url,
      cta_text: "Claim Bonus",
      tags: ["welcome"],
      featured_on_home: false,
      sort_order: offers.length + 1,
      active: true,
    };
    setSaving(true);
    try {
      const res = await fetch("/api/casino-offers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOffer),
      });
      if (!res.ok) throw new Error(await res.text());
      setOffers((prev) => [...prev, newOffer]);
      setMsg({ type: "ok", text: "Offer added." });
    } catch (e) {
      setMsg({ type: "err", text: `Add failed: ${e instanceof Error ? e.message : "unknown"}` });
    } finally {
      setSaving(false);
    }
  }

  function updateOffer(idx: number, patch: Partial<CasinoOffer>) {
    setOffers((prev) => prev.map((o, i) => (i === idx ? { ...o, ...patch } : o)));
  }

  return (
    <div className="space-y-8">
      {msg && (
        <div
          className={`rounded-[var(--radius-card)] border p-3 text-sm ${
            msg.type === "ok"
              ? "border-green-500/30 bg-green-500/10 text-green-500"
              : "border-red-500/30 bg-red-500/10 text-red-500"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Casino form */}
      <section className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
        <h2 className="mb-4 font-serif text-lg font-bold">Casino Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <input className={inputCls} value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} />
          </Field>
          <Field label="Slug">
            <input className={inputCls} value={c.slug} onChange={(e) => setC({ ...c, slug: e.target.value })} />
          </Field>
          <Field label="Logo URL">
            <input className={inputCls} value={c.logo_url} onChange={(e) => setC({ ...c, logo_url: e.target.value })} placeholder="/assets/logos/..." />
          </Field>
          <Field label="Website URL">
            <input className={inputCls} value={c.website_url} onChange={(e) => setC({ ...c, website_url: e.target.value })} />
          </Field>
          <Field label="Category">
            <select className={inputCls} value={c.category} onChange={(e) => setC({ ...c, category: e.target.value as CasinoCategory })}>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </Field>
          <Field label="Score (1-100)">
            <input type="number" min={1} max={100} className={inputCls} value={c.score} onChange={(e) => setC({ ...c, score: Number(e.target.value) })} />
          </Field>
          <Field label="License">
            <input className={inputCls} value={c.license} onChange={(e) => setC({ ...c, license: e.target.value })} />
          </Field>
          <Field label="Payment Methods (comma-separated)">
            <input className={inputCls} value={c.payment_methods.join(", ")} onChange={(e) => setC({ ...c, payment_methods: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
          </Field>
          <Field label="Description" full>
            <textarea rows={2} className={inputCls} value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input type="checkbox" checked={c.has_sportsbook} onChange={(e) => setC({ ...c, has_sportsbook: e.target.checked })} />
            Has sportsbook
          </label>
          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input type="checkbox" checked={c.active} onChange={(e) => setC({ ...c, active: e.target.checked })} />
            Active (visible on site)
          </label>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <button onClick={deleteCasino} disabled={saving} className="rounded-[var(--radius-button)] border border-red-500/40 px-4 py-2 text-sm font-medium text-red-500 transition-all hover:bg-red-500/10 disabled:opacity-50">
            Delete Casino
          </button>
          <button onClick={saveCasino} disabled={saving} className="rounded-[var(--radius-button)] bg-gold px-4 py-2 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light disabled:opacity-50">
            {saving ? "Saving..." : "Save Casino"}
          </button>
        </div>
      </section>

      {/* Offers */}
      <section className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-lg font-bold">Offers ({offers.length})</h2>
          <button onClick={addOffer} disabled={saving} className="rounded-[var(--radius-button)] border border-border-gold px-3 py-1.5 text-sm font-medium text-gold transition-all hover:bg-gold/10 disabled:opacity-50">
            + Add Offer
          </button>
        </div>
        <div className="space-y-6">
          {offers.length === 0 && (
            <p className="text-sm text-text-muted">No offers yet. Click &quot;Add Offer&quot; to create one.</p>
          )}
          {offers.map((o, idx) => (
            <div key={o.id} className="rounded-[var(--radius-card)] border border-border-subtle p-4">
              <div className="mb-3 flex items-center justify-between">
                <code className="text-xs text-text-muted">{o.id}</code>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <input type="checkbox" checked={o.active} onChange={(e) => updateOffer(idx, { active: e.target.checked })} />
                    Active
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-gold">
                    <input type="checkbox" checked={o.featured_on_home} onChange={(e) => updateOffer(idx, { featured_on_home: e.target.checked })} />
                    ★ Featured
                  </label>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Title">
                  <input className={inputCls} value={o.title} onChange={(e) => updateOffer(idx, { title: e.target.value })} />
                </Field>
                <Field label="CTA text">
                  <input className={inputCls} value={o.cta_text} onChange={(e) => updateOffer(idx, { cta_text: e.target.value })} />
                </Field>
                <Field label="Bonus text" full>
                  <input className={inputCls} value={o.bonus_text} onChange={(e) => updateOffer(idx, { bonus_text: e.target.value })} placeholder="e.g. 200% up to $2,000 + 50 FS" />
                </Field>
                <Field label="Terms" full>
                  <textarea rows={2} className={inputCls} value={o.bonus_terms} onChange={(e) => updateOffer(idx, { bonus_terms: e.target.value })} />
                </Field>
                <Field label="Promo code">
                  <input className={inputCls} value={o.promo_code} onChange={(e) => updateOffer(idx, { promo_code: e.target.value })} />
                </Field>
                <Field label="Affiliate URL">
                  <input className={inputCls} value={o.affiliate_url} onChange={(e) => updateOffer(idx, { affiliate_url: e.target.value })} />
                </Field>
                <Field label="Sort order (lower = earlier)">
                  <input type="number" className={inputCls} value={o.sort_order} onChange={(e) => updateOffer(idx, { sort_order: Number(e.target.value) })} />
                </Field>
                <Field label="Tags">
                  <div className="flex flex-wrap gap-1.5">
                    {TAG_OPTIONS.map((tag) => {
                      const selected = o.tags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            const next = selected ? o.tags.filter((t) => t !== tag) : [...o.tags, tag];
                            updateOffer(idx, { tags: next });
                          }}
                          className={`rounded-[var(--radius-badge)] border px-2 py-0.5 text-xs transition-all ${
                            selected
                              ? "border-gold bg-gold/20 text-gold"
                              : "border-border-subtle text-text-muted hover:border-border-gold"
                          }`}
                        >
                          {tag.replace("_", " ")}
                        </button>
                      );
                    })}
                  </div>
                </Field>
              </div>
              <div className="mt-3 flex items-center justify-end gap-2">
                <button onClick={() => deleteOffer(o.id)} disabled={saving} className="text-sm text-red-500 hover:text-red-400 disabled:opacity-50">
                  Delete
                </button>
                <button onClick={() => saveOffer(o)} disabled={saving} className="rounded-[var(--radius-button)] bg-gold/90 px-3 py-1.5 text-sm font-semibold text-bg-primary transition-all hover:bg-gold disabled:opacity-50">
                  Save Offer
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-[var(--radius-button)] border border-border-subtle bg-bg-secondary px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-border-gold focus:outline-none";
