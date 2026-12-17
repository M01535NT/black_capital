"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BaseShimmerProps {
  children: ReactNode;
  className?: string;
  variant?: "gold" | "polar" | "dark";
  ariaLabel?: string;
}

type ShimmerLinkProps = BaseShimmerProps & {
  href: string;
  external?: boolean;
  onClick?: undefined;
  type?: undefined;
  disabled?: undefined;
};

type ShimmerActionButtonProps = BaseShimmerProps & {
  href?: undefined;
  external?: undefined;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export type ShimmerButtonProps = ShimmerLinkProps | ShimmerActionButtonProps;

/**
 * CTA píldora unificada Polar Orbit × Black Capital:
 * - "gold": acento primario plano (#F0B90B sobre #090909) sin barridos artificiales.
 * - "polar": píldora clara de alto contraste (#F5F5F5 sobre #090909).
 * - "dark": píldora carbón elevada con borde fino.
 */
export function ShimmerButton(props: ShimmerButtonProps) {
  const { children, className, variant = "gold", ariaLabel } = props;

  const isGold = variant === "gold";
  const isPolar = variant === "polar";

  const shellClass = cn(
    "group relative inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-180 ease-out active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
    isGold && "bg-primary text-on-primary hover:bg-primary-hover",
    isPolar && "bg-foreground text-on-primary hover:bg-ink-body",
    !isGold &&
      !isPolar &&
      "border border-border-strong bg-surface text-foreground hover:border-border-hover hover:bg-surface-elevated",
    className,
  );

  const innerContent = (
    <span className="inline-flex items-center justify-center gap-2">{children}</span>
  );

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={shellClass}
        >
          {innerContent}
        </a>
      );
    }
    return (
      <Link href={props.href} aria-label={ariaLabel} className={shellClass}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={ariaLabel}
      className={cn(shellClass, "disabled:pointer-events-none disabled:opacity-50")}
    >
      {innerContent}
    </button>
  );
}
