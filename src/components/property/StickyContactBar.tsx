"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { propertyContactHref } from "@/lib/property-contact";

interface StickyContactBarProps {
  propertyId: string;
  propertyTitle: string;
  brand?: string;
  priceLabel?: string;
  metaLabel?: string;
}

/** Barra móvil de contacto inmediato, con margen para safe area. */
export function StickyContactBar({
  propertyId,
  propertyTitle,
  brand,
  priceLabel,
  metaLabel,
}: StickyContactBarProps) {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (footerVisible) return null;

  return (
    <section
      aria-label="Contacto de la propiedad"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto flex max-w-[84rem] items-center justify-between gap-3 px-4 py-2.5 sm:px-10 sm:py-3">
        <div className="min-w-0">
          {priceLabel && (
            <p className="truncate text-lg font-semibold leading-tight tabular-nums text-primary sm:text-xl">
              {priceLabel}
            </p>
          )}
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {propertyTitle}
            {metaLabel ? ` · ${metaLabel}` : ""}
          </p>
        </div>
        <Link
          href={propertyContactHref({ propertyId, propertyTitle, brand })}
          aria-label="Consultar esta propiedad"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97] sm:px-6"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Consultar
        </Link>
      </div>
    </section>
  );
}
