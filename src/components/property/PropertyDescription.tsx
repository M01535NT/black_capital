"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bloque de descripción con toggle leer más/menos. */
export function PropertyDescription({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = description.length > 400;
  const displayText = isLong && !expanded ? description.slice(0, 400) + "..." : description;

  return (
    <section className="space-y-4">
      <div className="max-w-prose whitespace-pre-wrap text-body text-ink-body">
        {displayText}
      </div>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-[border-color,background-color,color] duration-150 hover:border-border-strong hover:bg-surface hover:text-primary"
        >
          <span>{expanded ? "Leer menos" : "Leer más"}</span>
          <ChevronDown
            className={cn("size-4 transition-transform duration-200", expanded && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      )}
    </section>
  );
}
