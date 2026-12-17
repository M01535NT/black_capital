"use client";

import { useRef } from "react";
import { ArrowUpDown, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SORT_OPTIONS, type Filters } from "./constants";

export type View = "grid" | "list";

interface CatalogToolbarProps {
  filterButtonRef: React.Ref<HTMLButtonElement>;
  filters: Filters;
  resultCount: number;
  panelCount: number;
  view: View;
  onSearch: (value: string) => void;
  onSort: (value: string) => void;
  onOpenFilters: () => void;
  onView: (view: View) => void;
}

export function CatalogToolbar({
  filterButtonRef,
  filters,
  resultCount,
  panelCount,
  view,
  onSearch,
  onSort,
  onOpenFilters,
  onView,
}: CatalogToolbarProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-xl lg:top-[72px]">
      <div className="mx-auto flex max-w-[84rem] flex-col gap-3 px-6 py-3.5 sm:px-10 lg:flex-row lg:items-center lg:px-16">
        {/* Buscar */}
        <div className="relative flex-1">
          <label htmlFor="catalog-search" className="sr-only">
            Buscar propiedad
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-tertiary"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            ref={searchRef}
            type="text"
            placeholder="Buscar por título, tipo o ubicación..."
            value={filters.q}
            onChange={(e) => onSearch(e.target.value)}
            className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-10 text-sm text-foreground transition-[border-color,box-shadow] duration-150 ease-out placeholder:text-ink-tertiary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
          />
          {filters.q && (
            <button
              type="button"
              onClick={() => {
                onSearch("");
                searchRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink-tertiary transition-colors duration-150 hover:text-foreground"
              aria-label="Limpiar búsqueda"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Controles */}
        <div className="flex items-center gap-2 lg:justify-end">
          <span className="shrink-0 whitespace-nowrap px-1 text-xs font-medium text-muted-foreground">
            <span className="tabular-nums text-foreground">{resultCount}</span>
            <span className="hidden sm:inline">
              {" "}
              {resultCount === 1 ? "resultado" : "resultados"}
            </span>
          </span>

          {/* Orden */}
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <label htmlFor="catalog-sort" className="sr-only">
              Ordenar
            </label>
            <select
              id="catalog-sort"
              value={filters.orden}
              onChange={(e) => onSort(e.target.value)}
              className="h-11 w-full appearance-none rounded-full border border-border bg-card pl-4 pr-9 text-sm font-medium text-foreground transition-[border-color,box-shadow] duration-150 ease-out hover:border-border-strong focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none sm:w-auto"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-card text-foreground">
                  {opt.label}
                </option>
              ))}
            </select>
            <ArrowUpDown
              className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-ink-tertiary"
              aria-hidden="true"
            />
          </div>

          {/* Filtros */}
          <button
            type="button"
            ref={filterButtonRef}
            onClick={onOpenFilters}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.97]"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            <span>Filtros</span>
            {panelCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold leading-none text-on-primary">
                {panelCount}
              </span>
            )}
          </button>

          {/* Toggle vista */}
          <div className="hidden shrink-0 items-center overflow-hidden rounded-full border border-border bg-card p-0.5 sm:inline-flex">
            {(
              [
                { v: "grid" as const, Icon: LayoutGrid, label: "Cuadrícula" },
                { v: "list" as const, Icon: List, label: "Lista" },
              ]
            ).map(({ v, Icon, label }) => (
              <button
                key={v}
                type="button"
                onClick={() => onView(v)}
                aria-pressed={view === v}
                aria-label={`Vista ${label}`}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150 ease-out",
                  view === v
                    ? "bg-foreground text-on-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
