import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "mark" | "full";
  size?: "sm" | "md" | "lg";
  tone?: "gold" | "light" | "mono";
  href?: string;
  className?: string;
  ariaLabel?: string;
}

const sizeMap: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 28,
  md: 44,
  lg: 64,
};

/**
 * Logotipo tipográfico Black Capital (viewBox 220x72):
 * barra vertical dorada + BLACK (700) + CAPITAL (600) sobre IBM Plex Sans.
 */
export function Logo({
  variant = "mark",
  size = "md",
  tone = "gold",
  href,
  className,
  ariaLabel = "Black Capital",
}: LogoProps) {
  const height = sizeMap[size];

  const colors = (() => {
    switch (tone) {
      case "gold":
      case "light":
        return {
          bar: "#F0B90B",
          black: "#F5F5F5",
          capital: "#F0B90B",
        };
      case "mono":
      default:
        return {
          bar: "currentColor",
          black: "currentColor",
          capital: "currentColor",
        };
    }
  })();

  const width = height * ((variant === "full" ? 236 : 220) / 72);
  const blackSize = 40;
  const capitalSize = 24;

  const content = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 72"
      role="img"
      aria-label={ariaLabel}
      height={height}
      width={width}
      className={cn("shrink-0", className)}
    >
      <rect x="2" y="4" width="4" height="64" rx="0.5" fill={colors.bar} />
      <text
        x="14"
        y="38"
        fontFamily="var(--font-display)"
        fontSize={blackSize}
        fontWeight="700"
        letterSpacing="0.5"
        fill={colors.black}
      >
        BLACK
      </text>
      <text
        x="14"
        y="62"
        fontFamily="var(--font-display)"
        fontSize={capitalSize}
        fontWeight="600"
        letterSpacing="1.5"
        fill={colors.capital}
      >
        CAPITAL
      </text>
    </svg>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${ariaLabel} - Inicio`}
        className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {content}
      </Link>
    );
  }

  return content;
}
