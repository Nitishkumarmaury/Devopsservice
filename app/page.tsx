import type { Metadata } from "next";
/* eslint-disable @next/next/no-img-element -- decorative backdrops */
import Link from "next/link";
import type { ComponentType } from "react";
import {
  Activity,
  ArrowRight,
  ClipboardCheck,
  Compass,
  GitBranch,
  LayoutDashboard,
  LifeBuoy,
  PencilRuler,
  RefreshCw,
  Rocket,
  SearchCheck,
} from "lucide-react";
import { SiteFrame } from "@/components/layout/site-frame";
import { DeliveryMethod } from "@/components/cos/delivery-method";
import { PortfolioFrames } from "@/components/cos/portfolio-frames";
import { ServicesBento } from "@/components/cos/services-bento";
import { StackEcosystem } from "@/components/cos/stack-ecosystem";
import { Breathe, ctaGlass, ctaPrimary, Eyebrow, Fade, Headline, Stars } from "@/components/cos/bits";
import { BelowFold } from "@/components/ui/below-fold";
import { LandingHero } from "@/components/sections/landing-hero";
import { TechnologyStrip } from "@/components/sections/technology-strip";
import { CaseStudyShowcase } from "@/components/sections/case-study-showcase";
import { TestimonialsShowcase } from "@/components/sections/testimonials-showcase";
import { caseStudies } from "@/data/case-studies";
import { services } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import { testimonials } from "@/data/testimonials";
import { consultationHref } from "@/lib/constants";
import { createPageMetadata } from "@/lib/route-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "DevOps Consulting & Cloud Infrastructure Services | CloudOpsync",
  description:
    "Remote DevOps and cloud engineering for startups, SaaS teams and agencies worldwide: AWS setup, CI/CD, Docker, Linux hardening, monitoring and production support.",
  path: "/",
  keywords: [
    "DevOps consulting services",
    "DevOps engineering services",
    "cloud engineering services",
    "cloud migration services",
    "Docker consulting",
    "Terraform consulting",
    "cloud monitoring services",
    "cloud security consulting",
  ],
});

const processFlow = [
  { title: "Discover", deliverable: "Clarify business goal, current stack, risk level, and access constraints.", Icon: Compass, tilt: "rotate-6" },
  { title: "Audit", deliverable: "Review infrastructure, release flow, monitoring, SSL, backups, and operational gaps.", Icon: SearchCheck, tilt: "-rotate-6" },
  { title: "Design", deliverable: "Prioritize architecture, validation checks, rollback path, and handover scope.", Icon: PencilRuler, tilt: "rotate-[8deg]" },
  { title: "Implement", deliverable: "Configure servers, cloud resources, CI/CD, proxying, SSL, and runtime environments.", Icon: Rocket, tilt: "-rotate-[7deg]" },
  { title: "Validate", deliverable: "Check deployment health, routes, logs, dashboards, alerts, and recovery notes.", Icon: ClipboardCheck, tilt: "rotate-6" },
  { title: "Handover & Support", deliverable: "Document operations, review support needs, and plan the next improvements.", Icon: LifeBuoy, tilt: "-rotate-6" },
] as const;

const outcomes = [
  {
    title: "Safer releases",
    text: "Controlled CI/CD workflows, health checks, release notes, and rollback paths reduce avoidable production risk.",
    Icon: GitBranch,
  },
  {
    title: "Better visibility",
    text: "Dashboards, uptime probes, resource metrics, and alert routes make production behavior easier to understand.",
    Icon: LayoutDashboard,
  },
  {
    title: "Repeatable operations",
    text: "Documented infrastructure, automation, and handover notes reduce drift and make maintenance less fragile.",
    Icon: RefreshCw,
  },
  {
    title: "Faster diagnosis",
    text: "Logs, metrics, process health, and web-server signals are reviewed together instead of guessed separately.",
    Icon: Activity,
  },
] as const;

export default function Page() {
  return (
    <SiteFrame>
      <LandingHero />

      {/* 01 — Services: a clean night sky with twinkling stars, under the hero's product frame. */}
      <BelowFold>
        <section aria-labelledby="services-title" data-surface="night" className="relative overflow-hidden bg-night pt-20 text-white md:pt-64">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_30%,rgb(63_53_127/0.45),transparent_70%)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[80%]">
            <Stars />
          </div>
          <div className="relative z-10 mx-auto max-w-[1200px] px-6">
            <div aria-hidden="true" className="mb-20 h-px w-full bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
            <div className="reveal mx-auto mb-12 max-w-3xl text-center">
              <Eyebrow n="01">Core services</Eyebrow>
              <Headline id="services-title" className="mb-4">
                The highest-impact DevOps work for production teams
              </Headline>
              <p className="text-pretty text-night-muted md:text-lg md:leading-7">
                Start with the interventions that usually reduce the most operational risk: reliability review, controlled
                releases, production deployment, container readiness, monitoring, and managed support.
              </p>
            </div>
            <ServicesBento services={services} />
            <div className="mt-10 flex justify-center">
              <Link href="/services" className={ctaGlass}>
                View all services
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative z-10 mt-20">
            <BelowFold strip>
              <TechnologyStrip />
            </BelowFold>
          </div>
          <Fade to="light" />
        </section>
      </BelowFold>

      {/* 02 — Outcomes: light bento on the lavender mist. */}
      <BelowFold>
        <section aria-labelledby="outcomes-title" data-surface="light" className="bg-mist px-6 py-20 md:py-36">
          <div className="mx-auto max-w-[1200px]">
            <div className="reveal mb-12 max-w-2xl md:mb-20">
              <Eyebrow n="02" night={false}>
                Why hire CloudOpsync
              </Eyebrow>
              <Headline id="outcomes-title" night={false} className="mb-4">
                Turn uncertain infrastructure into visible control
              </Headline>
              <p className="text-ink-muted md:text-lg md:leading-7">
                CloudOpsync is built for teams that need production work completed carefully: clear scope, practical
                implementation, validation evidence, and a handover your team can keep using.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-20 lg:grid-cols-4">
              {outcomes.map(({ title, text, Icon }, i) => (
                <article
                  key={title}
                  className="reveal spotlight relative flex flex-col justify-between md:min-h-[280px] rounded-card border border-line bg-white p-6 shadow-[0_18px_40px_-24px_rgb(29_29_29/0.18)] sm:p-8"
                >
                  <GlassIcon icon={Icon} tilt={i % 2 ? "-rotate-6" : "rotate-6"} className="-top-7 right-5 md:-top-12" />
                  <div className="pt-6 md:pt-16">
                    <h3 className="mb-2 text-[22px] font-semibold leading-7 tracking-[-0.2px] text-ink">{title}</h3>
                    <p className="text-[15px] leading-[22px] text-ink-muted">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </BelowFold>

      {/* 03 — Process: numbered steps joined by a connector that draws itself. */}
      <BelowFold>
        <section aria-labelledby="process-title" data-surface="light" className="bg-mist-2 px-6 py-20 md:py-36">
          <div className="mx-auto max-w-[1200px]">
            <div className="reveal mx-auto mb-12 max-w-2xl text-center md:mb-20">
              <Eyebrow n="03" night={false}>
                Process preview
              </Eyebrow>
              <Headline id="process-title" night={false} className="mb-4">
                A clear path from audit to support
              </Headline>
              <p className="text-ink-muted md:text-lg md:leading-7">
                A simplified view of the engagement rhythm. The full workflow page explains objectives, client inputs,
                validation checks, deliverables, and next steps.
              </p>
            </div>
            <div className="relative">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] top-10 hidden h-8 w-[68%] lg:block"
                viewBox="0 0 800 32"
                fill="none"
                preserveAspectRatio="none"
              >
                <path d="M0 16 H800" stroke="#635BFF" strokeWidth="2" />
              </svg>
              <ol className="relative z-10 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
                {processFlow.map((s, i) => (
                  <li
                    key={s.title}
                    className="reveal relative flex items-start gap-4 rounded-card border border-line bg-white p-5 shadow-[0_18px_40px_-24px_rgb(29_29_29/0.18)] sm:p-8"
                  >
                    <GlassIcon icon={s.Icon} tilt={s.tilt} className="-top-11 right-5 hidden md:grid" />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand/25 bg-brand-50 font-mono text-base text-brand-ink shadow-[0_6px_16px_-6px_rgb(99_91_255/0.35)] md:size-12 md:text-lg">
                      {i + 1}
                    </span>
                    <div className="min-w-0 md:pr-16">
                      <h3 className="mb-1.5 text-lg font-semibold leading-7 text-ink md:text-[22px]">{s.title}</h3>
                      <p className="text-[15px] leading-[22px] text-ink-muted">{s.deliverable}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-14 flex justify-center">
              <Link
                href="/process"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-ink-muted"
              >
                See the full workflow
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </BelowFold>

      <BelowFold>
        <StackEcosystem />
      </BelowFold>

      <div data-surface="night" className="bg-night">
        <Fade to="night" />
      </div>

      <BelowFold>
        <PortfolioFrames projects={portfolioProjects} />
      </BelowFold>

      <BelowFold>
        <DeliveryMethod />
      </BelowFold>

      <BelowFold>
        <TestimonialsShowcase testimonials={testimonials} />
      </BelowFold>

      <BelowFold>
        <CaseStudyShowcase studies={caseStudies.slice(0, 4)} />
      </BelowFold>

      <BelowFold>
        <AdvisorSection />
      </BelowFold>

      <BelowFold>
        <FinalCta />
      </BelowFold>
    </SiteFrame>
  );
}

/** Stand-in for the 3D glass icons: a frosted violet tile with a white glyph. */
function GlassIcon({
  icon: Icon,
  tilt,
  className = "",
}: Readonly<{ icon: ComponentType<{ className?: string; strokeWidth?: number }>; tilt: string; className?: string }>) {
  return (
    <span
      aria-hidden="true"
      className={`anim-float pointer-events-none absolute grid size-14 place-items-center rounded-[18px] md:size-28 md:rounded-[28px] border border-white/70 bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] shadow-[inset_0_2px_0_rgb(255_255_255/0.6),inset_0_-10px_24px_rgb(76_66_233/0.35),0_18px_30px_-8px_rgb(76_66_233/0.45)] ${tilt} ${className}`}
    >
      <Icon className="size-7 text-white md:size-12 drop-shadow-[0_4px_8px_rgb(76_66_233/0.5)]" strokeWidth={2.2} />
    </span>
  );
}

function AdvisorSection() {
  return (
    <section aria-labelledby="advisor-title" data-surface="night" className="relative overflow-hidden bg-night px-6 py-20 text-white md:py-36">
      <img
        aria-hidden="true"
        src="/landing/aurora-1920.webp"
        alt=""
        width={2560}
        height={1707}
        loading="lazy"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_70%,transparent)]"
      />
      <div className="relative mx-auto grid max-w-[1200px] min-w-0 gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <div className="reveal min-w-0">
          <Eyebrow>Cloud Architecture Advisor</Eyebrow>
          <Headline id="advisor-title" className="mb-4">
            Turn requirements into a preliminary cloud blueprint
          </Headline>
          <p className="text-pretty text-night-muted md:text-lg md:leading-7">
            Use the advisor to prepare deployment, monitoring, security, scaling, and infrastructure questions before a
            consultation. Final architecture still requires technical review.
          </p>
          <Link href="/advisor" className={`${ctaPrimary} mt-8`}>
            Open Cloud Architecture Advisor
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
          </Link>
        </div>
        <AdvisorPreview />
      </div>
    </section>
  );
}

function AdvisorPreview() {
  return (
    <div className="reveal hairline-card brackets min-w-0 overflow-hidden rounded-card">
      <div className="flex items-center justify-between gap-3 border-b border-night-line bg-night-2/80 px-6 py-4">
        <p className="flex items-center gap-3 font-mono text-sm">
          <Breathe />
          Advisor · blueprint sections
        </p>
        <span className="font-mono text-xs text-night-muted">Preliminary</span>
      </div>
      <ul className="divide-y divide-night-line">
        {["Application", "Infrastructure", "Requirements", "Risk", "Recommendations"].map((item, index) => (
          <li key={item} className="flex min-w-0 items-center gap-3 px-6 py-4">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand shadow-[0_0_14px_rgb(99_91_255/0.7)]" />
            <span className="text-sm font-medium text-white">{item}</span>
            <span className="ml-auto font-mono text-xs text-night-muted">0{index + 1}</span>
          </li>
        ))}
      </ul>
      <div className="border-t border-night-line bg-critical/10 px-6 py-4 text-sm leading-6 text-critical-glow">
        Preliminary guidance only. Final production architecture requires a technical review.
      </div>
    </div>
  );
}

function FinalCta() {
  return (
    <section aria-labelledby="cta-title" data-surface="night" className="bg-night px-6 pb-20 pt-10 text-white md:pb-36">
      <div className="hairline-card relative mx-auto flex min-h-[380px] max-w-[1200px] md:min-h-[460px] items-center justify-center overflow-hidden rounded-card p-8 text-center">
        <img
          aria-hidden="true"
          src="/landing/dawn-1920.webp"
          alt=""
          width={2880}
          height={1831}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 size-full object-cover object-bottom opacity-80"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_110%,rgb(99_91_255/0.55),transparent_70%),radial-gradient(50%_40%_at_50%_100%,rgb(207_227_246/0.35),transparent_70%)]"
        />
        <div aria-hidden="true" className="grain absolute inset-0 opacity-25" />
        <div className="relative z-10 flex max-w-2xl flex-col items-center gap-6">
          <Headline id="cta-title">Ready to discuss the safest next step?</Headline>
          <p className="text-pretty text-white/85 md:text-lg">
            Share your stack, risk level, and delivery goal. You will get a practical scope conversation instead of a
            generic sales pitch.
          </p>
          <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Link href={consultationHref} className={ctaPrimary}>
              Book a Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
            </Link>
            <Link href="/services" className={ctaGlass}>
              Explore Services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
