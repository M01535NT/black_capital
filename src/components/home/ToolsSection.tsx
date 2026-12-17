import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/blocks/section-shell";
import { BlurFade } from "@/components/magicui/blur-fade";

const CATEGORIES = [
  {
    title: "Residencial",
    summary: "Casas, departamentos y terrenos.",
    href: "/inventario?uso=Residencial",
    image: "/categories-residencial.webp",
    alt: "Residencia contemporánea en ladera al anochecer",
  },
  {
    title: "Comercial",
    summary: "Oficinas, locales y espacios de flujo.",
    href: "/inventario?uso=Comercial",
    image: "/categories-comercial.webp",
    alt: "Edificio de oficinas con fachada de cristal al atardecer",
  },
  {
    title: "Industrial",
    summary: "Naves, bodegas y patios de maniobra.",
    href: "/inventario?uso=Industrial",
    image: "/categories-industrial.webp",
    alt: "Nave industrial con andenes de carga al atardecer",
  },
];

export function ToolsSection() {
  return (
    <SectionShell
      id="categorias"
      dataSection="home-categories"
      title="Tres mercados, un mismo criterio."
      titleId="home-categories-title"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {CATEGORIES.map((category, index) => (
          <article key={category.title} className="min-w-0">
            <BlurFade delay={index * 0.06}>
              <Link
                href={category.href}
                aria-label={`Ver ${category.title}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#14181E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F0B90B]"
              >
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(min-width: 1280px) 440px, (min-width: 768px) 32vw, 100vw"
                  className="object-cover brightness-[0.82] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.95] motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E11]/90 via-[#0B0E11]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7 sm:p-8">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-[#EAECEF] transition-colors duration-200 group-hover:text-[#F0B90B] sm:text-3xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#EAECEF]/75">{category.summary}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#0B0E11]/60 text-[#EAECEF] transition-[border-color,color,transform] duration-200 ease-out group-hover:border-[#F0B90B] group-hover:text-[#F0B90B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </BlurFade>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
