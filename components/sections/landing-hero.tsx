/* eslint-disable @next/next/no-img-element -- decorative layers moved by LandingMotion need plain <img>/<picture> */
import { IntentLink as Link } from "@/components/ui/intent-link";
import { Activity, ArrowRight, Boxes, Check, CheckCircle2, CloudCog, Code2, GitBranch, LockKeyhole, MonitorCheck, ShieldCheck } from "lucide-react";
import { Breathe, ctaGlass, ctaPrimary, Stars, Word } from "@/components/cos/bits";
import { consultationHref } from "@/lib/constants";

const heroSignals = ["SLO-aware releases", "Rollback paths documented", "Handover runbooks included"] as const;

const pipelineNodes = [
  { label: "Code", caption: "Repository", Icon: Code2 },
  { label: "CI/CD", caption: "Gates", Icon: GitBranch },
  { label: "Docker", caption: "Build", Icon: Boxes },
  { label: "Cloud", caption: "Deploy", Icon: CloudCog },
  { label: "Monitor", caption: "Alerts", Icon: Activity },
] as const;

const statusCards = [
  { title: "Build Passed", detail: "Release checks complete", Icon: CheckCircle2 },
  { title: "Deployment Healthy", detail: "Routes and SSL verified", Icon: CloudCog },
  { title: "Monitoring Active", detail: "Dashboards and probes live", Icon: MonitorCheck },
  { title: "Access Secured", detail: "TLS and server controls checked", Icon: LockKeyhole },
] as const;

const trustStack = ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana"] as const;

/*
 * Arrow and check drawn as icons, not as "→"/"✓" text: neither glyph is in common fallback fonts, and looking one up
 * before the web fonts arrive stalls the first layout (a synchronous system font search on Linux).
 */
function PipeArrow() {
  return <ArrowRight className="mx-[0.6ch] inline size-3 align-[-0.15em]" aria-label="to" />;
}

function ArrowBubble({ light = true }: Readonly<{ light?: boolean }>) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-7 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-[3px] ${
        light ? "bg-white text-brand" : "bg-night-2 text-white"
      }`}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}

export function LandingHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      data-surface="night"
      className="relative bg-night pt-32 text-white md:pt-40"
    >
      {/* Dawn sky: a starry violet sky, dawn-lit clouds in the top corners and a sea of clouds on the horizon.
          The clouds part as the page opens and drift with the scroll (pure CSS: see "Hero sky motion" in globals.css). Each moving layer is a wrapper
          (moved by the scroll) holding an image (moved by the opening and the idle drift). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[min(1180px,125vh)] overflow-hidden">
        <div className="hero-par-sky absolute inset-0">
          <picture className="hero-sky block size-full">
            <source media="(max-width: 767px)" type="image/avif" srcSet="/landing/hero-sky-portrait-840.avif" width={840} height={1200} />
            <source type="image/avif" media="(min-width: 768px)" srcSet="/landing/hero-sky-1920.avif 1920w, /landing/hero-sky-2880.avif 2880w" sizes="max(100vw, 1770px)" />
            <source media="(max-width: 767px)" srcSet="/landing/hero-sky-portrait-980.webp" width={980} height={1400} />
            <img
              src="/landing/hero-sky-1920.webp"
              srcSet="/landing/hero-sky-1920.webp 1920w, /landing/hero-sky-2880.webp 2880w"
              sizes="max(100vw, 1770px)"
              alt=""
              width={3000}
              height={2000}
              fetchPriority="high"
              className="size-full object-cover object-[50%_45%]"
            />
          </picture>
        </div>
        <Stars field="hero" />
        <div className="absolute inset-0 bg-gradient-to-b from-night/85 via-night/20 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_38%_at_50%_42%,rgb(11_13_18/0.55),transparent_75%)]" />
        <div className="hero-par-left absolute -left-[22%] -top-[4%] w-[80%] md:-left-[12%] md:w-[46%]">
          <picture>
            <source type="image/avif" srcSet="/landing/hero-cloud-left-640.avif 640w, /landing/hero-cloud-left-1200.avif 1200w, /landing/hero-cloud-left-1800.avif 1800w" sizes="(max-width: 767px) 80vw, 46vw" />
            <img
              src="/landing/hero-cloud-left.webp"
              srcSet="/landing/hero-cloud-left-1200.webp 1200w, /landing/hero-cloud-left.webp 1800w"
              sizes="(max-width: 767px) 80vw, 46vw"
              alt=""
              width={1800}
              height={1309}
              decoding="async"
              className="hero-cloud-left w-full"
            />
          </picture>
        </div>
        <div className="hero-par-right absolute -right-[22%] -top-[4%] w-[80%] md:-right-[12%] md:w-[46%]">
          <picture>
            <source type="image/avif" srcSet="/landing/hero-cloud-right-640.avif 640w, /landing/hero-cloud-right-1200.avif 1200w, /landing/hero-cloud-right-1800.avif 1800w" sizes="(max-width: 767px) 80vw, 46vw" />
            <img
              src="/landing/hero-cloud-right.webp"
              srcSet="/landing/hero-cloud-right-1200.webp 1200w, /landing/hero-cloud-right.webp 1800w"
              sizes="(max-width: 767px) 80vw, 46vw"
              alt=""
              width={1800}
              height={1309}
              decoding="async"
              className="hero-cloud-right w-full"
            />
          </picture>
        </div>
        <div className="hero-par-floor absolute -bottom-[16%] -left-[6%] w-[112%] md:-bottom-[18%]">
          <picture>
            <source type="image/avif" srcSet="/landing/hero-cloud-floor-828.avif 828w, /landing/hero-cloud-floor-1440.avif 1440w, /landing/hero-cloud-floor-1800.avif 1800w, /landing/hero-cloud-floor-2880.avif 2880w" sizes="112vw" />
            <img
              src="/landing/hero-cloud-floor.webp"
              srcSet="/landing/hero-cloud-floor-1440.webp 1440w, /landing/hero-cloud-floor.webp 2880w"
              sizes="112vw"
              alt=""
              width={2880}
              height={1152}
              decoding="async"
              className="hero-cloud-floor w-full"
            />
          </picture>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-night" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 text-center">
        <p className="glass-dark mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
          <Breathe />
          <span className="font-mono text-xs uppercase tracking-[0.04em]">Cloud and DevOps Engineering</span>
        </p>

        <h1
          id="hero-title"
          className="hero-title mb-6 max-w-5xl text-balance font-display text-[42px] font-semibold leading-[46px] tracking-[-1px] sm:text-[56px] sm:leading-[60px] md:text-[88px] md:leading-[90px] md:tracking-[-2px]"
        >
          <Word>DevOps</Word> <Word>and</Word> <Word>cloud</Word>{" "}
          <span data-pop className="relative mx-1 inline-flex size-12 items-center justify-center align-middle md:mx-2 md:size-[96px]">
            <span aria-hidden="true" className="absolute -inset-24 rounded-full bg-[radial-gradient(closest-side,rgb(99_91_255/0.3),transparent)]" />
            <span aria-hidden="true" className="anim-shield-pulse absolute inset-0 rounded-[16px] border-2 border-brand md:rounded-card" />
            <img
              src="/landing/shield-tile-192.webp"
              alt=""
              width={192}
              height={192}
              className="anim-float relative size-12 -rotate-6 rounded-[16px] border-2 border-brand/80 object-cover shadow-[0_0_40px_rgb(99_91_255/0.65)] md:size-[96px] md:rounded-card"
            />
          </span>{" "}
          <Word className="bg-gradient-to-r from-[#8a84ff] to-white bg-clip-text text-transparent">infrastructure</Word>{" "}
          <Word>your</Word> <Word>team</Word> <Word>can</Word> <Word>operate</Word>
        </h1>

        <p className="mb-8 max-w-2xl text-pretty text-base text-white/85 [text-shadow:0_1px_14px_rgb(11_13_18/0.9)] md:text-lg md:leading-7">
          CloudOpsync deploys, automates, and monitors AWS and containerized stacks — then signs over runbooks, rollback
          paths, and alert routes your engineers can operate without a call back. Scoped DevOps for startups, SaaS
          teams, and agencies, with clear handover from day one.
        </p>

        <div className="relative mb-6 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-12 bg-[radial-gradient(closest-side,rgb(99_91_255/0.35),transparent)]" />
          <Link href={consultationHref} className={`${ctaPrimary} relative`}>
            Book a 15-Minute Scoping Call
            <ArrowBubble />
          </Link>
          <Link href="/services" className={`${ctaGlass} relative`}>
            Explore Services
            <ArrowBubble light={false} />
          </Link>
        </div>

        <ul className="mb-12 flex flex-wrap items-center justify-center gap-3">
          {heroSignals.map((t) => (
            <li key={t} className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium">
              <ShieldCheck className="size-4 text-brand-glow" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        {/* Release scan preview */}
        <div className="mb-10 w-full max-w-[760px] text-left">
          <div className="hairline-card brackets relative overflow-hidden rounded-card p-6">
            <div aria-hidden="true" className="anim-scan-beam pointer-events-none absolute inset-0 z-10">
              <div className="h-8 border-b border-brand/70 bg-gradient-to-b from-transparent via-brand/25 to-transparent" />
            </div>
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-night-line pb-2">
              <span className="flex items-center gap-2 font-mono text-xs uppercase text-night-muted">
                <Breathe />
                Release · production
              </span>
              <span className="font-mono text-xs uppercase text-night-muted">Example flow</span>
            </div>
            <div className="flex flex-col gap-1 font-mono text-xs leading-relaxed text-night-muted">
              <div>
                pipeline: code<PipeArrow />ci/cd<PipeArrow />docker<PipeArrow />cloud<PipeArrow />monitor
              </div>
              <div className="hidden sm:block">&nbsp;&nbsp;checks: build, tests, image scan, health probe</div>
              <div className="text-ok-glow">&nbsp;&nbsp;<Check className="mr-[1ch] inline size-3 align-[-0.15em]" aria-label="passed" />deployment healthy · routes and SSL verified</div>
              <div className="hidden sm:block">&nbsp;&nbsp;rollback: previous release kept warm, runbook linked</div>
              <div>stack: {trustStack.join(" · ")}</div>
            </div>
          </div>
        </div>

        {/* Product frame, breaking into the next section */}
        <div
          className="reveal hairline-card relative z-20 hidden w-full max-w-[1120px] rounded-card p-4 shadow-[0_32px_80px_-20px_rgb(0_0_0/0.65)] md:-mb-40 md:block"
        >
          <div className="overflow-hidden rounded-card border border-night-line bg-night-1">
            <div className="flex items-center justify-between border-b border-night-line bg-night-2/60 px-6 py-3">
              <span aria-hidden="true" className="flex gap-2">
                <span className="size-3 rounded-full bg-night-line" />
                <span className="size-3 rounded-full bg-night-line" />
                <span className="size-3 rounded-full bg-night-line" />
              </span>
              <span className="rounded-full border border-night-line bg-night px-4 py-1 font-mono text-xs text-night-muted">
                infrastructure flow · production
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-chip bg-ok/15 px-2 py-1 text-xs font-medium">
                <Breathe />
                Live-ready
              </span>
            </div>
            <div className="flex flex-col gap-6 p-8 text-left">
              <div className="grid grid-cols-5 gap-4">
                {pipelineNodes.map(({ label, caption, Icon }) => (
                  <div key={label} className="rounded-card border border-night-line bg-night-2 p-4">
                    <span className="grid size-10 place-items-center rounded-chip bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-white">{label}</p>
                    <p className="font-mono text-xs text-night-muted">{caption}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-4">
                {statusCards.map(({ title, detail, Icon }) => (
                  <div key={title} className="flex items-start gap-3 rounded-card border border-night-line bg-night-2 p-4">
                    <Icon className="mt-0.5 size-5 shrink-0 text-ok-glow" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="text-xs leading-5 text-night-muted">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-card border border-night-line bg-night-2 p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[13px] font-medium">Release health</span>
                  <span className="font-mono text-xs text-night-muted">build · deploy · observe · hand over</span>
                </div>
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-night-line">
                  <div className="h-full w-1/4 bg-brand" />
                  <div className="h-full w-1/4 bg-[#8f88ff]" />
                  <div className="h-full w-1/4 bg-[#b9b4ff]" />
                  <div className="h-full flex-1 bg-ok" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
