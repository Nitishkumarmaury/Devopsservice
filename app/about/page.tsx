import type { Metadata } from "next";
import { Activity, ArrowRight, CheckCircle2, CloudCog, GitBranch, Terminal } from "lucide-react";
import { InfraModel3D } from "@/components/cos/infra-model-3d";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ContactCta } from "@/components/ui/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { StaggerReveal } from "@/components/ui/stagger-reveal";
import { TechnologyTag } from "@/components/ui/technology-tag";
import { capabilityGroups } from "@/data/technologies";
import { portfolioProjects } from "@/data/portfolio";
import Link from "next/link";
import { consultationHref, siteConfig } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";

const principles = [
  "Production-first decisions",
  "Clear communication before changes",
  "Automation over repeated manual steps",
  "Monitoring before handover",
  "Practical architecture over unnecessary complexity",
] as const;

const clients = [
  "SaaS companies preparing or improving production environments",
  "Startups that need reliable deployment foundations",
  "Software agencies delivering client applications",
  "Teams without internal DevOps support",
] as const;

export const metadata: Metadata = createPageMetadata({
  title: "About CloudOpsync",
  description:
    "CloudOpsync is a founder-led remote DevOps practice run by Nitish Maurya: deployments, CI/CD, monitoring, cloud infrastructure and production support.",
  path: "/about",
});

export default function AboutPage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    description: siteConfig.description,
    founder: { "@type": "Person", name: siteConfig.founder, jobTitle: "Founder and DevOps Engineer" },
    email: siteConfig.email,
  };
  const aboutPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${siteConfig.name}`,
    url: `${siteConfig.url}/about`,
    mainEntity: organizationJsonLd,
  };

  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd) }} />
      <PageHero
        eyebrow="About CloudOpsync"
        title="Practical DevOps and cloud engineering for production systems."
        visual={<InfraModel3D compact layers={[{ label: "Linux", detail: "Hardening · SSH", Icon: Terminal }, { label: "Cloud", detail: "AWS · DigitalOcean", Icon: CloudCog }, { label: "Delivery", detail: "CI/CD · Docker", Icon: GitBranch }, { label: "Visibility", detail: "Grafana · alerts", Icon: Activity }]} />}
        actions={
          <ButtonLink href={consultationHref}>
            Book a Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        }
      >
        CloudOpsync is a remote DevOps and cloud engineering practice that deploys, maintains, monitors and troubleshoots
        web applications and the infrastructure behind them, for startups, SaaS teams and agencies in many countries.
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <ScrollReveal className="rounded-[28px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">What CloudOpsync does</h2>
            <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
              CloudOpsync provides production-focused DevOps and cloud engineering: deploying applications,
              automating CI/CD pipelines, hardening infrastructure, configuring monitoring and alerting,
              and resolving production incidents across cloud environments.
            </p>
            <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
              The delivery style is direct and implementation-oriented: understand the production risk,
              choose a practical path, validate the outcome, and leave behind clear handover notes,
              runbooks, and dashboards the in-house team can operate.
            </p>
          </ScrollReveal>
        </Container>
      </section>

      <section aria-labelledby="who-title" className="bg-[var(--background-soft)] py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <ScrollReveal className="rounded-[28px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <p className="cos-eyebrow">Who is behind CloudOpsync</p>
              <h2 id="who-title" className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                Founded and run by {siteConfig.founder}
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--text-secondary)]">
                CloudOpsync is run by {siteConfig.founder}, a DevOps engineer based in India who works remotely with
                product teams in other countries. When you contact CloudOpsync, you speak with the engineer who scopes and
                does the work, not a sales layer.
              </p>
              <dl className="mt-6 grid gap-4 text-sm leading-6 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Based in</dt>
                  <dd className="text-[var(--text-secondary)]">India (IST, UTC+5:30), working remotely worldwide</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Email</dt>
                  <dd>
                    <a className="text-[#635bff] underline-offset-4 hover:underline" href={`mailto:${siteConfig.email}`}>
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">WhatsApp</dt>
                  <dd className="text-[var(--text-secondary)]">{siteConfig.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--text-primary)]">Regions served</dt>
                  <dd>
                    <Link className="text-[#635bff] underline-offset-4 hover:underline" href="/worldwide">
                      North America, UK and Europe, Middle East, Asia-Pacific
                    </Link>
                  </dd>
                </div>
              </dl>
            </ScrollReveal>
            <ScrollReveal className="rounded-[28px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <p className="cos-eyebrow">Work you can check</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">Live projects we deploy and support</h2>
              <ul className="mt-6 grid gap-3">
                {portfolioProjects.map((project) => (
                  <li key={project.slug} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--border)] pb-3 last:border-0">
                    <span>
                      <span className="font-semibold text-[var(--text-primary)]">{project.name}</span>
                      <span className="text-sm text-[var(--text-secondary)]"> · {project.tagline}</span>
                    </span>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#635bff] underline-offset-4 hover:underline"
                    >
                      {new URL(project.liveUrl).host.replace(/^www\./, "")}
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--background-soft)] py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="cos-eyebrow">Capabilities</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)]">Hands-on infrastructure stack.</h2>
          </div>
          <StaggerReveal className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilityGroups.map((group) => (
              <article key={group.title} className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)] transition hover:shadow-md">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)]">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <TechnologyTag key={item}>{item}</TechnologyTag>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <StaggerReveal className="grid gap-5 sm:grid-cols-2">
              <Panel title="Working principles" items={principles} />
              <Panel title="Clients supported" items={clients} />
            </StaggerReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <StaggerReveal className="grid gap-5 lg:grid-cols-3">
            {[
              ["Production-first philosophy", "Infrastructure is treated as an operating system for real users, not a decorative diagram. Deployment, rollback, monitoring, access, and handover are considered together."],
              ["Communication approach", "Updates are practical and plain-language: what changed, what risk remains, what access is required, and what should happen next."],
              ["Availability", "Available for remote infrastructure projects, scoped implementation, troubleshooting, production audits, and ongoing DevOps support."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-[24px] border border-[var(--border)] bg-[var(--background-soft)] p-6">
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">{title}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{text}</p>
              </article>
            ))}
          </StaggerReveal>
        </Container>
      </section>

      <ContactCta title="Talk through your production infrastructure needs." />
    </SiteFrame>
  );
}

function Panel({ title, items }: Readonly<{ title: string; items: readonly string[] }>) {
  return (
    <article className="rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)]">
      <h2 className="text-xl font-semibold text-[var(--text-primary)]">{title}</h2>
      <ul className="mt-5 grid gap-3 text-sm leading-6 text-[var(--text-secondary)]">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
