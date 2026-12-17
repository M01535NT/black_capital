"use client";

import { useState } from "react";
import type { PropertyFaq } from "@/lib/property-faqs";

function genericFaqs(businessType: string): PropertyFaq[] {
  const isSale = businessType === "Venta";
  return [
    {
      q: "¿Cuál es la situación legal de la propiedad?",
      a: "Podemos compartir documentos disponibles bajo solicitud. Revisa detalles finales con tu notario antes de cerrar.",
    },
    isSale
      ? {
          q: "¿Aceptan financiamiento bancario?",
          a: "Puede aplicar crédito bancario, INFONAVIT/FOVISSSTE o pago de contado según la propiedad. Usa la calculadora como referencia inicial.",
        }
      : {
          q: "¿Qué requisitos piden para rentar?",
          a: "Normalmente identificación, comprobante de ingresos y aval u obligado solidario. Te confirmamos la lista exacta antes de avanzar.",
        },
    {
      q: "¿Puedo visitarla antes de decidir?",
      a: "Sí. Coordinamos una visita con información previa del inmueble, la zona y las condiciones principales.",
    },
    {
      q: "¿Cuánto tarda comprar o rentar?",
      a: "Depende de documentos, forma de pago y disponibilidad. Te explicamos los pasos probables desde el inicio.",
    },
  ];
}

/** Acordeón de preguntas frecuentes de la ficha de propiedad, unificado con FaqSplit. */
export function PropertyFAQ({
  businessType,
  faqs: customFaqs,
}: {
  businessType: string;
  faqs?: PropertyFaq[];
}) {
  const faqs = customFaqs && customFaqs.length > 0 ? customFaqs : genericFaqs(businessType);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        const panelId = `prop-faq-${index}`;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span className="text-base font-medium leading-snug text-foreground sm:text-lg">
                {faq.q}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-2xl font-normal leading-none text-primary transition-transform duration-200 ease-out"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl pb-5 text-body-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
