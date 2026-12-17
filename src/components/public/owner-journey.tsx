"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { MagicCard } from "@/components/magicui/magic-card";
import { ContactLeadForm } from "@/components/public/contact-lead-form";

const STEPS = [
  {
    step: "01",
    title: "Valuación",
    description: "Definimos rango comercial de salida con comparables reales de la zona.",
  },
  {
    step: "02",
    title: "Documentación",
    description: "Revisamos escrituras, predial y situación registral antes de publicar.",
  },
  {
    step: "03",
    title: "Exposición",
    description: "Preparamos foto, video y filtro previo de prospectos calificados.",
  },
  {
    step: "04",
    title: "Cierre",
    description: "Acompañamos negociación, contrato y firma ante notaría.",
  },
];

const SERVICES = [
  "Opinión de valor comercial",
  "Revisión de factibilidad documental",
  "Plan de comercialización a la medida",
  "Producción de fotografía y video",
];

export function OwnerJourney() {
  const searchParams = useSearchParams();
  const [goal, setGoal] = useState(
    ["rentar", "renta", "poner-en-renta"].includes(searchParams.get("objetivo") || "")
      ? "Poner en renta"
      : "Vender",
  );

  return (
    <div className="relative w-full flex-1 overflow-x-clip bg-background pb-20 pt-24 sm:pt-28 lg:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(240,185,11,0.07),transparent)]"
      />
      <div className="relative mx-auto grid max-w-[90rem] items-start gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Columna izquierda: propuesta + pasos + alcance */}
        <div className="space-y-8 lg:col-span-6">
          <BlurFade inView={false} duration={0.45}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Para propietarios · Baja California</AnimatedShinyText>
            </p>
            <h1 className="text-display-1 text-[#EAECEF]">
              Vende o renta tu inmueble con estrategia clara.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#848E9C]">
              Revisamos comparables, carpeta documental y plan comercial desde el primer día para evitar improvisación en precio y tiempos.
            </p>

            <div
              className="mt-6 flex flex-wrap gap-3"
              role="group"
              aria-label="Qué quieres hacer con tu inmueble"
            >
              {["Vender", "Poner en renta"].map((option) => {
                const active = goal === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setGoal(option)}
                    aria-pressed={active}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B] ${
                      active
                        ? "border-[#F0B90B] bg-[#F0B90B] text-[#1E2329]"
                        : "border-[#2B3139] bg-[#1E2329] text-[#EAECEF] hover:border-[#F0B90B]"
                    }`}
                  >
                    {active && <Check className="h-4 w-4" aria-hidden="true" />}
                    {option}
                  </button>
                );
              })}
            </div>
          </BlurFade>

          <FeatureGrid items={STEPS} columns={2} headingAs="h2" ordered />

          <BlurFade delay={0.12}>
            <MagicCard>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                  Alcance incluido según tu inmueble
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {SERVICES.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#EAECEF]/85">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MagicCard>
          </BlurFade>
        </div>

        {/* Columna derecha: formulario inmediato con BorderBeam */}
        <section
          id="solicitud"
          aria-labelledby="owner-form-title"
          className="relative min-w-0 scroll-mt-24 overflow-hidden rounded-xl border border-[#2B3139] bg-[#1E2329] p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-6"
        >
          <BorderBeam size={135} duration={10} borderWidth={1.5} />
          <div className="relative z-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Comencemos</AnimatedShinyText>
            </p>
            <h2 id="owner-form-title" className="text-2xl font-bold text-[#EAECEF]">
              Cuéntanos sobre tu inmueble.
            </h2>
            <p className="mb-6 mt-2 text-sm text-[#848E9C]">
              Tipo de propiedad, zona y objetivo. Sin documentos en este primer paso.
            </p>
            <ContactLeadForm ownerGoal={goal} onOwnerGoalChange={setGoal} />
          </div>
        </section>
      </div>
    </div>
  );
}
