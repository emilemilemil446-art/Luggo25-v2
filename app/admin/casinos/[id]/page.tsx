import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import type { Casino, CasinoOffer } from "@/data/casinos";
import { CasinoEditForm } from "@/components/admin/CasinoEditForm";

export const metadata: Metadata = {
  title: "Admin · Edit Casino",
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

export default async function EditCasinoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { casinos, offers } = getData();
  const casino = casinos.find((c) => c.id === id);
  if (!casino) notFound();

  const casinoOffers = offers.filter((o) => o.casino_id === id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8 lg:py-12">
      <div className="mb-8">
        <div className="mb-2 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/admin" className="transition-colors hover:text-gold">
            Admin
          </Link>
          <span>/</span>
          <Link href="/admin/casinos" className="transition-colors hover:text-gold">
            Casinos
          </Link>
          <span>/</span>
          <span className="text-text-primary">{casino.name}</span>
        </div>
        <h1 className="font-serif text-2xl font-bold sm:text-3xl">
          Edit <span className="text-gold">{casino.name}</span>
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          {casinoOffers.length} {casinoOffers.length === 1 ? "offer" : "offers"} · ID{" "}
          <code className="rounded bg-bg-card px-1.5 py-0.5 text-xs">{casino.id}</code>
        </p>
      </div>

      <CasinoEditForm casino={casino} offers={casinoOffers} />
    </div>
  );
}
