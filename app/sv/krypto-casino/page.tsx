import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Krypto Casino 2026 — Bästa Kryptocasinon i Sverige",
  description:
    "Topplista över bästa krypto casino 2026. Bitcoin, Ethereum, USDT, Solana. Guider, bonusar, utbetalningar. Spela ansvarsfullt — 18+.",
  alternates: {
    canonical: "https://luggo25.com/sv/krypto-casino/",
    languages: {
      "sv-SE": "https://luggo25.com/sv/krypto-casino/",
      en: "https://luggo25.com/crypto/",
      "x-default": "https://luggo25.com/crypto/",
    },
  },
  openGraph: {
    type: "article",
    locale: "sv_SE",
    alternateLocale: ["en_US"],
    url: "https://luggo25.com/sv/krypto-casino/",
    siteName: "LUGGO25",
    title: "Krypto Casino 2026 — Bästa Kryptocasinon i Sverige | Luggo25",
    description:
      "Topplista över bästa krypto casino 2026. Bitcoin, Ethereum, USDT, Solana. Guider, bonusar, utbetalningar.",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "Krypto Casino Sverige — Luggo25",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krypto Casino 2026 — Bästa Kryptocasinon i Sverige",
    description:
      "Topplista över bästa krypto casino 2026. Bitcoin, Ethereum, USDT, Solana.",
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
      name: "Krypto Casino",
      item: "https://luggo25.com/sv/krypto-casino/",
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Krypto Casino 2026 — Guide till bästa kryptocasinon i Sverige",
  description:
    "Topplista över bästa krypto casino 2026. Bitcoin, Ethereum, USDT, Solana. Guider, bonusar, utbetalningar.",
  inLanguage: "sv-SE",
  isPartOf: {
    "@type": "WebSite",
    name: "LUGGO25",
    url: "https://luggo25.com/",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://luggo25.com/sv/krypto-casino/",
  },
  publisher: {
    "@type": "Organization",
    name: "LUGGO25",
    url: "https://luggo25.com/",
  },
};

export default function KryptoCasinoPage() {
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
              Krypto Casino
            </li>
          </ol>
        </nav>

        <article>
          <header className="mb-10">
            <h1 className="font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
              Krypto Casino 2026 —{" "}
              <span className="text-gold">Guide till bästa kryptocasinon i Sverige</span>
            </h1>
            <p className="mt-4 text-text-secondary">
              Bitcoin, Ethereum, USDT, Solana och fler kryptovalutor på svensktalande
              casinon. Topplista, bonusar, utbetalningar och säkerhet.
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
              . Målord: 1800-2200 ord. Phase 4 — publiceras efter Hubs 1-7 är live.
            </p>
            <ul className="mt-6 list-disc space-y-1 pl-6 text-sm text-text-secondary">
              <li>Vad är ett krypto casino?</li>
              <li>Topplista — 10 bästa krypto casinon 2026</li>
              <li>Jämförelse av kryptovalutor (BTC, ETH, USDT, LTC, SOL, TRX, DOGE, BNB)</li>
              <li>Bonusar hos krypto casinon</li>
              <li>Så sätter du in med krypto (steg-för-steg)</li>
              <li>Uttag med kryptovaluta</li>
              <li>Krypto casino utan svensk licens</li>
              <li>Anonymitet, säkerhet och provably fair</li>
              <li>Skatt på vinster från krypto casino i Sverige</li>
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
                href="/sv/bitcoin-casino/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Bitcoin Casino Sverige</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Bitcoin-specifik guide — topplista, BTC-uttag, Lightning Network.
                </p>
              </Link>
              <Link
                href="/sv/casino-utan-svensk-licens/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Casino utan svensk licens</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Nästan alla krypto-casinon är utländska. Full guide till utländska
                  casinon.
                </p>
              </Link>
              <Link
                href="/sv/casino-utan-konto/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Casino utan konto</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Anonyma och no-KYC casinon — relaterat till krypto-spelet.
                </p>
              </Link>
              <Link
                href="/sv/nya-casinon-2026/"
                className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-5 transition-all hover:border-border-gold card-glow"
              >
                <h3 className="font-bold text-gold">Nya casinon 2026</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Nya krypto-casinon lanserade denna månad.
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
              <strong className="text-text-primary">Viktigt om krypto och skatt:</strong>{" "}
              Denna sida är inte finansiell eller skatterådgivning. Kryptovalutor är
              volatila. Vinster i krypto kan behöva deklareras och beskattas — kontakta
              Skatteverket eller en skatterådgivare.
            </p>
            <p className="mt-3">
              <strong className="text-text-primary">Utländska casinon:</strong> Casinon
              utan svensk licens är inte anslutna till Spelpaus. Självavstängning sker
              direkt hos operatören. Svensk konsumentlagstiftning gäller inte.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
