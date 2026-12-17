import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";

export interface FeatureGridItem {
  step: string;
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

/** Bloque de pilares/pasos estilo Tailwind Plus con MagicCard reactiva y entrada escalonada BlurFade. */
export function FeatureGrid({
  items,
  columns = 3,
  headingAs = "h3",
  ordered = false,
  className,
}: FeatureGridProps) {
  const Heading = headingAs;
  const gridClass = cn(
    "grid gap-4 sm:gap-5",
    columns === 2 ? "sm:grid-cols-2" : "md:grid-cols-3",
    className,
  );

  const renderCard = (item: FeatureGridItem, index: number) => (
    <BlurFade delay={index * 0.07} className="h-full">
      <MagicCard className="h-full">
        <div className="flex h-full flex-col p-5 sm:p-6">
          <span className="text-xs font-bold tabular-nums text-[#F0B90B]">{item.step}</span>
          <Heading className="mt-2.5 text-lg font-semibold text-[#EAECEF]">
            {item.title}
          </Heading>
          <p className="mt-2 text-sm leading-relaxed text-[#848E9C]">{item.description}</p>
        </div>
      </MagicCard>
    </BlurFade>
  );

  if (ordered) {
    return (
      <ol className={gridClass}>
        {items.map((item, index) => (
          <li key={item.step} className="min-w-0">
            {renderCard(item, index)}
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div className={gridClass}>
      {items.map((item, index) => (
        <article key={item.step} className="min-w-0">
          {renderCard(item, index)}
        </article>
      ))}
    </div>
  );
}
