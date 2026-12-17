"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Registro idempotente de GSAP + ScrollTrigger en entorno cliente. */
export function ensureGsapRegistered() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const GSAP_EASE = {
  editorial: "power3.out",
  subtle: "power2.out",
  linear: "none",
} as const;

export const MOTION_MEDIA = {
  allowMotion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger };
