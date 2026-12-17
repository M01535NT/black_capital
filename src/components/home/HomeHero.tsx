"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CinematicImage } from "@/components/visual/CinematicImage";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { TextAnimate } from "@/components/magicui/text-animate";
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
  const allowVideo = useSyncExternalStore(subscribeMotion, motionAllowed, () => false);
  const [failedVideo, setFailedVideo] = useState("");

  return (
    <section
      data-section="cinematic-hero"
      className="relative isolate flex min-h-[42rem] flex-col overflow-hidden bg-background lg:min-h-[90svh]"
    >
      <CinematicImage
        src={imageUrl || "/home-hero-bg.webp"}
        alt="Arquitectura residencial contemporánea en Tijuana al atardecer"
        priority
        sizes="(max-width: 640px) 180vh, 100vw"
        className="absolute inset-0 -z-20"
        imageClassName="object-[57%_center] brightness-[0.64] saturate-[0.84]"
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
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/40 to-[#0B0E11]/95" />

      <div className="mx-auto flex w-full max-w-[68rem] flex-1 flex-col items-center justify-center px-5 pb-12 pt-28 text-center sm:px-10 sm:pb-16 sm:pt-32">
        <h1
          aria-label="Tu propiedad, vendida como debe ser."
          className="text-balance w-full text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#EAECEF]"
        >
          <span className="block">
            <TextAnimate delay={0.05} stagger={0.05}>
              Tu propiedad,
            </TextAnimate>
          </span>
          <span className="block">
            <TextAnimate delay={0.16} stagger={0.05}>
              vendida
            </TextAnimate>{" "}
            <TextAnimate delay={0.22} stagger={0.05} wordClassName="text-[#F0B90B]">
              como debe ser.
            </TextAnimate>
          </span>
        </h1>

        <BlurFade
          inView={false}
          delay={0.32}
          duration={0.45}
          className="mt-6 flex flex-col items-center sm:mt-8"
        >
          <p className="max-w-lg text-base font-normal leading-relaxed text-[#EAECEF]/85 sm:text-lg">
            Valuación comercial, revisión documental y trato directo en Baja California.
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
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-lg border border-white/25 bg-[#14181E]/80 px-6 text-[15px] font-medium text-[#EAECEF] transition-[border-color,color,transform] duration-200 ease-out hover:border-[#F0B90B] hover:text-[#F0B90B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
            >
              Explorar inventario
              <ArrowRight
                className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Accesos rápidos limpios al catálogo */}
      <div className="border-t border-[#2B3139] bg-[#0B0E11]/90">
        <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
          <nav
            aria-label="Tipos de propiedad"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#EAECEF]/80"
          >
            <Link
              href="/inventario?uso=Residencial"
              className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#F0B90B]"
            >
              Residencial
            </Link>
            <Link
              href="/inventario?uso=Comercial"
              className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#F0B90B]"
            >
              Comercial
            </Link>
            <Link
              href="/inventario?uso=Industrial"
              className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#F0B90B]"
            >
              Industrial
            </Link>
          </nav>
          <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#848E9C]">
            <Link
              href="/inventario?tipo=Venta"
              className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#EAECEF]"
            >
              En venta
            </Link>
            <Link
              href="/inventario?tipo=Renta"
              className="inline-flex min-h-9 items-center transition-colors duration-200 hover:text-[#EAECEF]"
            >
              En renta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
