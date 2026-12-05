import type { ReactNode } from "react";
import { Suspense } from "react";

/**
 * Wraps a section that starts off screen. The HTML is still sent in full; the browser skips its layout and paint until
 * it comes near the screen, and the Suspense boundary lets React hydrate it separately instead of in one long task.
 * Use `strip` for a thin band, so the space reserved for it is right.
 */
export function BelowFold({ children, strip = false }: Readonly<{ children: ReactNode; strip?: boolean }>) {
  return (
    <Suspense>
      <div className={strip ? "below-fold below-fold--strip" : "below-fold"}>{children}</div>
    </Suspense>
  );
}
