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
              href="/casinos"
              className="inline-flex items-center justify-center rounded-lg border border-border-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gold transition-all hover:bg-gold/10 hover:border-gold active:scale-[0.98]"
            >
              Browse Casinos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
/* ------------------------------------------------------------------ */
/*  Community teaser                                                   */
/* ------------------------------------------------------------------ */
function CommunityTeaserSection() {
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
              slots and stay ahead of the game. Community platform is in the
              works — Discord and Twitch chat are live right now.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: "💬", label: "Active Discussions" },
                { icon: "🏆", label: "Leaderboards" },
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
          {/* Live content pointer — replaces fabricated activity feed */}
          <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow lg:p-10 flex flex-col">
            <h3 className="mb-4 text-lg font-bold">Catch Luggo Live</h3>
            <p className="text-sm leading-relaxed text-text-secondary">
              The best wins happen in real time. Watch the stream on Twitch,
              drop a clip, or jump into the next wager race through the
              featured campaigns above.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 rounded-lg bg-bg-secondary p-4">
                <span className="text-xl">🎥</span>
                <div>
                  <p className="text-sm font-semibold">Live Twitch Stream</p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Live status shown at the top of the page when active
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-bg-secondary p-4">
                <span className="text-xl">🏁</span>
                <div>
                  <p className="text-sm font-semibold">Monthly Wager Races</p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Climb the Celsius &amp; StakePrix leaderboards
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg bg-bg-secondary p-4">
                <span className="text-xl">🎰</span>
                <div>
                  <p className="text-sm font-semibold">Verified Casino Offers</p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Every bonus checked before it goes live
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-auto pt-6">
              <a
                href="https://twitch.tv/luggo25"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-bg-primary"
              >
                Open Twitch
              </a>
            </div>
          </div>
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
              Hand-picked casino offers, verified bonuses and a community that
              plays the long game.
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
      <CommunityTeaserSection />
      <CTASection />
    </>
  );
}
