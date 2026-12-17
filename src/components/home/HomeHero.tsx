"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CinematicImage } from "@/components/visual/CinematicImage";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { TextAnimate } from "@/components/magicui/text-animate";
import { useState, useSyncExternalStore } from "react";

const CORRIDORS = [
  "Chapultepec",
  "Zona Río",
  "Hipódromo",
  "Playas de Tijuana",
  "Otay Industrial",
  "Rosarito",
  "Ensenada",
  "Tecate",
];

function subscribeMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeHero({ imageUrl = "", videoUrl = "" }: { imageUrl?: string; videoUrl?: string }) {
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
        imageClassName="object-[57%_center] brightness-[0.62] saturate-[0.82]"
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
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/45 to-[#0B0E11]/95" />

      <div className="mx-auto flex w-full max-w-[68rem] flex-1 flex-col items-center justify-center px-5 pb-10 pt-28 text-center sm:px-10 sm:pb-12 sm:pt-32">
        <BlurFade inView={false} delay={0.04} duration={0.45} className="mb-5 sm:mb-6">
          <p className="inline-flex items-center rounded-full border border-[#F0B90B]/25 bg-[#0B0E11]/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.04em] backdrop-blur-md">
            <AnimatedShinyText>Baja California</AnimatedShinyText>
          </p>
        </BlurFade>

        <h1
          aria-label="Tu propiedad, vendida como debe ser."
          className="w-full text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#EAECEF]"
        >
          <span className="block">
            <TextAnimate delay={0.08} stagger={0.06}>
              Tu propiedad,
            </TextAnimate>
          </span>
          <span className="block">
            <TextAnimate delay={0.2} stagger={0.06}>
              vendida
            </TextAnimate>{" "}
            <TextAnimate delay={0.26} stagger={0.06} wordClassName="text-[#F0B90B]">
              como
            </TextAnimate>
          </span>
          <span className="block text-[#F0B90B]">
            <TextAnimate delay={0.34} stagger={0.06} wordClassName="text-[#F0B90B]">
              debe ser.
            </TextAnimate>
          </span>
        </h1>

        <BlurFade
          inView={false}
          delay={0.42}
          duration={0.55}
          className="mt-6 flex flex-col items-center sm:mt-7"
        >
          <p className="max-w-lg text-base font-normal leading-relaxed text-[#EAECEF]/85 sm:text-lg">
            Valuación comercial, revisión documental y representación directa en Tijuana, Rosarito, Ensenada y Tecate.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <ShimmerButton
              href="/propietarios?service=opinion-de-valor#solicitud"
              variant="gold"
              className="min-h-[52px] px-7"
            >
              Solicitar valoración
            </ShimmerButton>
            <Link
              href="/inventario"
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-lg border border-white/25 bg-[#1E2329]/85 px-6 text-sm font-medium text-[#EAECEF] backdrop-blur-md transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
            >
              Explorar inventario
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Accesos rápidos a catálogo + Marquee pausable de corredores */}
      <div className="border-t border-[#2B3139] bg-[#0B0E11]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
          <nav
            aria-label="Tipos de propiedad"
            className="flex flex-wrap items-center gap-5 text-xs font-semibold uppercase tracking-[0.04em] text-[#EAECEF]/85"
          >
            <Link
              href="/inventario?uso=Residencial"
              className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]"
            >
              Residencial
            </Link>
            <Link
              href="/inventario?uso=Comercial"
              className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]"
            >
              Comercial
            </Link>
            <Link
              href="/inventario?uso=Industrial"
              className="inline-flex min-h-9 items-center transition-colors hover:text-[#F0B90B]"
            >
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

        <div className="border-t border-[#2B3139]/70 py-2">
          <Marquee
            duration="34s"
            gap="2rem"
            repeat={3}
            pauseOnHover
            ariaLabel="Corredores inmobiliarios en Baja California"
            className="mx-auto max-w-[96rem]"
          >
            {CORRIDORS.map((zone) => (
              <span
                key={zone}
                className="inline-flex shrink-0 items-center gap-2 text-xs font-medium tracking-[0.02em] text-[#848E9C]"
              >
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F0B90B]/70" />
                {zone}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
