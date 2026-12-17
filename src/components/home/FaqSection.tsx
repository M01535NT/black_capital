"use client";

import { usePublicContact } from "@/components/public/site-settings-provider";
import { FaqSplit } from "@/components/blocks/faq-split";

const FAQS = [
  {
    q: "¿Cobran por una valuación comercial?",
    a: "La estimación inicial de valor de salida es sin costo. Usamos comparables reales de la zona y el estado del inmueble; si necesitas un avalúo formal para trámite bancario o notarial, te canalizamos con un perito autorizado.",
  },
  {
    q: "¿Qué documentos revisan antes de avanzar?",
    a: "Escrituras, boleta predial, uso de suelo, régimen de propiedad y adeudos. Ordenamos la carpeta documental antes de publicar o de que hagas una oferta, para evitar sorpresas en el cierre.",
  },
  {
    q: "¿Trabajan renta además de venta?",
    a: "Sí. Operamos venta y renta en las tres líneas: residencial, comercial e industrial. Cada operación se filtra con criterios propios antes de agendar recorridos.",
  },
  {
    q: "¿En qué zonas de Tijuana tienen inventario?",
    a: "Concentramos activos en Chapultepec, Zona Río, Playas, Otay, Díaz Ordaz y El Florido. Conocemos precio por m², uso de suelo y demanda de cada corredor.",
  },
  {
    q: "¿Cuánto tarda una operación con ustedes?",
    a: "Depende del tipo de activo y de la documentación. Definimos una ruta de cierre desde el diagnóstico, con tiempos estimados por etapa, para que sepas qué esperar en cada paso.",
  },
];

export function FaqSection() {
  const CONTACT_CONFIG = usePublicContact();
  const whatsappHref = `https://wa.me/${CONTACT_CONFIG.phoneRaw}?text=${encodeURIComponent(CONTACT_CONFIG.whatsAppTemplate)}`;

  return (
    <FaqSplit
      eyebrow="Dudas frecuentes"
      title="Antes de empezar."
      description="Resolvemos tus dudas sobre valuación, revisión documental y alcance antes de dar el primer paso."
      items={FAQS}
      actionHref={whatsappHref}
      actionLabel="Escribir por WhatsApp"
    />
  );
}
