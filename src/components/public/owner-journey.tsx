"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { ContactLeadForm } from "@/components/public/contact-lead-form";

const STEPS = [
  {
    number: "01",
    title: "Valuación",
    body: "Definimos rango comercial de salida con comparables reales de la zona.",
  },
  {
    number: "02",
    title: "Documentación",
    body: "Revisamos escrituras, predial y situación registral antes de publicar.",
  },
  {
    number: "03",
    title: "Exposición",
    body: "Preparamos foto, video y filtro previo de prospectos calificados.",
  },
  {
    number: "04",
    title: "Cierre",
    body: "Acompañamos negociación, contrato y firma ante notaría.",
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
    <div className="w-full flex-1 bg-background pb-20 pt-24 sm:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14 lg:px-16">
        {/* Columna izquierda: propuesta + pasos + alcance */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
              Para propietarios · Baja California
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
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-xl border border-[#2B3139] bg-[#1E2329] p-5"
              >
                <span className="text-xs font-bold tabular-nums text-[#F0B90B]">
                  {step.number}
                </span>
                <h2 className="mt-2 text-lg font-semibold text-[#EAECEF]">{step.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#848E9C]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="rounded-xl border border-[#2B3139] bg-[#1E2329] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
              Alcance incluido según tu inmueble
            </p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-[#EAECEF]/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Columna derecha: formulario inmediato */}
        <section
          id="solicitud"
          aria-labelledby="owner-form-title"
          className="min-w-0 scroll-mt-24 rounded-xl border border-[#2B3139] bg-[#1E2329] p-6 sm:p-8 lg:col-span-6 lg:sticky lg:top-24"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
            Comencemos
          </p>
          <h2 id="owner-form-title" className="text-2xl font-bold text-[#EAECEF]">
            Cuéntanos sobre tu inmueble.
          </h2>
          <p className="mb-6 mt-2 text-sm text-[#848E9C]">
            Tipo de propiedad, zona y objetivo. Sin documentos en este primer paso.
          </p>
          <ContactLeadForm ownerGoal={goal} onOwnerGoalChange={setGoal} />
        </section>
      </div>
    </div>
  );
}
