import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { ArchitecturalTerrainLoader } from "@/components/visual/ArchitecturalTerrainLoader";

interface CtaBannerProps {
  title: string;
  description?: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  secondaryExternal?: boolean;
  architecturalBackdrop?: boolean;
}

/** Cierre ejecutivo sobrio con soporte opcional de terreno topográfico 3D progresivo. */
export function CtaBanner({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  secondaryExternal = true,
  architecturalBackdrop = false,
}: CtaBannerProps) {
  const secondaryClass =
    "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-[#2B3139] bg-[#14181E]/80 px-6 text-[15px] font-medium text-[#EAECEF] transition-[border-color,color,transform] duration-200 ease-out hover:border-[#F0B90B] hover:text-[#F0B90B] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]";

  return (
    <section
      aria-label="Contacto directo"
      className="mx-auto max-w-[90rem] px-6 pb-20 sm:px-10 lg:px-16 lg:pb-28"
    >
      <BlurFade>
        <div className="relative overflow-hidden rounded-xl border border-[#2B3139] bg-[#14181E] p-10 sm:p-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
          {architecturalBackdrop && <ArchitecturalTerrainLoader />}
          <BorderBeam size={160} duration={10} borderWidth={1.25} />

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-display-2 text-balance mb-0 text-[#EAECEF]">{title}</h2>
            {description && (
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#848E9C]">
                {description}
              </p>
            )}
          </div>

          <div className="relative z-10 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-0 lg:shrink-0">
            <ShimmerButton href={primaryHref} variant="gold">
              {primaryLabel}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ShimmerButton>
            {secondaryExternal ? (
              <a
                href={secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryClass}
              >
                <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
                {secondaryLabel}
              </a>
            ) : (
              <Link href={secondaryHref} className={secondaryClass}>
                <MessageCircle className="size-4 text-[#F0B90B]" aria-hidden="true" />
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
