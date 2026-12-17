"use client";

import { useMemo, useState } from "react";
import { createLinearScale, monotoneAreaPath, monotoneLinePath } from "@/lib/chart-math";

interface IsaiSensitivityChartProps {
  value: number;
  currentRate: number;
  embedded?: boolean;
}

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

function formatCompactMxn(value: number) {
  if (Math.abs(value) >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `$${Math.round(value / 1_000)}k`;
  return `$${Math.round(value)}`;
}

/** Gráfica SVG de sensibilidad del ISAI estimado entre 1.5% y 4.5% con punto activo destacado. */
export function IsaiSensitivityChart({
  value,
  currentRate,
  embedded = false,
}: IsaiSensitivityChartProps) {
  const [hoveredRate, setHoveredRate] = useState<number | null>(null);

  const points = useMemo(() => {
    const rates = [1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5];
    return rates.map((rate) => ({
      rate,
      tax: Math.max(0, value) * (rate / 100),
    }));
  }, [value]);

  const width = 420;
  const height = 175;
  const pad = { top: 14, right: 12, bottom: 30, left: 52 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const maxTax = Math.max(1, (Math.max(0, value) * 4.5) / 100) * 1.12;
  const xScale = useMemo(() => createLinearScale([1.5, 4.5], [0, innerW]), [innerW]);
  const yScale = useMemo(() => createLinearScale([0, maxTax], [innerH, 0]), [innerH, maxTax]);

  const coords = useMemo(
    () => points.map((d) => ({ x: xScale(d.rate), y: yScale(d.tax) })),
    [points, xScale, yScale],
  );
  const linePath = useMemo(() => monotoneLinePath(coords), [coords]);
  const areaPath = useMemo(() => monotoneAreaPath(coords, innerH), [coords, innerH]);

  const activeRate = hoveredRate ?? currentRate;
  const clampedRate = Math.min(4.5, Math.max(1.5, Number.isFinite(activeRate) ? activeRate : 2));
  const activeTax = Math.max(0, value) * ((Number.isFinite(activeRate) ? activeRate : 0) / 100);

  return (
    <div
      data-d3-chart="isai-sensitivity"
      className={embedded ? "border-t border-border py-6" : "border-t border-border p-5 sm:p-6"}
    >
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-muted-foreground">Sensibilidad por tasa (1.5% - 4.5%)</span>
        <span className="font-sans tabular-nums text-foreground">
          Tasa <strong className="font-semibold text-primary">{(Number.isFinite(activeRate) ? activeRate : 0).toFixed(1)}%</strong>:{" "}
          <strong className="font-semibold">{mxn.format(activeTax)}</strong>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Curva de sensibilidad del impuesto ISAI por porcentaje"
        className="h-auto w-full overflow-visible select-none"
        onMouseLeave={() => setHoveredRate(null)}
      >
        <g transform={`translate(${pad.left},${pad.top})`}>
          {yScale.ticks(3).map((tick) => (
            <g key={tick} transform={`translate(0,${yScale(tick)})`}>
              <line x1={0} x2={innerW} stroke="var(--color-border)" strokeDasharray="2 3" />
              <text x={-10} dy="0.32em" textAnchor="end" className="fill-ink-tertiary font-sans text-[12px] tabular-nums">
                {formatCompactMxn(tick)}
              </text>
            </g>
          ))}
          {points.map((pt) => (
            <text
              key={pt.rate}
              x={xScale(pt.rate)}
              y={innerH + 22}
              textAnchor={pt.rate === 1.5 ? "start" : pt.rate === 4.5 ? "end" : "middle"}
              className="fill-ink-tertiary font-sans text-[12px] tabular-nums"
            >
              {pt.rate.toFixed(1)}%
            </text>
          ))}
          <path d={areaPath} fill="var(--color-primary)" fillOpacity={0.12} />
          <path d={linePath} fill="none" stroke="var(--color-primary)" strokeWidth={2} />
          <circle
            cx={xScale(clampedRate)}
            cy={yScale(Math.min(maxTax, Math.max(0, value) * (clampedRate / 100)))}
            r={4.5}
            fill="var(--color-primary)"
            stroke="var(--color-background)"
            strokeWidth={1.75}
          />
          {points.map((pt) => {
            const stepW = innerW / (points.length - 1);
            return (
              <rect
                key={pt.rate}
                x={Math.max(0, xScale(pt.rate) - stepW / 2)}
                y={0}
                width={stepW}
                height={innerH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredRate(pt.rate)}
                onClick={() => setHoveredRate(pt.rate)}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
