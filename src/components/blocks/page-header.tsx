import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

interface PageHeaderProps {
  title: ReactNode;
  description?: string;
  meta?: string;
  action?: ReactNode;
  className?: string;
  containerClassName?: string;
}

/** Encabezado interior limpio, sin cejas ni decoraciones superfluas. */
export function PageHeader({
  title,
  description,
  meta,
  action,
  className,
  containerClassName,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative border-b border-[#2B3139] bg-[#0B0E11] pb-8 pt-24 sm:pb-10 sm:pt-28 lg:pt-32",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[90rem] flex-col gap-6 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16",
          containerClassName,
        )}
      >
        <BlurFade inView={false} duration={0.4} className="max-w-3xl">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-[#EAECEF] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#848E9C]">
              {description}
            </p>
          )}
          {meta && (
            <p className="mt-3 text-xs font-medium text-[#848E9C]/80">{meta}</p>
          )}
        </BlurFade>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
