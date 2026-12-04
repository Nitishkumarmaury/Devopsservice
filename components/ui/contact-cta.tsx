/* eslint-disable @next/next/no-img-element -- decorative backdrop */
import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { ctaGlass, ctaPrimary } from "@/components/cos/bits";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { consultationHref, siteConfig } from "@/lib/constants";

/** Closing call to action in the CloudOpsync style: a dawn-lit hairline card on night. */
export function ContactCta({
  title = "Ready to discuss the safest next step?",
  description = "Share your stack, risk level, and delivery goal. You will get a practical scope conversation instead of a generic sales pitch.",
}: Readonly<{
  title?: string;
  description?: string;
}>) {
  return (
    <section data-surface="night" className="bg-night px-6 py-16 text-white sm:py-24">
      <div className="hairline-card relative mx-auto flex min-h-[400px] max-w-[1200px] items-center justify-center overflow-hidden rounded-card p-8 text-center">
        <img
          aria-hidden="true"
          src="/landing/dawn-1920.webp"
          alt=""
          width={2880}
          height={1831}
          loading="lazy"
          className="pointer-events-none absolute inset-0 size-full object-cover object-bottom opacity-80"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-night/75 via-night/35 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_110%,rgb(99_91_255/0.55),transparent_70%),radial-gradient(50%_40%_at_50%_100%,rgb(207_227_246/0.35),transparent_70%)]"
        />
        <div aria-hidden="true" className="grain absolute inset-0 opacity-25" />
        <ScrollReveal className="relative z-10 flex max-w-2xl flex-col items-center gap-6">
          <p className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.04em]">
            <CalendarCheck className="size-4 text-brand-glow" aria-hidden="true" />
            Consultation
          </p>
          <h2 className="text-balance font-display text-[32px] font-semibold leading-9 tracking-[-0.5px] md:text-[56px] md:leading-[60px] md:tracking-[-1.2px]">
            {title}
          </h2>
          <p className="text-pretty text-white/85 md:text-lg">{description}</p>
          <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Link href={consultationHref} className={ctaPrimary}>
              Book a Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
            </Link>
            <a href={siteConfig.whatsappGroupUrl} target="_blank" rel="noopener noreferrer" className={ctaGlass}>
              Join WhatsApp Group
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
