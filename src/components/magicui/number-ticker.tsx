"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  startValue?: number;
  delay?: number;
  decimalPlaces?: number;
  className?: string;
}

/** Magic UI NumberTicker: conteo numérico suave con resorte al entrar en pantalla (sin re-renders). */
export function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  decimalPlaces = 0,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const motionValue = useMotionValue(reduce ? value : startValue);
  const springValue = useSpring(motionValue, {
    damping: 42,
    stiffness: 140,
  });

  useEffect(() => {
    if (reduce) {
      motionValue.set(value);
      return;
    }
    if (!isInView) return;
    const timer = window.setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay, isInView, motionValue, reduce, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("es-MX", {
          minimumFractionDigits: decimalPlaces,
          maximumFractionDigits: decimalPlaces,
        }).format(Number(latest.toFixed(decimalPlaces)));
      }
    });
  }, [decimalPlaces, springValue]);

  const initialText = Intl.NumberFormat("es-MX", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(value);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {initialText}
    </span>
  );
}
