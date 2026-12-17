"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { formatShortPrice, formatArea } from "@/lib/format";
import { getPropertyPlaceholderImage } from "@/lib/property-placeholder-image";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { ShareButton } from "./ShareButton";
import { FavoriteButton } from "./favorite-button";

export interface PropertyCardData {
  id: string;
  slug: string | null;
  title: string;
  property_use: string;
  property_type?: string | null;
  business_type: string;
  m2_terrain: number | null;
  m2_construction: number | null;
  price: number;
  currency: string;
  cover_image: string | null;
  status?: string;
  customAttributes?: string[] | null;
  address?: string | null;
  created_at?: string | null;
  is_featured?: boolean | null;
  isPlaceholder?: boolean;
}

type Variant = "default" | "featured" | "similar";

interface PropertyCardProps {
  property: PropertyCardData;
  variant?: Variant;
  index?: number;
  disableMotion?: boolean;
  priority?: boolean;
}

const SIZES: Record<Variant, string> = {
  default: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  featured:
    "(max-width: 767px) calc(100vw - 48px), (max-width: 1279px) calc((100vw - 104px) / 2), 450px",
  similar: "(max-width: 640px) 100vw, 33vw",
};

const STATUS_LABELS: Record<string, string> = {
  Available: "Disponible",
  Under_Offer: "Bajo oferta",
  Sold: "Vendido",
  Rented: "Rentado",
};

export function PropertyCard({
  property,
  variant = "default",
  index = 0,
  disableMotion = false,
  priority = false,
}: PropertyCardProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const href = property.isPlaceholder
    ? `/contacto?interes=${encodeURIComponent(property.property_use.toLowerCase())}`
    : `/inventario/${property.slug || property.id}`;
  const isAvailable = (property.status || "Available") === "Available";
  const statusLabel = STATUS_LABELS[property.status || ""] || property.status || "Disponible";
  const typeUse = property.property_type
    ? `${property.property_type} · ${property.property_use}`
    : property.property_use;

  const hasCoverImage = Boolean(property.cover_image);
  const fallbackImage = getPropertyPlaceholderImage(property.property_use);
  const imageSrc = property.cover_image || fallbackImage.src;
  const imageAlt = hasCoverImage ? `Fotografía de ${property.title}` : fallbackImage.alt;

  const card = (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color] duration-200 hover:border-border-strong">
      <Link
        href={href}
        aria-label={`Ver detalles de ${property.title}`}
        className="relative block aspect-[16/10] overflow-hidden bg-background"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes={SIZES[variant]}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/60 to-transparent"
        />
        <div className="absolute left-3.5 top-3.5 flex max-w-[calc(100%-7.5rem)] flex-wrap gap-1.5">
          <span className="rounded-full border border-border-strong bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md">
            {property.business_type}
          </span>
          {!isAvailable && (
            <span className="rounded-full border border-border-strong bg-background/85 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-md">
              {statusLabel}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-3">
          <p className="property-price-type text-primary">
            {property.isPlaceholder
              ? "Precio bajo consulta"
              : formatShortPrice(property.price, property.currency, property.business_type)}
          </p>
          <span className="text-xs font-medium text-ink-tertiary">{typeUse}</span>
        </div>

        <Link href={href} className="mt-2.5 block">
          <h3 className="line-clamp-2 text-lg font-medium leading-snug tracking-[-0.015em] text-foreground transition-colors duration-150 group-hover:text-primary">
            {property.title}
          </h3>
        </Link>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {property.address && <span>{property.address}</span>}
          {(property.m2_terrain || property.m2_construction) && (
            <span className="tabular-nums text-ink-tertiary">
              {property.m2_construction
                ? formatArea(property.m2_construction, "C")
                : formatArea(property.m2_terrain!, "T")}
            </span>
          )}
          {property.isPlaceholder && (
            <span className="text-ink-tertiary">Referencia</span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <Link
            href={href}
            className="inline-flex min-h-11 w-full items-center justify-between gap-2 border-t border-border pt-3 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <span>{property.isPlaceholder ? "Consultar opciones" : "Ver propiedad"}</span>
            <ArrowUpRight
              className="h-4 w-4 text-primary transition-transform duration-180 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
        <FavoriteButton
          propertyId={property.id}
          title={property.title}
          href={href}
          variant="icon"
          className="h-11 w-11 border-border-strong bg-background/85 backdrop-blur-md"
        />
        <ShareButton
          href={href}
          title={property.title}
          description={property.address || undefined}
          variant="icon"
          className="h-11 w-11 border-border-strong bg-background/85 text-foreground backdrop-blur-md hover:bg-surface"
        />
      </div>
    </article>
  );

  if (disableMotion || shouldReduceMotion) return card;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
    >
      {card}
    </motion.div>
  );
}
