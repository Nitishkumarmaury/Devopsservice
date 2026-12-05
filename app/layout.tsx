import type { ReactNode } from "react";
import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { RouteTransition } from "@/components/layout/route-transition";
import { StickyActions } from "@/components/ui/sticky-actions";
import { defaultMetadata, jsonLd } from "@/lib/metadata";
import localFont from "next/font/local";
import "./globals.css";

export const metadata = defaultMetadata;

// Same type system as app.cloudopsync.com, kept in the repository so builds need no network access
// (Geist and Bricolage Grotesque: SIL OFL 1.1, see app/fonts/).
// Body and display faces are preloaded with font-display: optional. Chrome holds the first paint briefly for a
// preloaded optional font and never swaps afterwards, so the hero cannot reflow when fonts arrive (with "swap", the
// headline jumped by a whole line wherever the system fallback font was wider than Arial). Mono stays "swap": it is not
// preloaded and only sets short labels.
const geistSans = localFont({ src: "./fonts/Geist-Variable-latin.woff2", variable: "--font-geist-sans", display: "optional", weight: "100 900" });
const geistMono = localFont({ src: "./fonts/GeistMono-Variable-latin.woff2", variable: "--font-geist-mono", display: "swap", preload: false, weight: "100 900" });
const bricolage = localFont({ src: "./fonts/bricolage-grotesque-600-latin.woff2", variable: "--font-bricolage", display: "optional", weight: "600" });

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <GoogleAnalytics />
      </head>
      <body className="command-shell min-h-screen bg-[var(--night)] font-sans text-[var(--text-primary)] antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="relative isolate min-h-screen overflow-x-clip">
          <RouteTransition>{children}</RouteTransition>
          <StickyActions />
        </div>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
