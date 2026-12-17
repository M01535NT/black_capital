import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { propertyContactHref } from "@/lib/property-contact";
import { formatPrice } from "@/lib/format";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

interface Fact {
  label: string;
  value: string;
}

interface SummaryAgent {
  full_name: string;
  photo_url: string | null;
  license_number: string | null;
  phone: string | null;
  email: string | null;
}

interface PropertySummaryCardProps {
  price: number;
  currency: string;
  businessType: string;
  pricePerM2?: string | null;
  facts: Fact[];
  agent?: SummaryAgent | null;
  whatsappFallback: string;
  propertyTitle: string;
  propertyId: string;
  address?: string | null;
  brand?: string;
}

function waHref(phoneRaw: string, title: string) {
  const cleaned = phoneRaw.replace(/\D/g, "");
  const formatted = cleaned.length === 10 ? `52${cleaned}` : cleaned;
  return `https://wa.me/${formatted}?text=${encodeURIComponent(`Hola, me interesa esta propiedad: ${title}`)}`;
}

/**
 * Tarjeta-resumen sticky del detalle de propiedad: precio, CTAs unificados con
 * ShimmerButton y BorderBeam, datos clave y asesor asignado.
 */
export function PropertySummaryCard({
  price,
  currency,
  businessType,
  pricePerM2,
  facts,
  agent,
  whatsappFallback,
  propertyTitle,
  propertyId,
  address,
  brand,
}: PropertySummaryCardProps) {
  const whatsappPhone = agent?.phone || whatsappFallback;
  const contact = { propertyId, propertyTitle, brand };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#212121] bg-[#111111]">
      <BorderBeam size={120} duration={10} borderWidth={1.5} />

      {/* Precio */}
      <div className="relative z-10 border-b border-[#212121] p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#757575]">
          {businessType === "Renta" ? "Renta mensual" : "Precio"}
        </p>
        <p className="mt-1.5 font-display text-[clamp(1.7rem,2.4vw,2.25rem)] font-medium leading-none tracking-[-0.025em] tabular-nums gold-ink">
          {formatPrice(price, currency)}
        </p>
        {pricePerM2 && (
          <p className="mt-2 font-mono text-xs text-[#757575]">{pricePerM2} por m²</p>
        )}
        {address && <p className="mt-3 property-metadata-type text-[#E5E5E5]">{address}</p>}
      </div>

      {/* CTAs unificados en un solo bloque */}
      <div className="relative z-10 space-y-2.5 border-b border-[#212121] p-6">
        <ShimmerButton
          href={propertyContactHref(contact)}
          variant="gold"
          className="min-h-12 w-full px-4"
        >
          Consultar esta propiedad
          <ArrowRight className="size-4" aria-hidden="true" />
        </ShimmerButton>
        <a
          href={waHref(whatsappPhone, propertyTitle)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#2A2A2A] bg-[#181818] px-4 property-tag-type text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] hover:bg-[#212121] hover:text-white"
        >
          <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
          Consultar por WhatsApp
        </a>
        <Link
          href={propertyContactHref({ ...contact, objective: "solicitar-visita" })}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#212121] px-4 property-tag-type text-[#9E9E9E] transition-colors duration-200 ease-out hover:border-[#2A2A2A] hover:bg-[#181818] hover:text-white active:scale-[0.98]"
        >
          Solicitar visita
        </Link>
      </div>

      {/* Datos clave */}
      {facts.length > 0 && (
        <dl className="relative z-10 border-b border-[#212121] px-6 py-2">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-4 border-b border-[#212121] py-3 last:border-b-0"
            >
              <dt className="property-metadata-type text-[#9E9E9E]">{f.label}</dt>
              <dd className="font-display text-body-sm font-medium text-[#F5F5F5]">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Asesor */}
      {agent && (
        <div className="relative z-10 space-y-4 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#212121] bg-[#181818] font-medium text-[#F0B90B]">
              {agent.photo_url ? (
                <Image
                  src={agent.photo_url}
                  alt={agent.full_name}
                  width={48}
                  height={48}
                  className="size-full object-cover"
                />
              ) : (
                <span className="text-lg">{agent.full_name.charAt(0).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#757575]">Tu asesor</p>
              <p className="truncate font-display text-body-sm font-medium text-[#F5F5F5]">
                {agent.full_name}
              </p>
            </div>
          </div>

          {(agent.phone || agent.email) && (
            <div className="grid grid-cols-2 gap-2.5">
              {agent.phone && (
                <a
                  href={`tel:${agent.phone}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#2A2A2A] bg-[#181818] property-tag-type text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] hover:bg-[#212121] hover:text-white"
                >
                  <Phone className="size-3.5 text-[#F0B90B]" aria-hidden="true" />
                  Llamar
                </a>
              )}
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#2A2A2A] bg-[#181818] property-tag-type text-[#F5F5F5] transition-colors hover:border-[#3A3A3A] hover:bg-[#212121] hover:text-white"
                >
                  <Mail className="size-3.5 text-[#F0B90B]" aria-hidden="true" />
                  Email
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
