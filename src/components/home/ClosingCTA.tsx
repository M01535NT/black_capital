"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { usePublicContact } from "@/components/public/site-settings-provider";

export function ClosingCTA() {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;

  return (
    <section
      aria-label="Contacto directo"
      className="mx-auto max-w-[90rem] px-6 pb-16 sm:px-10 lg:px-16"
    >
      <div className="rounded-xl border border-[#2B3139] bg-[#1E2329] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
            Siguiente paso
          </p>
          <h2 className="text-display-2 mb-0 text-[#EAECEF]">
            ¿Listo para vender, rentar o evaluar tu propiedad?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#848E9C]">
            Agenda una conversación directa con nuestro equipo en Tijuana para revisar alcance, precio de salida o disponibilidad.
          </p>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
          <Link
            href="/propietarios#solicitud"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F0B90B] px-6 text-sm font-semibold text-[#1E2329] transition-colors hover:bg-[#FCD535]"
          >
            Solicitar valoración
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#2B3139] bg-[#0B0E11] px-6 text-sm font-medium text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
          >
            <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
