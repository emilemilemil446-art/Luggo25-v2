"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { GiveawayType } from "@/lib/giveaway/types";

export default function NewGiveawayPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    prize_description: "",
    prize_value: "",
    prize_image_url: "",
    type: "weekly" as GiveawayType,
    starts_at: "",
    ends_at: "",
    max_entries_per_user: "1",
    sponsor_name: "",
    sponsor_logo_url: "",
    sponsor_link: "",
    status: "draft" as "draft" | "active",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      // Auto-generate slug from title
      ...(name === "title"
        ? {
            slug: value
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const body = {
      title: form.title,
      slug: form.slug,
      description: form.description || undefined,
      prize_description: form.prize_description,
      prize_value: form.prize_value ? Number(form.prize_value) : undefined,
      prize_image_url: form.prize_image_url || undefined,
      type: form.type,
      starts_at: new Date(form.starts_at).toISOString(),
      ends_at: new Date(form.ends_at).toISOString(),
      max_entries_per_user: Number(form.max_entries_per_user) || 1,
      sponsor_name: form.sponsor_name || undefined,
      sponsor_logo_url: form.sponsor_logo_url || undefined,
      sponsor_link: form.sponsor_link || undefined,
      status: form.status,
    };

    try {
      const res = await fetch("/api/giveaway", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create giveaway");
        return;
      }
      router.push("/admin/giveaways");
    } catch {
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-text-dim">
        <Link href="/admin/giveaways" className="transition-colors hover:text-gold">
          Giveaways
        </Link>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
        <span className="text-text-secondary">New</span>
      </nav>

      <h1 className="mb-8 text-2xl font-bold text-text-primary">Create Giveaway</h1>

      {error && (
        <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic info */}
        <section className="rounded-xl border border-border-subtle bg-bg-card p-6">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-text-dim">
            Basic Info
          </h2>
          <div className="space-y-5">
            <FieldGroup label="Title" required>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Weekly Crypto Giveaway"
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>

            <FieldGroup label="Slug" required>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                required
                placeholder="weekly-crypto-giveaway"
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>

            <FieldGroup label="Description">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Describe the giveaway..."
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 resize-none"
              />
            </FieldGroup>

            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup label="Type" required>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="special">Special</option>
                </select>
              </FieldGroup>

              <FieldGroup label="Status">
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                </select>
              </FieldGroup>
            </div>
          </div>
        </section>

        {/* Prize */}
        <section className="rounded-xl border border-border-subtle bg-bg-card p-6">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-text-dim">
            Prize
          </h2>
          <div className="space-y-5">
            <FieldGroup label="Prize Description" required>
              <input
                name="prize_description"
                value={form.prize_description}
                onChange={handleChange}
                required
                placeholder="$500 in Bitcoin"
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>

            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup label="Prize Value ($)">
                <input
                  name="prize_value"
                  type="number"
                  value={form.prize_value}
                  onChange={handleChange}
                  placeholder="500"
                  min="0"
                  step="0.01"
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                />
              </FieldGroup>

              <FieldGroup label="Max Entries Per User">
                <input
                  name="max_entries_per_user"
                  type="number"
                  value={form.max_entries_per_user}
                  onChange={handleChange}
                  min="1"
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                />
              </FieldGroup>
            </div>

            <FieldGroup label="Prize Image">
              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const fd = new FormData();
                    fd.append("file", file);
                    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                    const data = await res.json();
                    if (data.url) setForm(f => ({ ...f, prize_image_url: data.url }));
                  }}
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary file:mr-4 file:rounded file:border-0 file:bg-gold/20 file:px-3 file:py-1 file:text-xs file:text-gold"
                />
                {form.prize_image_url && <img src={form.prize_image_url} alt="Preview" className="h-20 rounded-lg object-cover" />}
              </div>
            </FieldGroup>
          </div>
        </section>

        {/* Schedule */}
        <section className="rounded-xl border border-border-subtle bg-bg-card p-6">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-text-dim">
            Schedule
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <FieldGroup label="Starts At" required>
              <input
                name="starts_at"
                type="datetime-local"
                value={form.starts_at}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>

            <FieldGroup label="Ends At" required>
              <input
                name="ends_at"
                type="datetime-local"
                value={form.ends_at}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>
          </div>
        </section>

        {/* Sponsor */}
        <section className="rounded-xl border border-border-subtle bg-bg-card p-6">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-text-dim">
            Sponsor (Optional)
          </h2>
          <div className="space-y-5">
            <FieldGroup label="Sponsor Name">
              <input
                name="sponsor_name"
                value={form.sponsor_name}
                onChange={handleChange}
                placeholder="StakePrix"
                className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
              />
            </FieldGroup>

            <div className="grid gap-5 sm:grid-cols-2">
              <FieldGroup label="Sponsor Logo">
                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const fd = new FormData();
                      fd.append("file", file);
                      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                      const data = await res.json();
                      if (data.url) setForm(f => ({ ...f, sponsor_logo_url: data.url }));
                    }}
                    className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary file:mr-4 file:rounded file:border-0 file:bg-gold/20 file:px-3 file:py-1 file:text-xs file:text-gold"
                  />
                  {form.sponsor_logo_url && <img src={form.sponsor_logo_url} alt="Sponsor" className="h-12 rounded object-contain" />}
                </div>
              </FieldGroup>

              <FieldGroup label="Sponsor Link">
                <input
                  name="sponsor_link"
                  value={form.sponsor_link}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-border-subtle bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-dim focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30"
                />
              </FieldGroup>
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex items-center justify-end gap-4">
          <Link
            href="/admin/giveaways"
            className="rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] bg-gold px-6 py-2.5 text-sm font-semibold text-bg-primary transition-all hover:bg-gold-light active:scale-[0.97] disabled:opacity-60"
          >
            {saving ? "Creating..." : "Create Giveaway"}
          </button>
        </div>
      </form>
    </div>
  );
}

function FieldGroup({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-text-secondary">
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </span>
      {children}
    </label>
  );
}
