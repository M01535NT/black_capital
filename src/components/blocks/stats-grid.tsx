import { cn } from "@/lib/utils";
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

/** Franja abierta de indicadores con escala generosa, sin cajitas ni etiquetas en mayúsculas. */
export function StatsGrid({ items, ariaLabel, className }: StatsGridProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[#2B3139] pt-8 sm:grid-cols-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <div
          key={item.label}
          className="min-w-0"
          data-method-counter
          data-value={item.value ?? "unknown"}
        >
          <span className="sr-only">
            {item.value === null ? "Dato no disponible" : item.value} {item.label}
          </span>
          <p
            aria-hidden="true"
            className="text-4xl font-semibold leading-none tracking-tight tabular-nums text-[#EAECEF] sm:text-5xl"
          >
            {item.value === null ? (
              "-"
            ) : (
              <NumberTicker value={item.value} delay={index * 0.08} />
            )}
          </p>
          <p aria-hidden="true" className="mt-2.5 text-sm text-[#848E9C]">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
