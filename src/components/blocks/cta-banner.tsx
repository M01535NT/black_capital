import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

interface CtaBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  secondaryExternal?: boolean;
}

/** Banner de cierre ejecutivo estilo Tailwind Plus con Magic UI BorderBeam y ShimmerButton. */
export function CtaBanner({
  eyebrow = "Siguiente paso",
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  secondaryExternal = true,
}: CtaBannerProps) {
  return (
    <section
      aria-label="Contacto directo"
      className="mx-auto max-w-[90rem] px-6 pb-16 sm:px-10 lg:px-16"
    >
      <BlurFade>
        <div className="relative overflow-hidden rounded-xl border border-[#2B3139] bg-[#1E2329] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_100%_0%,rgba(240,185,11,0.09),transparent)]"
          />
          <BorderBeam size={150} duration={9} borderWidth={1.5} />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>{eyebrow}</AnimatedShinyText>
            </p>
            <h2 className="text-display-2 mb-0 text-[#EAECEF]">{title}</h2>
            <p className="mt-3 text-base leading-relaxed text-[#848E9C]">{description}</p>
          </div>

          <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
            <ShimmerButton href={primaryHref} variant="gold">
              {primaryLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ShimmerButton>
            <ShimmerButton href={secondaryHref} external={secondaryExternal} variant="dark">
              <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
              {secondaryLabel}
            </ShimmerButton>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
