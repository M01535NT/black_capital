"use client";

import { usePublicContact } from "@/components/public/site-settings-provider";
import { FaqSplit } from "@/components/blocks/faq-split";

const FAQS = [
  {
    q: "¿Cobran por una valuación comercial?",
    a: "La estimación inicial de valor de salida es sin costo. Si necesitas un avalúo formal para trámite bancario o notarial, te canalizamos con un perito autorizado.",
  },
  {
    q: "¿Qué documentos revisan antes de avanzar?",
    a: "Escrituras, boleta predial, uso de suelo, régimen de propiedad y adeudos. Ordenamos la carpeta antes de publicar o ofertar.",
  },
  {
    q: "¿Trabajan renta además de venta?",
    a: "Sí. Operamos venta y renta en residencial, comercial e industrial, con filtro previo antes de agendar recorridos.",
  },
  {
    q: "¿En qué zonas de Tijuana tienen inventario?",
    a: "Chapultepec, Zona Río, Playas, Otay, Díaz Ordaz y El Florido, además de Rosarito, Ensenada y Tecate.",
  },
  {
    q: "¿Cuánto tarda una operación con ustedes?",
    a: "Depende del tipo de activo y su documentación. Definimos tiempos estimados por etapa desde el diagnóstico inicial.",
  },
];

export function FaqSection() {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;

  return (
    <FaqSplit
      title="Preguntas frecuentes"
      items={FAQS}
      actionHref={whatsappHref}
      actionLabel="Escribir por WhatsApp"
    />
  );
}
