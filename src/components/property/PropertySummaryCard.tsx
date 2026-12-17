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
    <div className="relative overflow-hidden rounded-xl border border-[#2B3139] bg-[#1E2329]">
      <BorderBeam size={120} duration={10} borderWidth={1.5} />

      {/* Precio */}
      <div className="relative z-10 border-b border-[#2B3139] p-6">
        <p className="property-tag-type text-[#848E9C]">
          {businessType === "Renta" ? "Renta mensual" : "Precio"}
        </p>
        <p className="mt-1.5 font-display text-[clamp(1.7rem,2.4vw,2.25rem)] font-bold leading-none tabular-nums gold-ink">
          {formatPrice(price, currency)}
        </p>
        {pricePerM2 && (
          <p className="mt-2 property-metadata-type text-[#848E9C]">{pricePerM2} por m²</p>
        )}
        {address && <p className="mt-3 property-metadata-type text-[#EAECEF]/80">{address}</p>}
      </div>

      {/* CTAs unificados en un solo bloque */}
      <div className="relative z-10 space-y-2.5 border-b border-[#2B3139] p-6">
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
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#2B3139] bg-[#0B0E11] px-4 property-tag-type text-[#EAECEF] transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
        >
          <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
          Consultar por WhatsApp
        </a>
        <Link
          href={propertyContactHref({ ...contact, objective: "solicitar-visita" })}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#2B3139] px-4 property-tag-type text-white/85 transition-colors duration-200 ease-out hover:border-[#F0B90B] hover:text-[#F0B90B] active:scale-[0.98]"
        >
          Solicitar visita
        </Link>
      </div>

      {/* Datos clave */}
      {facts.length > 0 && (
        <dl className="relative z-10 border-b border-[#2B3139] px-6 py-2">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-4 border-b border-[#2B3139] py-3 last:border-b-0"
            >
              <dt className="property-metadata-type text-[#848E9C]">{f.label}</dt>
              <dd className="font-display text-body-sm font-semibold text-[#EAECEF]">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Asesor */}
      {agent && (
        <div className="relative z-10 space-y-4 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#2B3139] bg-[#0B0E11] font-semibold text-[#F0B90B]">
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
              <p className="property-tag-type text-[#848E9C]">Tu asesor</p>
              <p className="truncate font-display text-body-sm font-bold text-[#EAECEF]">
                {agent.full_name}
              </p>
            </div>
          </div>

          {(agent.phone || agent.email) && (
            <div className="grid grid-cols-2 gap-2.5">
              {agent.phone && (
                <a
                  href={`tel:${agent.phone}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#2B3139] bg-[#0B0E11] property-tag-type text-white/85 transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
                >
                  <Phone className="size-3.5 text-[#F0B90B]" aria-hidden="true" />
                  Llamar
                </a>
              )}
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#2B3139] bg-[#0B0E11] property-tag-type text-white/85 transition-colors hover:border-[#F0B90B] hover:text-[#F0B90B]"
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
