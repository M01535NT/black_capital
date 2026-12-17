import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeMetrics } from "@/lib/home-metrics";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { SectionShell } from "@/components/blocks/section-shell";
import { StatsGrid } from "@/components/blocks/stats-grid";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";
import { Marquee } from "@/components/magicui/marquee";

const PILLARS = [
  {
    step: "01",
    title: "Valuación con comparables",
    description:
      "Definimos el rango real de salida con operaciones recientes y oferta comparable de cada corredor en Baja California.",
  },
  {
    step: "02",
    title: "Revisión documental previa",
    description:
      "Verificamos escrituras, boleta predial, uso de suelo y situación registral antes de publicar o negociar.",
  },
  {
    step: "03",
    title: "Trato directo hasta cierre",
    description:
      "Filtramos prospectos, coordinamos recorridos y acompañamos propuestas, condiciones y firma ante notaría.",
  },
];

const LEADERS = [
  {
    name: "Moisés Núñez",
    role: "Director General",
    bio: "Define estrategia de salida, valuación comercial y seguimiento con propietarios e inversionistas.",
  },
  {
    name: "Omar Medina Yañez",
    role: "Asesor Senior",
    bio: "Especialista en mercado residencial, fraccionamientos privados y acompañamiento a compradores.",
  },
];

const VOICES = [
  {
    quote: "Nos explicaron precio, zona y condiciones antes de hacer oferta.",
    attribution: "M. R.",
    role: "Propietario, Chapultepec",
  },
  {
    quote: "Revisaron superficie, accesos y maniobra antes de descartar la nave.",
    attribution: "L. F.",
    role: "Inversionista, Otay",
  },
  {
    quote: "Definimos valor comercial, preparamos la venta y cerramos en el tiempo previsto.",
    attribution: "A. G.",
    role: "Familia compradora, Zona Río",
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
      className="scroll-mt-20"
    >
      <div className="space-y-14">
        {/* Cabecera + 4 indicadores con NumberTicker */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <BlurFade className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Nuestro método · Tijuana y Baja California</AnimatedShinyText>
            </p>
            <h2
              id="method-statement"
              className="max-w-2xl text-display-2 mb-0 text-[#EAECEF]"
            >
              Una propiedad bien vendida no es suerte. Es precio correcto, carpeta en orden y seguimiento real.
            </h2>
          </BlurFade>

          <StatsGrid
            items={metricItems}
            ariaLabel="Indicadores comerciales Black Capital"
            className="lg:col-span-6"
          />
        </div>

        {/* 3 pilares operativos con MagicCard */}
        <FeatureGrid items={PILLARS} columns={3} headingAs="h3" />

        {/* Respaldo directivo y Marquee pausable de voces de clientes */}
        <div className="space-y-8 border-t border-[#2B3139] pt-12">
          <BlurFade className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em]">
                <AnimatedShinyText>Respaldo y equipo</AnimatedShinyText>
              </p>
              <h3 className="text-xl font-semibold text-[#EAECEF] sm:text-2xl">
                Personas, antes que propiedades.
              </h3>
            </div>
            <Link
              href="/contacto#equipo"
              className="group inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B] hover:text-[#FCD535]"
            >
              Ver canales de atención directa
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </BlurFade>

          <div className="grid gap-5 md:grid-cols-2">
            {LEADERS.map((leader, index) => (
              <BlurFade key={leader.name} delay={index * 0.08}>
                <MagicCard className="h-full">
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                      {leader.role}
                    </p>
                    <p className="mt-1.5 text-lg font-semibold text-[#EAECEF]">{leader.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#848E9C]">{leader.bio}</p>
                  </div>
                </MagicCard>
              </BlurFade>
            ))}
          </div>

          <Marquee
            role="region"
            ariaLabel="Voces de clientes Black Capital"
            duration="36s"
            gap="1.25rem"
            repeat={2}
            pauseOnHover
            renderTrack={(isClone) =>
              VOICES.map((voice) => {
                const body = (
                  <>
                    <p className="text-sm leading-relaxed text-[#EAECEF]/90">
                      &ldquo;{voice.quote}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-2.5 border-t border-[#2B3139] pt-4 text-xs">
                      <span className="font-semibold text-[#F0B90B]">{voice.attribution}</span>
                      <span className="text-[#848E9C]">{voice.role}</span>
                    </div>
                  </>
                );
                return (
                  <MagicCard
                    key={`${voice.attribution}-${isClone ? "clone" : "main"}`}
                    className="w-[18.5rem] shrink-0 sm:w-[23rem]"
                  >
                    {isClone ? (
                      <div role="presentation" className="flex h-full flex-col justify-between p-6">
                        {body}
                      </div>
                    ) : (
                      <blockquote className="flex h-full flex-col justify-between p-6">
                        {body}
                      </blockquote>
                    )}
                  </MagicCard>
                );
              })
            }
          />
        </div>
      </div>
    </SectionShell>
  );
}
