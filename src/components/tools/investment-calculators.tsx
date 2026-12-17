"use client";

import { useState, type ReactNode } from "react";
import { ArrowRightLeft, Percent, ReceiptText } from "lucide-react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { RoiProjectionChart } from "@/components/tools/charts/RoiProjectionChart";
import { FlippingWaterfallChart } from "@/components/tools/charts/FlippingWaterfallChart";
import { IsaiSensitivityChart } from "@/components/tools/charts/IsaiSensitivityChart";

/**
 * Calculadoras funcionales de /herramientas.
 * Los ids #roi, #flipping e #isai son destinos directos del selector y enlaces
 * heredados (/herramientas#roi, etc.). Resultados orientativos; el disclaimer
 * general vive en la página.
 */

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const pct = (value: number) =>
  Number.isFinite(value) ? `${(value * 100).toFixed(1)}%` : "—";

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
    <label className="block">
      <span className="property-tag-type text-[#9E9E9E]">{label}</span>
      <span className="mt-2 flex items-center gap-2 rounded-xl border border-[#212121] bg-[#090909] transition-colors focus-within:border-[var(--color-accent)]">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full min-w-0 bg-transparent px-3.5 text-body text-[#F5F5F5] outline-none placeholder:text-[#757575]"
        />
        {suffix ? (
          <span className="pr-3.5 font-mono text-xs text-[#757575]">{suffix}</span>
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
    <div className="flex items-baseline justify-between gap-4 border-t border-[#212121] py-3.5 first:border-t-0">
      <span className="property-tag-type text-[#9E9E9E]">{label}</span>
      <span
        className={
          highlight
            ? "property-price-type gold-ink"
            : "text-body font-medium tabular-nums text-[#F5F5F5]"
        }
      >
        {value}
      </span>
    </div>
  );
}

function ToolShell({
  id,
  icon: Icon,
  category,
  title,
  description,
  children,
  chart,
  assumptions,
}: {
  assumptions: string;
  id: string;
  icon: typeof Percent;
  category: string;
  title: string;
  description: string;
  children: ReactNode;
  chart?: ReactNode;
}) {
  return (
    <article
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#212121] bg-[#141414]"
    >
      <header className="flex items-start justify-between gap-4 border-b border-[#212121] p-5 sm:p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#F0B90B]">{category}</p>
          <h3 className="mt-2 text-display-3 text-[#F5F5F5]">{title}</h3>
          <p className="mt-2 max-w-md text-body-sm text-[#9E9E9E]">{description}</p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#181818]">
          <Icon className="size-4 text-[#F0B90B]" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </header>
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-2">{children}</div>
      {chart}
      <p className="border-t border-[#212121] p-5 text-body-sm leading-relaxed text-[#757575] sm:p-6">
        {assumptions}
      </p>
    </article>
  );
}

export function RoiCalculator() {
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
      icon={Percent}
      category="Inversión"
      title="Rendimiento de renta"
      assumptions="Supuestos: 12 meses de renta; rendimiento sin plusvalía, financiamiento ni impuestos personales. Incluye en los gastos los periodos sin inquilino y demás costos que correspondan."
      description="Retorno anual estimado de una propiedad en renta: bruto y neto de gastos."
      chart={
        <RoiProjectionChart
          purchasePrice={p}
          annualRent={annualRent}
          annualExpenses={annualExpenses}
        />
      }
    >
      <div className="space-y-4">
        <p className="property-tag-type text-white/48">Datos · MXN</p>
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
        <p className="mb-3 property-tag-type text-white/48">Resultados estimados</p>
        <ResultRow label="Renta anual" value={mxn.format(annualRent)} />
        <ResultRow label="ROI bruto" value={pct(gross)} />
        <ResultRow
          label="ROI neto / cap rate"
          value={
            Number.isFinite(net) ? (
              <NumberTicker value={net * 100} format="percent" decimalPlaces={1} reactive />
            ) : (
              "—"
            )
          }
          highlight
        />
      </div>
    </ToolShell>
  );
}

export function FlippingSimulator() {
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
      icon={ArrowRightLeft}
      category="Inversión"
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
        />
      }
    >
      <div className="space-y-4">
        <p className="property-tag-type text-white/48">Datos · MXN</p>
        <Field label="Precio de compra" value={buy} onChange={setBuy} suffix="MXN" />
        <Field label="Remodelación y cierre" value={rehab} onChange={setRehab} suffix="MXN" />
        <Field label="Precio estimado de venta" value={sale} onChange={setSale} suffix="MXN" />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Duración (meses)" value={months} onChange={setMonths} />
          <Field label="Costos de venta" value={sellCostPct} onChange={setSellCostPct} suffix="%" />
        </div>
      </div>
      <div aria-live="polite">
        <p className="mb-3 property-tag-type text-white/48">Resultados estimados</p>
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

export function IsaiCalculator() {
  const [value, setValue] = useState("1700000");
  const [rate, setRate] = useState("2");

  const v = parseAmount(value);
  const rateN = parseAmount(rate);
  const isai = v * (rateN / 100);

  return (
    <ToolShell
      id="isai"
      icon={ReceiptText}
      category="Impuestos"
      title="Impuestos · ISAI"
      assumptions="Supuestos: base capturada por tasa capturada. El 2% inicial es un ejemplo editable, no una tarifa vigente verificada. No incluye ISR, honorarios notariales ni otros gastos de cierre."
      description="Estimación inicial del impuesto de adquisición al comprar en Tijuana."
      chart={<IsaiSensitivityChart value={v} currentRate={rateN} />}
    >
      <div className="space-y-4">
        <p className="property-tag-type text-white/48">Datos · MXN</p>
        <Field label="Valor de compra" value={value} onChange={setValue} suffix="MXN" />
        <Field label="Tasa aplicable" value={rate} onChange={setRate} suffix="%" />
        <p className="text-body-sm leading-relaxed text-white/45">
          Confirma con tu notaría la base gravable y la tasa aplicable a tu
          operación. El precio de compra por sí solo puede no ser la base
          definitiva; también pueden intervenir el valor catastral y el avalúo.
        </p>
      </div>
      <div aria-live="polite">
        <p className="mb-3 property-tag-type text-white/48">Resultados estimados</p>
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
