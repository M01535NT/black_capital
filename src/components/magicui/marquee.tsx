"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ensureGsapRegistered, MOTION_MEDIA } from "@/lib/gsap-register";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  pauseOnFocusWithin?: boolean;
  scrollVelocityBoost?: boolean;
  children?: ReactNode;
  /** Contenido alternativo serializable para las copias clonadas (seguro desde Server Components). */
  cloneChildren?: ReactNode;
  renderTrack?: (isClone: boolean) => ReactNode;
  vertical?: boolean;
  repeat?: number;
  duration?: string;
  gap?: string;
  fadeEdges?: boolean;
  ariaLabel?: string;
  role?: string;
  dataHeroMarquee?: boolean;
}

/**
 * Marquee continuo obligatorio:
 * - Corre fuera del hilo principal con CSS keyframes.
 * - Pausa en :hover y :focus-within; clones estrictamente aria-hidden + inert.
 * - Modulación opcional de velocidad reactiva al scroll vía GSAP ScrollTrigger.
 * - Degrada a flujo estático legible bajo prefers-reduced-motion.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  pauseOnFocusWithin = true,
  scrollVelocityBoost = false,
  children,
  cloneChildren,
  renderTrack,
  vertical = false,
  repeat = 3,
  duration = "32s",
  gap = "1rem",
  fadeEdges = true,
  ariaLabel,
  role,
  dataHeroMarquee = false,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollVelocityBoost || !containerRef.current) return;
    const { gsap, ScrollTrigger } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(MOTION_MEDIA.allowMotion, () => {
      const container = containerRef.current;
      if (!container) return;
      const tracks = Array.from(container.querySelectorAll<HTMLElement>("[data-marquee-track]"));
      const rateProxy = { rate: 1 };

      const applyRate = () => {
        for (const el of tracks) {
          for (const anim of el.getAnimations()) {
            anim.playbackRate = rateProxy.rate;
          }
        }
      };

      const resetTween = gsap.to(rateProxy, {
        rate: 1,
        duration: 0.7,
        ease: "power2.out",
        paused: true,
        onUpdate: applyRate,
      });

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const velocity = Math.min(Math.abs(self.getVelocity()) / 900, 2.2);
          if (velocity < 0.08) return;
          resetTween.pause();
          rateProxy.rate = 1 + velocity;
          applyRate();
          resetTween.invalidate().restart();
        },
      });

      return () => {
        trigger.kill();
        resetTween.kill();
        rateProxy.rate = 1;
        applyRate();
      };
    }, containerRef);

    return () => mm.revert();
  }, [scrollVelocityBoost]);

  return (
    <div
      ref={containerRef}
      role={role}
      aria-label={ariaLabel}
      data-hero-marquee={dataHeroMarquee ? "" : undefined}
      style={
        {
          "--duration": duration,
          "--gap": gap,
        } as CSSProperties
      }
      className={cn(
        "group/marquee flex overflow-hidden p-1 [gap:var(--gap)] motion-reduce:flex-wrap motion-reduce:justify-center",
        vertical ? "flex-col" : "flex-row",
        fadeEdges &&
          !vertical &&
          "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]",
        className,
      )}
    >
      {Array.from({ length: repeat }, (_, index) => {
        const isClone = index > 0;
        const trackContent = renderTrack
          ? renderTrack(isClone)
          : isClone && cloneChildren !== undefined
            ? cloneChildren
            : children;

        return (
          <div
            key={index}
            data-marquee-track=""
            aria-hidden={isClone ? true : undefined}
            inert={isClone || undefined}
            data-marquee-clone={isClone ? "true" : undefined}
            className={cn(
              "flex shrink-0 justify-around [gap:var(--gap)]",
              vertical ? "animate-magic-marquee-vertical flex-col" : "animate-magic-marquee flex-row",
              pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
              pauseOnFocusWithin && "group-focus-within/marquee:[animation-play-state:paused]",
              reverse && "[animation-direction:reverse]",
              isClone
                ? "motion-reduce:hidden"
                : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center",
            )}
          >
            {trackContent}
          </div>
        );
      })}
    </div>
  );
}
