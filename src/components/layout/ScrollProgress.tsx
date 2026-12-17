"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Barra editorial de progreso de lectura en dorado plano (#F0B90B). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = usePrefersReducedMotion();
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const scaleX = shouldReduceMotion ? scrollYProgress : smoothed;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-primary"
      style={{ scaleX, transformOrigin: "0% 50%" }}
    />
  );
}
