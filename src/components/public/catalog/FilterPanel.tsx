"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { USES, BUSINESS_TYPES } from "@/lib/property-constants";
import {
  CURRENCY_OPTIONS,
  STATUS_OPTIONS,
  pillBase,
  pillActive,
  pillInactive,
  hasAnyFilter,
  type Filters,
} from "./constants";

interface FilterPanelProps {
  filters: Filters;
  availableTypes: string[];
  resultCount: number;
  onUpdate: (patch: Partial<Filters>) => void;
  onClear: () => void;
  onClose: () => void;
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border py-5 first:border-t-0 first:pt-0">
      <p className="mb-3 text-xs font-medium text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}

/** Grupo de selección única con opción "todas". Toggle: reelegir el activo lo limpia. */
function PillGroup({
  options,
  value,
  onChange,
  allLabel,
  columns = 3,
}: {
  options: readonly { label: string; value: string }[];
  value: string | null;
  onChange: (next: string | null) => void;
  allLabel: string;
  columns?: number;
}) {
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      <button
        type="button"
        onClick={() => onChange(null)}
        aria-pressed={!value}
        className={cn(pillBase, "w-full px-3 text-xs", !value ? pillActive : pillInactive)}
      >
        {allLabel}
      </button>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(value === opt.value ? null : opt.value)}
          aria-pressed={value === opt.value}
          className={cn(pillBase, "w-full px-3 text-xs", value === opt.value ? pillActive : pillInactive)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

const numberInput =
  "h-11 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground transition-[border-color,box-shadow] duration-150 ease-out placeholder:text-ink-tertiary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none";

export function FilterPanel({
  filters,
  availableTypes,
  resultCount,
  onUpdate,
  onClear,
  onClose,
}: FilterPanelProps) {
  const toOpt = (v: string) => ({ label: v, value: v });

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <p className="text-sm font-medium text-foreground">Filtros</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar filtros"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors duration-150 ease-out hover:border-border-strong hover:bg-surface hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        <Section label="Operación">
          <PillGroup
            options={BUSINESS_TYPES.map(toOpt)}
            value={filters.tipo}
            onChange={(v) => onUpdate({ tipo: v })}
            allLabel="Todo"
          />
        </Section>

        <Section label="Uso">
          <PillGroup
            options={USES.map(toOpt)}
            value={filters.uso}
            onChange={(v) => onUpdate({ uso: v })}
            allLabel="Todos"
            columns={2}
          />
        </Section>

        {availableTypes.length > 0 && (
          <Section label="Tipo de inmueble">
            <PillGroup
              options={availableTypes.map(toOpt)}
              value={filters.propiedad}
              onChange={(v) => onUpdate({ propiedad: v })}
              allLabel="Todos"
              columns={2}
            />
          </Section>
        )}

        <Section label="Zona">
          <input
            type="text"
            aria-label="Zona"
            placeholder="Colonia o zona"
            value={filters.zona}
            onChange={(e) => onUpdate({ zona: e.target.value })}
            className={numberInput}
          />
        </Section>

        <Section label="Estatus">
          <PillGroup
            options={STATUS_OPTIONS.map((s) => ({ label: s.label, value: s.value }))}
            value={filters.estatus}
            onChange={(v) => onUpdate({ estatus: v })}
            allLabel="Todos"
            columns={2}
          />
        </Section>

        <Section label="Moneda">
          <PillGroup
            options={CURRENCY_OPTIONS.map(toOpt)}
            value={filters.moneda}
            onChange={(v) => onUpdate({ moneda: v })}
            allLabel="Ambas"
          />
        </Section>

        <Section label={filters.moneda ? `Precio en ${filters.moneda}` : "Precio"}>
          {!filters.moneda && (
            <p className="mb-3 text-xs text-muted-foreground">
              Si escribes un monto sin elegir divisa, se aplicará MXN por defecto.
            </p>
          )}
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min="0"
              inputMode="numeric"
              placeholder="Mínimo"
              aria-label="Precio mínimo"
              value={filters.precioMin}
              onChange={(e) =>
                onUpdate({
                  precioMin: e.target.value,
                  ...(e.target.value && !filters.moneda ? { moneda: "MXN" } : {}),
                })
              }
              className={numberInput}
            />
            <input
              type="number"
              min="0"
              inputMode="numeric"
              placeholder="Máximo"
              aria-label="Precio máximo"
              value={filters.precioMax}
              onChange={(e) =>
                onUpdate({
                  precioMax: e.target.value,
                  ...(e.target.value && !filters.moneda ? { moneda: "MXN" } : {}),
                })
              }
              className={numberInput}
            />
          </div>
        </Section>

        <Section label="Superficie">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="m² mínimo"
            aria-label="Metros cuadrados mínimos"
            value={filters.m2Min}
            onChange={(e) => onUpdate({ m2Min: e.target.value })}
            className={numberInput}
          />
        </Section>
      </div>

      <div className="flex items-center gap-3 border-t border-border p-4">
        {hasAnyFilter(filters) && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors duration-150 ease-out hover:bg-surface hover:text-foreground"
          >
            Limpiar
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="ml-auto inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
        >
          Ver {resultCount} {resultCount === 1 ? "propiedad" : "propiedades"}
        </button>
      </div>
    </div>
  );
}
