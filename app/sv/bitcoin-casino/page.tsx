import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bitcoin Casino Sverige 2026 — Topplista & BTC-guide",
  description:
    "Bästa bitcoin casino i Sverige 2026. Topplista, bonusar, snabba BTC-uttag, anonymt spel. Spela ansvarsfullt — 18+.",
  alternates: {
    canonical: "https://luggo25.com/sv/bitcoin-casino/",
    languages: {
      "sv-SE": "https://luggo25.com/sv/bitcoin-casino/",
      "x-default": "https://luggo25.com/sv/bitcoin-casino/",
    },
  },
  openGraph: {
    type: "article",
    locale: "sv_SE",
    alternateLocale: ["en_US"],
    url: "https://luggo25.com/sv/bitcoin-casino/",
    siteName: "LUGGO25",
    title: "Bitcoin Casino Sverige 2026 — Topplista & BTC-guide | Luggo25",
    description:
      "Bästa bitcoin casino i Sverige 2026. Topplista, bonusar, snabba BTC-uttag, anonymt spel.",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "Bitcoin Casino Sverige — Luggo25",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bitcoin Casino Sverige 2026 — Topplista & BTC-guide",
    description:
      "Bästa bitcoin casino i Sverige 2026. Topplista, bonusar, snabba BTC-uttag.",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Hem",
      item: "https://luggo25.com/sv/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Bitcoin Casino",
      item: "https://luggo25.com/sv/bitcoin-casino/",
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bitcoin Casino Sverige 2026 — Guide till bästa BTC-casinon",
  description:
    "Bästa bitcoin casino i Sverige 2026. Topplista, bonusar, snabba BTC-uttag, anonymt spel.",
  inLanguage: "sv-SE",
  isPartOf: {
    "@type": "WebSite",
    name: "LUGGO25",
    url: "https://luggo25.com/",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://luggo25.com/sv/bitcoin-casino/",
  },
  publisher: {
    "@type": "Organization",
    name: "LUGGO25",
    url: "https://luggo25.com/",
  },
};

export default function BitcoinCasinoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 py-12 lg:px-8 lg:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-text-muted">
            <li>
              <Link href="/sv/" className="transition-colors hover:text-gold">
                Hem
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-text-primary">
              Bitcoin Casino
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              Bitcoin Casino Sverige 2026 —{" "}
              <span className="text-gold">Guide till bästa BTC-casinon</span>
            </h1>
            <p className="mt-4 text-text-secondary">
              Bitcoin är den mest accepterade kryptovalutan på casino. Topplista,
              insättningsguide, snabba BTC-uttag och Lightning Network.
            </p>
          </header>

          {/* TODO: content from Mammon — se SV-ARCHITECTURE-CRYPTO-ADDENDUM.md för full brief */}
          <section className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow">
            <p className="text-text-secondary">
              <strong className="text-gold">TODO: content from Mammon.</strong>
              {" "}
              Innehåll byggs enligt briefen i{" "}
              <code className="rounded bg-bg-secondary px-1.5 py-0.5 text-xs">
                luggo25-sv-architecture-2026-11-24/SV-ARCHITECTURE-CRYPTO-ADDENDUM.md
              </code>
              . Målord: 1500-1800 ord. Phase 4 — publiceras efter Hubs 1-7 är live.
            </p>
            <ul className="mt-6 list-disc space-y-1 pl-6 text-sm text-text-secondary">
              <li>Vad är ett Bitcoin casino?</li>
              <li>Topplista — 10 bästa Bitcoin casinon 2026</li>
              <li>Så sätter du in Bitcoin på casino (steg-för-steg)</li>
              <li>Bonusar för Bitcoin-insättningar</li>
              <li>Uttag med Bitcoin (on-chain + Lightning Network)</li>
              <li>Bitcoin casino utan svensk licens</li>
              <li>Anonymt Bitcoin casino — no-KYC-guide</li>
              <li>Skatt på Bitcoin-vinster från casino</li>
              <li>Spelansvar — Spelpaus, Stödlinjen, 18+</li>
              <li>FAQ (8-10 Q&amp;A)</li>
            </ul>
          </section>

          {/* Internal links to related hubs */}
          <section className="mt-10">
            <h2 className="font-serif text-2xl font-bold">
              Relaterade <span className="text-gold">guider</span>
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Link
                href="/sv/krypto-casino/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Krypto Casino (alla kryptovalutor)</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Bred guide som täcker BTC, ETH, USDT, SOL, LTC och fler kryptovalutor.
                </p>
              </Link>
              <Link
                href="/sv/casino-utan-svensk-licens/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Casino utan svensk licens</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Bitcoin-casinon är utländska. Full guide till casino utan svensk licens.
                </p>
              </Link>
              <Link
                href="/sv/casino-utan-konto/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Casino utan konto</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Casino utan registrering — ofta kopplat till anonyma BTC-casinon.
                </p>
              </Link>
              <Link
                href="/sv/nya-casinon-2026/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Nya casinon 2026</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Nya BTC-casinon lanserade denna månad.
                </p>
              </Link>
            </div>
          </section>

          {/* Compliance block */}
          <section className="mt-12 rounded-[var(--radius-card)] border border-border-subtle bg-bg-secondary p-6 text-sm text-text-secondary">
            <p>
              <strong className="text-text-primary">Spelansvar.</strong> Spel kan vara
              beroendeframkallande. Spela ansvarsfullt — 18+. Självavstängning via{" "}
              <a
                href="https://www.spelpaus.se/"
                target="_blank"
                rel="noopener"
                className="text-gold underline hover:text-gold-light"
              >
                Spelpaus.se
              </a>
              . Stöd och hjälp via{" "}
              <a
                href="https://www.stodlinjen.se/"
                target="_blank"
                rel="noopener"
                className="text-gold underline hover:text-gold-light"
              >
                Stödlinjen
              </a>{" "}
              (020-81 91 00).
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">Viktigt om Bitcoin och skatt:</strong>{" "}
              Denna sida är inte finansiell eller skatterådgivning. Bitcoin är en volatil
              tillgång. Vinster i BTC kan behöva deklareras och beskattas — kontakta
              Skatteverket eller en skatterådgivare.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">Utländska casinon:</strong> Bitcoin
              casinon är inte anslutna till Spelpaus. Självavstängning sker direkt hos
              operatören. Svensk konsumentlagstiftning gäller inte.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
