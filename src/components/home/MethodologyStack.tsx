import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeMetrics } from "@/lib/home-metrics";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { SectionShell } from "@/components/blocks/section-shell";
import { StatsGrid } from "@/components/blocks/stats-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";

const PILLARS = [
  {
    title: "Valuación con comparables",
    description:
      "Rango real de salida con operaciones recientes en cada corredor.",
  },
  {
    title: "Revisión documental previa",
    description:
      "Escrituras, predial y uso de suelo en orden antes de publicar.",
  },
  {
    title: "Trato directo hasta cierre",
    description:
      "Filtro de prospectos, recorridos y acompañamiento hasta notaría.",
  },
];

const LEADERS = [
  {
    name: "Moisés Núñez",
    role: "Director General",
    bio: "Estrategia de salida, valuación comercial y atención a propietarios e inversionistas.",
  },
  {
    name: "Omar Medina Yañez",
    role: "Asesor Senior",
    bio: "Mercado residencial, fraccionamientos privados y acompañamiento a compradores.",
  },
];

const VOICES = [
  {
    quote: "Nos explicaron precio, zona y condiciones antes de hacer oferta.",
    attribution: "M. R.",
    role: "Chapultepec",
  },
  {
    quote: "Revisaron superficie, accesos y maniobra antes de descartar la nave.",
    attribution: "L. F.",
    role: "Otay",
  },
  {
    quote: "Definimos valor comercial, preparamos la venta y cerramos en tiempo.",
    attribution: "A. G.",
    role: "Zona Río",
  },
];

export function MethodologyStack({ metrics }: { metrics: HomeMetrics }) {
  const metricItems = [
    { value: metrics.properties, label: "Propiedades" },
    { value: metrics.sectors, label: "Sectores" },
    { value: metrics.cities, label: "Ciudades" },
    { value: metrics.advisors, label: "Asesores" },
  ];

  return (
    <SectionShell
      id="nosotros"
      dataSection="home-methodology"
      ariaLabelledBy="method-statement"
      surface="band"
      className="scroll-mt-20"
    >
      <div className="space-y-16 lg:space-y-24">
        {/* Declaración bitono + franja abierta de indicadores con riel GSAP y NumberTicker */}
        <div className="space-y-12">
          <BlurFade>
            <h2
              id="method-statement"
              className="text-display-2 max-w-4xl text-foreground"
            >
              Precio correcto, carpeta en orden{" "}
              <span className="text-ink-muted">y seguimiento real hasta la firma.</span>
            </h2>
          </BlurFade>

          <StatsGrid
            items={metricItems}
            ariaLabel="Indicadores comerciales Black Capital"
          />
        </div>

        {/* 3 pilares en columnas abiertas */}
        <FeatureGrid items={PILLARS} columns={3} headingAs="h3" />

        {/* Equipo directivo y Marquee continuo obligatorio de voces de clientes */}
        <div className="space-y-12 border-t border-border pt-14">
          <BlurFade className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
              Personas,{" "}
              <span className="text-ink-muted">antes que propiedades.</span>
            </h3>
            <Link
              href="/contacto#equipo"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-180 hover:border-border-hover hover:bg-surface-elevated active:scale-[0.97]"
            >
              <span>Atención directa</span>
              <ArrowRight
                className="size-4 text-primary transition-transform duration-180 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </BlurFade>

          <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
            {LEADERS.map((leader, index) => (
              <BlurFade key={leader.name} delay={index * 0.05} className="space-y-1.5">
                <p className="text-xl font-medium tracking-[-0.015em] text-foreground">
                  {leader.name}
                </p>
                <p className="text-xs font-medium text-primary">{leader.role}</p>
                <p className="max-w-md pt-1 text-body-sm leading-relaxed text-muted-foreground">
                  {leader.bio}
                </p>
              </BlurFade>
            ))}
          </div>

          <div className="border-t border-border pt-12">
            <Marquee
              role="region"
              ariaLabel="Voces de clientes Black Capital"
              duration="36s"
              gap="1.25rem"
              repeat={2}
              pauseOnHover
              pauseOnFocusWithin
              scrollVelocityBoost
              cloneChildren={VOICES.map((voice) => (
                <div
                  key={`${voice.attribution}-clone`}
                  role="presentation"
                  className="flex w-[17.5rem] shrink-0 flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:w-[24rem] lg:w-[28rem] motion-reduce:w-full motion-reduce:max-w-sm"
                >
                  <p className="text-body-sm leading-relaxed text-ink-body">
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-border-strong pt-4 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{voice.attribution}</span>
                    <span className="text-xs font-medium text-primary">{voice.role}</span>
                  </div>
                </div>
              ))}
            >
              {VOICES.map((voice) => (
                <blockquote
                  key={voice.attribution}
                  className="flex w-[17.5rem] shrink-0 flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:w-[24rem] lg:w-[28rem] motion-reduce:w-full motion-reduce:max-w-sm"
                >
                  <p className="text-body-sm leading-relaxed text-ink-body">
                    &ldquo;{voice.quote}&rdquo;
                  </p>
                  <footer className="mt-6 flex items-center justify-between border-t border-border-strong pt-4 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{voice.attribution}</span>
                    <span className="text-xs font-medium text-primary">{voice.role}</span>
                  </footer>
                </blockquote>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
