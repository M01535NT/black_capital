import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  meta?: string;
  action?: ReactNode;
  className?: string;
  containerClassName?: string;
}

/** Encabezado interior unificado estilo Tailwind Plus con separación segura del navbar fijo y aura dorada sutil. */
export function PageHeader({
  eyebrow,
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
        "relative overflow-hidden border-b border-[#2B3139] bg-[#0B0E11] pb-7 pt-24 sm:pb-9 sm:pt-28 lg:pt-32",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_70%_at_50%_0%,rgba(240,185,11,0.08),transparent)]"
      />
      <div
        className={cn(
          "relative mx-auto flex max-w-[90rem] flex-col gap-5 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16",
          containerClassName,
        )}
      >
        <BlurFade inView={false} duration={0.45} className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.04em]">
            <AnimatedShinyText>{eyebrow}</AnimatedShinyText>
          </p>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#EAECEF] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
            {title}
          </h1>
          {description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#848E9C] sm:text-base">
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
