import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/blocks/page-header";
import { ToolSelector } from "@/components/tools/tool-selector";

export const metadata: Metadata = {
  alternates: { canonical: "/herramientas" },
  title: "Herramientas Inmobiliarias",
  description:
    "Calcula hipoteca, rendimiento de renta, compra y remodelación e impuesto de adquisición con tus propios datos.",
};

export default function HerramientasPage() {
  return (
    <div className="flex min-h-dvh w-full flex-1 flex-col bg-background text-foreground">
      <PageHeader
        title="Herramientas inmobiliarias."
        subtitle="Simula con tus cifras."
        description="Calcula hipoteca, rendimiento, remodelación e ISAI con tus datos."
      />
      <section className="mx-auto w-full max-w-[84rem] px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
        <Suspense fallback={<p className="text-body-sm text-muted-foreground">Cargando calculadoras...</p>}>
          <ToolSelector />
        </Suspense>
      </section>
    </div>
  );
}
