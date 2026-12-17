"use client";

import { useMemo, useState } from "react";
import {
  buildDonutArcs,
  createLinearScale,
  monotoneAreaPath,
  monotoneLinePath,
  type DonutInput,
} from "@/lib/chart-math";

interface RoiProjectionChartProps {
  purchasePrice: number;
  annualRent: number;
  annualExpenses: number;
  embedded?: boolean;
}

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

function formatCompactMxn(value: number) {
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}$${Math.round(abs / 1_000)}k`;
  return `${sign}$${Math.round(abs)}`;
}

/** Gráfica SVG interactiva para ROI de renta: dona neto/gastos + proyección acumulada a 10 años. */
export function RoiProjectionChart({
  purchasePrice,
  annualRent,
  annualExpenses,
  embedded = false,
}: RoiProjectionChartProps) {
  const [hoveredYear, setHoveredYear] = useState<number>(10);

  const annualNet = annualRent - annualExpenses;
  const netYield = purchasePrice > 0 ? (annualNet / purchasePrice) * 100 : 0;

  const slices = useMemo<DonutInput[]>(() => {
    const positiveNet = Math.max(0, annualNet);
    const expenses = Math.max(0, annualExpenses);
    if (positiveNet === 0 && expenses === 0) {
      return [{ label: "Sin flujo", value: 1, color: "var(--color-border-strong)" }];
    }
    return [
      { label: "Flujo neto", value: positiveNet, color: "var(--color-primary)" },
      { label: "Gastos", value: expenses, color: "var(--color-border-hover)" },
    ];
  }, [annualExpenses, annualNet]);

  const arcs = useMemo(() => buildDonutArcs(slices, 42, 58, 0.03), [slices]);

  const series = useMemo(
    () =>
      Array.from({ length: 11 }, (_, year) => ({
        year,
        cumulative: annualNet * year,
      })),
    [annualNet],
  );

  const width = 380;
  const height = 165;
  const pad = { top: 14, right: 12, bottom: 24, left: 50 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const minVal = Math.min(0, annualNet * 10);
  const maxVal = Math.max(1, annualNet * 10) * 1.1;

  const xScale = useMemo(() => createLinearScale([0, 10], [0, innerW]), [innerW]);
  const yScale = useMemo(
    () => createLinearScale([minVal, maxVal], [innerH, 0]),
    [innerH, maxVal, minVal],
  );

  const pts = useMemo(
    () => series.map((d) => ({ x: xScale(d.year), y: yScale(d.cumulative) })),
    [series, xScale, yScale],
  );
  const linePath = useMemo(() => monotoneLinePath(pts), [pts]);
  const areaPath = useMemo(() => monotoneAreaPath(pts, yScale(0)), [pts, yScale]);

  const active = series[Math.min(Math.max(hoveredYear, 0), 10)] ?? series[10];
  const strokeColor = annualNet >= 0 ? "var(--color-primary)" : "var(--color-error)";

  return (
    <div
      data-d3-chart="roi-projection"
      className={`grid grid-cols-1 items-center gap-6 border-t border-border md:grid-cols-[9.5rem_1fr] ${
        embedded ? "py-6" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 132 132" className="h-32 w-32" role="img" aria-label="Distribución de renta anual">
          <g transform="translate(66,66)">
            {arcs.map((segment) => (
              <path key={segment.data.label} d={segment.path} fill={segment.data.color} />
            ))}
            <text
              y={-2}
              textAnchor="middle"
              className="fill-primary font-sans text-[15px] font-semibold tabular-nums"
            >
              {Number.isFinite(netYield) ? `${netYield.toFixed(1)}%` : "-"}
            </text>
            <text y={14} textAnchor="middle" className="fill-ink-tertiary font-sans text-[10px]">
              Cap rate
            </text>
          </g>
        </svg>
        <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Neto
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-border-hover" aria-hidden="true" />
            Gastos
          </span>
        </div>
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <span className="font-medium text-muted-foreground">Flujo neto acumulado (10 años)</span>
          <span className="font-sans tabular-nums text-foreground">
            Año <strong className="font-semibold text-primary">{active.year}</strong>:{" "}
            <strong className="font-semibold">{mxn.format(active.cumulative)}</strong>
          </span>
        </div>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="Proyección de flujo neto acumulado a 10 años"
          className="h-auto w-full overflow-visible select-none"
        >
          <g transform={`translate(${pad.left},${pad.top})`}>
            {yScale.ticks(3).map((tick) => (
              <g key={tick} transform={`translate(0,${yScale(tick)})`}>
                <line x1={0} x2={innerW} stroke="var(--color-border)" strokeDasharray="2 3" />
                <text x={-8} dy="0.32em" textAnchor="end" className="fill-ink-tertiary font-sans text-[10px] tabular-nums">
                  {formatCompactMxn(tick)}
                </text>
              </g>
            ))}
            {[0, 5, 10].map((yr) => (
              <text
                key={yr}
                x={xScale(yr)}
                y={innerH + 16}
                textAnchor={yr === 0 ? "start" : yr === 10 ? "end" : "middle"}
                className="fill-ink-tertiary font-sans text-[10px] tabular-nums"
              >
                Año {yr}
              </text>
            ))}
            <path d={areaPath} fill={strokeColor} fillOpacity={0.14} />
            <path d={linePath} fill="none" stroke={strokeColor} strokeWidth={2} />
            <circle
              cx={xScale(active.year)}
              cy={yScale(active.cumulative)}
              r={4}
              fill={strokeColor}
              stroke="var(--color-background)"
              strokeWidth={1.5}
            />
            {series.map((pt) => {
              const stepW = innerW / 10;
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
    </div>
  );
}
