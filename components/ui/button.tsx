import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantClass: Record<Variant, string> = {
  primary:
    "btn-sheen bg-brand text-white shadow-[inset_4px_4px_8px_rgb(255_255_255/0.25),inset_-4px_-4px_8px_rgb(255_255_255/0.25),0_8px_24px_rgb(99_91_255/0.45)] hover:bg-brand-hover active:scale-[0.98] [&_svg:last-child]:transition-transform hover:[&_svg:last-child]:translate-x-[3px]",
  secondary:
    "glass-dark text-white hover:bg-night-2 active:scale-[0.98] [&_svg:last-child]:transition-transform hover:[&_svg:last-child]:translate-x-[3px]",
  ghost:
    "border border-transparent bg-transparent text-night-muted hover:bg-white/[0.06] hover:text-white active:scale-[0.98] [&_svg:last-child]:transition-transform hover:[&_svg:last-child]:translate-x-[3px]",
};

export function buttonClassName(variant: Variant = "primary", className?: string) {
  return cn(
    "inline-flex min-h-11 max-w-full min-w-0 items-center justify-center gap-2 whitespace-normal rounded-full px-5 py-2.5 text-center text-sm font-medium leading-snug [overflow-wrap:anywhere] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff] disabled:pointer-events-none disabled:opacity-60 sm:whitespace-nowrap [&_svg]:shrink-0",
    variantClass[variant],
    className,
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
};

export function ButtonLink({ href, variant = "primary", className, children, ...props }: Readonly<ButtonLinkProps>) {
  return (
    <Link href={href} className={buttonClassName(variant, className)} {...props}>
      {children}
    </Link>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({ variant = "primary", className, children, ...props }: Readonly<ButtonProps>) {
  return (
    <button className={buttonClassName(variant, className)} {...props}>
      {children}
    </button>
  );
}
