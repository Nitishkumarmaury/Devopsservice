import type { ReactNode } from "react";
import { NIGHT_STARS, Stars } from "@/components/cos/bits";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  children?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  dark?: boolean;
};

/** Inner-page hero in the CloudOpsync style: a night sky with twinkling stars and a soft violet glow. */
export function PageHero({ eyebrow, title, highlight, children, actions, visual }: Readonly<PageHeroProps>) {
  const titleContent =
    highlight && title.includes(highlight) ? (
      <>
        {title.split(highlight)[0]}
        <span className="bg-gradient-to-r from-[#8a84ff] to-white bg-clip-text text-transparent">{highlight}</span>
        {title.split(highlight).slice(1).join(highlight)}
      </>
    ) : (
      title
    );

  return (
    <section data-surface="night" className="relative overflow-hidden border-b border-night-line bg-night pt-28 text-white sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgb(63_53_127/0.55),transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <Stars stars={NIGHT_STARS} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent"
      />
      <Container className="relative z-10">
        <div className={cn("grid min-w-0 gap-10 py-12 sm:py-20", visual ? "lg:grid-cols-[1fr_0.8fr] lg:items-center" : "")}>
          <ScrollReveal className="min-w-0 max-w-4xl [overflow-wrap:anywhere]">
            <p className="glass-dark mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
              <span aria-hidden="true" className="anim-breathe inline-block size-2 shrink-0 rounded-full bg-ok" />
              <span className="font-mono text-xs uppercase tracking-[0.04em]">{eyebrow}</span>
            </p>
            <h1 className="max-w-5xl text-balance font-display text-[40px] font-semibold leading-[44px] tracking-[-1px] sm:text-[56px] sm:leading-[60px] lg:text-[72px] lg:leading-[76px] lg:tracking-[-2px]">
              {titleContent}
            </h1>
            {children ? <div className="mt-6 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">{children}</div> : null}
            {actions ? <div className="mt-8 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
          </ScrollReveal>
          {visual ? (
            <ScrollReveal className="relative min-w-0" delay={0.08}>
              {visual}
            </ScrollReveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
