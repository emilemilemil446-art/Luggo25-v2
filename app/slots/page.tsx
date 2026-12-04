import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { SlotGame } from "@/data/slots";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Slots",
  description:
    "Hand-picked slot games with real RTP, volatility and max-win data from the LUGGO25 admin.",
};

interface SlotData {
  slots: SlotGame[];
}

function readSlots(): SlotGame[] {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "slots.json"),
      "utf-8",
    );
    const parsed = JSON.parse(raw) as SlotData;
    return parsed.slots.filter((s) => s.active);
  } catch {
    return [];
  }
}

const volatilityLabel: Record<string, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export default function SlotsPage() {
  const slots = readSlots();
  const providers = Array.from(new Set(slots.map((s) => s.provider))).sort();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Slots</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Slot <span className="text-gold">Database</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Every slot reviewed with real data — RTP, volatility and max-win
          verified before it ships.
        </p>
      </div>

      {slots.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow lg:p-16">
          <h2 className="font-serif text-xl font-bold sm:text-2xl">
            Slots coming soon
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">
            Add slots via the admin to see them here.
          </p>
        </div>
      ) : (
        <>
          {/* Provider filters — visual only, stateless on this pass */}
          {providers.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-3">
              <span className="rounded-[var(--radius-badge)] border border-gold bg-gold-muted px-4 py-2 text-sm font-medium text-gold">
                All Providers
              </span>
              {providers.map((p) => (
                <span
                  key={p}
                  className="rounded-[var(--radius-badge)] border border-border-subtle px-4 py-2 text-sm font-medium text-text-secondary"
                >
                  {p}
                </span>
              ))}
            </div>
          )}

          {/* Slots grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {slots.map((slot) => (
              <div
                key={slot.id}
                className="group rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover overflow-hidden"
              >
                {/* Image */}
                <div className="aspect-[4/3] bg-bg-secondary overflow-hidden">
                  {slot.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={slot.image_url}
                      alt={slot.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-3xl font-bold text-gold/40">
                        {slot.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <p className="text-xs font-medium text-gold">
                    {slot.provider}
                  </p>
                  <h2 className="mt-1 font-bold leading-snug">{slot.name}</h2>

                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border-subtle pt-3">
                    <div>
                      <p className="text-xs text-text-muted">RTP</p>
                      <p className="text-sm font-semibold">
                        {slot.rtp.toFixed(2)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Vol.</p>
                      <p className="text-sm font-semibold">
                        {volatilityLabel[slot.volatility] ?? slot.volatility}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Max Win</p>
                      <p className="text-sm font-semibold text-gold">
                        {slot.max_win}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
