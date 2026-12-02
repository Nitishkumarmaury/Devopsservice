import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Clock } from "lucide-react";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ContactCta } from "@/components/ui/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { getSeoArticleBySlug, readingTimeOf, seoArticles, type SeoArticle } from "@/data/seo-articles";
import { siteConfig } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";

type SeoPageProps = {
  readonly params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return seoArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: SeoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getSeoArticleBySlug(slug);
  if (article) {
    return createPageMetadata({
      title: article.title,
      description: article.metaDescription,
      path: `/${article.slug}`,
      keywords: article.primaryKeywords as string[],
      openGraphType: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [siteConfig.name],
      tags: article.primaryKeywords.slice(0, 8) as string[],
    });
  }

  return {};
}

export default async function ArticlePage({ params }: SeoPageProps) {
  const { slug } = await params;
  const article = getSeoArticleBySlug(slug);
  if (article) {
    return <ArticleContent article={article} />;
  }

  notFound();
}

function ArticleContent({ article }: Readonly<{ article: SeoArticle }>) {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Person",
      name: siteConfig.founder,
      jobTitle: "Founder and DevOps Engineer",
      worksFor: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    },
    image: `${siteConfig.url}/opengraph-image`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.logo}`,
      },
    },
    mainEntityOfPage: `${siteConfig.url}/${article.slug}`,
  };
  const relatedGuides = pickRelatedGuides(article);
  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: article.h1, path: `/${article.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />

      <PageHero
        eyebrow={article.eyebrow}
        title={article.h1}
        actions={
          <>
            <ButtonLink href="/contact?requestType=Book%20Consultation">
              Discuss Your Stack
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              DevOps Services
            </ButtonLink>
          </>
        }
        visual={<ArticleVisual article={article} />}
      >
        {article.intro}
      </PageHero>

      <section className="border-b border-[var(--border)] bg-[var(--background-soft)] py-6">
        <Container>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
            <span>
              By <Link href="/about" className="font-semibold text-[var(--text-primary)] underline-offset-4 hover:underline">{siteConfig.founder}</Link>, founder of {siteConfig.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Published <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </span>
            {article.updatedAt !== article.publishedAt ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                </span>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span>{readingTimeOf(article)}</span>
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <ScrollReveal as="aside" className="h-fit rounded-[28px] border border-[var(--border)] bg-[var(--background-soft)] p-6 lg:sticky lg:top-24">
              <p className="cos-eyebrow">Table of contents</p>
              <nav aria-label={`${article.h1} table of contents`} className="mt-5 grid gap-2 text-sm leading-6">
                {article.sections.map((section) => (
                  <a key={section.heading} href={`#${slugifyText(section.heading)}`} className="text-[var(--text-secondary)] transition hover:text-[var(--rose-dark)]">
                    {section.heading}
                  </a>
                ))}
              </nav>
              <div className="my-6 h-px bg-[var(--border)]" />
              <p className="cos-eyebrow">Key takeaways</p>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                {article.takeaways.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <StaggerReveal className="grid gap-5">
              {article.sections.map((section) => (
                <section id={slugifyText(section.heading)} key={section.heading} className="scroll-mt-24 rounded-[26px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">{section.heading}</h2>
                  <p className="mt-4 text-base leading-8 text-[var(--text-secondary)]">{section.body}</p>
                  {section.bullets ? (
                    <ul className="mt-5 grid gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--rose)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </StaggerReveal>
          </div>
        </Container>
      </section>

      {relatedGuides.length ? (
        <section aria-labelledby="related-guides" className="bg-white py-16 sm:py-20">
          <Container>
            <p className="cos-eyebrow">Keep reading</p>
            <h2 id="related-guides" className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              Related guides
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/${guide.slug}`}
                    className="group flex h-full flex-col rounded-card border border-[var(--border)] bg-[var(--background-soft)] p-5 transition hover:-translate-y-0.5 hover:border-[#635bff]/40"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.04em] text-[var(--text-muted)]">{guide.eyebrow}</span>
                    <span className="mt-2 font-semibold leading-6 text-[var(--text-primary)]">{guide.h1}</span>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-[#635bff]">
                      Read guide
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-[var(--background-soft)] py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="cos-eyebrow">Related services</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
              Continue from guide to implementation.
            </h2>
          </div>
          <StaggerReveal className="mt-8 grid gap-4 md:grid-cols-3">
            {article.relatedLinks.map((link) => (
              <ButtonLink key={link.href} href={link.href} variant="secondary" className="justify-between">
                {link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <ContactCta title="Turn the guide into a production-ready DevOps plan." />
    </SiteFrame>
  );
}

const STOP = new Set(["and", "the", "for", "with", "your", "best", "guide", "practices", "a", "to", "of", "vs", "how", "what", "is"]);
const words = (a: SeoArticle) =>
  new Set(`${a.slug} ${a.primaryKeywords.join(" ")}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)));

/** Three guides that share the most topic words with this one (internal links help visitors and crawlers). */
function pickRelatedGuides(article: SeoArticle) {
  const mine = words(article);
  return seoArticles
    .filter((other) => other.slug !== article.slug)
    .map((other) => ({ other, score: [...words(other)].filter((w) => mine.has(w)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ other }) => other);
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function slugifyText(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ArticleVisual({ article }: Readonly<{ article: SeoArticle }>) {
  return (
    <div className="hairline-card rounded-[28px] p-6 text-white">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white">
        <BookOpen className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="mt-5 text-sm font-semibold text-white">Written by {siteConfig.founder}</p>
      <p className="mt-1 text-sm leading-6 text-night-muted">
        Founder of {siteConfig.name}. Hands-on with Linux servers, AWS, CI/CD, Docker and monitoring for production teams.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-night-line bg-night-2 px-3 py-1.5 text-xs font-semibold text-white/85">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {readingTimeOf(article)}
        </span>
        <span className="inline-flex items-center rounded-full border border-night-line bg-night-2 px-3 py-1.5 text-xs font-semibold text-white/85">
          Updated {formatDate(article.updatedAt)}
        </span>
      </div>
    </div>
  );
}
