import { IntentLink as Link } from "@/components/ui/intent-link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/services/service-icon";
import type { Service } from "@/data/services";
import { SwipeHint } from "@/components/cos/bits";

/**
 * The service catalogue as a bento of hairline night cards: a frosted 3D glass icon, the service, what it fixes and
 * two deliverables. Static markup (no client JS); each card links to its service page.
 */
export function ServicesBento({ services }: Readonly<{ services: Service[] }>) {
  return (
    <>
    <ul className="snap-row grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((service, i) => (
        <li key={service.slug} className="reveal">
          <Link
            href={`/services/${service.slug}`}
            className="spotlight hairline-card group relative flex h-full min-h-[240px] md:min-h-[260px] flex-col overflow-hidden rounded-card p-6 text-white transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-[radial-gradient(closest-side,rgb(99_91_255/0.28),transparent)] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className={`grid size-14 place-items-center rounded-[18px] border border-white/60 bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.55),inset_0_-8px_18px_rgb(76_66_233/0.35),0_14px_24px_-8px_rgb(76_66_233/0.55)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-0 ${
                  i % 2 ? "-rotate-6" : "rotate-6"
                } [&_svg]:size-6`}
              >
                <ServiceIcon icon={service.icon} />
              </span>
              <span className="font-mono text-xs text-night-muted">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="relative mt-6 text-lg font-semibold leading-6">{service.shortTitle}</h3>
            <p className="relative mt-2 line-clamp-3 text-sm leading-6 text-night-muted">{service.description}</p>
            <ul className="relative mt-4 flex flex-wrap gap-1.5">
              {service.technologies.slice(0, 3).map((t) => (
                <li key={t} className="rounded-full border border-night-line bg-night-2 px-2.5 py-1 font-mono text-[11px] text-white/85">
                  {t}
                </li>
              ))}
            </ul>
            <span className="relative mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-brand-glow">
              Explore service
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
    <SwipeHint />
    </>
  );
}
