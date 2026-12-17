"use client";

import { useMemo, useState } from "react";
import { createLinearScale, monotoneAreaPath, monotoneLinePath } from "@/lib/chart-math";

interface MortgageAmortizationChartProps {
  loanAmount: number;
  years: number;
  annualRate: number;
  currency: string;
  embedded?: boolean;
}

interface YearPoint {
  year: number;
  remainingBalance: number;
  cumulativePrincipal: number;
  cumulativeInterest: number;
}

function formatCompact(value: number, currency: string) {
  const sym = currency === "USD" ? "US$" : "$";
  if (Math.abs(value) >= 1_000_000) return `${sym}${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `${sym}${Math.round(value / 1_000)}k`;
  return `${sym}${Math.round(value)}`;
}

/** Gráfica SVG interactiva de amortización anual: capital pagado vs. intereses acumulados y saldo. */
export function MortgageAmortizationChart({
  loanAmount,
  years,
  annualRate,
  currency,
  embedded = false,
}: MortgageAmortizationChartProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const schedule = useMemo<YearPoint[]>(() => {
    const safeYears = Math.max(1, Math.round(years));
    const safeLoan = Math.max(0, loanAmount);
    const monthlyRate = annualRate / 100 / 12;
    const totalMonths = safeYears * 12;
    const payment =
      monthlyRate === 0
        ? safeLoan / totalMonths
        : (safeLoan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths));

    let balance = safeLoan;
    let cumPrincipal = 0;
    let cumInterest = 0;
    const points: YearPoint[] = [
      { year: 0, remainingBalance: safeLoan, cumulativePrincipal: 0, cumulativeInterest: 0 },
    ];

    for (let y = 1; y <= safeYears; y++) {
      for (let m = 0; m < 12; m++) {
        if (balance <= 0) break;
        const interest = balance * monthlyRate;
        const principal = Math.min(balance, Math.max(0, payment - interest));
        balance = Math.max(0, balance - principal);
        cumPrincipal += principal;
        cumInterest += interest;
      }
      points.push({
        year: y,
        remainingBalance: balance,
        cumulativePrincipal: cumPrincipal,
        cumulativeInterest: cumInterest,
      });
    }
    return points;
  }, [annualRate, loanAmount, years]);

  const width = 420;
  const height = 200;
  const pad = { top: 14, right: 12, bottom: 28, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const yMax = useMemo(() => {
    let peak = 1;
    for (const d of schedule) {
      peak = Math.max(peak, d.remainingBalance, d.cumulativePrincipal, d.cumulativeInterest);
    }
    const rawMax = Math.max(1, peak * 1.04);
    const stepExp = Math.pow(10, Math.floor(Math.log10(rawMax / 4)));
    const rawStep = rawMax / 4 / stepExp;
    const niceStep =
      (rawStep <= 1 ? 1 : rawStep <= 2 ? 2 : rawStep <= 5 ? 5 : 10) * stepExp;
    return Math.ceil(rawMax / niceStep) * niceStep;
  }, [schedule]);

  const xScale = useMemo(
    () => createLinearScale([0, Math.max(1, years)], [0, innerW]),
    [innerW, years],
  );
  const yScale = useMemo(() => createLinearScale([0, yMax], [innerH, 0]), [innerH, yMax]);

  const principalPoints = useMemo(
    () => schedule.map((d) => ({ x: xScale(d.year), y: yScale(d.cumulativePrincipal) })),
    [schedule, xScale, yScale],
  );
  const interestPoints = useMemo(
    () => schedule.map((d) => ({ x: xScale(d.year), y: yScale(d.cumulativeInterest) })),
    [schedule, xScale, yScale],
  );
  const balancePoints = useMemo(
    () => schedule.map((d) => ({ x: xScale(d.year), y: yScale(d.remainingBalance) })),
    [schedule, xScale, yScale],
  );

  const principalArea = useMemo(() => monotoneAreaPath(principalPoints, innerH), [innerH, principalPoints]);
  const principalLine = useMemo(() => monotoneLinePath(principalPoints), [principalPoints]);
  const interestLine = useMemo(() => monotoneLinePath(interestPoints), [interestPoints]);
  const balanceLine = useMemo(() => monotoneLinePath(balancePoints), [balancePoints]);

  const fmtFull = (amount: number) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: currency === "USD" ? "USD" : "MXN",
      maximumFractionDigits: 0,
    }).format(amount);

  const activePoint =
    hoveredYear !== null
      ? schedule[Math.min(Math.max(hoveredYear, 0), schedule.length - 1)]
      : schedule[Math.floor(schedule.length / 2)] ?? schedule[0];

  const yTicks = yScale.ticks(4);
  const xTicks = [0, Math.round(years / 2), years];

  return (
    <div
      data-d3-chart="mortgage-amortization"
      className={embedded ? "border-t border-border pt-6" : "border-t border-border px-5 py-5 sm:px-7"}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Capital pagado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-error" aria-hidden="true" />
            Intereses acum.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-ink-tertiary" aria-hidden="true" />
            Saldo pendiente
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-xs tabular-nums text-foreground">
          <span className="font-medium text-primary">Año {activePoint.year}</span>
          <span>Capital: <strong className="font-semibold">{fmtFull(activePoint.cumulativePrincipal)}</strong></span>
          <span className="text-muted-foreground">Interés: {fmtFull(activePoint.cumulativeInterest)}</span>
          <span className="text-muted-foreground">Saldo: {fmtFull(activePoint.remainingBalance)}</span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Curva de amortización a ${years} años`}
        className="h-auto w-full overflow-visible select-none"
        onMouseLeave={() => setHoveredYear(null)}
      >
        <defs>
          <linearGradient id="bc-amort-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <g transform={`translate(${pad.left},${pad.top})`}>
          {yTicks.map((tick) => (
            <g key={tick} transform={`translate(0,${yScale(tick)})`}>
              <line x1={0} x2={innerW} stroke="var(--color-border)" strokeDasharray="2 3" />
              <text
                x={-8}
                dy="0.32em"
                textAnchor="end"
                className="fill-ink-tertiary font-sans text-[12px] tabular-nums"
              >
                {formatCompact(tick, currency)}
              </text>
            </g>
          ))}

          {xTicks.map((tick) => (
            <text
              key={tick}
              x={xScale(tick)}
              y={innerH + 20}
              textAnchor={tick === 0 ? "start" : tick === years ? "end" : "middle"}
              className="fill-ink-tertiary font-sans text-[12px] tabular-nums"
            >
              Año {tick}
            </text>
          ))}

          <path d={principalArea} fill="url(#bc-amort-gold)" />
          <path d={balanceLine} fill="none" stroke="var(--color-ink-tertiary)" strokeWidth={1.5} strokeDasharray="4 3" />
          <path d={interestLine} fill="none" stroke="var(--color-error)" strokeWidth={1.75} />
          <path d={principalLine} fill="none" stroke="var(--color-primary)" strokeWidth={2.25} />

          <line
            x1={xScale(activePoint.year)}
            x2={xScale(activePoint.year)}
            y1={0}
            y2={innerH}
            stroke="var(--color-primary)"
            strokeOpacity={0.35}
          />
          <circle
            cx={xScale(activePoint.year)}
            cy={yScale(activePoint.cumulativePrincipal)}
            r={4}
            fill="var(--color-primary)"
            stroke="var(--color-background)"
            strokeWidth={1.5}
          />
          <circle
            cx={xScale(activePoint.year)}
            cy={yScale(activePoint.cumulativeInterest)}
            r={3.5}
            fill="var(--color-error)"
            stroke="var(--color-background)"
            strokeWidth={1.5}
          />

          {schedule.map((pt) => {
            const stepW = innerW / Math.max(schedule.length - 1, 1);
            return (
              <rect
                key={pt.year}
                x={Math.max(0, xScale(pt.year) - stepW / 2)}
                y={0}
                width={stepW}
                height={innerH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredYear(pt.year)}
                onClick={() => setHoveredYear(pt.year)}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
