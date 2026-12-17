"use client";

import { useMemo, useState } from "react";
import { createLinearScale, monotoneAreaPath, monotoneLinePath } from "@/lib/chart-math";

interface MortgageAmortizationChartProps {
  loanAmount: number;
  years: number;
  annualRate: number;
  currency: string;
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

  const width = 560;
  const height = 210;
  const pad = { top: 16, right: 16, bottom: 28, left: 56 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const yMax = useMemo(() => {
    let peak = 1;
    for (const d of schedule) {
      peak = Math.max(peak, d.remainingBalance, d.cumulativePrincipal, d.cumulativeInterest);
    }
    return peak * 1.08;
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
      className="border-t border-[#212121] px-5 py-5 sm:px-7"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#9E9E9E]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F0B90B]" aria-hidden="true" />
            Capital pagado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F6465D]" aria-hidden="true" />
            Intereses acum.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#757575]" aria-hidden="true" />
            Saldo pendiente
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums text-[#F5F5F5]">
          <span className="font-medium text-[#F0B90B]">Año {activePoint.year}</span>
          <span>Capital: {fmtFull(activePoint.cumulativePrincipal)}</span>
          <span className="text-[#9E9E9E]">Interés: {fmtFull(activePoint.cumulativeInterest)}</span>
          <span className="text-[#9E9E9E]">Saldo: {fmtFull(activePoint.remainingBalance)}</span>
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
            <stop offset="0%" stopColor="#F0B90B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F0B90B" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <g transform={`translate(${pad.left},${pad.top})`}>
          {yTicks.map((tick) => (
            <g key={tick} transform={`translate(0,${yScale(tick)})`}>
              <line x1={0} x2={innerW} stroke="#262626" strokeDasharray="2 3" />
              <text
                x={-8}
                dy="0.32em"
                textAnchor="end"
                className="fill-[#757575] font-mono text-[10px] tabular-nums"
              >
                {formatCompact(tick, currency)}
              </text>
            </g>
          ))}

          {xTicks.map((tick) => (
            <text
              key={tick}
              x={xScale(tick)}
              y={innerH + 18}
              textAnchor={tick === 0 ? "start" : tick === years ? "end" : "middle"}
              className="fill-[#757575] font-mono text-[10px] tabular-nums"
            >
              Año {tick}
            </text>
          ))}

          <path d={principalArea} fill="url(#bc-amort-gold)" />
          <path d={balanceLine} fill="none" stroke="#757575" strokeWidth={1.5} strokeDasharray="4 3" />
          <path d={interestLine} fill="none" stroke="#F6465D" strokeWidth={1.75} />
          <path d={principalLine} fill="none" stroke="#F0B90B" strokeWidth={2.25} />

          <line
            x1={xScale(activePoint.year)}
            x2={xScale(activePoint.year)}
            y1={0}
            y2={innerH}
            stroke="#F0B90B"
            strokeOpacity={0.35}
          />
          <circle
            cx={xScale(activePoint.year)}
            cy={yScale(activePoint.cumulativePrincipal)}
            r={4}
            fill="#F0B90B"
            stroke="#090909"
            strokeWidth={1.5}
          />
          <circle
            cx={xScale(activePoint.year)}
            cy={yScale(activePoint.cumulativeInterest)}
            r={3.5}
            fill="#F6465D"
            stroke="#090909"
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
