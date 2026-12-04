import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest casino industry news, slot releases, and platform updates from the LUGGO25 team.",
};

const articles = [
  {
    id: 1,
    title: "New Pragmatic Play Slot Breaks Records in First Week",
    excerpt: "The latest release from Pragmatic Play has already shattered multiple records across major casino platforms, with players reporting extraordinary hit rates.",
    date: "Nov 28, 2026",
    category: "Slots",
    readTime: "4 min",
  },
  {
    id: 2,
    title: "Crypto Casino Market Surpasses $50B in Monthly Volume",
    excerpt: "The cryptocurrency gambling sector continues its explosive growth trajectory as more players adopt digital currencies for their gaming activities.",
    date: "Nov 25, 2026",
    category: "Industry",
    readTime: "6 min",
  },
  {
    id: 3,
    title: "Exclusive: Behind the Scenes of LUGGO25 Community Events",
    excerpt: "A look at how our community events are reshaping the way players interact and compete, with exclusive interviews from top participants.",
    date: "Nov 22, 2026",
    category: "Community",
    readTime: "5 min",
  },
  {
    id: 4,
    title: "Top 10 Highest RTP Slots of 2026",
    excerpt: "We've compiled the definitive list of the best-paying slot games available right now, backed by real data and player experience.",
    date: "Nov 19, 2026",
    category: "Guides",
    readTime: "8 min",
  },
  {
    id: 5,
    title: "Understanding Wagering Requirements: A Complete Guide",
    excerpt: "Everything you need to know about wagering requirements, how they work, and how to find the most player-friendly terms.",
    date: "Nov 16, 2026",
    category: "Guides",
    readTime: "7 min",
  },
  {
    id: 6,
    title: "Hacksaw Gaming Announces Major Partnership",
    excerpt: "The Swedish game studio continues to expand its reach with a landmark deal that will bring its games to millions of new players.",
    date: "Nov 13, 2026",
    category: "Industry",
    readTime: "3 min",
  },
];

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">Home</Link>
          <span>/</span>
          <span className="text-text-primary">News</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Latest <span className="text-gold">News</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Stay ahead of the curve. Industry updates, slot releases, and exclusive
          insights from the LUGGO25 team.
        </p>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {["All", "Industry", "Slots", "Guides", "Community", "Platform"].map(
          (filter) => (
            <button
              key={filter}
              className={`rounded-[var(--radius-badge)] border px-4 py-2 text-sm font-medium transition-colors ${
                filter === "All"
                  ? "border-gold bg-gold-muted text-gold"
                  : "border-border-subtle text-text-secondary hover:border-border-gold hover:text-gold"
              }`}
            >
              {filter}
            </button>
          )
        )}
      </div>

      {/* Featured article */}
      <div className="mb-8 overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover">
        <div className="grid lg:grid-cols-2">
          <div className="aspect-[16/9] bg-bg-secondary lg:aspect-auto" />
          <div className="flex flex-col justify-center p-8 lg:p-10">
            <div className="mb-3 flex items-center gap-3">
              <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                {articles[0].category}
              </span>
              <span className="text-xs text-text-muted">{articles[0].date}</span>
              <span className="text-xs text-text-muted">{articles[0].readTime} read</span>
            </div>
            <h2 className="font-serif text-2xl font-bold leading-snug sm:text-3xl">
              {articles[0].title}
            </h2>
            <p className="mt-4 text-text-secondary">{articles[0].excerpt}</p>
            <Link
              href="/news"
              className="mt-6 inline-block text-sm font-medium text-gold transition-colors hover:text-gold-light"
            >
              Read full article &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Articles grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(1).map((article) => (
          <article
            key={article.id}
            className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
          >
            <div className="aspect-[16/9] bg-bg-secondary" />
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center gap-3">
                <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                  {article.category}
                </span>
                <span className="text-xs text-text-muted">{article.date}</span>
              </div>
              <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-gold">
                {article.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {article.excerpt}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-text-muted">{article.readTime} read</span>
                <span className="text-sm font-medium text-gold transition-colors hover:text-gold-light cursor-pointer">
                  Read more &rarr;
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
