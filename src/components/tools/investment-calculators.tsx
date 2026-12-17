"use client";

import { useState, type ReactNode } from "react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { RoiProjectionChart } from "@/components/tools/charts/RoiProjectionChart";
import { FlippingWaterfallChart } from "@/components/tools/charts/FlippingWaterfallChart";
import { IsaiSensitivityChart } from "@/components/tools/charts/IsaiSensitivityChart";

/**
 * Calculadoras funcionales de /herramientas.
 * Los ids #roi, #flipping e #isai son destinos directos del selector y enlaces heredados.
 */

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const pct = (value: number) =>
  Number.isFinite(value) ? `${(value * 100).toFixed(1)}%` : "-";

function parseAmount(raw: string) {
  const n = Number(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function Field({
  label,
  value,
  onChange,
  suffix,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  placeholder?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="block text-xs font-medium text-muted-foreground">{label}</span>
      <span className="flex items-center gap-2 rounded-xl border border-border bg-background transition-[border-color,box-shadow] duration-150 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full min-w-0 bg-transparent px-3.5 text-base tabular-nums text-foreground placeholder:text-ink-tertiary focus-visible:outline-none"
        />
        {suffix ? (
          <span className="pr-3.5 text-xs font-medium text-ink-tertiary">{suffix}</span>
        ) : null}
      </span>
    </label>
  );
}

function ResultRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-border py-3.5 first:border-t-0">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <span
        className={
          highlight
            ? "property-price-type text-primary"
            : "text-base font-medium tabular-nums text-foreground"
        }
      >
        {value}
      </span>
    </div>
  );
}

function ToolShell({
  id,
  title,
  description,
  children,
  chart,
  assumptions,
  embedded = false,
}: {
  assumptions: string;
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  chart?: ReactNode;
  embedded?: boolean;
}) {
  return (
    <article
      id={id}
      className={
        embedded
          ? "scroll-mt-28"
          : "scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card"
      }
    >
      <header className={embedded ? "border-b border-border pb-6" : "border-b border-border p-5 sm:p-6"}>
        <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">{title}</h3>
        <p className="mt-1.5 max-w-lg text-body-sm text-muted-foreground">{description}</p>
      </header>
      <div
        className={
          embedded
            ? "grid grid-cols-1 gap-8 py-6 lg:grid-cols-2"
            : "grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-2"
        }
      >
        {children}
      </div>
      {chart}
      <p
        className={
          embedded
            ? "border-t border-border pt-5 text-xs leading-relaxed text-ink-tertiary"
            : "border-t border-border p-5 text-xs leading-relaxed text-ink-tertiary sm:p-6"
        }
      >
        {assumptions}
      </p>
    </article>
  );
}

export function RoiCalculator({ embedded = false }: { embedded?: boolean }) {
  const [price, setPrice] = useState("1700000");
  const [rent, setRent] = useState("14000");
  const [expenses, setExpenses] = useState("28000");

  const p = parseAmount(price);
  const annualRent = parseAmount(rent) * 12;
  const annualExpenses = parseAmount(expenses);
  const gross = p > 0 ? annualRent / p : NaN;
  const net = p > 0 ? (annualRent - annualExpenses) / p : NaN;

  return (
    <ToolShell
      id="roi"
      embedded={embedded}
      title="Rendimiento de renta"
      assumptions="Supuestos: 12 meses de renta; rendimiento sin plusvalía, financiamiento ni impuestos personales. Incluye en los gastos los periodos sin inquilino y demás costos que correspondan."
      description="Retorno anual estimado de una propiedad en renta: bruto y neto de gastos."
      chart={
        <RoiProjectionChart
          purchasePrice={p}
          annualRent={annualRent}
          annualExpenses={annualExpenses}
          embedded={embedded}
        />
      }
    >
      <div className="space-y-4">
        <p className="text-xs font-medium text-ink-tertiary">Datos en MXN</p>
        <Field label="Precio de compra" value={price} onChange={setPrice} suffix="MXN" />
        <Field label="Renta mensual" value={rent} onChange={setRent} suffix="MXN" />
        <Field
          label="Gastos anuales (predial, mantenimiento, administración)"
          value={expenses}
          onChange={setExpenses}
          suffix="MXN"
        />
      </div>
      <div aria-live="polite">
        <p className="mb-3 text-xs font-medium text-ink-tertiary">Resultados estimados</p>
        <ResultRow label="Renta anual" value={mxn.format(annualRent)} />
        <ResultRow label="ROI bruto" value={pct(gross)} />
        <ResultRow
          label="ROI neto / cap rate"
          value={
            Number.isFinite(net) ? (
              <NumberTicker value={net * 100} format="percent" decimalPlaces={1} reactive />
            ) : (
              "-"
            )
          }
          highlight
        />
      </div>
    </ToolShell>
  );
}

export function FlippingSimulator({ embedded = false }: { embedded?: boolean }) {
  const [buy, setBuy] = useState("1500000");
  const [rehab, setRehab] = useState("250000");
  const [sale, setSale] = useState("2300000");
  const [months, setMonths] = useState("8");
  const [sellCostPct, setSellCostPct] = useState("6");

  const buyN = parseAmount(buy);
  const rehabN = parseAmount(rehab);
  const totalIn = buyN + rehabN;
  const saleN = parseAmount(sale);
  const sellCosts = saleN * (parseAmount(sellCostPct) / 100);
  const profit = saleN - sellCosts - totalIn;
  const roi = totalIn > 0 ? profit / totalIn : NaN;
  const m = parseAmount(months);
  const annualized = totalIn > 0 && m > 0 ? roi * (12 / m) : NaN;

  return (
    <ToolShell
      id="flipping"
      embedded={embedded}
      title="Compra y remodelación"
      assumptions="Supuestos: compra, remodelación y cierre según los importes capturados; costos de venta como porcentaje del precio de salida. El retorno anualizado es una proyección simple, sin reinversión. Agrega todos los gastos e impuestos aplicables antes de decidir."
      description="Utilidad estimada al comprar, remodelar y vender."
      chart={
        <FlippingWaterfallChart
          buy={buyN}
          rehab={rehabN}
          sellCosts={sellCosts}
          sale={saleN}
          profit={profit}
          embedded={embedded}
        />
      }
    >
      <div className="space-y-4">
        <p className="text-xs font-medium text-ink-tertiary">Datos en MXN</p>
        <Field label="Precio de compra" value={buy} onChange={setBuy} suffix="MXN" />
        <Field label="Remodelación y cierre" value={rehab} onChange={setRehab} suffix="MXN" />
        <Field label="Precio estimado de venta" value={sale} onChange={setSale} suffix="MXN" />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Duración (meses)" value={months} onChange={setMonths} />
          <Field label="Costos de venta" value={sellCostPct} onChange={setSellCostPct} suffix="%" />
        </div>
      </div>
      <div aria-live="polite">
        <p className="mb-3 text-xs font-medium text-ink-tertiary">Resultados estimados</p>
        <ResultRow label="Inversión total" value={mxn.format(totalIn)} />
        <ResultRow label="Costos de venta" value={mxn.format(sellCosts)} />
        <ResultRow
          label="Utilidad estimada"
          value={<NumberTicker value={profit} format="currency" currency="MXN" reactive />}
          highlight
        />
        <ResultRow label="ROI del proyecto" value={pct(roi)} />
        <ResultRow label="ROI anualizado" value={pct(annualized)} />
      </div>
    </ToolShell>
  );
}

export function IsaiCalculator({ embedded = false }: { embedded?: boolean }) {
  const [value, setValue] = useState("1700000");
  const [rate, setRate] = useState("2");

  const v = parseAmount(value);
  const rateN = parseAmount(rate);
  const isai = v * (rateN / 100);

  return (
    <ToolShell
      id="isai"
      embedded={embedded}
      title="Impuestos (ISAI)"
      assumptions="Supuestos: base capturada por tasa capturada. El 2% inicial es un ejemplo editable, no una tarifa vigente verificada. No incluye ISR, honorarios notariales ni otros gastos de cierre."
      description="Estimación inicial del impuesto de adquisición al comprar en Tijuana."
      chart={<IsaiSensitivityChart value={v} currentRate={rateN} embedded={embedded} />}
    >
      <div className="space-y-4">
        <p className="text-xs font-medium text-ink-tertiary">Datos en MXN</p>
        <Field label="Valor de compra" value={value} onChange={setValue} suffix="MXN" />
        <Field label="Tasa aplicable" value={rate} onChange={setRate} suffix="%" />
        <p className="text-xs leading-relaxed text-ink-tertiary">
          Confirma con tu notaría la base gravable y la tasa aplicable a tu
          operación. El precio de compra por sí solo puede no ser la base
          definitiva; también pueden intervenir el valor catastral y el avalúo.
        </p>
      </div>
      <div aria-live="polite">
        <p className="mb-3 text-xs font-medium text-ink-tertiary">Resultados estimados</p>
        <ResultRow label="Base gravable" value={mxn.format(v)} />
        <ResultRow
          label="ISAI estimado"
          value={<NumberTicker value={isai} format="currency" currency="MXN" reactive />}
          highlight
        />
      </div>
    </ToolShell>
  );
}

export function InvestmentCalculators() {
  return (
    <div className="grid grid-cols-1 gap-5">
      <RoiCalculator />
      <FlippingSimulator />
      <IsaiCalculator />
    </div>
  );
}
