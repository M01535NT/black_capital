import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { PropertyCardData } from "@/components/property/PropertyCard";
import { BlurFade } from "@/components/magicui/blur-fade";
import { FeaturedTrack } from "./FeaturedTrack";

const FALLBACK: PropertyCardData[] = [
  {
    id: "featured-residencial",
    slug: null,
    title: "Residencia con vista en Chapultepec",
    property_use: "Residencial",
    property_type: "Casa",
    business_type: "Venta",
    price: 12400000,
    currency: "MXN",
    m2_terrain: 420,
    m2_construction: 320,
    cover_image: "/line-residencial.webp",
    status: "Available",
    address: "Chapultepec, Tijuana",
    is_featured: true,
    isPlaceholder: true,
  },
  {
    id: "featured-comercial",
    slug: null,
    title: "Oficina corporativa en Zona Río",
    property_use: "Comercial",
    property_type: "Oficina",
    business_type: "Renta",
    price: 48000,
    currency: "MXN",
    m2_terrain: 210,
    m2_construction: 210,
    cover_image: "/line-comercial.webp",
    status: "Available",
    address: "Zona Río, Tijuana",
    is_featured: true,
    isPlaceholder: true,
  },
  {
    id: "featured-industrial",
    slug: null,
    title: "Nave con andén en Otay",
    property_use: "Industrial",
    property_type: "Nave",
    business_type: "Venta",
    price: 2400000,
    currency: "USD",
    m2_terrain: 4200,
    m2_construction: 3600,
    cover_image: "/line-industrial.webp",
    status: "Available",
    address: "Otay, Tijuana",
    is_featured: true,
    isPlaceholder: true,
  },
];

export async function FeaturedInventory() {
  const supabase = await createClient();

  const columns =
    "id, slug, title, property_use, property_type, business_type, price, currency, m2_terrain, m2_construction, cover_image, status, address, created_at, is_featured";

  const { data: featured } = await supabase
    .from("properties")
    .select(columns)
    .eq("status", "Available")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(8);

  let list = (featured ?? []) as PropertyCardData[];

  if (list.length < 3) {
    const { data: recent } = await supabase
      .from("properties")
      .select(columns)
      .eq("status", "Available")
      .order("created_at", { ascending: false })
      .limit(8);
    if (recent && recent.length > 0) list = recent as PropertyCardData[];
  }

  if (list.length === 0) list = FALLBACK;

  return (
    <section id="seleccion" className="scroll-mt-24 overflow-hidden bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-[96rem] px-6 sm:px-10 lg:px-16">
        <BlurFade className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-display-2 text-foreground">
            Propiedades destacadas.{" "}
            <span className="text-ink-muted">Selección activa.</span>
          </h2>
          <Link
            href="/inventario"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border-strong bg-card px-5 text-sm font-medium text-foreground transition-[border-color,background-color,transform] duration-180 hover:border-border-hover hover:bg-surface active:scale-[0.97]"
          >
            <span>Ver todo el inventario</span>
            <ArrowRight
              className="size-4 text-primary transition-transform duration-180 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </BlurFade>
      </div>

      <div className="mx-auto max-w-[96rem]">
        <FeaturedTrack properties={list.slice(0, 8)} />
      </div>
    </section>
  );
}
