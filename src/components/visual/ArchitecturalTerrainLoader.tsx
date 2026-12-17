"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const LazyTerrainCanvas = dynamic(
  () => import("./ArchitecturalTerrainCanvas").then((mod) => mod.ArchitecturalTerrainCanvas),
  { ssr: false },
);

const DESKTOP_MOTION_QUERY = "(prefers-reduced-motion: no-preference) and (min-width: 768px)";

function subscribeDesktopMotion(callback: () => void) {
  const mq = window.matchMedia(DESKTOP_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopMotionSnapshot() {
  return window.matchMedia(DESKTOP_MOTION_QUERY).matches;
}

function StaticTerrainFallback() {
  return (
    <svg
      aria-hidden="true"
      data-terrain-fallback="svg"
      viewBox="0 0 900 320"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
    >
      <defs>
        <linearGradient id="bc-terrain-fade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A2A2A" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#F0B90B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#212121" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 75 + i * 38;
        const amp = 18 + (i % 3) * 8;
        return (
          <path
            key={i}
            d={`M 0 ${y} Q 225 ${y - amp}, 450 ${y + 6} T 900 ${y - amp * 0.6}`}
            fill="none"
            stroke="url(#bc-terrain-fade)"
            strokeWidth={i === 2 ? 1.4 : 0.9}
          />
        );
      })}
    </svg>
  );
}

/**
 * Cargador progresivo del terreno arquitectónico 3D:
 * - Solo descarga e inicializa WebGL cuando se aproxima al viewport en escritorio con movimiento permitido.
 * - Muestra fallback SVG arquitectónico estático en móvil, reduced-motion o si falla el contexto WebGL.
 */
export function ArchitecturalTerrainLoader() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canUseWebGL = useSyncExternalStore(
    subscribeDesktopMotion,
    getDesktopMotionSnapshot,
    () => false,
  );
  const [nearViewport, setNearViewport] = useState(false);
  const [fallbackForced, setFallbackForced] = useState(false);

  const handleFallback = useCallback(() => {
    setFallbackForced(true);
  }, []);

  useEffect(() => {
    if (!canUseWebGL || fallbackForced || !hostRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          io.disconnect();
        }
      },
      { rootMargin: "260px" },
    );
    io.observe(hostRef.current);
    return () => io.disconnect();
  }, [canUseWebGL, fallbackForced]);

  const showWebGL = canUseWebGL && nearViewport && !fallbackForced;

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {showWebGL ? (
        <LazyTerrainCanvas onFallback={handleFallback} />
      ) : (
        <StaticTerrainFallback />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/92 via-[#111111]/74 to-[#111111]/86" />
    </div>
  );
}
