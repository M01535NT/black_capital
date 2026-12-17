"use client";

import { usePublicContact } from "@/components/public/site-settings-provider";
import { CtaBanner } from "@/components/blocks/cta-banner";

export function ClosingCTA() {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;

  return (
    <CtaBanner
      eyebrow="Siguiente paso"
      title="¿Listo para vender, rentar o evaluar tu propiedad?"
      description="Agenda una conversación directa con nuestro equipo en Tijuana para revisar alcance, precio de salida o disponibilidad."
      primaryHref="/propietarios#solicitud"
      primaryLabel="Solicitar valoración"
      secondaryHref={whatsappHref}
      secondaryLabel="Escribir por WhatsApp"
    />
  );
}
