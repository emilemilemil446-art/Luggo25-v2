"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Casino, CasinoCategory } from "@/data/casinos";

const CATEGORIES: CasinoCategory[] = ["exclusive", "crypto", "fiat"];

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function NewCasinoForm() {
  const router = useRouter();
  const [c, setC] = useState<Casino>({
    id: "",
    name: "",
    slug: "",
    logo_url: "",
    description: "",
    website_url: "",
    category: "crypto",
    score: 80,
    payment_methods: [],
    has_sportsbook: false,
    license: "",
    active: true,
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  function setName(name: string) {
    setC({ ...c, name, slug: c.slug || slugify(name), id: c.id || slugify(name) });
  }

  async function create() {
    if (!c.name || !c.id) {
      setErr("Name is required.");
      return;
    }
    setSaving(true);
    setErr(null);
    try {
      const res = await fetch("/api/casinos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(c),
      });
      if (!res.ok) throw new Error(await res.text());
      router.push(`/admin/casinos/${c.id}`);
    } catch (e) {
      setErr(`Create failed: ${e instanceof Error ? e.message : "unknown"}`);
      setSaving(false);
    }
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-6">
      {err && (
        <div className="mb-4 rounded-[var(--radius-card)] border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
          {err}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name *">
          <input className={inputCls} value={c.name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Royal Rook" />
        </Field>
        <Field label="ID / Slug">
          <input className={inputCls} value={c.id} onChange={(e) => setC({ ...c, id: slugify(e.target.value), slug: slugify(e.target.value) })} placeholder="auto from name" />
        </Field>
        <Field label="Website URL">
          <input className={inputCls} value={c.website_url} onChange={(e) => setC({ ...c, website_url: e.target.value })} placeholder="https://..." />
        </Field>
        <Field label="Logo URL">
          <input className={inputCls} value={c.logo_url} onChange={(e) => setC({ ...c, logo_url: e.target.value })} placeholder="/assets/logos/... or https://..." />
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
          <input className={inputCls} value={c.license} onChange={(e) => setC({ ...c, license: e.target.value })} placeholder="e.g. Curacao, MGA" />
        </Field>
        <Field label="Payment Methods (comma-separated)">
          <input className={inputCls} value={c.payment_methods.join(", ")} onChange={(e) => setC({ ...c, payment_methods: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} placeholder="BTC, ETH, Visa" />
        </Field>
        <Field label="Description" full>
          <textarea rows={2} className={inputCls} value={c.description} onChange={(e) => setC({ ...c, description: e.target.value })} placeholder="One-sentence pitch." />
        </Field>
        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input type="checkbox" checked={c.has_sportsbook} onChange={(e) => setC({ ...c, has_sportsbook: e.target.checked })} />
          Has sportsbook
        </label>
        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input type="checkbox" checked={c.active} onChange={(e) => setC({ ...c, active: e.target.checked })} />
          Active (show on site)
        </label>
      </div>
      <div className="mt-6 flex items-center justify-end gap-3">
        <button onClick={() => router.push("/admin/casinos")} className="text-sm text-text-muted hover:text-gold">
          Cancel
        </button>
        <button onClick={create} disabled={saving || !c.name} className="rounded-[var(--radius-button)] bg-gold px-4 py-2 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light disabled:opacity-50">
          {saving ? "Creating..." : "Create & Edit Offers →"}
        </button>
      </div>
      <p className="mt-4 text-xs text-text-muted">
        After creating, you&apos;ll land on the edit page where you can add offers (welcome bonus, free spins, etc.).
      </p>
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
