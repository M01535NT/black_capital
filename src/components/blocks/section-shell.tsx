import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

interface SectionShellProps {
  id?: string;
  dataSection?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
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

/** Contenedor de sección con ritmo editorial amplio y sin cejas repetitivas. */
export function SectionShell({
  id,
  dataSection,
  ariaLabel,
  ariaLabelledBy,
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
        spacing === "default" ? "py-20 lg:py-28" : "py-14 lg:py-20",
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
        {(title || description || action) && (
          <BlurFade
            className={cn(
              "mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
              headerClassName,
            )}
          >
            <div className="max-w-2xl">
              {title && (
                <h2 id={titleId} className="text-display-2 text-balance mb-0 text-[#EAECEF]">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#848E9C]">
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
