import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";

interface SectionShellProps {
  id?: string;
  dataSection?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  eyebrow?: string;
  title?: ReactNode;
  titleId?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  headerClassName?: string;
  borderTop?: boolean;
  spacing?: "default" | "compact";
  wide?: boolean;
}

/** Bloque estructural estilo Tailwind Plus: contenedor uniforme, encabezado editorial y entrada BlurFade. */
export function SectionShell({
  id,
  dataSection,
  ariaLabel,
  ariaLabelledBy,
  eyebrow,
  title,
  titleId,
  description,
  action,
  children,
  className,
  containerClassName,
  headerClassName,
  borderTop = true,
  spacing = "default",
  wide = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-section={dataSection}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? titleId}
      className={cn(
        "relative scroll-mt-24 bg-[#0B0E11]",
        borderTop && "border-t border-[#2B3139]",
        spacing === "default" ? "py-16 lg:py-24" : "py-12 lg:py-16",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto px-6 sm:px-10 lg:px-16",
          wide ? "max-w-[100rem]" : "max-w-[90rem]",
          containerClassName,
        )}
      >
        {(eyebrow || title || description || action) && (
          <BlurFade
            className={cn(
              "mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
              headerClassName,
            )}
          >
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
                  <AnimatedShinyText>{eyebrow}</AnimatedShinyText>
                </p>
              )}
              {title && (
                <h2 id={titleId} className="text-display-2 mb-0 text-[#EAECEF]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-3 text-sm leading-relaxed text-[#848E9C] sm:text-base">
                  {description}
                </p>
              )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </BlurFade>
        )}
        {children}
      </div>
    </section>
  );
}
