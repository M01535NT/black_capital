import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeMetrics } from "@/lib/home-metrics";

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

function MetricCard({ value, label }: { value: number | null; label: string }) {
  return (
    <div
      className="min-w-0 rounded-xl border border-[#2B3139] bg-[#1E2329] p-4 sm:p-5"
      data-method-counter
      data-value={value ?? "unknown"}
    >
      <span className="sr-only">
        {value === null ? "Dato no disponible" : value} {label}
      </span>
      <p
        aria-hidden="true"
        className="text-2xl font-bold leading-none tabular-nums text-[#F0B90B] sm:text-3xl"
      >
        {value === null ? "—" : value}
      </p>
      <p
        aria-hidden="true"
        className="mt-2 truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-[#848E9C]"
      >
        {label}
      </p>
    </div>
  );
}

export function MethodologyStack({ metrics }: { metrics: HomeMetrics }) {
  return (
    <section
      id="nosotros"
      data-section="home-methodology"
      aria-labelledby="method-statement"
      className="scroll-mt-20 border-t border-[#2B3139] bg-[#0B0E11] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[90rem] space-y-14 px-6 sm:px-10 lg:px-16">
        {/* Cabecera + 4 indicadores */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
              Nuestro método · Tijuana y Baja California
            </p>
            <h2
              id="method-statement"
              className="max-w-2xl text-display-2 mb-0 text-[#EAECEF]"
            >
              Una propiedad bien vendida no es suerte. Es precio correcto, carpeta en orden y seguimiento real.
            </h2>
          </div>

          <div
            role="region"
            aria-label="Indicadores comerciales Black Capital"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-span-6"
          >
            <MetricCard value={metrics.properties} label="Propiedades" />
            <MetricCard value={metrics.sectors} label="Sectores" />
            <MetricCard value={metrics.cities} label="Ciudades" />
            <MetricCard value={metrics.advisors} label="Asesores" />
          </div>
        </div>

        {/* 3 pilares operativos */}
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.step}
              className="rounded-xl border border-[#2B3139] bg-[#1E2329] p-6"
            >
              <span className="text-xs font-bold tabular-nums text-[#F0B90B]">{pillar.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-[#EAECEF]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#848E9C]">{pillar.description}</p>
            </article>
          ))}
        </div>

        {/* Respaldo directivo y referencias */}
        <div className="space-y-8 border-t border-[#2B3139] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                Respaldo y equipo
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
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {LEADERS.map((leader) => (
              <div
                key={leader.name}
                className="rounded-xl border border-[#2B3139] bg-[#1E2329] p-5 sm:p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                  {leader.role}
                </p>
                <p className="mt-1.5 text-lg font-semibold text-[#EAECEF]">{leader.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#848E9C]">{leader.bio}</p>
              </div>
            ))}
          </div>

          <div
            role="region"
            aria-label="Voces de clientes Black Capital"
            className="grid gap-5 md:grid-cols-3"
          >
            {VOICES.map((voice) => (
              <blockquote
                key={voice.attribution}
                className="flex flex-col justify-between rounded-xl border border-[#2B3139] bg-[#1E2329] p-6"
              >
                <p className="text-sm leading-relaxed text-[#EAECEF]/90">
                  &ldquo;{voice.quote}&rdquo;
                </p>
                <footer className="mt-5 flex items-center gap-2.5 border-t border-[#2B3139] pt-4 text-xs">
                  <span className="font-semibold text-[#F0B90B]">{voice.attribution}</span>
                  <span className="text-[#848E9C]">{voice.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
