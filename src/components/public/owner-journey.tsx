"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { BlurFade } from "@/components/magicui/blur-fade";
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
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: GSAP_EASE.editorial,
            scrollTrigger: {
              trigger: stepsContainerRef.current,
              start: "top 86%",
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
    <div className="relative w-full flex-1 overflow-x-clip bg-background pb-14 pt-20 sm:pb-24 sm:pt-28 lg:pt-36">
      <div className="mx-auto grid max-w-[84rem] items-start gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Columna izquierda: propuesta + pasos secuenciales con riel GSAP vertical + alcance */}
        <div className="space-y-8 sm:space-y-12 lg:col-span-6">
          <BlurFade inView={false} duration={0.32}>
            <h1 className="text-page-title text-foreground">
              Vende o renta tu inmueble{" "}
              <span className="text-ink-muted">con estrategia clara.</span>
            </h1>
            <p className="mt-4 max-w-xl text-body text-muted-foreground">
              Comparables reales, carpeta documental en orden y seguimiento directo en Baja California.
            </p>

            <div
              className="mt-6 flex flex-wrap gap-2.5 sm:mt-7"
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
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                      active
                        ? "border-foreground bg-foreground text-on-primary"
                        : "border-border-strong bg-card text-muted-foreground hover:border-border-hover hover:bg-surface hover:text-foreground"
                    }`}
                  >
                    {active && <Check className="h-4 w-4" aria-hidden="true" />}
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 lg:hidden">
              <a
                href="#solicitud"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
              >
                Solicitar orientación
              </a>
            </div>
          </BlurFade>

          <div ref={stepsContainerRef} className="relative pl-5 sm:pl-6">
            <ScrollProgressRail
              orientation="vertical"
              className="absolute bottom-2 left-0 top-1"
            />
            <FeatureGrid items={STEPS} columns={2} headingAs="h2" ordered />
          </div>

          <BlurFade delay={0.08} className="border-t border-border pt-8">
            <h2 className="text-base font-medium text-foreground">Incluido según tu inmueble</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-body">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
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
          className="relative min-w-0 scroll-mt-24 rounded-3xl border border-border bg-surface-subtle p-7 sm:p-9 lg:sticky lg:top-24 lg:col-span-6"
        >
          <h2 id="owner-form-title" className="text-2xl font-medium tracking-[-0.02em] text-foreground">
            Cuéntanos sobre tu inmueble.
          </h2>
          <p className="mb-6 mt-2 text-body-sm text-muted-foreground">
            Tipo de propiedad, zona y objetivo.
          </p>
          <ContactLeadForm ownerGoal={goal} onOwnerGoalChange={setGoal} />
        </section>
      </div>
    </div>
  );
}
