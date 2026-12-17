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
 * CTA píldora estilo Polar × Black Capital:
 * - "gold": píldora dorada firma Black Capital (#F0B90B sobre #090909) con barrido sutil.
 * - "polar": píldora blanca de alto contraste al estilo polar.sh.
 * - "dark": píldora carbón #181818 con borde fino #2A2A2A.
 */
export function ShimmerButton(props: ShimmerButtonProps) {
  const { children, className, variant = "gold", ariaLabel } = props;

  const isGold = variant === "gold";
  const isPolar = variant === "polar";

  const shellClass = cn(
    "group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium tracking-[-0.005em] transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]",
    isGold && "bg-[#F0B90B] text-[#090909] hover:bg-[#FCD535]",
    isPolar && "bg-white text-[#090909] hover:bg-white/90",
    !isGold &&
      !isPolar &&
      "border border-[#2A2A2A] bg-[#181818] text-[#F5F5F5] hover:border-[#3A3A3A] hover:bg-[#212121]",
    className,
  );

  const innerContent = (
    <>
      {isGold && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <span className="animate-magic-shimmer-sweep absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </span>
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </>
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
