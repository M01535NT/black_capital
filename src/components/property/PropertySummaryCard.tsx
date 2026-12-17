import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";
import { propertyContactHref } from "@/lib/property-contact";
import { formatPrice } from "@/lib/format";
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

/** Tarjeta-resumen sticky del detalle de propiedad: precio, CTAs unificados, datos clave y asesor. */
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
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-subtle">
      {/* Precio */}
      <div className="border-b border-border p-6">
        <p className="text-xs font-medium text-ink-tertiary">
          {businessType === "Renta" ? "Renta mensual" : "Precio"}
        </p>
        <p className="mt-1.5 text-[clamp(1.7rem,2.4vw,2.25rem)] font-semibold leading-none tracking-[-0.025em] tabular-nums text-primary">
          {formatPrice(price, currency)}
        </p>
        {pricePerM2 && (
          <p className="mt-2 text-xs tabular-nums text-ink-tertiary">{pricePerM2} por m²</p>
        )}
        {address && <p className="mt-3 text-sm text-ink-body">{address}</p>}
      </div>

      {/* CTAs unificados en un solo bloque */}
      <div className="space-y-2.5 border-b border-border p-6">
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
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface-elevated active:scale-[0.97]"
        >
          <MessageCircle className="size-4 text-primary" aria-hidden="true" />
          Consultar por WhatsApp
        </a>
        <Link
          href={propertyContactHref({ ...contact, objective: "solicitar-visita" })}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-[border-color,background-color,color,transform] duration-150 hover:border-border-strong hover:bg-surface hover:text-foreground active:scale-[0.97]"
        >
          Solicitar visita
        </Link>
      </div>

      {/* Datos clave */}
      {facts.length > 0 && (
        <dl className="border-b border-border px-6 py-2">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex items-baseline justify-between gap-4 border-b border-border py-3 last:border-b-0"
            >
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="text-sm font-medium tabular-nums text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Asesor */}
      {agent && (
        <div className="space-y-4 p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface font-medium text-primary">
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
              <p className="text-xs text-ink-tertiary">Tu asesor</p>
              <p className="truncate text-sm font-medium text-foreground">
                {agent.full_name}
              </p>
            </div>
          </div>

          {(agent.phone || agent.email) && (
            <div className="grid grid-cols-2 gap-2.5">
              {agent.phone && (
                <a
                  href={`tel:${agent.phone}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface-elevated active:scale-[0.97]"
                >
                  <Phone className="size-3.5 text-primary" aria-hidden="true" />
                  Llamar
                </a>
              )}
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 hover:border-border-hover hover:bg-surface-elevated active:scale-[0.97]"
                >
                  <Mail className="size-3.5 text-primary" aria-hidden="true" />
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
