"use client";

import { useMemo, useState } from "react";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { MortgageAmortizationChart } from "@/components/tools/charts/MortgageAmortizationChart";

interface MortgageCalculatorProps {
  price: number;
  currency: string;
  businessType?: string;
  embedded?: boolean;
}

function Slider({
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  onChange,
  ariaLabel,
}: {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  ariaLabel: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-4">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <span className="text-xs font-medium tabular-nums text-primary">{valueLabel}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={ariaLabel}
        aria-valuetext={valueLabel}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider-gold w-full cursor-pointer"
      />
    </div>
  );
}

/**
 * Calculadora de financiamiento: mensualidad reactiva con NumberTicker,
 * tres sliders de escenario y curva interactiva de amortización SVG.
 */
export function MortgageCalculator({
  price,
  currency,
  embedded = false,
}: MortgageCalculatorProps) {
  const [downPayment, setDownPayment] = useState(20);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(10.5);

  const downAmount = price * (downPayment / 100);
  const loanAmount = price - downAmount;

  const monthlyPayment = useMemo(() => {
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) return loanAmount / n;
    return (loanAmount * r) / (1 - Math.pow(1 + r, -n));
  }, [loanAmount, rate, years]);

  const safeCurrency: "MXN" | "USD" = currency === "USD" ? "USD" : "MXN";

  const fmt = (amount: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: safeCurrency,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div
      className={
        embedded
          ? "border-t border-border pt-6"
          : "overflow-hidden rounded-2xl border border-border bg-card"
      }
    >
      <div
        className={`grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 ${
          embedded ? "pb-6" : "p-5 sm:p-7"
        }`}
      >
        {/* Resultado protagonista */}
        <div>
          <p className="text-xs font-medium text-muted-foreground">Mensualidad estimada</p>
          <p
            aria-live="polite"
            className="mt-2 text-[clamp(2.25rem,4.5vw,3.25rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums text-primary"
          >
            <NumberTicker
              value={monthlyPayment}
              format="currency"
              currency={safeCurrency}
              reactive
            />
          </p>
          <div
            className="mt-5 flex h-1.5 overflow-hidden rounded-full bg-surface-elevated"
            role="img"
            aria-label={`Enganche ${downPayment} por ciento del precio`}
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300"
              style={{ width: `${downPayment}%` }}
            />
          </div>
          <div className="mt-2.5 flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs tabular-nums text-muted-foreground">
            <span>
              <span className="font-medium text-primary">Enganche</span> {fmt(downAmount)}
            </span>
            <span>Financiar {fmt(loanAmount)}</span>
          </div>
        </div>

        {/* Controles */}
        <div className="flex flex-col gap-3 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <Slider
            label="Enganche"
            valueLabel={`${downPayment}% · ${fmt(downAmount)}`}
            min={10}
            max={40}
            step={5}
            value={downPayment}
            onChange={setDownPayment}
            ariaLabel="Porcentaje de enganche"
          />
          <Slider
            label="Plazo"
            valueLabel={`${years} años`}
            min={5}
            max={25}
            step={5}
            value={years}
            onChange={setYears}
            ariaLabel="Plazo en años"
          />
          <Slider
            label="Tasa anual"
            valueLabel={`${rate.toFixed(2)}%`}
            min={8}
            max={14}
            step={0.25}
            value={rate}
            onChange={setRate}
            ariaLabel="Tasa de interés anual"
          />
          <p className="pt-1 text-xs leading-relaxed text-ink-tertiary">
            Estimación referencial sobre {fmt(price)}. Sujeto a aprobación
            crediticia; no incluye gastos notariales, avalúo ni seguros.
          </p>
        </div>
      </div>

      <MortgageAmortizationChart
        loanAmount={loanAmount}
        years={years}
        annualRate={rate}
        currency={safeCurrency}
        embedded={embedded}
      />
    </div>
  );
}
