"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";

interface CinematicImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Porcentaje de recorrido vertical (+/-) controlado por GSAP ScrollTrigger. */
  intensity?: number;
  /** Revelado sutil por clip-path al entrar en pantalla (siempre visible en reduced-motion). */
  revealClip?: boolean;
  children?: ReactNode;
}

/** Plano fotográfico con parallax local GSAP ScrollTrigger y respeto estricto a reduced-motion. */
export function CinematicImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  sizes = "100vw",
  priority = false,
  intensity = 5,
  revealClip = false,
  children,
}: CinematicImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const media = gsap.matchMedia();

    media.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!plane.current || !frame.current) return;

        gsap.fromTo(
          plane.current,
          { yPercent: -intensity },
          {
            yPercent: intensity,
            ease: GSAP_EASE.linear,
            scrollTrigger: {
              trigger: frame.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          },
        );

        if (revealClip) {
          gsap.fromTo(
            frame.current,
            { clipPath: "inset(6% 0% 0% 0% round 12px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 12px)",
              duration: 0.75,
              ease: GSAP_EASE.editorial,
              scrollTrigger: {
                trigger: frame.current,
                start: "top 88%",
                once: true,
              },
            },
          );
        }
      },
      frame,
    );

    return () => media.revert();
  }, [intensity, revealClip]);

  return (
    <div ref={frame} className={cn("relative isolate overflow-hidden", className)} data-cinematic-image="">
      <div ref={plane} className="absolute inset-x-0 -inset-y-[9%]" data-image-plane="">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
      </div>
      {children}
    </div>
  );
}
