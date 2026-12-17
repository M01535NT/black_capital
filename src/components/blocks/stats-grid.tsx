import { cn } from "@/lib/utils";
import { MagicCard } from "@/components/magicui/magic-card";
import { NumberTicker } from "@/components/magicui/number-ticker";

export interface StatMetricItem {
  value: number | null;
  label: string;
}

interface StatsGridProps {
  items: StatMetricItem[];
  ariaLabel: string;
  className?: string;
}

/** Bloque de indicadores estilo Tailwind Plus con MagicCard y conteo animado NumberTicker. */
export function StatsGrid({ items, ariaLabel, className }: StatsGridProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn("grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4", className)}
    >
      {items.map((item, index) => (
        <MagicCard key={item.label} className="min-w-0">
          <div
            className="min-w-0 p-4 sm:p-5"
            data-method-counter
            data-value={item.value ?? "unknown"}
          >
            <span className="sr-only">
              {item.value === null ? "Dato no disponible" : item.value} {item.label}
            </span>
            <p
              aria-hidden="true"
              className="text-2xl font-bold leading-none tabular-nums text-[#F0B90B] sm:text-3xl"
            >
              {item.value === null ? (
                "—"
              ) : (
                <NumberTicker value={item.value} delay={index * 0.08} />
              )}
            </p>
            <p
              aria-hidden="true"
              className="mt-2 truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-[#848E9C]"
            >
              {item.label}
            </p>
          </div>
        </MagicCard>
      ))}
    </div>
  );
}
