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

/** Encabezado interior limpio con tipografía contenida estilo Polar Orbit. */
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
        "relative border-b border-[#212121] bg-[#090909] pb-10 pt-24 sm:pb-12 sm:pt-28 lg:pt-36",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[84rem] flex-col gap-6 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16",
          containerClassName,
        )}
      >
        <BlurFade inView={false} duration={0.4} className="max-w-3xl">
          <h1 className="text-balance text-3xl font-medium tracking-[-0.03em] text-[#F5F5F5] sm:text-4xl lg:text-[3rem] lg:leading-[1.06]">
            {title}
            {subtitle ? (
              <>
                {" "}
                <span className="text-[#858585]">{subtitle}</span>
              </>
            ) : null}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9E9E9E]">
              {description}
            </p>
          )}
          {meta && (
            <p className="mt-3 font-mono text-xs tracking-[0.02em] text-[#757575]">{meta}</p>
          )}
        </BlurFade>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
