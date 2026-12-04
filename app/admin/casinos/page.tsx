import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manage Casinos",
};

const casinosList = [
  { id: 1, name: "Stake", status: "Published", offers: 3, rating: 4.9, lastUpdated: "Nov 28" },
  { id: 2, name: "Roobet", status: "Published", offers: 2, rating: 4.7, lastUpdated: "Nov 25" },
  { id: 3, name: "BC.Game", status: "Draft", offers: 1, rating: 4.8, lastUpdated: "Nov 22" },
  { id: 4, name: "Duelbits", status: "Published", offers: 2, rating: 4.6, lastUpdated: "Nov 20" },
  { id: 5, name: "Shuffle", status: "Review", offers: 1, rating: 4.8, lastUpdated: "Nov 18" },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Published: "bg-success/15 text-success",
    Draft: "bg-warning/15 text-warning",
    Review: "bg-gold-muted text-gold",
  };

  return (
    <span className={`rounded-[var(--radius-badge)] px-2.5 py-0.5 text-xs font-semibold ${styles[status] || ""}`}>
      {status}
    </span>
  );
}

export default function AdminCasinosPage() {
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Casino Management</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Add, edit, and manage casino reviews and offers
          </p>
        </div>
        <button className="gold-gradient shrink-0 rounded-[var(--radius-button)] px-6 py-2.5 text-sm font-bold text-bg-primary">
          + Add Casino
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-subtle card-glow">
        {/* Header */}
        <div className="hidden grid-cols-[1fr_6rem_4rem_4rem_5rem_6rem] gap-4 border-b border-border-subtle bg-bg-card px-6 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted sm:grid">
          <span>Casino</span>
          <span>Status</span>
          <span className="text-center">Offers</span>
          <span className="text-center">Rating</span>
          <span>Updated</span>
          <span className="text-right">Actions</span>
        </div>

        {/* Rows */}
        {casinosList.map((casino) => (
          <div
            key={casino.id}
            className="flex flex-col gap-3 border-b border-border-subtle px-6 py-4 transition-colors hover:bg-bg-card/50 sm:grid sm:grid-cols-[1fr_6rem_4rem_4rem_5rem_6rem] sm:items-center sm:gap-4"
          >
            <div className="font-bold">{casino.name}</div>
            <div>
              <StatusBadge status={casino.status} />
            </div>
            <div className="text-center text-sm">{casino.offers}</div>
            <div className="text-center text-sm text-gold">{casino.rating}</div>
            <div className="text-sm text-text-muted">{casino.lastUpdated}</div>
            <div className="flex justify-end gap-2">
              <button className="rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:text-gold">
                Edit
              </button>
              <button className="rounded px-2 py-1 text-xs text-text-secondary transition-colors hover:text-error">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
