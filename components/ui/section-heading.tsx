import type { ReactNode } from "react";
import { Eyebrow } from "@/components/cos/bits";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Section heading in the CloudOpsync style: hex eyebrow, display headline, muted lead. */
export function SectionHeading({ eyebrow, title, children, align = "left", className }: Readonly<SectionHeadingProps>) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl min-w-0 [overflow-wrap:anywhere]", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-balance font-display text-[32px] font-semibold leading-9 tracking-[-0.5px] text-[var(--text-primary)] md:text-[52px] md:leading-[56px] md:tracking-[-1.2px]">
        {title}
      </h2>
      {children ? <div className="mt-4 text-base leading-7 text-[var(--text-muted)] md:text-lg md:leading-7">{children}</div> : null}
    </div>
  );
}
