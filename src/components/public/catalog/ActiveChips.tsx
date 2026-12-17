"use client";

import { X } from "lucide-react";
import type { ActiveChip, Filters } from "./constants";

interface ActiveChipsProps {
  chips: ActiveChip[];
  onRemove: (key: keyof Filters) => void;
  onClearAll: () => void;
}

export function ActiveChips({ chips, onRemove, onClearAll }: ActiveChipsProps) {
  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onRemove(chip.key)}
          className="group inline-flex min-h-9 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 py-1.5 pl-3.5 pr-2.5 text-xs font-medium text-foreground transition-[border-color,background-color,transform] duration-150 ease-out hover:border-primary/60 hover:bg-primary/15 active:scale-[0.97]"
          aria-label={`Quitar filtro ${chip.label}`}
        >
          <span>{chip.label}</span>
          <X className="size-3.5 text-primary transition-transform duration-150 group-hover:rotate-90" />
        </button>
      ))}
      {chips.length > 1 && (
        <button
          type="button"
          onClick={onClearAll}
          className="ml-1 inline-flex min-h-9 items-center rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-out hover:bg-surface hover:text-foreground"
        >
          Limpiar todo
        </button>
      )}
    </div>
  );
}
