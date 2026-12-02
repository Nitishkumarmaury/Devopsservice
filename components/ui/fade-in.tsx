import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "aside" | "li";
};

export function FadeIn(props: Readonly<FadeInProps>) {
  return <ScrollReveal {...props} />;
}
