import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
  keywords = [],
  openGraphType = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  keywords?: readonly string[];
  openGraphType?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  // Keep the visible search title within ~60 characters: add the brand only when it still fits.
  const branded = title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
  const fullTitle = branded.length <= 60 ? branded : title;
  const isArticle = openGraphType === "article";

  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: fullTitle },
    description,
    ...(keywords.length ? { keywords: Array.from(new Set(keywords)).slice(0, 10) } : {}),
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: openGraphType,
      ...(isArticle
        ? {
            publishedTime,
            modifiedTime,
            authors,
            tags,
          }
        : {}),
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : undefined,
  };
}
