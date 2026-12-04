import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clips",
  description:
    "Stream clips from LUGGO25 coming soon — live highlights and big wins managed through the admin.",
};

export default function ClipsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">Clips</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Stream <span className="text-gold">Clips</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Big wins, insane multipliers and the best moments from live sessions
          will land here. Every clip verified before it goes live.
        </p>
      </div>

      {/* Empty state */}
      <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow lg:p-16">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold-muted">
          <svg
            className="h-6 w-6 text-gold"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
        </div>
        <h2 className="font-serif text-xl font-bold sm:text-2xl">
          Clips coming soon
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">
          Clips are being uploaded through the admin. Follow the live stream in
          the meantime — status is shown on the homepage when Luggo25 goes
          live.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="https://twitch.tv/luggo25"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Watch on Twitch
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
