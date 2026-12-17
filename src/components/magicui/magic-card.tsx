"use client";

import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagicCardProps {
  children: ReactNode;
  className?: string;
  gradientSize?: number;
  gradientColor?: string;
}

/** Superficie carbón Polar (#141414) con borde fino #212121 y halo dorado reactivo muy sutil. */
export function MagicCard({
  children,
  className,
  gradientSize = 260,
  gradientColor = "rgba(240, 185, 11, 0.08)",
}: MagicCardProps) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const background = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 75%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  function handleMouseLeave() {
    if (reduce) return;
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group/magic relative overflow-hidden rounded-2xl border border-[#212121] bg-[#141414] transition-colors duration-200 hover:border-[#2E2E2E]",
        className,
      )}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/magic:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
