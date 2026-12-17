"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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
  const priceInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const domValue = priceInputRef.current?.value;
    if (domValue !== undefined && domValue !== "1700000") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- preserve user input typed before hydration
      setPrice(domValue);
    }
  }, []);

  return (
    <article id="hipoteca" className="scroll-mt-28">
      <header className="border-b border-border pb-6">
        <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">Hipoteca</h3>
        <p className="mt-1.5 text-body-sm text-muted-foreground">
          Estima tu mensualidad con el precio, enganche, plazo y tasa de tu escenario.
        </p>
      </header>
      <div className="space-y-5 pt-5 sm:space-y-6 sm:pt-6">
        <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] gap-3 sm:grid-cols-[1fr_8rem] sm:gap-4">
          <label className="block space-y-2">
            <span className="block text-xs font-medium text-muted-foreground">Precio del inmueble</span>
            <input
              ref={priceInputRef}
              type="number"
              min="0"
              inputMode="decimal"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className="h-11 w-full min-w-0 rounded-xl border border-border bg-background px-3.5 text-base tabular-nums text-foreground transition-[border-color,box-shadow] duration-150 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
            />
          </label>
          <label className="block space-y-2">
            <span className="block text-xs font-medium text-muted-foreground">Moneda</span>
            <select
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-base text-foreground transition-[border-color,box-shadow] duration-150 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none"
            >
              <option value="MXN">MXN</option>
              <option value="USD">USD</option>
            </select>
          </label>
        </div>
        <MortgageCalculator
          price={Math.max(0, Number(price) || 0)}
          currency={currency}
          embedded
        />
        <p className="text-xs leading-relaxed text-ink-tertiary">
          Supuestos: tasa fija, pagos mensuales y amortización durante el plazo seleccionado. Los valores iniciales son un ejemplo, no una oferta de crédito. La moneda indica la unidad de tus importes; no convierte precios.
        </p>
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
    <div className="grid min-w-0 grid-cols-1 rounded-3xl border border-border bg-surface-subtle lg:grid-cols-[18.5rem_minmax(0,1fr)]">
      <aside className="rounded-t-3xl border-b border-border bg-card/60 lg:rounded-l-3xl lg:rounded-tr-none lg:border-b-0 lg:border-r">
        <nav
          aria-label="Elegir calculadora"
          className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar p-3 lg:sticky lg:top-24 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:p-4"
        >
          {calculators.map((calculator) => {
            const isActive = selected.id === calculator.id;
            return (
              <Link
                key={calculator.id}
                href={`?calculadora=${calculator.id}`}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`group inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 py-2 transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary lg:block lg:w-full lg:whitespace-normal lg:rounded-2xl lg:p-4 ${
                  isActive
                    ? "border-foreground bg-foreground text-on-primary lg:border-border-strong lg:bg-surface lg:text-foreground"
                    : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground lg:border-transparent lg:bg-transparent lg:hover:bg-card"
                }`}
              >
                <span className="block text-sm font-medium">{calculator.title}</span>
                <span
                  className="mt-1 hidden text-xs leading-relaxed text-ink-tertiary lg:block"
                  aria-hidden="true"
                >
                  {calculator.description}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="p-4 sm:p-7 lg:p-8">
          <div hidden={selected.id !== "hipoteca"}>
            <MortgageTool />
          </div>
          <div hidden={selected.id !== "roi"}>
            <RoiCalculator embedded />
          </div>
          <div hidden={selected.id !== "flipping"}>
            <FlippingSimulator embedded />
          </div>
          <div hidden={selected.id !== "isai"}>
            <IsaiCalculator embedded />
          </div>
        </div>
        <footer className="flex flex-col items-start justify-between gap-4 rounded-b-3xl border-t border-border bg-card/60 px-4 py-4 sm:flex-row sm:items-center sm:px-8 sm:py-5 lg:rounded-bl-none">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Resultados orientativos. Confirma cifras finales con asesoría fiscal, legal e inmobiliaria.
          </p>
          <Link
            href={`/contacto?objetivo=asesoria&interes=herramientas&calculadora=${selected.id}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.97]"
          >
            Pedir orientación <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
