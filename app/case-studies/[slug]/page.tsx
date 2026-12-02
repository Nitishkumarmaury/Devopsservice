import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ContactCta } from "@/components/ui/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TechnologyTag } from "@/components/ui/technology-tag";
import { caseStudies, getCaseStudyBySlug } from "@/data/case-studies";
import { getServiceBySlug } from "@/data/services";
import { createPageMetadata } from "@/lib/route-metadata";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return createPageMetadata({
    title: study.category,
    description: study.problem,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const relatedService = getServiceBySlug(study.relatedServiceSlug);

  const sections = [
    ["Problem", study.problem],
    ["Environment", `Anonymized production environment using ${study.technologies.join(", ")}. Client names, domains, and private infrastructure details are intentionally omitted.`],
    ["Constraints", study.constraints.join(" ")],
    ["Approach", study.approach],
    ["Implementation", study.investigation.join(" ")],
    ["Validation", study.validation.join(" ")],
    ["Outcome", study.outcome],
    ["Technology Stack", study.technologies.join(", ")],
  ] as const;

  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: study.category, path: `/case-studies/${study.slug}` },
        ]}
      />
      <PageHero
        eyebrow="Case study"
        title={study.category}
        actions={
          relatedService ? (
            <ButtonLink href={`/services/${relatedService.slug}`}>
              Related service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          ) : null
        }
      >
        {study.problem}
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <ScrollReveal as="aside" className="h-fit rounded-[28px] border border-[var(--border)] bg-[var(--background-soft)] p-6 lg:sticky lg:top-24">
              <p className="cos-eyebrow">Technologies</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {study.technologies.map((tag) => (
                  <TechnologyTag key={tag}>{tag}</TechnologyTag>
                ))}
              </div>
              {relatedService ? (
                <ButtonLink href={`/services/${relatedService.slug}`} variant="secondary" className="mt-6">
                  {relatedService.shortTitle}
                </ButtonLink>
              ) : null}
              <div className="mt-6 rounded-xl border border-[#ffffff]/[0.12] bg-[#0b0d12]/[0.42] p-4">
                <p className="cos-eyebrow">Evidence note</p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  This case study is anonymized. No customer names, private domains, IP addresses, credentials, or
                  unsupported metrics are shown.
                </p>
              </div>
            </ScrollReveal>
            <StaggerReveal className="grid gap-5">
              {sections.map(([title, text]) => (
                <article key={title} className="rounded-[26px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
                  <FileCheck2 className="h-5 w-5 text-[var(--rose-dark)]" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">{title}</h2>
                  <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">{text}</p>
                </article>
              ))}
              {study.walkthrough?.map((part) => (
                <article key={part.heading} className="rounded-[26px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">{part.heading}</h2>
                  <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">{part.body}</p>
                </article>
              ))}
              {study.lessons.length ? (
                <article className="rounded-[26px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">Lesson</h2>
                  <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">{study.lessons.join(" ")}</p>
                </article>
              ) : null}
              {study.metrics && study.metrics.length > 0 ? (
                <article className="rounded-[26px] border border-rose-200 bg-rose-50 p-6">
                  <FileCheck2 className="h-5 w-5 text-[var(--rose-dark)]" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">Measured results</h2>
                  <ul className="mt-4 grid gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {study.metrics.map((metric) => (
                      <li key={metric} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--rose)]" />
                        {metric}
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
              {study.testimonial ? (
                <article className="rounded-[26px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)]">
                  <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">Client testimonial</h2>
                  <blockquote className="mt-4 text-base leading-8 text-[var(--text-secondary)]">&ldquo;{study.testimonial.quote}&rdquo;</blockquote>
                  <p className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                    {study.testimonial.name} — {study.testimonial.position}, {study.testimonial.company}
                  </p>
                  {study.testimonial.linkedinUrl ? (
                    <ButtonLink href={study.testimonial.linkedinUrl} variant="ghost" className="mt-3 px-0 text-xs">
                      View LinkedIn profile
                    </ButtonLink>
                  ) : null}
                </article>
              ) : null}
            </StaggerReveal>
          </div>
        </Container>
      </section>

      <ContactCta title="Need a similar production issue investigated?" />
    </SiteFrame>
  );
}
