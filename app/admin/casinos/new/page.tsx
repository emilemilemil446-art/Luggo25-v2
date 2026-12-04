import type { Metadata } from "next";
import Link from "next/link";
import { NewCasinoForm } from "@/components/admin/NewCasinoForm";

export const metadata: Metadata = {
  title: "Admin · New Casino",
};

export default function NewCasinoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8 lg:py-12">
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
          <span className="text-text-primary">New</span>
        </div>
        <h1 className="font-serif text-2xl font-bold sm:text-3xl">
          Add <span className="text-gold">Casino</span>
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Fill in the basics. You can add offers and fine-tune on the next screen.
        </p>
      </div>

      <NewCasinoForm />
    </div>
  );
}
