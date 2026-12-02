"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

const WORD = "CloudOpsync";

/**
 * The footer's large wordmark in the brand violet. Each time it comes into view, one IntersectionObserver toggles
 * a class and CSS pops the letters up one after another. The letters are always visible; decorative only.
 */
export function SiteWordmark() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle("is-in", Boolean(entry?.isIntersecting)), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="wordmark mt-12 flex select-none justify-center overflow-hidden pb-[0.14em] font-display text-[15.5vw] font-semibold leading-none tracking-tight"
    >
      {[...WORD].map((ch, i) => (
        <span key={`${ch}-${i}`} data-letter className="inline-block" style={{ "--i": i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </div>
  );
}
