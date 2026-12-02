import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Breathe, Eyebrow, Headline, SwipeHint } from "@/components/cos/bits";
import type { PortfolioProject } from "@/data/portfolio";

// Real product screenshots of each live project (public/images/portfolio).
const SHOTS: Record<string, string> = {
  cravedock: "/images/portfolio/cravedock.webp",
  "badde-taxi": "/images/portfolio/baddetaxi.webp",
  "jeeta-klb": "/images/portfolio/jeetak-delivery.webp",
  "yanga-ride": "/images/portfolio/yangaride.webp",
  "henceforth-monitoring": "/images/portfolio/henceforth-monitoring.webp",
};

const host = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

function Frame({ project, featured = false }: Readonly<{ project: PortfolioProject; featured?: boolean }>) {
  const shot = SHOTS[project.slug] ?? project.screenshot;
  return (
    <article className={`reveal ${featured ? "md:col-span-2" : ""}`}>
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hairline-card group flex h-full flex-col overflow-hidden rounded-card p-2.5 text-white transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]"
      >
        <div className="overflow-hidden rounded-[18px] border border-night-line bg-night-1">
          <div className="flex items-center gap-3 border-b border-night-line bg-night-2/70 px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-night-line" />
              <span className="size-2.5 rounded-full bg-night-line" />
              <span className="size-2.5 rounded-full bg-night-line" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-full border border-night-line bg-night px-3 py-1 text-center font-mono text-[11px] text-night-muted">
              {host(project.liveUrl)}
            </span>
            <span className="hidden items-center gap-1.5 rounded-chip bg-ok/15 px-2 py-0.5 text-[11px] font-medium sm:inline-flex">
              <Breathe />
              Live
            </span>
          </div>
          <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] md:aspect-[16/9]" : "aspect-[16/10] md:aspect-[16/11]"}`}>
            <Image
              src={shot}
              alt={`${project.name} — ${project.tagline}`}
              fill
              sizes={featured ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night-1/80 to-transparent" />
          </div>
        </div>
        <div className="flex flex-1 flex-col px-2 pb-2 pt-4 md:px-3 md:pb-3 md:pt-5">
          <p className="font-mono text-xs uppercase tracking-[0.04em] text-night-muted">{project.industry}</p>
          <h3 className={`mt-1.5 font-semibold ${featured ? "text-xl md:text-2xl" : "text-xl"}`}>{project.name}</h3>
          <p className="mt-1 text-sm leading-6 text-night-muted">
            {featured ? (
              <>
                <span className="md:hidden">{project.tagline}</span>
                <span className="hidden md:inline">{project.description}</span>
              </>
            ) : (
              project.tagline
            )}
          </p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, featured ? 6 : 4).map((t, i) => (
              <li key={t} className={`${i > 2 ? "hidden md:block" : ""} rounded-full border border-night-line bg-night-2 px-2.5 py-1 font-mono text-[11px] text-white/85`}>
                {t}
              </li>
            ))}
          </ul>
          <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-brand-glow">
            Visit live site{" "}
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

/** Night section: live client projects in browser frames, the first one featured. Static markup, optimized images. */
export function PortfolioFrames({ projects }: Readonly<{ projects: PortfolioProject[] }>) {
  const [first, ...rest] = projects;
  if (!first) return null;
  return (
    <section aria-labelledby="portfolio-title" data-surface="night" className="relative bg-night px-6 py-20 text-white md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_70%_10%,rgb(63_53_127/0.35),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow n="05">Live portfolio</Eyebrow>
            <Headline id="portfolio-title" className="mb-4">
              Live projects deployed and managed by CloudOpsync
            </Headline>
            <p className="text-pretty text-night-muted md:text-lg md:leading-7">
              Production applications designed, deployed, monitored, and supported across food and grocery delivery,
              transportation, ride-sharing, and infrastructure monitoring.
            </p>
          </div>
          <p className="glass-dark inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.04em]">
            <Breathe />
            {projects.length} projects live
          </p>
        </div>
        <div className="snap-row grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          <Frame project={first} featured />
          {rest.map((p) => (
            <Frame key={p.slug} project={p} />
          ))}
        </div>
        <SwipeHint />
      </div>
    </section>
  );
}
