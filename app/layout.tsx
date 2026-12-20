import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/site.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AffiliateClickTracker } from "@/components/AffiliateClickTracker";
import "./globals.css";

// Self-hosted fonts (from @fontsource packages): the build never needs to reach Google Fonts.
const serif = localFont({
  src: "../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2",
  weight: "200 900", variable: "--font-source-serif", display: "swap", fallback: ["Georgia", "serif"],
});
const cond = localFont({
  src: [
    { path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-barlow", display: "swap", fallback: ["Arial Narrow", "sans-serif"],
});
const sans = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2", weight: "300 900", style: "normal" },
    { path: "../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-italic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-figtree", display: "swap", fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: { siteName: siteConfig.name, locale: siteConfig.locale, type: "website" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Google Search Console ownership verification
  verification: { google: "VZZsU_uWCgPPoyP-SeMsYepiZkg97hjVQGDoiV9Wz2w" },
  // Site-wide noindex while siteConfig.allowIndexing is false
  robots: siteConfig.allowIndexing ? undefined : { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#1e1a17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${serif.variable} ${sans.variable} ${cond.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <AffiliateClickTracker endpoint={siteConfig.analytics.affiliateClickEndpoint || undefined} />
      </body>
    </html>
  );
}
