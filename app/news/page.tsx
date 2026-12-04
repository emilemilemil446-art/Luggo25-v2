import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import type { NewsArticle } from "@/data/news";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News",
  description:
    "News and updates from the LUGGO25 team — industry insights, slot releases and guides.",
};

interface NewsData {
  articles: NewsArticle[];
}

function readNews(): NewsArticle[] {
  try {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "data", "news.json"),
      "utf-8",
    );
    const parsed = JSON.parse(raw) as NewsData;
    return parsed.articles
      .filter((a) => a.active)
      .sort(
        (a, b) =>
          new Date(b.published_at).getTime() -
          new Date(a.published_at).getTime(),
      );
  } catch {
    return [];
  }
}

const categoryLabel: Record<string, string> = {
  industry: "Industry",
  slots: "Slots",
  crypto: "Crypto",
  community: "Community",
  guides: "Guides",
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function NewsPage() {
  const articles = readNews();
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-20">
      {/* Page header */}
      <div className="mb-12">
        <div className="mb-4 flex items-center gap-2 text-sm text-text-muted">
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <span>/</span>
          <span className="text-text-primary">News</span>
        </div>
        <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
          Latest <span className="text-gold">News</span>
        </h1>
        <p className="mt-4 max-w-2xl text-text-secondary">
          Industry updates, slot releases and insights from the LUGGO25 team.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-10 text-center card-glow lg:p-16">
          <h2 className="font-serif text-xl font-bold sm:text-2xl">
            No articles yet
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-text-secondary">
            Articles will appear here once published through the admin.
          </p>
        </div>
      ) : (
        <>
          {/* Featured article */}
          {featured && (
            <article className="mb-8 overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover">
              <div className="grid lg:grid-cols-2">
                <div className="aspect-[16/9] bg-bg-secondary lg:aspect-auto overflow-hidden">
                  {featured.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.image_url}
                      alt={featured.title}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-10">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                      {categoryLabel[featured.category] ?? featured.category}
                    </span>
                    <span className="text-xs text-text-muted">
                      {formatDate(featured.published_at)}
                    </span>
                    <span className="text-xs text-text-muted">
                      · {featured.author}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold leading-snug sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-text-secondary">
                    {featured.excerpt}
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* Rest of articles */}
          {rest.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <article
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
                >
                  <div className="aspect-[16/9] bg-bg-secondary overflow-hidden">
                    {article.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                        {categoryLabel[article.category] ?? article.category}
                      </span>
                      <span className="text-xs text-text-muted">
                        {formatDate(article.published_at)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-gold">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary line-clamp-3">
                      {article.excerpt}
                    </p>
                    <p className="mt-4 text-xs text-text-muted">
                      By {article.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
