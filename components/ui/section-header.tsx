import type { ReactNode } from "react";
import { Eyebrow } from "@/components/cos/bits";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

/** Section heading in the CloudOpsync style: hex eyebrow, display headline, muted lead. */
export function SectionHeader({
  eyebrow,
  title,
  children,
  align = "left",
  dark = false,
  className,
}: Readonly<SectionHeaderProps>) {
  return (
    <ScrollReveal className={cn("min-w-0 max-w-3xl [overflow-wrap:anywhere]", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "text-balance font-display text-[32px] font-semibold leading-9 tracking-[-0.5px] md:text-[52px] md:leading-[56px] md:tracking-[-1.2px]",
          dark ? "text-white" : "text-[var(--text-primary)]",
        )}
      >
        {title}
      </h2>
      {children ? (
        <div className={cn("mt-4 text-base leading-7 md:text-lg md:leading-7", dark ? "text-night-muted" : "text-[var(--text-muted)]")}>
          {children}
        </div>
      ) : null}
    </ScrollReveal>
  );
}
