import type { ReactNode } from "react";

/**
 * Wraps a section that starts off screen. The browser skips its layout and paint until it comes near the screen
 * (content-visibility: auto), but the HTML stays in place inside <main>, so crawlers read it as normal page content.
 * No Suspense here: React streams a large Suspense boundary as a hidden block at the end of the page and moves it into
 * place with a script, which hides the text from crawlers that read the raw HTML.
 * Use `strip` for a thin band, so the space reserved for it is right.
 */
export function BelowFold({ children, strip = false }: Readonly<{ children: ReactNode; strip?: boolean }>) {
  return <div className={strip ? "below-fold below-fold--strip" : "below-fold"}>{children}</div>;
}
