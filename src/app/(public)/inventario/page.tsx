import { Suspense } from "react";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CatalogFilter } from "@/components/public/catalog-filter";
import type { PropertyCardData } from "@/components/property/PropertyCard";
import { PageHeader } from "@/components/blocks/page-header";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Propiedades en Tijuana",
  alternates: { canonical: "/inventario" },
  description:
    "Explora residencias, locales, oficinas y naves en Tijuana. Filtra por operación, uso, tipo, precio y superficie.",
};

const PLACEHOLDER_PROPERTIES: PropertyCardData[] = [
  {
    id: "placeholder-residencial",
    slug: null,
    title: "Casa familiar en zona residencial de Tijuana",
    property_use: "Residencial",
    property_type: "Casa",
    business_type: "Venta",
    price: 6800000,
    currency: "MXN",
    m2_terrain: 220,
    m2_construction: 310,
    cover_image: "/brand-luxury.webp",
    status: "Available",
    address: "Tijuana",
    is_featured: true,
    isPlaceholder: true,
  },
  {
    id: "placeholder-comercial",
    slug: null,
    title: "Local comercial en corredor de alto tráfico",
    property_use: "Comercial",
    property_type: "Local",
    business_type: "Renta",
    price: 85000,
    currency: "MXN",
    m2_terrain: 180,
    m2_construction: 180,
    cover_image: "/brand-business.webp",
    status: "Available",
    address: "Tijuana",
    is_featured: false,
    isPlaceholder: true,
  },
  {
    id: "placeholder-industrial",
    slug: null,
    title: "Nave industrial clase A cerca de garita",
    property_use: "Industrial",
    property_type: "Nave",
    business_type: "Renta",
    price: 245000,
    currency: "USD",
    m2_terrain: 3200,
    m2_construction: 2100,
    cover_image: "/brand-industrial.webp",
    status: "Available",
    address: "Tijuana",
    is_featured: false,
    isPlaceholder: true,
  },
];

function InventorySkeleton() {
  return (
    <div className="mx-auto max-w-[84rem] px-6 pb-16 pt-6 sm:px-10 lg:px-16">
      <div className="mb-8 h-12 w-full animate-pulse rounded-full border border-border bg-card" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="animate-pulse overflow-hidden rounded-2xl border border-border bg-card"
          >
            <div className="aspect-[16/10] bg-background" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-1/3 rounded-sm bg-surface-elevated" />
              <div className="h-5 w-3/4 rounded-sm bg-surface-elevated" />
              <div className="h-3 w-1/2 rounded-sm bg-surface-elevated" />
              <div className="flex justify-between border-t border-border pt-4">
                <div className="h-5 w-24 rounded-sm bg-surface-elevated" />
                <div className="h-4 w-16 rounded-sm bg-surface-elevated" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

async function InventoryContent() {
  const supabase = await createClient();

  const { data: properties } = await supabase
    .from("properties")
    .select(
      "id, slug, title, property_use, property_type, business_type, price, currency, m2_terrain, m2_construction, cover_image, status, address, created_at, is_featured",
    )
    .order("created_at", { ascending: false });

  return (
    <CatalogFilter
      properties={
        (properties && properties.length > 0 ? properties : PLACEHOLDER_PROPERTIES) as PropertyCardData[]
      }
    />
  );
}

export default function InventoryPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-background">
      <PageHeader
        title="Propiedades disponibles"
        subtitle="en Baja California."
        description="Residencial, comercial e industrial con revisión documental previa."
      />

      <div id="catalogo" className="w-full">
        <Suspense fallback={<InventorySkeleton />}>
          <InventoryContent />
        </Suspense>
      </div>
    </div>
  );
}
