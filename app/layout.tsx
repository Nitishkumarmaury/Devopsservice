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
const geistSans = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-geist-sans", display: "swap", weight: "100 900" });
const geistMono = localFont({ src: "./fonts/GeistMono-Variable.woff2", variable: "--font-geist-mono", display: "swap", weight: "100 900" });
const bricolage = localFont({ src: "./fonts/bricolage-grotesque-600-latin.woff2", variable: "--font-bricolage", display: "swap", weight: "600" });

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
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
