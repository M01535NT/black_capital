"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/blocks/section-shell";
import { CinematicImage } from "@/components/visual/CinematicImage";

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
      surface="band"
      title="Tres mercados,"
      subtitle="un mismo criterio."
      titleId="home-categories-title"
    >
      <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
        {CATEGORIES.map((category) => (
          <article key={category.title} className="min-w-0">
            <Link
              href={category.href}
              aria-label={`Ver ${category.title}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-200 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:aspect-[4/3] md:aspect-[4/5]"
            >
              <CinematicImage
                src={category.image}
                alt={category.alt}
                intensity={6}
                sizes="(min-width: 1280px) 440px, (min-width: 768px) 32vw, 100vw"
                className="absolute inset-0 h-full w-full"
                imageClassName="brightness-[0.82] transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.95] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/92 via-background/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl lg:text-3xl">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-body-sm text-ink-body">{category.summary}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background/75 text-foreground backdrop-blur-sm transition-[border-color,background-color,color,transform] duration-180 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-foreground group-hover:bg-foreground group-hover:text-on-primary"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
