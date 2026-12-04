import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Building blocks of the CloudOpsync design system, shared with app.cloudopsync.com:
 * the logo, numbered hex eyebrows, display headlines, the breathing status dot,
 * twinkling stars and the dusk passages between night and light sections.
 */

/** The CloudOpsync mark: a violet tile with a white cloud and a check cut into it. */
export function LogoMark({ className = "h-7 w-auto" }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cos-tile" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8F88FF" />
          <stop offset="1" stopColor="#4A40E6" />
        </linearGradient>
        <linearGradient id="cos-sheen" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".3" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cos-cloud" x1="0" y1="16" x2="0" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#E9E7FF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#cos-tile)" />
      <rect width="64" height="64" rx="16" fill="url(#cos-sheen)" />
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="15.25" stroke="#fff" strokeOpacity=".22" strokeWidth="1.5" />
      <g fill="url(#cos-cloud)" transform="translate(-0.75 0.75)">
        <circle cx="21" cy="37" r="9" />
        <circle cx="32.5" cy="29" r="12.5" />
        <circle cx="43.5" cy="36" r="10" />
        <rect x="12" y="34" width="41.5" height="12" rx="6" />
      </g>
      <path d="M25 38.25l4.5 4.5 9-9" stroke="#5A51F2" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Mark plus wordmark in the display face. */
export function Logo({ inverted = true, className }: Readonly<{ inverted?: boolean; className?: string }>) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span
        className={cn(
          "font-display text-[19px] font-semibold tracking-[-0.03em]",
          inverted ? "text-white" : "text-ink",
        )}
      >
        CloudOpsync
      </span>
    </span>
  );
}

/** The hexagon-check that marks each numbered section. */
export function HexCheck({ night = false }: Readonly<{ night?: boolean }>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
      <polygon
        points="8,1 14.5,4.5 14.5,11.5 8,15 1.5,11.5 1.5,4.5"
        stroke="#635BFF"
        strokeWidth="1.5"
        fill={night ? "rgb(99 91 255 / 0.18)" : "#EFEEFF"}
      />
      <path
        d="M5.2 8.2L7.1 10.1L10.8 6.2"
        stroke={night ? "#FFFFFF" : "#4C42E9"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Mono uppercase eyebrow with the hex check, optionally numbered ("01 — Services"). */
export function Eyebrow({
  n,
  children,
  night = true,
  className,
}: Readonly<{ n?: string; children: ReactNode; night?: boolean; className?: string }>) {
  return (
    <p className={cn("mb-3 inline-flex items-center gap-2", className)}>
      <HexCheck night={night} />
      <span
        className={cn(
          "font-mono text-xs font-medium uppercase tracking-[0.04em]",
          night ? "text-night-muted" : "text-ink-muted",
        )}
      >
        {n ? `${n} — ` : null}
        {children}
      </span>
    </p>
  );
}

/** Section heading in the display face. */
export function Headline({
  id,
  children,
  night = true,
  as: Tag = "h2",
  className,
}: Readonly<{ id?: string; children: ReactNode; night?: boolean; as?: "h1" | "h2"; className?: string }>) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-balance font-display text-[32px] font-semibold leading-9 tracking-[-0.5px] md:text-[56px] md:leading-[60px] md:tracking-[-1.2px]",
        night ? "text-white" : "text-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Breathe({ className = "bg-ok" }: Readonly<{ className?: string }>) {
  return <span aria-hidden="true" className={cn("anim-breathe inline-block size-2 shrink-0 rounded-full", className)} />;
}

/** A headline word that rises out of its own line mask (animated by LandingMotion). */
export function Word({ children, className = "" }: Readonly<{ children: string; className?: string }>) {
  return (
    <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span data-word className={cn("inline-block", className)}>
        {children}
      </span>
    </span>
  );
}

// Fixed, evenly spread positions (a simple LCG), so server and client render the same stars.
export function makeStars(count: number, start: number, band: number) {
  let seed = start;
  const r = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const sizeOf = (v: number) => {
    if (v < 0.15) return 3;
    if (v < 0.5) return 2;
    return 1.5;
  };
  return Array.from({ length: count }, () => ({
    left: `${(r() * 100).toFixed(2)}%`,
    top: `${(r() * band).toFixed(2)}%`,
    size: sizeOf(r()),
    delay: `${(r() * 6).toFixed(2)}s`,
    duration: `${(3 + r() * 4).toFixed(2)}s`,
  }));
}

export const HERO_STARS = makeStars(48, 7, 62);
export const NIGHT_STARS = makeStars(60, 13, 100);

type StarList = ReturnType<typeof makeStars>;

/** Builds one background-image of radial-gradient dots: the whole starfield paints once, with no DOM per star. */
function starLayer(stars: StarList) {
  return stars
    .map((st) => `radial-gradient(${st.size}px ${st.size}px at ${st.left} ${st.top}, rgb(255 255 255 / 0.95), transparent)`)
    .join(",");
}

/**
 * Crisp stars as two painted layers: a static one and a twinkling one that only animates opacity
 * (compositor-only, off under reduced motion). Replaces one animated element per star.
 */
export function Stars({ stars = HERO_STARS }: Readonly<{ stars?: StarList }>) {
  const half = Math.ceil(stars.length / 2);
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="starfield" style={{ backgroundImage: starLayer(stars.slice(0, half)) }} />
      <div className="starfield starfield--twinkle" style={{ backgroundImage: starLayer(stars.slice(half)) }} />
    </div>
  );
}

const DUSK_DOWN =
  "bg-[linear-gradient(to_bottom,#0b0d12_0%,#1b1640_26%,#3f357f_46%,#8d86c9_66%,#d6d4ef_84%,#f5f6fb_100%)]";
const DUSK_UP =
  "bg-[linear-gradient(to_bottom,#eceef8_0%,#d6d4ef_16%,#8d86c9_36%,#3f357f_56%,#1b1640_76%,#0b0d12_100%)]";

/**
 * The passage between a night section and a light one. Going down, the night sky turns violet and the page
 * descends into a sea of lavender clouds that melts into the light section. Going back to night, a plain dusk
 * gradient, so the page never jumps in brightness.
 */
/** Phones only: tells the visitor a card row scrolls sideways. */
export function SwipeHint({ night = true }: Readonly<{ night?: boolean }>) {
  return (
    <p
      aria-hidden="true"
      className={cn(
        "swipe-hint mt-4 items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em]",
        night ? "text-night-muted" : "text-ink-muted",
      )}
    >
      Swipe for more <span className="anim-swipe">→</span>
    </p>
  );
}

export function Fade({ to, className = "" }: Readonly<{ to: "light" | "night"; className?: string }>) {
  if (to === "night") {
    return <div aria-hidden="true" className={cn("h-36 w-full md:h-[22rem]", DUSK_UP, className)} />;
  }
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none relative h-56 w-full overflow-hidden md:h-[32rem]", DUSK_DOWN, className)}
    >
      <picture>
        <source type="image/avif" srcSet="/landing/cloud-passage-828.avif 828w, /landing/cloud-passage-1440.avif 1440w, /landing/cloud-passage-2880.avif 2880w" sizes="120vw" />
        <img
          src="/landing/cloud-passage.webp"
          srcSet="/landing/cloud-passage-1440.webp 1440w, /landing/cloud-passage.webp 2880w"
          sizes="120vw"
          alt=""
          width={2880}
          height={1152}
          loading="lazy"
          decoding="async"
          className="cloud-passage absolute -bottom-[4%] -left-[10%] w-[120%] max-w-none md:-bottom-[8%]"
        />
      </picture>
      <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-night to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-b from-transparent to-mist" />
    </div>
  );
}

/** Pill CTAs from app.cloudopsync.com. */
export const ctaPrimary =
  "btn-sheen group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand px-6 text-[15px] font-medium text-white shadow-[inset_4px_4px_8px_rgb(255_255_255/0.3),inset_-4px_-4px_8px_rgb(255_255_255/0.3),0_8px_24px_rgb(99_91_255/0.55)] transition-colors duration-200 hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]";
export const ctaGlass =
  "glass-dark group inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-night-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]";
