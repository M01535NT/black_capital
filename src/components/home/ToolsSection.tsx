import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/blocks/section-shell";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagicCard } from "@/components/magicui/magic-card";

const CATEGORIES = [
  {
    title: "Residencial",
    label: "Vivir bien",
    href: "/inventario?uso=Residencial",
    image: "/categories-residencial.webp",
    alt: "Residencia contemporánea en ladera al anochecer",
    description:
      "Casas, departamentos y terrenos en Tijuana, Rosarito, Ensenada y Tecate. Decisiones acompañadas y con comparables reales.",
  },
  {
    title: "Comercial",
    label: "Ubicación que produce",
    href: "/inventario?uso=Comercial",
    image: "/categories-comercial.webp",
    alt: "Edificio de oficinas con fachada de cristal al atardecer",
    description:
      "Oficinas, locales y espacios comerciales evaluados por flujo, visibilidad, accesos y uso permitido.",
  },
  {
    title: "Industrial",
    label: "Escala y logística",
    href: "/inventario?uso=Industrial",
    image: "/categories-industrial.webp",
    alt: "Nave industrial con andenes de carga al atardecer",
    description:
      "Naves, bodegas y terrenos industriales con enfoque en altura, patios de maniobra, accesos y continuidad operativa.",
  },
];

export function ToolsSection() {
  return (
    <SectionShell
      id="categorias"
      dataSection="home-categories"
      eyebrow="Segmentos"
      title="Tres mercados, un mismo criterio."
      titleId="home-categories-title"
      description="Residencial, comercial e industrial con el mismo estándar de valuación, revisión documental y seguimiento."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {CATEGORIES.map((category, index) => (
          <article key={category.title} className="min-w-0">
            <BlurFade delay={index * 0.08} className="h-full">
              <MagicCard className="h-full hover:border-[#F0B90B]/60">
                <Link
                  href={category.href}
                  aria-label={`Ver ${category.title}`}
                  className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0E11]">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      fill
                      sizes="(min-width: 1280px) 420px, (min-width: 768px) 32vw, 100vw"
                      className="object-cover brightness-[0.84] transition-[filter,transform] duration-500 group-hover:scale-[1.04] group-hover:brightness-100 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                      {category.label}
                    </p>
                    <h3 className="text-xl font-semibold text-[#EAECEF] transition-colors group-hover:text-[#F0B90B]">
                      {category.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#848E9C]">
                      {category.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#F0B90B]">
                      Ver propiedades
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </MagicCard>
            </BlurFade>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
