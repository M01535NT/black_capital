import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BlurFade } from "@/components/magicui/blur-fade";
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
    "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-border-strong bg-surface/90 px-6 text-[15px] font-medium text-foreground transition-[border-color,background-color,color,transform] duration-180 ease-out hover:border-border-hover hover:bg-surface-elevated active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  return (
    <section
      aria-label="Contacto directo"
      className="bg-background py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[84rem] px-6 sm:px-10 lg:px-16">
        <BlurFade>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-subtle p-8 sm:p-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
            {architecturalBackdrop && <ArchitecturalTerrainLoader />}

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-display-2 text-foreground">{title}</h2>
              {description && (
                <p className="mt-4 max-w-xl text-body text-muted-foreground">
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
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                  {secondaryLabel}
                </a>
              ) : (
                <Link href={secondaryHref} className={secondaryClass}>
                  <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
