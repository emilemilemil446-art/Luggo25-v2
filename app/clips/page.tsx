import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { Clip } from "@/data/clips";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clips",
  description:
    "Stream clips from LUGGO25 — big wins and highlights from live sessions.",
};

interface ClipData {
  clips: Clip[];
}

function readClips(): Clip[] {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "clips.json"),
      "utf-8",
    );
    const parsed = JSON.parse(raw) as ClipData;
    return (parsed.clips ?? []).sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
  } catch {
    return [];
  }
}

function formatViews(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return `${n}`;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default function ClipsPage() {
  const clips = readClips();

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
          Big wins, insane multipliers and the best moments from live sessions.
        </p>
      </div>

      {clips.length === 0 ? (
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
            LuggoClip integration is in progress. Catch the live stream on
            Twitch in the meantime.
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
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clips.map((clip) => (
            <a
              key={clip.id}
              href={clip.video_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
            >
              <div className="relative aspect-video bg-bg-secondary overflow-hidden">
                {clip.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={clip.thumbnail_url}
                    alt={clip.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                ) : null}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-primary/80 text-gold transition-transform group-hover:scale-110">
                    <svg
                      className="ml-1 h-6 w-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 rounded bg-bg-primary/80 px-2 py-0.5 text-xs font-medium">
                  {clip.duration}
                </span>
                {clip.multiplier && (
                  <span className="absolute left-2 top-2 rounded bg-gold px-2 py-0.5 text-xs font-bold text-bg-primary">
                    {clip.multiplier}
                  </span>
                )}
              </div>

              <div className="p-4">
                <h2 className="font-bold leading-snug transition-colors group-hover:text-gold">
                  {clip.title}
                </h2>
                <div className="mt-2 flex items-center justify-between text-xs text-text-muted">
                  <span className="font-medium text-gold">{clip.streamer}</span>
                  <div className="flex items-center gap-3">
                    <span>{formatViews(clip.views)} views</span>
                    <span>{formatDate(clip.created_at)}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
