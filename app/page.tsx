import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(197,164,109,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(197,164,109,0.06),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-(--radius-badge) border border-border-gold bg-gold-muted px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
              The Premier Casino Platform
            </span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Your Edge in{" "}
            <span className="gold-text">Online Casino</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-text-secondary sm:text-xl">
            Exclusive offers, expert reviews, live stream clips, and a thriving
            community of players who take the game seriously.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/casino-offers"
              className="gold-gradient rounded-(--radius-button) px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Explore Offers
            </Link>
            <Link
              href="/community"
              className="rounded-(--radius-button) border border-border-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gold transition-colors hover:bg-gold-muted"
            >
              Join Community
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-border-subtle pt-8">
            {[
              { value: "50+", label: "Casino Reviews" },
              { value: "1,000+", label: "Active Members" },
              { value: "500+", label: "Stream Clips" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-gold sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Featured Casino Offers                                             */
/* ------------------------------------------------------------------ */
const placeholderOffers = [
  {
    id: 1,
    casino: "Stake",
    bonus: "200% up to $2,000",
    tag: "Exclusive",
    rating: 4.9,
  },
  {
    id: 2,
    casino: "Roobet",
    bonus: "150% up to $1,500",
    tag: "Hot",
    rating: 4.7,
  },
  {
    id: 3,
    casino: "BC.Game",
    bonus: "300% up to $3,000",
    tag: "New",
    rating: 4.8,
  },
  {
    id: 4,
    casino: "Duelbits",
    bonus: "100% up to $1,000",
    tag: "Popular",
    rating: 4.6,
  },
];

function FeaturedOffersSection() {
  return (
    <section className="bg-bg-secondary py-(--spacing-section-mobile) lg:py-(--spacing-section)">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Featured <span className="text-gold">Offers</span>
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Hand-picked deals from top-rated casinos
            </p>
          </div>
          <Link
            href="/casino-offers"
            className="hidden text-sm font-medium text-gold transition-colors hover:text-gold-light sm:block"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {placeholderOffers.map((offer) => (
            <div
              key={offer.id}
              className="group rounded-(--radius-card) border border-border-subtle bg-bg-card p-6 transition-all duration-200 hover:border-border-gold card-glow hover:card-glow-hover"
            >
              {/* Casino logo placeholder */}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-bg-secondary">
                <span className="text-lg font-bold text-gold">
                  {offer.casino.charAt(0)}
                </span>
              </div>

              {/* Tag */}
              <span className="mb-3 inline-block rounded-(--radius-badge) bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
                {offer.tag}
              </span>

              <h3 className="text-lg font-bold">{offer.casino}</h3>
              <p className="mt-1 text-sm text-gold">{offer.bonus}</p>

              {/* Rating */}
              <div className="mt-4 flex items-center gap-1.5">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(offer.rating)
                          ? "text-gold"
                          : "text-text-muted"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-text-secondary">
                  {offer.rating}
                </span>
              </div>

              <Link
                href="/casino-offers"
                className="mt-6 block w-full rounded-(--radius-button) border border-border-gold py-2.5 text-center text-sm font-semibold text-gold transition-all group-hover:bg-gold group-hover:text-bg-primary"
              >
                Claim Offer
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/casino-offers"
            className="text-sm font-medium text-gold"
          >
            View all offers &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Leaderboard Preview                                                */
/* ------------------------------------------------------------------ */
const leaderboardData = [
  { rank: 1, user: "xGambler", wagered: "$1,245,890", profit: "+$89,230" },
  { rank: 2, user: "LuckyAce", wagered: "$987,340", profit: "+$67,120" },
  { rank: 3, user: "CryptoKing", wagered: "$856,210", profit: "+$45,890" },
  { rank: 4, user: "SlotMaster", wagered: "$723,450", profit: "+$34,560" },
  { rank: 5, user: "BigWinBob", wagered: "$654,320", profit: "+$28,900" },
];

function LeaderboardSection() {
  return (
    <section className="py-(--spacing-section-mobile) lg:py-(--spacing-section)">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">
            Weekly <span className="text-gold">Leaderboard</span>
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Top performers this week
          </p>
        </div>

        <div className="mx-auto max-w-2xl overflow-hidden rounded-(--radius-card) border border-border-subtle card-glow">
          <div className="grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 border-b border-border-subtle bg-bg-card px-6 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
            <span>#</span>
            <span>Player</span>
            <span className="text-right">Wagered</span>
            <span className="text-right">Profit</span>
          </div>

          {leaderboardData.map((entry) => (
            <div
              key={entry.rank}
              className={`grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 border-b border-border-subtle px-6 py-4 transition-colors hover:bg-bg-card/50 ${
                entry.rank <= 3 ? "bg-gold-muted/30" : ""
              }`}
            >
              <span
                className={`font-bold ${
                  entry.rank === 1
                    ? "text-gold"
                    : entry.rank <= 3
                    ? "text-gold-dark"
                    : "text-text-muted"
                }`}
              >
                {entry.rank}
              </span>
              <span className="font-medium">{entry.user}</span>
              <span className="text-right text-sm text-text-secondary">
                {entry.wagered}
              </span>
              <span className="text-right text-sm font-medium text-success">
                {entry.profit}
              </span>
            </div>
          ))}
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
    <section className="bg-bg-secondary py-(--spacing-section-mobile) lg:py-(--spacing-section)">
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
              className="group overflow-hidden rounded-(--radius-card) border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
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
    <section className="py-(--spacing-section-mobile) lg:py-(--spacing-section)">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Community card */}
          <div className="rounded-(--radius-card) border border-border-subtle bg-bg-card p-8 card-glow lg:p-10">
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
              className="mt-8 inline-block rounded-(--radius-button) border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary"
            >
              Enter Community
            </Link>
          </div>

          {/* Recent activity feed */}
          <div className="rounded-(--radius-card) border border-border-subtle bg-bg-card p-8 card-glow lg:p-10">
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
    <section className="bg-bg-secondary py-(--spacing-section-mobile) lg:py-(--spacing-section)">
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
              className="group flex flex-col rounded-(--radius-card) border border-border-subtle bg-bg-card transition-all hover:border-border-gold card-glow hover:card-glow-hover"
            >
              {/* Image placeholder */}
              <div className="aspect-[16/9] bg-bg-secondary" />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-(--radius-badge) bg-gold-muted px-2.5 py-0.5 text-xs font-semibold text-gold">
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
    <section className="py-(--spacing-section-mobile) lg:py-(--spacing-section)">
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
                className="gold-gradient rounded-(--radius-button) px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.02] active:scale-[0.98]"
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
      <FeaturedOffersSection />
      <LeaderboardSection />
      <LatestClipsSection />
      <CommunitySection />
      <NewsSection />
      <CTASection />
    </>
  );
}
