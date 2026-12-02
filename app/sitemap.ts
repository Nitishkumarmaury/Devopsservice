import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";
import { caseStudies } from "@/data/case-studies";
import { cloudPages } from "@/data/cloud-pages";
import { seoArticles } from "@/data/seo-articles";
import { services } from "@/data/services";
import { solutionPages } from "@/data/solutions";

/**
 * Last real content change for pages without their own date. Update it when page content changes:
 * Google uses <lastmod> only when it is consistently accurate, and ignores priority and changefreq.
 */
const SITE_UPDATED = "2026-12-02";

const staticPaths = [
  "",
  "/services",
  "/solutions",
  "/cloud",
  "/case-studies",
  "/blog",
  "/pricing",
  "/process",
  "/about",
  "/worldwide",
  "/faq",
  "/contact",
  "/advisor",
  "/privacy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Array<{ path: string; lastModified: string }> = [
    ...staticPaths.map((path) => ({ path, lastModified: SITE_UPDATED })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, lastModified: SITE_UPDATED })),
    ...solutionPages.map((p) => ({ path: `/solutions/${p.slug}`, lastModified: SITE_UPDATED })),
    ...cloudPages.map((p) => ({ path: `/cloud/${p.slug}`, lastModified: SITE_UPDATED })),
    ...caseStudies.map((c) => ({ path: `/case-studies/${c.slug}`, lastModified: SITE_UPDATED })),
    ...seoArticles.map((a) => ({ path: `/${a.slug}`, lastModified: a.updatedAt })),
  ];

  const seen = new Set<string>();
  return entries
    .filter(({ path }) => (seen.has(path) ? false : (seen.add(path), true)))
    .map(({ path, lastModified }) => ({ url: `${siteConfig.url}${path}`, lastModified: new Date(lastModified) }));
}
