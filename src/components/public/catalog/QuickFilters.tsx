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
      className="mb-5 flex flex-col gap-2.5 border-b border-border pb-4 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-5"
    >
      <div
        role="group"
        aria-label="Segmento"
        className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        <button
          type="button"
          onClick={() => onUpdate({ uso: null })}
          aria-pressed={!filters.uso}
          className={cn(pillBase, "shrink-0 whitespace-nowrap", !filters.uso ? pillActive : pillInactive)}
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
              className={cn(pillBase, "shrink-0 whitespace-nowrap", active ? pillActive : pillInactive)}
            >
              {value}
            </button>
          );
        })}
      </div>

      <div
        role="group"
        aria-label="Operación"
        className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        <button
          type="button"
          onClick={() => onUpdate({ tipo: null })}
          aria-pressed={!filters.tipo}
          className={cn(pillBase, "shrink-0 whitespace-nowrap", !filters.tipo ? pillActive : pillInactive)}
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
              className={cn(pillBase, "shrink-0 whitespace-nowrap", active ? pillActive : pillInactive)}
            >
              {value}
            </button>
          );
        })}
      </div>
    </div>
  );
}
