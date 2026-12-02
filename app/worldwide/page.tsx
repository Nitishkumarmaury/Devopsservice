import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Globe, Globe2, Landmark, MapPin, MapPinned, ShieldCheck, Sunrise } from "lucide-react";
import { InfraModel3D } from "@/components/cos/infra-model-3d";
import { SiteFrame } from "@/components/layout/site-frame";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-json-ld";
import { ButtonLink } from "@/components/ui/button";
import { ContactCta } from "@/components/ui/contact-cta";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { globalMarkets } from "@/data/seo-strategy";
import { consultationHref, siteConfig } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Remote DevOps & Cloud Services Worldwide",
  description:
    "Remote DevOps for teams in the US, Canada, UK, Europe, the Gulf, Australia, Singapore and India: shared hours, cloud regions and data-protection notes.",
  path: "/worldwide",
  keywords: ["remote DevOps services", "offshore DevOps engineer", "DevOps consultant", "cloud consulting worldwide"],
});

type Region = {
  id: string;
  name: string;
  countries: string;
  overlap: string;
  cloudRegions: string[];
  dataNotes: string;
  howWeWork: string;
};

/** Ordered by the size of each market for outsourced DevOps and cloud engineering work. */
const regions: Region[] = [
  {
    id: "north-america",
    name: "United States and Canada",
    countries: "United States, Canada",
    overlap:
      "US Eastern mornings (8 to 11 am ET) fall in the Indian evening, which gives a daily window for calls and live changes. Most of the work runs while your team is offline, so you start the day with an update and a list of decisions that need you.",
    cloudRegions: ["AWS us-east-1 (N. Virginia), us-east-2 (Ohio), us-west-2 (Oregon)", "AWS ca-central-1 (Canada Central)", "Azure East US, Canada Central", "Google Cloud us-central1, northamerica-northeast1"],
    dataNotes:
      "Customers often ask SaaS vendors for SOC 2 evidence, health data falls under HIPAA, and several US states have their own privacy laws; Canadian personal data is covered by PIPEDA and provincial laws. We set up the technical controls those programmes need (access control, encryption, logging, backups) and document them; formal certification is done with your auditor.",
    howWeWork:
      "Typical work: AWS account and network setup, CI/CD for product teams, cost reviews, monitoring and an on-call-ready handover for teams without an in-house DevOps engineer.",
  },
  {
    id: "uk-europe",
    name: "United Kingdom and Europe",
    countries: "United Kingdom, Germany, Netherlands, Ireland and the wider EU",
    overlap:
      "India is 4.5 to 5.5 hours ahead of the UK and 3.5 to 4.5 hours ahead of Central Europe, so most of your working morning and early afternoon overlaps with ours. Same-day turnaround is normal.",
    cloudRegions: ["AWS eu-west-2 (London), eu-west-1 (Ireland), eu-central-1 (Frankfurt)", "Azure UK South, Germany West Central, West Europe", "Google Cloud europe-west2 (London), europe-west3 (Frankfurt)", "Hetzner and DigitalOcean EU data centres"],
    dataNotes:
      "Personal data of EU and UK residents is governed by the GDPR and UK GDPR. Many teams keep production data in EU or UK regions to simplify compliance. We work under your data processing agreement, use least-privilege access and avoid copying production data to our machines.",
    howWeWork:
      "Typical work: EU-region deployments, Terraform for repeatable environments, Prometheus and Grafana monitoring, and migrating from shared hosting or older VPS setups to managed cloud.",
  },
  {
    id: "middle-east",
    name: "Middle East",
    countries: "United Arab Emirates, Saudi Arabia, Lebanon and the Gulf",
    overlap:
      "The UAE is 1.5 hours behind India and Saudi Arabia 2.5 hours behind, so nearly the whole working day overlaps. This suits launches and migrations that need someone available in real time.",
    cloudRegions: ["AWS me-central-1 (UAE), me-south-1 (Bahrain)", "Azure UAE North", "Google Cloud me-central1 (Doha), me-central2 (Dammam)"],
    dataNotes:
      "The UAE (Federal Decree-Law 45 of 2021) and Saudi Arabia (Personal Data Protection Law) have national data-protection laws, and some sectors expect data to stay in-country. Confirm residency requirements with your legal advisor; we then design the deployment around the region you choose.",
    howWeWork:
      "Typical work: launching and supporting consumer apps such as delivery and ride-hailing platforms, scaling for traffic peaks, SSL and domain setup, and production troubleshooting. Our live work in the region includes the Jeetak delivery app in Lebanon.",
  },
  {
    id: "asia-pacific",
    name: "Australia and Singapore",
    countries: "Australia, Singapore, New Zealand",
    overlap:
      "Singapore is 2.5 hours ahead of India and eastern Australia 4.5 to 5.5 hours ahead, so your afternoon is our morning. There is a solid shared window every working day.",
    cloudRegions: ["AWS ap-southeast-1 (Singapore), ap-southeast-2 (Sydney)", "Azure Southeast Asia, Australia East", "Google Cloud asia-southeast1, australia-southeast1"],
    dataNotes:
      "Australia's Privacy Act 1988 and Singapore's PDPA set rules for personal data; financial and health workloads may carry extra sector requirements. We keep data in the regions you choose and document access and backups.",
    howWeWork: "Typical work: production deployments, container setups, CI/CD and monitoring for SaaS products serving the region.",
  },
  {
    id: "india",
    name: "India",
    countries: "India",
    overlap: "Same time zone, so calls, incident support and deployments can happen during normal working hours.",
    cloudRegions: ["AWS ap-south-1 (Mumbai), ap-south-2 (Hyderabad)", "Azure Central India", "Google Cloud asia-south1 (Mumbai), asia-south2 (Delhi)"],
    dataNotes:
      "The Digital Personal Data Protection Act, 2023 sets obligations for handling personal data. We help put the technical side in place: access control, encryption, logging and backup retention.",
    howWeWork: "Typical work: production deployments for startups and agencies, server hardening, CI/CD with GitHub Actions or Bitbucket Pipelines, and ongoing managed support.",
  },
];

const remotePractice = [
  ["Written updates", "A short written update at the end of each working day: what changed, what is next, and anything we need from you."],
  ["Access you control", "You grant access through your own cloud accounts with least-privilege roles, and revoke it at handover. We do not keep copies of your production data."],
  ["Changes you can review", "Infrastructure changes go through pull requests or written change notes, with a rollback plan before anything touches production."],
  ["Handover by default", "Every engagement ends with runbooks, diagrams and credentials handed back to your team."],
] as const;

export default function WorldwidePage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Remote DevOps and cloud engineering",
    serviceType: "DevOps consulting",
    url: `${siteConfig.url}/worldwide`,
    provider: { "@type": "ProfessionalService", name: siteConfig.name, url: siteConfig.url },
    areaServed: globalMarkets.map((name) => ({ "@type": "Country", name })),
  };

  return (
    <SiteFrame>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Worldwide", path: "/worldwide" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <PageHero
        eyebrow="Where we work"
        title="Remote DevOps and cloud engineering for teams worldwide."
        visual={<InfraModel3D compact layers={[{ label: "India", detail: "Same time zone", Icon: MapPinned }, { label: "Asia-Pacific", detail: "Your afternoon, our morning", Icon: Sunrise }, { label: "Gulf & Europe", detail: "Full-day overlap", Icon: Landmark }, { label: "Americas", detail: "Daily handover", Icon: Globe }]} />}
        actions={
          <>
            <ButtonLink href={consultationHref}>
              Book a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              View services
            </ButtonLink>
          </>
        }
      >
        {siteConfig.name} works from India (IST, UTC+5:30) with product teams in North America, the UK and Europe, the
        Middle East and Asia-Pacific. Below is what working together looks like in each region: shared hours, the cloud
        regions we usually deploy to, and the data-protection rules teams there typically plan for.
      </PageHero>

      <section aria-label="Regions" className="bg-white py-16 sm:py-24">
        <Container>
          <nav aria-label="Jump to region" className="mb-10 flex flex-wrap gap-2">
            {regions.map((region) => (
              <a
                key={region.id}
                href={`#${region.id}`}
                className="rounded-full border border-[var(--border)] bg-[var(--background-soft)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[#635bff]/40"
              >
                {region.name}
              </a>
            ))}
          </nav>
          <div className="grid gap-6">
            {regions.map((region) => (
              <ScrollReveal
                key={region.id}
                as="article"
                className="scroll-mt-28 rounded-[28px] border border-[var(--border)] bg-[var(--background-soft)] p-6 sm:p-8"
              >
                <div id={region.id} className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)]">{region.name}</h2>
                  <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {region.countries}
                  </p>
                </div>
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                      <Clock className="h-4 w-4 text-[#635bff]" aria-hidden="true" />
                      Working hours overlap
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{region.overlap}</p>
                    <h3 className="mt-5 flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                      <Globe2 className="h-4 w-4 text-[#635bff]" aria-hidden="true" />
                      Cloud regions we commonly use
                    </h3>
                    <ul className="mt-2 grid gap-1.5 text-sm leading-6 text-[var(--text-secondary)]">
                      {region.cloudRegions.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#635bff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                      <ShieldCheck className="h-4 w-4 text-[#635bff]" aria-hidden="true" />
                      Data protection to plan for
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{region.dataNotes}</p>
                    <h3 className="mt-5 font-semibold text-[var(--text-primary)]">What teams here usually ask us for</h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">{region.howWeWork}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-[var(--text-muted)]">
            Data-protection notes are general information, not legal advice. Confirm your obligations with a qualified
            advisor in your jurisdiction.
          </p>
        </Container>
      </section>

      <section aria-labelledby="remote-title" className="bg-[var(--background-soft)] py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="cos-eyebrow">How remote engagements run</p>
            <h2 id="remote-title" className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
              Built for teams in a different time zone.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {remotePractice.map(([title, text]) => (
              <article key={title} className="rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-soft)]">
                <h3 className="text-xl font-semibold text-[var(--text-primary)]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-[var(--text-secondary)]">
            See the <Link className="text-[#635bff] underline-offset-4 hover:underline" href="/process">engagement process</Link>,{" "}
            <Link className="text-[#635bff] underline-offset-4 hover:underline" href="/pricing">pricing</Link> and{" "}
            <Link className="text-[#635bff] underline-offset-4 hover:underline" href="/case-studies">case studies</Link>.
          </p>
        </Container>
      </section>

      <ContactCta title="Tell us where your team and users are, and we will plan around it." />
    </SiteFrame>
  );
}
