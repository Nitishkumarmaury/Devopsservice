"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Resets the scroll position on navigation. The page itself is never hidden, so it paints before hydration. */
export function RouteTransition({ children }: Readonly<{ children: ReactNode }>) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return <>{children}</>;
}
