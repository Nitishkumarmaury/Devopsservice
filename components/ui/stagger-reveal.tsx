import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  stagger?: number;
  delay?: number;
};

function getRevealKey(child: ReactNode, index: number) {
  if (child && typeof child === "object" && "key" in child && child.key != null) return String(child.key);
  return `reveal-${index}`;
}

/** Each child rises into view with the CSS scroll-driven `.reveal` animation; content is never hidden behind JS. */
export function StaggerReveal({ children, className, itemClassName }: Readonly<StaggerRevealProps>) {
  const items = Children.toArray(children).filter(Boolean);
  return (
    <div className={cn(className)}>
      {items.map((child, index) => (
        <div key={getRevealKey(child, index)} className={cn("reveal min-w-0", itemClassName)}>
          {child}
        </div>
      ))}
    </div>
  );
}
