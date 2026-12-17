"use client";

import { cn } from "@/lib/utils";
import { USES, BUSINESS_TYPES } from "@/lib/property-constants";
import { pillActive, pillBase, pillInactive, type Filters } from "./constants";

export function QuickFilters({
  filters,
  onUpdate,
}: {
  filters: Filters;
  onUpdate: (patch: Partial<Filters>) => void;
}) {
  return (
    <div
      aria-label="Filtros rápidos"
      className="mb-6 flex flex-col gap-3 border-b border-[#212121] pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
    >
      <div role="group" aria-label="Segmento" className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onUpdate({ uso: null })}
          aria-pressed={!filters.uso}
          className={cn(pillBase, !filters.uso ? pillActive : pillInactive)}
        >
          Todos
        </button>
        {USES.map((value) => {
          const active = filters.uso === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => onUpdate({ uso: active ? null : value })}
              aria-pressed={active}
              className={cn(pillBase, active ? pillActive : pillInactive)}
            >
              {value}
            </button>
          );
        })}
      </div>

      <div role="group" aria-label="Operación" className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onUpdate({ tipo: null })}
          aria-pressed={!filters.tipo}
          className={cn(pillBase, !filters.tipo ? pillActive : pillInactive)}
        >
          Todas
        </button>
        {BUSINESS_TYPES.map((value) => {
          const active = filters.tipo === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => onUpdate({ tipo: active ? null : value })}
              aria-pressed={active}
              className={cn(pillBase, active ? pillActive : pillInactive)}
            >
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
}
