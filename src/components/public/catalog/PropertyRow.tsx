"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Maximize2, MapPin } from "lucide-react";
import { formatShortPrice, formatArea } from "@/lib/format";
import { cn } from "@/lib/utils";
import { getPropertyPlaceholderImage } from "@/lib/property-placeholder-image";
import type { PropertyCardData } from "@/components/property/PropertyCard";
import { FavoriteButton } from "@/components/property/favorite-button";
import { ShareButton } from "@/components/property/ShareButton";
import { STATUS_OPTIONS } from "./constants";

export function PropertyRow({ property }: { property: PropertyCardData }) {
  const href = property.isPlaceholder
    ? `/contacto?interes=${encodeURIComponent(property.property_use.toLowerCase())}`
    : `/inventario/${property.slug || property.id}`;

  const isAvailable = (property.status || "Available") === "Available";
  const statusLabel =
    STATUS_OPTIONS.find((s) => s.value === property.status)?.label || "Disponible";
  const typeUse = property.property_type
    ? `${property.property_type} · ${property.property_use}`
    : property.property_use;

  const hasCover = Boolean(property.cover_image);
  const fallback = getPropertyPlaceholderImage(property.property_use);
  const imageSrc = property.cover_image || fallback.src;
  const imageAlt = hasCover ? `Fotografía de ${property.title}` : fallback.alt;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color] duration-200 ease-out hover:border-border-strong sm:flex-row">
      <Link
        href={href}
        aria-label={`Ver detalles de ${property.title}`}
        className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-background sm:aspect-auto sm:w-56 lg:w-72"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 18rem"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/60 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-border-strong bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md">
          {property.business_type}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-ink-tertiary">{typeUse}</span>
            <span className={cn("text-xs font-medium", isAvailable ? "text-primary" : "text-ink-tertiary")}>
              {statusLabel}
            </span>
          </div>
          <Link href={href} className="mt-1.5 block">
            <h3 className="line-clamp-1 text-display-3 text-foreground transition-colors duration-150 ease-out group-hover:text-primary">
              {property.title}
            </h3>
          </Link>
          {property.address && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">{property.address}</span>
            </p>
          )}
          {(property.m2_terrain || property.m2_construction) && (
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs tabular-nums text-muted-foreground">
              {property.m2_terrain ? (
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {formatArea(property.m2_terrain, "T")}
                </span>
              ) : null}
              {property.m2_construction ? (
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {formatArea(property.m2_construction, "C")}
                </span>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-border pt-4 sm:items-end sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 sm:text-right">
          <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
            <p className="property-price-type text-primary">
              {property.isPlaceholder
                ? "Precio bajo consulta"
                : formatShortPrice(property.price, property.currency, property.business_type)}
            </p>
            <div className="flex items-center gap-1.5">
              <FavoriteButton propertyId={property.id} title={property.title} href={href} />
              <ShareButton title={property.title} href={href} />
            </div>
          </div>
          <Link
            href={href}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
          >
            {property.isPlaceholder ? "Solicitar" : "Ver propiedad"}
            <ArrowRight
              className="h-4 w-4 text-primary transition-transform duration-150 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
