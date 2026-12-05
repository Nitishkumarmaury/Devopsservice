/* eslint-disable @next/next/no-img-element -- small decorative tile */
import { Eyebrow, Headline } from "@/components/cos/bits";

const ORBIT = [
  ["AWS", "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"],
  ["Docker", "right-[6%] top-[14%] translate-x-1/2"],
  ["Kubernetes", "right-0 top-1/2 translate-x-1/2 -translate-y-1/2"],
  ["Terraform", "bottom-[14%] right-[6%] translate-x-1/2"],
  ["GitHub Actions", "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2"],
  ["Prometheus", "bottom-[14%] left-[6%] -translate-x-1/2"],
  ["Grafana", "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2"],
  ["Nginx", "left-[6%] top-[14%] -translate-x-1/2"],
] as const;

const CATEGORIES = [
  ["Cloud", ["AWS", "DigitalOcean", "Google Cloud", "Azure", "Linux", "DNS"]],
  ["CI/CD", ["Git", "GitHub Actions", "Bitbucket Pipelines", "SSH", "Health checks", "Rollback notes"]],
  ["Containers", ["Docker", "Docker Compose", "Kubernetes", "Volumes", "Logs"]],
  ["Monitoring", ["Prometheus", "Grafana", "Node Exporter", "Blackbox Exporter", "PM2"]],
  ["Web servers", ["Nginx", "Apache", "Caddy", "SSL", "UFW"]],
  ["Data & apps", ["MongoDB", "MySQL", "Redis", "Next.js", "Node.js", "NestJS"]],
] as const;

/** Light section: the delivery toolchain as an orbit around the CloudOpsync tile, with every category listed. */
export function StackEcosystem() {
  return (
    <section aria-labelledby="stack-title" data-surface="light" className="overflow-hidden bg-mist px-6 py-20 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <Eyebrow n="04" night={false}>
            Services and tools
          </Eyebrow>
          <Headline id="stack-title" night={false} className="mb-4">
            Fits your stack out of the box
          </Headline>
          <p className="text-ink-muted md:text-lg md:leading-7">
            The cloud platforms, release tooling, runtimes and observability stack behind every production deployment.
          </p>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div aria-hidden="true" className="orbit-wrap relative mx-auto hidden size-[400px] items-center justify-center md:flex">
            <div className="absolute inset-0 rounded-full border border-line" />
            <div className="absolute inset-14 rounded-full border border-dashed border-[#c9c5ff]" />
            <div className="absolute inset-28 rounded-full bg-[radial-gradient(closest-side,rgb(99_91_255/0.18),transparent)]" />
            <img
              src="/landing/shield-tile-192.webp"
              alt=""
              width={192}
              height={192}
              loading="lazy"
              className="anim-float relative z-10 size-24 -rotate-6 rounded-[22px] object-cover shadow-[0_18px_30px_-6px_rgb(76_66_233/0.45)]"
            />
            <div className="anim-orbit absolute inset-0">
              {ORBIT.map(([t, pos]) => (
                <div key={t} className={`absolute ${pos}`}>
                  <div className="anim-orbit-item glass-light whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs text-ink">{t}</div>
                </div>
              ))}
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map(([name, tools]) => (
              <li
                key={name}
                className="reveal rounded-card border border-line bg-white p-5 shadow-[0_18px_40px_-24px_rgb(29_29_29/0.18)]"
              >
                <h3 className="text-base font-semibold text-ink">{name}</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {tools.map((t) => (
                    <li key={t} className="rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[11px] text-brand-ink">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
