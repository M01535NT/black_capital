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
              className={cn(
                "text-4xl font-normal leading-none tracking-[-0.03em] tabular-nums sm:text-5xl lg:text-[3.5rem]",
                item.value === null ? "text-ink-tertiary" : "text-foreground",
              )}
            >
              {item.value === null ? (
                "-"
              ) : (
                <NumberTicker value={item.value} delay={index * 0.06} />
              )}
            </p>
            <p aria-hidden="true" className="mt-3 text-body-sm text-muted-foreground">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
