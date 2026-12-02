import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ContactCta } from "@/components/ui/contact-cta";
import { Container } from "@/components/ui/container";
import { FaqSection, BulletCardGrid, BuildFaqJsonLd } from "@/components/ui/faq-section";
import { PageHero } from "@/components/ui/page-hero";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TechnologyTag } from "@/components/ui/technology-tag";
import { ServiceIcon } from "@/components/services/service-icon";
import { getCaseStudyBySlug } from "@/data/case-studies";
import { getServiceBySlug, services } from "@/data/services";
import { seoArticles } from "@/data/seo-articles";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";
import { buildServiceJsonLd } from "@/lib/schema-utils";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createPageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    keywords: [service.shortTitle, ...service.technologies],
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedCaseStudy = getCaseStudyBySlug(service.relatedCaseStudySlug);
  const relatedGuides = seoArticles.filter((a) => a.relatedLinks.some((l) => l.href === `/services/${service.slug}`)).slice(0, 6);
  const contactHref = `/contact?requestType=Book%20Consultation&projectType=${encodeURIComponent(service.title)}&currentInfrastructure=${encodeURIComponent(
    `Interested in ${service.title}.`,
  )}`;
  const serviceJsonLd = buildServiceJsonLd({
    name: service.title,
    description: service.description,
    serviceType: service.shortTitle,
    url: `${siteConfig.url}/services/${service.slug}`,
    itemList: service.includes,
  });

  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BuildFaqJsonLd(service.faq)) }} />

      <PageHero
        eyebrow="Service category"
        title={service.title}
        actions={
          <>
            <ButtonLink href={contactHref}>
              Book a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              View all services
            </ButtonLink>
          </>
        }
        visual={
          <div className="hairline-card rounded-[28px] p-6 text-white">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white">
              <ServiceIcon icon={service.icon} />
            </div>
            <p className="mt-6 cos-eyebrow">
              Technical stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((tag) => (
                <TechnologyTag key={tag}>{tag}</TechnologyTag>
              ))}
            </div>
          </div>
        }
      >
        {service.description}
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <StaggerReveal className="grid gap-8 lg:grid-cols-2">
            <InfoPanel title="Client problems" items={service.problems} />
            <InfoPanel title="What this service includes" items={service.includes} featured />
          </StaggerReveal>
          <StaggerReveal className="mt-8 grid gap-8 lg:grid-cols-3">
            <InfoPanel title="What is not included" items={service.notIncluded} />
            <InfoPanel title="Information required" items={service.clientInputs} />
            <InfoPanel title="After implementation" items={service.afterImplementation} />
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-[var(--background-soft)] py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="cos-eyebrow">Delivery approach</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
                Practical implementation with clear handover.
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
                The service is scoped around production safety, access clarity, validation, and documentation rather than
                unnecessary platform complexity.
              </p>
            </div>
            <StaggerReveal className="grid gap-4">
              {service.approach.map((step, index) => (
                <div key={step} className="rounded-card border border-[var(--border)] bg-white p-5 shadow-[var(--shadow-soft)]">
                  <span className="font-mono text-xs font-semibold text-[var(--rose-dark)]">0{index + 1}</span>
                  <p className="mt-2 font-semibold text-[var(--text-primary)]">{step}</p>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </Container>
      </section>

      <BulletCardGrid
        eyebrow="In depth"
        title="What this service covers in practice."
        items={service.sections}
      />

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <StaggerReveal className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[28px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">Common engagement examples</h2>
              <ul className="mt-6 grid gap-4">
                {service.examples.map((example) => (
                  <li key={example} className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" aria-hidden="true" />
                    {example}
                  </li>
                ))}
              </ul>
            </div>
            {relatedCaseStudy ? (
              <div className="rounded-[28px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)]">
                <p className="cos-eyebrow">
                  Related case study
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                  {relatedCaseStudy.category}
                </h2>
                <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">{relatedCaseStudy.problem}</p>
                <ButtonLink href={`/case-studies/${relatedCaseStudy.slug}`} variant="secondary" className="mt-6">
                  Read case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            ) : null}
          </StaggerReveal>
        </Container>
      </section>

      {relatedGuides.length ? (
        <section aria-labelledby="service-guides" className="bg-[var(--background-soft)] py-16 sm:py-20">
          <Container>
            <p className="cos-eyebrow">Free guides</p>
            <h2 id="service-guides" className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
              Guides for this service
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/${guide.slug}`}
                    className="group flex h-full flex-col rounded-card border border-[var(--border)] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#635bff]/40"
                  >
                    <span className="font-semibold leading-6 text-[var(--text-primary)]">{guide.h1}</span>
                    <span className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--text-secondary)]">{guide.metaDescription}</span>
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

      <FaqSection title="Common questions." items={service.faq} />

      <ContactCta title={`Discuss ${service.shortTitle.toLowerCase()} for your production system.`} />
    </SiteFrame>
  );
}

function InfoPanel({ title, items, featured = false }: Readonly<{ title: string; items: readonly string[]; featured?: boolean }>) {
  return (
    <div
      className={[
        "flex h-full flex-col rounded-[28px] border p-6",
        featured ? "border-rose-200 bg-rose-50" : "border-[var(--border)] bg-[var(--background-soft)]",
      ].join(" ")}
    >
      <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">{title}</h2>
      <ul className="mt-5 grid content-start gap-3 text-sm leading-6 text-[var(--text-secondary)]">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--rose)]" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
