"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: string;
  inView?: boolean;
  role?: string;
  "aria-label"?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}

/** Magic UI BlurFade: entrada suave con opacidad, desplazamiento vertical y desenfoque sutil. */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.5,
  yOffset = 10,
  blur = "6px",
  inView = true,
  role,
  "aria-label": ariaLabel,
  "aria-live": ariaLive,
}: BlurFadeProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} role={role} aria-label={ariaLabel} aria-live={ariaLive}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: `blur(${blur})` }}
      animate={inView ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      whileInView={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      viewport={inView ? { once: true, amount: 0.08 } : undefined}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={cn(className)}
      role={role}
      aria-label={ariaLabel}
      aria-live={ariaLive}
    >
      {children}
    </motion.div>
  );
}
