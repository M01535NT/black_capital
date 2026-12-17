"use client";

import { FileDown } from "lucide-react";
import { formatPrice, formatArea } from "@/lib/format";

export interface TechnicalSheetData {
  title: string;
  reference: string;
  businessType: string;
  propertyUse: string;
  propertyType?: string | null;
  status: string;
  statusLabel: string;
  price: number;
  currency: string;
  address?: string | null;
  m2Terrain?: number | null;
  m2Construction?: number | null;
  createdAt?: string | null;
  customAttributes: Record<string, string>;
}

function pricePerM2(d: TechnicalSheetData): string | null {
  if (!d.m2Construction || d.m2Construction <= 0) return null;
  const v = d.price / d.m2Construction;
  return `${new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: d.currency === "USD" ? "USD" : "MXN",
    maximumFractionDigits: 0,
  }).format(v)} / m²`;
}

function publishedLabel(d: TechnicalSheetData): string | null {
  if (!d.createdAt) return null;
  const date = new Date(d.createdAt);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("es-MX", { year: "numeric", month: "long" });
}

function buildRows(d: TechnicalSheetData, includeConditions = true): [string, string][] {
  const perM2 = pricePerM2(d);
  const published = publishedLabel(d);
  return [
    ...(includeConditions ? [["Modalidad", d.businessType] as [string, string]] : []),
    ["Uso", d.propertyUse],
    ...(d.propertyType ? ([["Tipo", d.propertyType]] as [string, string][]) : []),
    ...(includeConditions
      ? ([
          ["Estatus", d.statusLabel],
          ["Precio", formatPrice(d.price, d.currency)],
        ] as [string, string][])
      : []),
    ...(includeConditions && perM2
      ? ([["Precio por m² construido", perM2]] as [string, string][])
      : []),
    ...(includeConditions
      ? ([["Moneda", d.currency === "USD" ? "Dólares (USD)" : "Pesos (MXN)"]] as [string, string][])
      : []),
    ...(d.m2Terrain ? ([["Terreno", formatArea(d.m2Terrain, "")]] as [string, string][]) : []),
    ...(d.m2Construction
      ? ([["Construcción", formatArea(d.m2Construction, "")]] as [string, string][])
      : []),
    ...(d.address ? ([["Zona", d.address]] as [string, string][]) : []),
    ...Object.entries(d.customAttributes),
    ...(published ? ([["Publicada", published]] as [string, string][]) : []),
    ["Referencia", d.reference],
  ];
}

/** Ventana imprimible con la ficha; el usuario la guarda como PDF desde el diálogo del navegador. */
function printSheet(d: TechnicalSheetData) {
  const rows = buildRows(d)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:9px 14px;border-bottom:1px solid #E5E5E5;color:#525252;font-size:12px">${k}</td><td style="padding:9px 14px;border-bottom:1px solid #E5E5E5;font-weight:600;font-size:13px;text-align:right;color:#090909">${v}</td></tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Ficha técnica - ${d.title}</title>
<style>body{font-family:'IBM Plex Sans',system-ui,sans-serif;color:#141414;margin:0;padding:36px 42px}@media print{body{padding:12px 6px}}</style></head><body>
<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #F0B90B;padding-bottom:14px;margin-bottom:22px">
  <div><div style="font-weight:700;font-size:19px;letter-spacing:.02em">BLACK CAPITAL</div><div style="font-size:11px;letter-spacing:.12em;color:#525252">INMOBILIARIA · TIJUANA B.C.</div></div>
  <div style="text-align:right"><div style="font-size:11px;letter-spacing:.08em;color:#525252;text-transform:uppercase">Ficha técnica</div><div style="font-size:11px;color:#525252;margin-top:3px">${new Date().toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}</div></div>
</div>
<h1 style="font-size:24px;font-weight:600;margin:0 0 6px;letter-spacing:-.02em">${d.title}</h1>
<div style="font-size:13px;color:#525252;margin-bottom:18px">${d.address ?? "Tijuana, Baja California"} · Ref. ${d.reference}</div>
<div style="background:#F5F5F5;border:1px solid #E5E5E5;padding:14px 18px;display:flex;justify-content:space-between;align-items:baseline;margin-bottom:22px">
  <span style="font-size:12px;color:#525252">Precio de ${d.businessType.toLowerCase()}</span>
  <span style="font-size:22px;font-weight:600;color:#090909">${formatPrice(d.price, d.currency)}</span>
</div>
<table style="width:100%;border-collapse:collapse;border:1px solid #E5E5E5">${rows}</table>
<div style="margin-top:26px;font-size:11px;color:#525252;line-height:1.6">Información sujeta a disponibilidad y confirmación. Black Capital opera como intermediario inmobiliario.<br>Tijuana, Baja California · blackmx.vercel.app</div>
<script>window.onload=function(){window.print()}</script>
</body></html>`;

  const win = window.open("", "_blank", "width=860,height=1000");
  if (!win) return;
  win.document.write(html);
  win.document.close();
}

export function FichaPdfButton({ data }: { data: TechnicalSheetData }) {
  return (
    <button
      type="button"
      onClick={() => printSheet(data)}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-card px-4 text-sm font-medium text-foreground transition-[border-color,background-color,color,transform] duration-150 hover:border-primary/60 hover:bg-surface hover:text-primary active:scale-[0.97]"
    >
      <FileDown className="size-4 text-primary" aria-hidden="true" />
      Descargar ficha
    </button>
  );
}

/** Ficha técnica editorial con resumen superior y tabla de especificaciones en 2 columnas. */
export function TechnicalSheet({ data }: { data: TechnicalSheetData }) {
  const rows = buildRows(data, false);
  const stats: { label: string; value: string }[] = [
    ...(data.m2Terrain ? [{ label: "Terreno", value: formatArea(data.m2Terrain, "") }] : []),
    ...(data.m2Construction ? [{ label: "Construcción", value: formatArea(data.m2Construction, "") }] : []),
    { label: "Referencia", value: data.reference },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-px overflow-hidden rounded-2xl border border-border bg-border">
        {stats.map((s) => (
          <div
            key={s.label}
            className="min-w-[140px] flex-1 bg-card px-5 py-4"
          >
            <p className="text-lg font-medium leading-tight tabular-nums text-foreground sm:text-xl">
              {s.value}
            </p>
            <p className="mt-1 text-xs text-ink-tertiary">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-x-12 sm:grid-cols-2">
        {rows.map(([k, v]) => (
          <div
            key={k}
            className="flex items-baseline justify-between gap-6 border-t border-border py-3"
          >
            <span className="text-sm text-muted-foreground">{k}</span>
            <span className="text-right text-sm font-medium text-foreground">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
