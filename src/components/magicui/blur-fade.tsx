"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
  role?: string;
  "aria-label"?: string;
  "aria-live"?: "polite" | "assertive" | "off";
}

/** Entrada arquitectónica limpia por opacidad y desplazamiento corto (sin desenfoque artificial). */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.38,
  yOffset = 8,
  inView = true,
  role,
  "aria-label": ariaLabel,
  "aria-live": ariaLive,
}: BlurFadeProps) {
  const reduce = usePrefersReducedMotion();

  if (reduce) {
    return (
      <div className={className} role={role} aria-label={ariaLabel} aria-live={ariaLive}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={inView ? undefined : { opacity: 1, y: 0 }}
      whileInView={inView ? { opacity: 1, y: 0 } : undefined}
      viewport={inView ? { once: true, amount: "some" } : undefined}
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
