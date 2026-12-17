import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { PropertyCardData } from "@/components/property/PropertyCard";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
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
    <section id="seleccion" className="scroll-mt-24 overflow-hidden py-16 lg:py-24">
      <div className="mx-auto max-w-[100rem] px-6 sm:px-10 lg:px-16">
        <BlurFade className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em]">
              <AnimatedShinyText>Inventario destacado</AnimatedShinyText>
            </p>
            <h2 className="text-display-2 mb-0 text-[#EAECEF]">Espacios con visión.</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#848E9C] sm:text-base">
              Explora nuestra selección actual de propiedades verificadas.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/inventario"
              className="group inline-flex min-h-10 items-center gap-2 property-tag-type text-[#F0B90B] transition-colors hover:text-[#FCD535]"
            >
              <span className="relative pb-1">
                Ver todo el inventario
                <span className="absolute bottom-0 left-0 h-px w-full bg-current opacity-45 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </BlurFade>
      </div>

      <div className="mx-auto max-w-[100rem]">
        <FeaturedTrack properties={list.slice(0, 8)} />
      </div>
    </section>
  );
}
