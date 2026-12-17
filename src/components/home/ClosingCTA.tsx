"use client";

import { usePublicContact } from "@/components/public/site-settings-provider";
import { CtaBanner } from "@/components/blocks/cta-banner";

export function ClosingCTA() {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;

  return (
    <CtaBanner
      title="¿Vendes, rentas o buscas propiedad?"
      description="Habla directo con nuestro equipo en Tijuana."
      primaryHref="/propietarios#solicitud"
      primaryLabel="Solicitar valoración"
      secondaryHref={whatsappHref}
      secondaryLabel="WhatsApp"
      architecturalBackdrop
    />
  );
}
