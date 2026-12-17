"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ContactLeadForm } from "@/components/public/contact-lead-form";
import { ScrollProgressRail } from "@/components/visual/ScrollProgressRail";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";

const STEPS = [
  {
    step: "01",
    title: "Valuación",
    description: "Rango de salida con comparables reales de la zona.",
  },
  {
    step: "02",
    title: "Documentación",
    description: "Escrituras, predial y situación registral antes de publicar.",
  },
  {
    step: "03",
    title: "Exposición",
    description: "Fotografía, video y filtro previo de prospectos.",
  },
  {
    step: "04",
    title: "Cierre",
    description: "Negociación, contrato y firma ante notaría.",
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
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!stepsContainerRef.current) return;
        const stepItems = stepsContainerRef.current.querySelectorAll<HTMLElement>("li");
        if (stepItems.length === 0) return;

        gsap.fromTo(
          stepItems,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: stepsContainerRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      },
      stepsContainerRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative w-full flex-1 overflow-x-clip bg-[#090909] pb-24 pt-24 sm:pt-28 lg:pt-36">
      <div className="mx-auto grid max-w-[84rem] items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Columna izquierda: propuesta + pasos con riel GSAP vertical + alcance */}
        <div className="space-y-12 lg:col-span-6">
          <BlurFade inView={false} duration={0.4}>
            <h1 className="text-display-1 text-balance text-[#F5F5F5]">
              Vende o renta tu inmueble{" "}
              <span className="text-[#858585]">con estrategia clara.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9E9E9E]">
              Comparables reales, carpeta documental en orden y seguimiento directo en Baja California.
            </p>

            <div
              className="mt-7 flex flex-wrap gap-2.5"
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
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B] ${
                      active
                        ? "border-white bg-white text-[#090909]"
                        : "border-[#2A2A2A] bg-[#141414] text-[#9E9E9E] hover:border-[#3A3A3A] hover:bg-[#181818] hover:text-white"
                    }`}
                  >
                    {active && <Check className="h-4 w-4" aria-hidden="true" />}
                    {option}
                  </button>
                );
              })}
            </div>
          </BlurFade>

          <div ref={stepsContainerRef} className="relative pl-5 sm:pl-6">
            <ScrollProgressRail
              orientation="vertical"
              className="absolute bottom-2 left-0 top-1"
            />
            <FeatureGrid items={STEPS} columns={2} headingAs="h2" ordered />
          </div>

          <BlurFade delay={0.1} className="border-t border-[#212121] pt-8">
            <h2 className="text-base font-medium text-[#F5F5F5]">Incluido según tu inmueble</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#E5E5E5]">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B90B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </BlurFade>
        </div>

        {/* Columna derecha: formulario */}
        <section
          id="solicitud"
          aria-labelledby="owner-form-title"
          className="relative min-w-0 scroll-mt-24 overflow-hidden rounded-3xl border border-[#212121] bg-[#111111] p-7 sm:p-9 lg:sticky lg:top-24 lg:col-span-6"
        >
          <BorderBeam size={140} duration={10} borderWidth={1.25} />
          <div className="relative z-10">
            <h2 id="owner-form-title" className="text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5]">
              Cuéntanos sobre tu inmueble.
            </h2>
            <p className="mb-6 mt-2 text-sm text-[#9E9E9E]">
              Tipo de propiedad, zona y objetivo.
            </p>
            <ContactLeadForm ownerGoal={goal} onOwnerGoalChange={setGoal} />
          </div>
        </section>
      </div>
    </div>
  );
}
