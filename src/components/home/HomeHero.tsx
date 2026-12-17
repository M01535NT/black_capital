"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CinematicImage } from "@/components/visual/CinematicImage";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { TextAnimate } from "@/components/magicui/text-animate";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const HERO_MARQUEE_ITEMS = [
  { label: "Chapultepec", href: "/inventario?zona=Chapultepec" },
  { label: "Zona Río", href: "/inventario?zona=Zona+R%C3%ADo" },
  { label: "Otay Industrial", href: "/inventario?zona=Otay" },
  { label: "Playas de Tijuana", href: "/inventario?zona=Playas" },
  { label: "Cacho", href: "/inventario?zona=Cacho" },
  { label: "La Mesa", href: "/inventario?zona=La+Mesa" },
  { label: "Rosarito", href: "/inventario?zona=Rosarito" },
  { label: "Ensenada", href: "/inventario?zona=Ensenada" },
  { label: "Tecate", href: "/inventario?zona=Tecate" },
  { label: "Valuación con comparables", href: "/propietarios?service=opinion-de-valor#solicitud" },
  { label: "Revisión documental previa", href: "/#nosotros" },
] as const;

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
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!heroRef.current || !contentRef.current) return;
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0.32,
          ease: GSAP_EASE.linear,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });
      },
      heroRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      data-section="cinematic-hero"
      className="relative isolate flex min-h-[42rem] flex-col overflow-hidden bg-background lg:min-h-[92svh]"
    >
      <CinematicImage
        src={imageUrl || "/home-hero-bg.webp"}
        alt="Arquitectura residencial contemporánea en Tijuana al atardecer"
        priority
        intensity={6}
        sizes="(max-width: 640px) 180vh, 100vw"
        className="absolute inset-0 -z-20"
        imageClassName="object-[57%_center] brightness-[0.62] saturate-[0.86]"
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
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/38 to-[#0B0E11]/95" />

      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-[68rem] flex-1 flex-col items-center justify-center px-5 pb-12 pt-28 text-center will-change-transform sm:px-10 sm:pb-16 sm:pt-32"
      >
        <h1
          aria-label="Tu propiedad, vendida como debe ser."
          className="text-balance w-full text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[1.04] tracking-[-0.025em] text-[#EAECEF]"
        >
          <span className="block">
            <TextAnimate variant="mask-rise" delay={0.04} stagger={0.05} duration={0.56}>
              Tu propiedad,
            </TextAnimate>
          </span>
          <span className="block">
            <TextAnimate variant="mask-rise" delay={0.14} stagger={0.05} duration={0.56}>
              vendida
            </TextAnimate>{" "}
            <TextAnimate
              variant="mask-rise"
              delay={0.21}
              stagger={0.045}
              duration={0.58}
              wordClassName="text-[#F0B90B]"
            >
              como debe ser.
            </TextAnimate>
          </span>
        </h1>

        <BlurFade
          inView={false}
          delay={0.34}
          duration={0.44}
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
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-lg border border-white/25 bg-[#14181E]/85 px-6 text-[15px] font-medium text-[#EAECEF] transition-[border-color,color,transform] duration-200 ease-out hover:border-[#F0B90B] hover:text-[#F0B90B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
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

      {/* Accesos rápidos al catálogo + Marquee continuo obligatorio de corredores */}
      <div className="border-t border-[#2B3139] bg-[#0B0E11]/92">
        <div className="mx-auto flex w-full max-w-[96rem] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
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

        <div className="border-t border-[#2B3139]/80 py-2.5">
          <Marquee
            dataHeroMarquee
            role="region"
            ariaLabel="Corredores inmobiliarios y proceso en Baja California"
            duration="38s"
            gap="2rem"
            repeat={3}
            pauseOnHover
            pauseOnFocusWithin
            scrollVelocityBoost
            className="mx-auto max-w-[96rem]"
            renderTrack={(isClone) =>
              HERO_MARQUEE_ITEMS.map((item) =>
                isClone ? (
                  <span
                    key={`${item.label}-clone`}
                    className="inline-flex shrink-0 items-center gap-2.5 text-xs font-medium tracking-[0.03em] text-[#848E9C]"
                  >
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F0B90B]" />
                    {item.label}
                  </span>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex min-h-8 shrink-0 items-center gap-2.5 text-xs font-medium tracking-[0.03em] text-[#EAECEF]/75 transition-colors duration-200 hover:text-[#F0B90B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B90B]"
                  >
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F0B90B]" />
                    {item.label}
                  </Link>
                ),
              )
            }
          />
        </div>
      </div>
    </section>
  );
}
