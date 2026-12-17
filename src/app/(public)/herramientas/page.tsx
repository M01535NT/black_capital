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
    <div className="flex min-h-screen w-full flex-1 flex-col bg-[#0B0E11] text-white">
      <PageHeader
        eyebrow="Black Tools"
        title="Calcula antes de decidir."
        description="Elige una calculadora, ajusta tus datos y revisa los supuestos de cada estimación."
      />
      <section className="mx-auto w-full max-w-[90rem] px-6 py-10 sm:px-10 lg:px-16 lg:py-12">
        <Suspense fallback={<p className="text-body text-white/58">Cargando calculadoras…</p>}>
          <ToolSelector />
        </Suspense>
      </section>
    </div>
  );
}
