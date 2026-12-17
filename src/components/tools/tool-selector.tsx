"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { MortgageCalculator } from "./mortgage-calculator";
import { FlippingSimulator, IsaiCalculator, RoiCalculator } from "./investment-calculators";

const calculators = [
  { id: "hipoteca", title: "Hipoteca", description: "Mensualidad, enganche, tasa y plazo." },
  { id: "roi", title: "Rendimiento de renta", description: "Renta, gastos y retorno estimado." },
  { id: "flipping", title: "Compra y remodelación", description: "Compra, mejora y venta de una propiedad." },
  { id: "isai", title: "Impuestos", description: "Estimación del impuesto de adquisición." },
] as const;

function subscribeToHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function MortgageTool() {
  const [price, setPrice] = useState("1700000");
  const [currency, setCurrency] = useState("MXN");
  return (
    <article id="hipoteca" className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#212121] bg-[#141414]">
      <header className="border-b border-[#212121] p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#F0B90B]">Financiamiento</p>
        <h3 className="mt-2 text-display-3 text-[#F5F5F5]">Hipoteca</h3>
        <p className="mt-2 text-body-sm text-[#9E9E9E]">Estima tu mensualidad con el precio, enganche, plazo y tasa de tu escenario.</p>
      </header>
      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_8rem]">
          <label className="block">
            <span className="property-tag-type text-[#9E9E9E]">Precio del inmueble</span>
            <input type="number" min="0" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} className="mt-2 h-11 w-full min-w-0 rounded-xl border border-[#212121] bg-[#090909] px-3.5 text-body text-[#F5F5F5] outline-none transition-colors focus:border-[var(--color-accent)]" />
          </label>
          <label className="block">
            <span className="property-tag-type text-[#9E9E9E]">Moneda</span>
            <select value={currency} onChange={(event) => setCurrency(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#212121] bg-[#090909] px-3.5 text-body text-[#F5F5F5] outline-none transition-colors focus:border-[var(--color-accent)]">
              <option value="MXN">MXN</option>
              <option value="USD">USD</option>
            </select>
          </label>
        </div>
        <MortgageCalculator price={Math.max(0, Number(price) || 0)} currency={currency} />
        <p className="text-body-sm leading-relaxed text-[#757575]">Supuestos: tasa fija, pagos mensuales y amortización durante el plazo seleccionado. Los valores iniciales son un ejemplo, no una oferta de crédito. La moneda indica la unidad de tus importes; no convierte precios.</p>
      </div>
    </article>
  );
}

export function ToolSelector() {
  const searchParams = useSearchParams();
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash.slice(1), () => "");
  const requested = searchParams.get("calculadora") ?? hash;
  const selected = calculators.find((calculator) => calculator.id === requested) ?? calculators[0];

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 overflow-hidden rounded-3xl border border-[#212121] bg-[#111111] lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-0">
      <aside className="border-b border-[#212121] bg-[#0E0E0E] lg:border-b-0 lg:border-r">
        <nav aria-label="Elegir calculadora" className="grid grid-cols-2 gap-1.5 p-2.5 lg:sticky lg:top-28 lg:grid-cols-1 lg:p-3">
          {calculators.map((calculator, index) => {
            const isActive = selected.id === calculator.id;
            return (
              <Link
                key={calculator.id}
                href={`?calculadora=${calculator.id}`}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`group min-w-0 rounded-2xl p-4 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-[-2px] lg:p-4 ${
                  isActive
                    ? "border border-[#2A2A2A] bg-[#181818] text-white"
                    : "border border-transparent bg-transparent text-[#9E9E9E] hover:bg-[#141414] hover:text-white"
                }`}
              >
                <span className={`hidden font-mono text-[11px] lg:block ${isActive ? "text-[#F0B90B]" : "text-[#757575]"}`} aria-hidden="true">0{index + 1}</span>
                <span className="block text-body font-medium lg:mt-2">{calculator.title}</span>
                <span className="mt-1.5 hidden text-body-sm text-[#757575] lg:block" aria-hidden="true">{calculator.description}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <div hidden={selected.id !== "hipoteca"}><MortgageTool /></div>
          <div hidden={selected.id !== "roi"}><RoiCalculator /></div>
          <div hidden={selected.id !== "flipping"}><FlippingSimulator /></div>
          <div hidden={selected.id !== "isai"}><IsaiCalculator /></div>
        </div>
        <footer className="flex flex-col items-start justify-between gap-4 border-t border-[#212121] bg-[#0E0E0E] px-5 py-5 sm:flex-row sm:items-center sm:px-8">
          <p className="text-body-sm text-[#9E9E9E]">Resultados orientativos. Confirma cifras finales con asesoría fiscal, legal e inmobiliaria.</p>
          <Link href={`/contacto?objetivo=asesoria&interes=herramientas&calculadora=${selected.id}`} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F0B90B] px-5 text-sm font-medium text-[#090909] transition-colors hover:bg-[#FCD535]">
            Pedir orientación <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
