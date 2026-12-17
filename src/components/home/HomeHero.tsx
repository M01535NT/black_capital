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
      className="relative isolate flex min-h-[34rem] flex-col overflow-hidden bg-background sm:min-h-[42rem] lg:min-h-[92dvh]"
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
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/40 to-background/95" />

      <div
        ref={contentRef}
        className="mx-auto flex w-full max-w-[68rem] flex-1 flex-col items-center justify-center px-4 pb-8 pt-24 text-center sm:px-10 sm:pb-16 sm:pt-32"
      >
        <h1
          aria-label="Tu propiedad, vendida como debe ser."
          className="text-display-1 w-full text-foreground"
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
              wordClassName="text-primary"
            >
              como debe ser.
            </TextAnimate>
          </span>
        </h1>

        <BlurFade
          inView={false}
          delay={0.28}
          duration={0.38}
          className="mt-5 flex w-full flex-col items-center sm:mt-8"
        >
          <p className="max-w-lg text-body-lg text-ink-body">
            Valuación comercial, revisión documental y trato directo en Baja California.
          </p>
          <div className="mt-6 flex w-full max-w-xs flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <ShimmerButton
              href="/propietarios?service=opinion-de-valor#solicitud"
              variant="gold"
              className="min-h-[48px] w-full justify-center px-6 sm:min-h-[50px] sm:w-auto sm:px-7"
            >
              Solicitar valoración
            </ShimmerButton>
            <Link
              href="/inventario"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-border-strong bg-surface-subtle/85 px-6 text-[15px] font-medium text-foreground backdrop-blur-md transition-[border-color,background-color,transform] duration-180 ease-out hover:border-border-hover hover:bg-surface active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:min-h-[50px] sm:w-auto"
            >
              Explorar inventario
              <ArrowRight
                className="size-4 transition-transform duration-180 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </BlurFade>
      </div>

      {/* Accesos rápidos al catálogo + Marquee continuo obligatorio de corredores */}
      <div className="border-t border-border bg-background/92 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[96rem] items-center justify-between gap-2 overflow-x-auto no-scrollbar px-4 py-2 sm:flex-wrap sm:overflow-visible sm:px-8 lg:px-10">
          <nav
            aria-label="Tipos de propiedad"
            className="flex shrink-0 flex-nowrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:gap-1 sm:text-sm"
          >
            <Link
              href="/inventario?uso=Residencial"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/80 bg-card/70 px-3.5 transition-colors duration-150 hover:bg-surface hover:text-foreground sm:border-transparent sm:bg-transparent"
            >
              Residencial
            </Link>
            <Link
              href="/inventario?uso=Comercial"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/80 bg-card/70 px-3.5 transition-colors duration-150 hover:bg-surface hover:text-foreground sm:border-transparent sm:bg-transparent"
            >
              Comercial
            </Link>
            <Link
              href="/inventario?uso=Industrial"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/80 bg-card/70 px-3.5 transition-colors duration-150 hover:bg-surface hover:text-foreground sm:border-transparent sm:bg-transparent"
            >
              Industrial
            </Link>
          </nav>
          <div className="flex shrink-0 flex-nowrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:gap-1 sm:text-sm">
            <Link
              href="/inventario?tipo=Venta"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/80 bg-card/70 px-3.5 transition-colors duration-150 hover:bg-surface hover:text-foreground sm:border-transparent sm:bg-transparent"
            >
              En venta
            </Link>
            <Link
              href="/inventario?tipo=Renta"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-border/80 bg-card/70 px-3.5 transition-colors duration-150 hover:bg-surface hover:text-foreground sm:border-transparent sm:bg-transparent"
            >
              En renta
            </Link>
          </div>
        </div>

        <div className="border-t border-border/80 py-1.5">
          <Marquee
            dataHeroMarquee
            role="region"
            ariaLabel="Corredores inmobiliarios y proceso en Baja California"
            duration="38s"
            gap="1.75rem"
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
                    className="inline-flex min-h-10 shrink-0 items-center gap-3 text-xs font-medium text-ink-tertiary"
                  >
                    <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
                    {item.label}
                  </span>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="inline-flex min-h-11 shrink-0 items-center gap-3 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span aria-hidden="true" className="h-3 w-px bg-primary/50" />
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
