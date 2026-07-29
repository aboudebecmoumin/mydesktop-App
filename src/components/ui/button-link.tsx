import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300";

const variants = {
  gold: "bg-champagne text-charcoal hover:bg-amber-warm",
  outline:
    "border border-champagne-muted/60 text-champagne hover:border-champagne hover:bg-champagne/10",
  ghost: "text-bone-muted hover:text-champagne",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant = "gold") {
  return `${base} ${variants[variant]}`;
}

export function ButtonLink({
  href,
  variant = "gold",
  children,
  className = "",
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  return (
    <Link
      href={href}
      className={`${buttonClasses(variant)} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
