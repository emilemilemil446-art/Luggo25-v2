import Link from "next/link";
import { TwitchStatus } from "@/components/TwitchStatus";
import { FeaturedCampaigns } from "@/components/FeaturedCampaigns";
import { FeaturedOffersSection } from "@/components/FeaturedOffersSection";

export const dynamic = "force-dynamic";
/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(197,164,109,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(197,164,109,0.06),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(197,164,109,0.04),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          {/* Wordmark */}
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
              LUGGO25
            </span>
          </h1>
          {/* Tagline */}
          <p className="mt-4 text-lg font-medium tracking-wide text-text-secondary sm:text-xl lg:text-2xl">
            Premium Casino Entertainment &amp; Live Streaming
          </p>
          {/* Twitch Live Status */}
          <TwitchStatus />
          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/casino-offers"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-all hover:scale-[1.02] hover:shadow-[0_0_24px_rgba(197,164,109,0.3)] active:scale-[0.98]"
            >
              Explore Casino Offers
            </Link>
            <Link
              href="/clips"
              className="inline-flex items-center justify-center rounded-lg border border-border-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gold transition-all hover:bg-gold/10 hover:border-gold active:scale-[0.98]"
            >
              Watch Clips
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  Latest Clips                                                       */
/* ------------------------------------------------------------------ */
const placeholderClips = [
  { id: 1, title: "INSANE 1000x on Fruit Party", views: "12.4K", duration: "0:32" },
  { id: 2, title: "Max Win on Gates of Olympus", views: "8.9K", duration: "0:45" },
  { id: 3, title: "Crazy Session on Sugar Rush", views: "6.2K", duration: "1:12" },
];
function LatestClipsSection() {
  return (
    <section className="bg-bg-secondary py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Latest <span className="text-gold">Clips</span>
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Fresh highlights from the streams
            </p>
          </div>
          <Link
            href="/clips"
            className="hidden text-sm font-medium text-gold transition-colors hover:text-gold-light sm:block"
          >
            All clips &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderClips.map((clip) => (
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
                {/* Duration badge */}
                <span className="absolute bottom-2 right-2 rounded bg-bg-primary/80 px-2 py-0.5 text-xs font-medium text-text-primary">
                  {clip.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-medium leading-snug">{clip.title}</h3>
                <p className="mt-2 text-xs text-text-muted">
                  {clip.views} views
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link href="/clips" className="text-sm font-medium text-gold">
            All clips &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  Community Feed                                                     */
/* ------------------------------------------------------------------ */
function CommunitySection() {
  return (
    <section className="py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Community card */}
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow lg:p-10">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Join the <span className="text-gold">Community</span>
            </h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Connect with fellow players, share strategies, discuss the latest
              slots, and stay ahead of the game. Our community is where the real
              edge lives.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "💬", label: "Active Discussions" },
                { icon: "🏆", label: "Weekly Challenges" },
                { icon: "📊", label: "Win Tracking" },
                { icon: "🎯", label: "Strategy Sharing" },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-3 rounded-lg bg-bg-secondary p-3"
                >
                  <span className="text-xl">{feature.icon}</span>
                  <span className="text-sm font-medium">{feature.label}</span>
                </div>
              ))}
            </div>
            <Link
              href="/community"
              className="mt-8 inline-block rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary"
            >
              Enter Community
            </Link>
          </div>
          {/* Recent activity feed */}
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow lg:p-10">
            <h3 className="mb-6 text-lg font-bold">Recent Activity</h3>
            <div className="space-y-5">
              {[
                {
                  user: "xGambler",
                  action: "posted a new win screenshot",
                  time: "2m ago",
                },
                {
                  user: "LuckyAce",
                  action: "started a discussion about Pragmatic Play",
                  time: "15m ago",
                },
                {
                  user: "CryptoKing",
                  action: "shared a new strategy guide",
                  time: "1h ago",
                },
                {
                  user: "SlotMaster",
                  action: "commented on the weekly leaderboard",
                  time: "2h ago",
                },
                {
                  user: "BigWinBob",
                  action: "uploaded a new clip",
                  time: "3h ago",
                },
              ].map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 border-b border-border-subtle pb-4 last:border-0 last:pb-0"
                >
                  {/* Avatar placeholder */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg-secondary text-xs font-bold text-gold">
                    {activity.user.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">
                      <span className="font-semibold text-gold">
                        {activity.user}
                      </span>{" "}
                      <span className="text-text-secondary">
                        {activity.action}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  News Section                                                       */
/* ------------------------------------------------------------------ */
const placeholderNews = [
  {
    id: 1,
    title: "New Pragmatic Play Slot Breaks Records in First Week",
    excerpt:
      "The latest release from Pragmatic Play has already shattered multiple records across major casino platforms.",
    date: "Nov 28, 2026",
    category: "Slots",
  },
  {
    id: 2,
    title: "Crypto Casino Market Surpasses $50B in Monthly Volume",
    excerpt:
      "The cryptocurrency gambling sector continues its explosive growth trajectory as more players adopt digital currencies.",
    date: "Nov 25, 2026",
    category: "Industry",
  },
  {
    id: 3,
    title: "Exclusive: Behind the Scenes of LUGGO25 Community Events",
    excerpt:
      "A look at how our community events are reshaping the way players interact and compete.",
    date: "Nov 22, 2026",
    category: "Community",
  },
];
function NewsSection() {
  return (
    <section className="bg-bg-secondary py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Latest <span className="text-gold">News</span>
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Stay informed on the casino world
            </p>
          </div>
          <Link
            href="/news"
            className="hidden text-sm font-medium text-gold transition-colors hover:text-gold-light sm:block"
          >
            All news &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placeholderNews.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-[var(--radius-card)] border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
            >
              {/* Image placeholder */}
              <div className="aspect-[16/9] bg-bg-secondary" />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-[var(--radius-badge)] bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                    {article.category}
                  </span>
                  <span className="text-xs text-text-muted">
                    {article.date}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-gold">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {article.excerpt}
                </p>
                <Link
                  href="/news"
                  className="mt-4 text-sm font-medium text-gold transition-colors hover:text-gold-light"
                >
                  Read more &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-center sm:hidden">
          <Link href="/news" className="text-sm font-medium text-gold">
            All news &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  CTA Banner                                                         */
/* ------------------------------------------------------------------ */
function CTASection() {
  return (
    <section className="py-[var(--spacing-section-mobile)] lg:py-[var(--spacing-section)]">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border-gold bg-bg-card p-10 text-center lg:p-16">
          {/* Decorative gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,164,109,0.08),transparent)]" />
          <div className="relative">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">
              Ready to <span className="gold-text">Level Up</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-text-secondary">
              Join thousands of players who trust LUGGO25 for the best casino
              offers, honest reviews, and a community that actually cares.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/casino-offers"
                className="gold-gradient rounded-[var(--radius-button)] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCampaigns />
      <FeaturedOffersSection />
      <LatestClipsSection />
      <CommunitySection />
      <NewsSection />
      <CTASection />
    </>
  );
}
