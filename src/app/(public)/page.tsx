import { getSiteSettings } from "@/lib/site-settings";
import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { getHomeMetrics, getCorridorCounts } from "@/lib/home-metrics";
import { FeaturedInventory } from "@/components/home/FeaturedInventory";
import { ToolsSection } from "@/components/home/ToolsSection";
import { BajaCorridorsMap } from "@/components/home/BajaCorridorsMap";
import { MethodologyStack } from "@/components/home/MethodologyStack";
import { FaqSection } from "@/components/home/FaqSection";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export const metadata: Metadata = {
  title: "Inmobiliaria en Tijuana",
  description:
    "Compra, venta y renta de inmuebles residenciales, comerciales e industriales en Tijuana con valor comercial, revisión documental y ruta de cierre.",
  openGraph: {
    title: "Black Capital | Inmobiliaria en Tijuana",
    description:
      "Representación inmobiliaria para comprar, vender, rentar o conocer el valor comercial de un inmueble en Tijuana.",
    type: "website",
    locale: "es_MX",
    siteName: "Black Capital",
    // Al redefinir openGraph aquí se pierde la imagen de convención (opengraph-image.tsx),
    // así que la referenciamos explícitamente para conservar el preview social.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Black Capital - Inmobiliaria en Tijuana" }],
  },
};

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Black Capital",
  url: "https://blackmx.vercel.app",
  areaServed: {
    "@type": "City",
    name: "Tijuana",
    containedInPlace: { "@type": "State", name: "Baja California" },
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "MX",
    addressLocality: "Tijuana",
    addressRegion: "Baja California",
  },
};

export default async function HomePage() {
  const [settings, metrics, corridorCounts] = await Promise.all([
    getSiteSettings(),
    getHomeMetrics(),
    getCorridorCounts(),
  ]);
  return (
    // El <main> semántico vive en el layout público (#main-content); aquí un div evita <main> anidados.
    <div className="bg-background">
      <HomeHero imageUrl={settings.heroImageUrl} videoUrl={settings.heroVideoUrl} />
      <FeaturedInventory />
      <ToolsSection />
      <BajaCorridorsMap counts={corridorCounts} />
      <MethodologyStack metrics={metrics} />
      <FaqSection />
      <ClosingCTA />
      <JsonLd
        id="ld-org"
        data={{
          ...ORGANIZATION_SCHEMA,
          telephone: settings.contactPhone,
          email: settings.contactEmail,
          address: { ...ORGANIZATION_SCHEMA.address, streetAddress: settings.contactAddress },
        }}
      />
    </div>
  );
}
