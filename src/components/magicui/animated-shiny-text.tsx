import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedShinyTextProps {
  children: ReactNode;
  className?: string;
  shimmerWidth?: number;
}

/** Magic UI AnimatedShinyText: destello dorado sutil para etiquetas y eyebrows destacados. */
export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 110,
}: AnimatedShinyTextProps) {
  return (
    <span
      style={{ "--shiny-width": `${shimmerWidth}px` } as CSSProperties}
      className={cn(
        "animate-magic-shiny inline-flex items-center bg-clip-text text-[#F0B90B]/90",
        "bg-gradient-to-r from-transparent via-[#FFF4C2] via-50% to-transparent",
        "bg-[length:var(--shiny-width)_100%] bg-no-repeat [background-position:0_0]",
        className,
      )}
    >
      {children}
    </span>
  );
}
