"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";

interface ScrollProgressRailProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * Riel dorado ligado al progreso del scroll mediante GSAP ScrollTrigger (sin pin ni secuestro).
 * Bajo prefers-reduced-motion se muestra completo sin animación.
 */
export function ScrollProgressRail({
  orientation = "horizontal",
  className,
}: ScrollProgressRailProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!trackRef.current || !fillRef.current) return;
        const fromVars = orientation === "horizontal" ? { scaleX: 0.06 } : { scaleY: 0.06 };
        const toVars =
          orientation === "horizontal"
            ? {
                scaleX: 1,
                ease: GSAP_EASE.linear,
                scrollTrigger: {
                  trigger: trackRef.current.parentElement ?? trackRef.current,
                  start: "top 78%",
                  end: "bottom 58%",
                  scrub: 0.65,
                  invalidateOnRefresh: true,
                },
              }
            : {
                scaleY: 1,
                ease: GSAP_EASE.linear,
                scrollTrigger: {
                  trigger: trackRef.current.parentElement ?? trackRef.current,
                  start: "top 78%",
                  end: "bottom 58%",
                  scrub: 0.65,
                  invalidateOnRefresh: true,
                },
              };

        gsap.fromTo(fillRef.current, fromVars, toVars);
      },
      trackRef,
    );

    return () => mm.revert();
  }, [orientation]);

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      data-scroll-rail={orientation}
      className={cn(
        "relative overflow-hidden bg-[#212121]",
        orientation === "horizontal" ? "h-[2px] w-full" : "h-full w-[2px]",
        className,
      )}
    >
      <div
        ref={fillRef}
        className={cn(
          "bg-[#F0B90B] motion-reduce:transform-none",
          orientation === "horizontal"
            ? "h-full w-full origin-left"
            : "h-full w-full origin-top",
        )}
      />
    </div>
  );
}
