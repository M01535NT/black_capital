import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: string;
  meta?: string;
  action?: ReactNode;
  className?: string;
  containerClassName?: string;
}

/** Encabezado interior limpio con escala unificada Polar Orbit. */
export function PageHeader({
  title,
  subtitle,
  description,
  meta,
  action,
  className,
  containerClassName,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative border-b border-border bg-background pb-10 pt-24 sm:pb-12 sm:pt-28 lg:pt-36",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[84rem] flex-col gap-6 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16",
          containerClassName,
        )}
      >
        <BlurFade inView={false} duration={0.32} className="max-w-3xl">
          <h1 className="text-page-title text-foreground">
            {title}
            {subtitle ? (
              <>
                {" "}
                <span className="text-ink-muted">{subtitle}</span>
              </>
            ) : null}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-body text-muted-foreground">
              {description}
            </p>
          )}
          {meta && (
            <p className="mt-3 text-xs font-medium text-ink-tertiary">{meta}</p>
          )}
        </BlurFade>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
