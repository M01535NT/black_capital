import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: ReactNode;
  renderTrack?: (isClone: boolean) => ReactNode;
  vertical?: boolean;
  repeat?: number;
  duration?: string;
  gap?: string;
  fadeEdges?: boolean;
  ariaLabel?: string;
  role?: string;
}

/** Magic UI Marquee: pista continua pausable al pasar el cursor, con copias marcadas aria-hidden. */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  renderTrack,
  vertical = false,
  repeat = 3,
  duration = "32s",
  gap = "1rem",
  fadeEdges = true,
  ariaLabel,
  role,
}: MarqueeProps) {
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      style={
        {
          "--duration": duration,
          "--gap": gap,
        } as CSSProperties
      }
      className={cn(
        "group/marquee flex overflow-hidden p-1 [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        fadeEdges &&
          !vertical &&
          "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, index) => {
        const isClone = index > 0;
        return (
          <div
            key={index}
            aria-hidden={isClone ? true : undefined}
            data-marquee-clone={isClone ? "true" : undefined}
            className={cn(
              "flex shrink-0 justify-around [gap:var(--gap)]",
              vertical ? "animate-magic-marquee-vertical flex-col" : "animate-magic-marquee flex-row",
              pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
              reverse && "[animation-direction:reverse]",
            )}
          >
            {renderTrack ? renderTrack(isClone) : children}
          </div>
        );
      })}
    </div>
  );
}
