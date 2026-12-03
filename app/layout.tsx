import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "LUGGO25 — Premium Casino & Entertainment",
    template: "%s | LUGGO25",
  },
  description:
    "The premier destination for casino enthusiasts. Exclusive offers, expert reviews, live clips, and a thriving community.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://luggo25.com",
    siteName: "LUGGO25",
    title: "LUGGO25 — Premium Casino & Entertainment",
    description:
      "The premier destination for casino enthusiasts. Exclusive offers, expert reviews, live clips, and a thriving community.",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "LUGGO25",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUGGO25 — Premium Casino & Entertainment",
    description:
      "The premier destination for casino enthusiasts.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg-primary text-text-primary font-sans">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
<!-- rebuilt Thu Dec  3 10:19:09 PM UTC 2026 -->
