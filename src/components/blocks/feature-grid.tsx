import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

export interface FeatureGridItem {
  step?: string;
  title: string;
  description: string;
}

interface FeatureGridProps {
  items: FeatureGridItem[];
  columns?: 2 | 3;
  headingAs?: "h2" | "h3";
  ordered?: boolean;
  className?: string;
}

/** Columnas editoriales abiertas separadas por línea superior, sin cajitas repetitivas. */
export function FeatureGrid({
  items,
  columns = 3,
  headingAs = "h3",
  ordered = false,
  className,
}: FeatureGridProps) {
  const Heading = headingAs;
  const gridClass = cn(
    "grid gap-8 lg:gap-12",
    columns === 2 ? "sm:grid-cols-2" : "md:grid-cols-3",
    className,
  );

  const renderItem = (item: FeatureGridItem, index: number) => (
    <BlurFade delay={index * 0.06} className="border-t border-[#212121] pt-6">
      <div className="flex items-baseline gap-3">
        {ordered && item.step && (
          <span className="font-mono text-xs font-medium tabular-nums text-[#F0B90B]">
            {item.step}
          </span>
        )}
        <Heading className="text-lg font-medium tracking-[-0.015em] text-[#F5F5F5]">
          {item.title}
        </Heading>
      </div>
      <p className="mt-2.5 max-w-sm text-[15px] leading-relaxed text-[#9E9E9E]">
        {item.description}
      </p>
    </BlurFade>
  );

  if (ordered) {
    return (
      <ol className={gridClass}>
        {items.map((item, index) => (
          <li key={item.title} className="min-w-0">
            {renderItem(item, index)}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className={gridClass}>
      {items.map((item, index) => (
        <article key={item.title} className="min-w-0">
          {renderItem(item, index)}
        </article>
      ))}
    </div>
  );
}
