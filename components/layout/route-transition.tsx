"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades each `.reveal` element in once as it scrolls into view. Content is visible without JavaScript, and nothing
 * keeps running afterwards: a CSS view() timeline per element forced a main-thread frame on every tick.
 */
function revealOnScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

  const waiting = new WeakSet<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) {
        waiting.add(target);
        continue;
      }
      observer.unobserve(target);
      // Already on screen when the page opened: leave it alone instead of making it flash.
      if (!waiting.has(target)) continue;
      target.animate([{ opacity: 0.001, translate: "0 28px" }, { opacity: 1, translate: "0 0" }], {
        duration: 600,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      });
    }
  });
  // Cards in a phone swipe row sit off screen sideways, so they are left static.
  const swipeRows = window.matchMedia("(max-width: 639px)").matches;
  for (const element of document.querySelectorAll(".reveal")) {
    if (!(swipeRows && element.parentElement?.classList.contains("snap-row"))) observer.observe(element);
  }
  return () => observer.disconnect();
}

/** Resets the scroll position on navigation. The page itself is never hidden, so it paints before hydration. */
export function RouteTransition({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    return revealOnScroll();
  }, [pathname]);

  return <>{children}</>;
}
