"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CinematicImage } from "@/components/visual/CinematicImage";
import { EASE_OUT } from "./_motion";
import { useState, useSyncExternalStore } from "react";

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeHero({ imageUrl = "", videoUrl = "" }: { imageUrl?: string; videoUrl?: string }) {
  const reduce = useReducedMotion();
  const allowVideo = useSyncExternalStore(subscribeMotion, motionAllowed, () => false);
  const [failedVideo, setFailedVideo] = useState("");

  return (
    <section
      data-section="cinematic-hero"
      className="relative isolate flex min-h-[42rem] flex-col overflow-hidden bg-background lg:min-h-[88svh]"
    >
      <CinematicImage
        src={imageUrl || "/home-hero-bg.webp"}
        alt="Arquitectura residencial contemporánea en Tijuana al atardecer"
        priority
        sizes="(max-width: 640px) 180vh, 100vw"
        className="absolute inset-0 -z-20"
        imageClassName="object-[57%_center] brightness-[0.65] saturate-[0.8]"
      />
      {allowVideo && videoUrl && failedVideo !== videoUrl && (
        <video
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          onError={() => setFailedVideo(videoUrl)}
        />
      )}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/45 to-[#0B0E11]/90" />

      <div className="mx-auto flex w-full max-w-[68rem] flex-1 flex-col items-center justify-center px-5 pb-12 pt-28 text-center sm:px-10 sm:pb-14 sm:pt-32">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mb-5 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B] sm:mb-6"
        >
          Baja California
        </motion.p>
        <h1
          aria-label="Tu propiedad, vendida como debe ser."
          className="w-full text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#EAECEF]"
        >
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
          >
            Tu propiedad,
          </motion.span>
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT }}
          >
            vendida <span className="text-[#F0B90B]">como</span>
          </motion.span>
          <motion.span
            className="block text-[#F0B90B]"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT }}
          >
            debe ser.
          </motion.span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: EASE_OUT }}
          className="mt-6 flex flex-col items-center sm:mt-7"
        >
          <p className="max-w-lg text-base font-normal leading-relaxed text-[#EAECEF]/80 sm:text-lg">
            Valuación comercial, revisión documental y representación directa en Tijuana, Rosarito, Ensenada y Tecate.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/propietarios?service=opinion-de-valor#solicitud"
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#F0B90B] px-7 text-[15px] font-semibold text-[#1E2329] transition-colors hover:bg-[#FCD535] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
            >
              Solicitar valoración
            </Link>
            <Link
              href="/inventario"
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-lg border border-white/25 bg-[#1E2329]/80 px-6 text-sm font-medium text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
            >
              Explorar inventario
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-[#2B3139] bg-[#0B0E11]/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
          <nav aria-label="Tipos de propiedad" className="flex flex-wrap items-center gap-5 text-xs font-semibold uppercase tracking-[0.04em] text-[#EAECEF]/80">
            <Link href="/inventario?uso=Residencial" className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]">
              Residencial
            </Link>
            <Link href="/inventario?uso=Comercial" className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]">
              Comercial
            </Link>
            <Link href="/inventario?uso=Industrial" className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]">
              Industrial
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/inventario?tipo=Venta"
              className="inline-flex min-h-9 items-center rounded-lg border border-[#2B3139] bg-[#1E2329] px-3.5 py-1.5 text-xs font-semibold text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
            >
              En venta
            </Link>
            <Link
              href="/inventario?tipo=Renta"
              className="inline-flex min-h-9 items-center rounded-lg border border-[#2B3139] bg-[#1E2329] px-3.5 py-1.5 text-xs font-semibold text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
            >
              En renta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
