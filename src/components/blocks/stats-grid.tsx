import { cn } from "@/lib/utils";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { ScrollProgressRail } from "@/components/visual/ScrollProgressRail";

export interface StatMetricItem {
  value: number | null;
  label: string;
}

interface StatsGridProps {
  items: StatMetricItem[];
  ariaLabel: string;
  className?: string;
}

/** Franja abierta de indicadores con escala generosa, conteo NumberTicker y riel GSAP. */
export function StatsGrid({ items, ariaLabel, className }: StatsGridProps) {
  return (
    <div className={cn("space-y-8", className)}>
      <ScrollProgressRail orientation="horizontal" />
      <div
        role="region"
        aria-label={ariaLabel}
        className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4"
      >
        {items.map((item, index) => (
          <div
            key={item.label}
            className="min-w-0"
            data-method-counter=""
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
    </div>
  );
}
