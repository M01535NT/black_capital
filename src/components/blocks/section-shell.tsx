import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

interface SectionShellProps {
  id?: string;
  dataSection?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  titleId?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  headerClassName?: string;
  borderTop?: boolean;
  surface?: "base" | "band";
  spacing?: "default" | "compact";
  wide?: boolean;
}

/** Contenedor de sección con ritmo editorial amplio, superficies Polar Orbit y soporte de titular bitono. */
export function SectionShell({
  id,
  dataSection,
  ariaLabel,
  ariaLabelledBy,
  title,
  subtitle,
  titleId,
  description,
  action,
  children,
  className,
  containerClassName,
  headerClassName,
  borderTop = true,
  surface = "base",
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
        "relative scroll-mt-24",
        surface === "band" ? "bg-[#111111]" : "bg-[#090909]",
        borderTop && "border-t border-[#212121]",
        spacing === "default" ? "py-20 lg:py-32" : "py-16 lg:py-24",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto px-6 sm:px-10 lg:px-16",
          wide ? "max-w-[96rem]" : "max-w-[84rem]",
          containerClassName,
        )}
      >
        {(title || description || action) && (
          <BlurFade
            className={cn(
              "mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-16",
              headerClassName,
            )}
          >
            <div className="max-w-3xl">
              {title && (
                <h2 id={titleId} className="text-display-2 text-balance mb-0 text-[#F5F5F5]">
                  {title}
                  {subtitle ? (
                    <>
                      {" "}
                      <span className="text-[#858585]">{subtitle}</span>
                    </>
                  ) : null}
                </h2>
              )}
              {description && (
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9E9E9E]">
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
