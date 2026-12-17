"use client";

import { useEffect, useMemo, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface NumberTickerProps {
  value: number;
  startValue?: number;
  delay?: number;
  decimalPlaces?: number;
  prefix?: string;
  suffix?: string;
  format?: "number" | "currency" | "percent";
  currency?: "MXN" | "USD";
  /** En modo reactivo arranca en el valor actual y anima cada cambio de slider/input. */
  reactive?: boolean;
  className?: string;
}

function formatNumberValue(
  raw: number,
  {
    format = "number",
    currency = "MXN",
    decimalPlaces = 0,
    prefix = "",
    suffix = "",
  }: Pick<NumberTickerProps, "format" | "currency" | "decimalPlaces" | "prefix" | "suffix">,
) {
  if (!Number.isFinite(raw)) return "-";
  const rounded = Number(raw.toFixed(decimalPlaces));
  const safe = Object.is(rounded, -0) ? 0 : rounded;

  if (format === "currency") {
    return `${prefix}${new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: currency === "USD" ? "USD" : "MXN",
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }).format(safe)}${suffix}`;
  }

  if (format === "percent") {
    return `${prefix}${safe.toFixed(decimalPlaces)}%${suffix}`;
  }

  return `${prefix}${new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(safe)}${suffix}`;
}

/**
 * NumberTicker: conteo numérico suave con resorte (sin re-renders y sin salto value->0->value).
 * Soporta KPIs al entrar en viewport y cifras financieras reactivas en calculadoras.
 */
export function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  decimalPlaces = 0,
  prefix = "",
  suffix = "",
  format = "number",
  currency = "MXN",
  reactive = false,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const initialNumeric = reactive || reduce || !Number.isFinite(value) ? value : startValue;
  const motionValue = useMotionValue(Number.isFinite(initialNumeric) ? initialNumeric : 0);
  const springValue = useSpring(motionValue, reactive ? { damping: 32, stiffness: 220 } : { damping: 38, stiffness: 130 });

  const formatOpts = useMemo(
    () => ({ format, currency, decimalPlaces, prefix, suffix }),
    [format, currency, decimalPlaces, prefix, suffix],
  );

  useEffect(() => {
    if (!Number.isFinite(value)) {
      if (ref.current) ref.current.textContent = "-";
      return;
    }

    if (reduce) {
      motionValue.set(value);
      if (ref.current) ref.current.textContent = formatNumberValue(value, formatOpts);
      return;
    }

    if (reactive) {
      motionValue.set(value);
      return;
    }

    if (!isInView) return;
    const timer = window.setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [delay, formatOpts, isInView, motionValue, reactive, reduce, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current && Number.isFinite(value)) {
        ref.current.textContent = formatNumberValue(latest, formatOpts);
      }
    });
  }, [formatOpts, springValue, value]);

  const ssrText = formatNumberValue(initialNumeric, formatOpts);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {ssrText}
    </span>
  );
}
