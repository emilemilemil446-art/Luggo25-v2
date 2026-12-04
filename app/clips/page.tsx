import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clips",
  description:
    "Watch the best casino stream highlights. Big wins, crazy sessions, and unforgettable moments.",
};

const clips = [
  { id: 1, title: "INSANE 1000x on Fruit Party", views: "12.4K", duration: "0:32", streamer: "Luggo25", date: "Nov 28" },
  { id: 2, title: "Max Win on Gates of Olympus", views: "8.9K", duration: "0:45", streamer: "Luggo25", date: "Nov 26" },
  { id: 3, title: "Crazy Session on Sugar Rush", views: "6.2K", duration: "1:12", streamer: "Luggo25", date: "Nov 24" },
  { id: 4, title: "5000x Hit on Wanted Dead", views: "15.1K", duration: "0:28", streamer: "Luggo25", date: "Nov 22" },
  { id: 5, title: "Back-to-Back Bonuses on Sweet Bonanza", views: "4.8K", duration: "2:05", streamer: "Luggo25", date: "Nov 20" },
  { id: 6, title: "World Record Potential on Chaos Crew", views: "21.3K", duration: "0:55", streamer: "Luggo25", date: "Nov 18" },
];

export default function ClipsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Clips</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Stream <span className="text-gold">Clips</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          The best moments from live sessions. Big wins, insane multipliers, and
          pure entertainment.
        </p>
      </div>

      {/* Sort/filter bar */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        {["Latest", "Most Viewed", "Biggest Wins", "Longest"].map((filter) => (
          <button
            key={filter}
            className={`rounded-[var(--radius-badge)] border px-4 py-2 text-sm font-medium transition-colors ${
              filter === "Latest"
                ? "border-gold bg-gold-muted text-gold"
                : "border-border-subtle text-text-secondary hover:border-border-gold hover:text-gold"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Clips grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clips.map((clip) => (
          <div
            key={clip.id}
            className="group overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
          >
            {/* Thumbnail placeholder */}
            <div className="relative aspect-video bg-bg-secondary">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-primary/80 text-gold transition-transform group-hover:scale-110">
                  <svg className="ml-1 h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
              </div>
              <span className="absolute bottom-2 right-2 rounded bg-bg-primary/80 px-2 py-0.5 text-xs font-medium">
                {clip.duration}
              </span>
            </div>

            <div className="p-4">
              <h2 className="font-bold leading-snug transition-colors group-hover:text-gold">
                {clip.title}
              </h2>
              <div className="mt-2 flex items-center justify-between text-xs text-text-muted">
                <span className="font-medium text-gold">{clip.streamer}</span>
                <div className="flex items-center gap-3">
                  <span>{clip.views} views</span>
                  <span>{clip.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
