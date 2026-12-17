"use client";

import { ReactNode, cloneElement, isValidElement } from "react";

/**
 * Tooltip visual del panel admin. El texto visible es decorativo (`aria-hidden`);
 * el nombre accesible se aporta inyectando `aria-label` en el hijo (típicamente un
 * botón de solo-icono) cuando no trae uno propio. Un tooltip CSS no se asocia al
 * trigger por ARIA, así que sin esto el botón quedaría sin nombre para lectores
 * de pantalla.
 */
export function AdminTooltip({ label, children }: { label: string; children: ReactNode }) {
  const child = isValidElement<{ "aria-label"?: string }>(children)
    ? cloneElement(children, { "aria-label": children.props["aria-label"] ?? label })
    : children;

  return (
    <span className="group relative inline-flex">
      {child}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border-strong bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-foreground opacity-0 shadow-xl transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
