import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "aside" | "li";
};

/**
 * Rises into view with a CSS scroll-driven animation (`.reveal` in globals.css): no JavaScript, and the content is
 * visible from the first paint, so nothing waits for hydration. Browsers without scroll timelines just show it.
 */
export function ScrollReveal({ children, className, as: Tag = "div" }: Readonly<ScrollRevealProps>) {
  return (
    <Tag className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}
