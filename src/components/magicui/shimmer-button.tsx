"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BaseShimmerProps {
  children: ReactNode;
  className?: string;
  variant?: "gold" | "dark";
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

/** Magic UI ShimmerButton: CTA principal con barrido luminoso sutil (variante dorada o superficie oscura). */
export function ShimmerButton(props: ShimmerButtonProps) {
  const { children, className, variant = "gold", ariaLabel } = props;

  const isGold = variant === "gold";

  const shellClass = cn(
    "group relative inline-flex min-h-[50px] items-center justify-center gap-2 overflow-hidden rounded-lg px-6 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]",
    isGold
      ? "bg-[#F0B90B] text-[#1E2329] shadow-[0_0_24px_rgba(240,185,11,0.16)] hover:bg-[#FCD535] hover:shadow-[0_0_32px_rgba(240,185,11,0.28)]"
      : "border border-[#2B3139] bg-[#1E2329] text-[#EAECEF] hover:border-[#F0B90B]/60 hover:text-[#F0B90B]",
    className,
  );

  const innerContent = (
    <>
      {isGold ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg"
        >
          <span className="animate-magic-shimmer-sweep absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[120%] opacity-40 transition-opacity duration-300 group-hover:opacity-75"
        >
          <span className="animate-magic-shimmer-spin block h-full w-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#F0B90B_320deg,transparent_360deg)]" />
        </span>
      )}
      {!isGold && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1px] rounded-[7px] bg-[#1E2329]"
        />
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
