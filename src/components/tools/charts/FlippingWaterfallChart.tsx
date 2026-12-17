"use client";

import { useMemo } from "react";
import { createBandScale, createLinearScale } from "@/lib/chart-math";

interface FlippingWaterfallChartProps {
  buy: number;
  rehab: number;
  sellCosts: number;
  sale: number;
  profit: number;
}

interface BarDatum {
  key: string;
  label: string;
  value: number;
  color: string;
}

function formatCompactMxn(value: number) {
  const sign = value < 0 ? "-" : "";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${Math.round(abs / 1_000)}k`;
  return `${sign}$${Math.round(abs)}`;
}

/** Gráfica comparativa de costos, precio de salida y utilidad neta en compra-remodelación. */
export function FlippingWaterfallChart({
  buy,
  rehab,
  sellCosts,
  sale,
  profit,
}: FlippingWaterfallChartProps) {
  const bars = useMemo<BarDatum[]>(
    () => [
      { key: "buy", label: "Compra", value: Math.max(0, buy), color: "#848E9C" },
      { key: "rehab", label: "Mejoras", value: Math.max(0, rehab), color: "#5E6673" },
      { key: "costs", label: "Costos", value: Math.max(0, sellCosts), color: "#F0B90B" },
      { key: "sale", label: "Salida", value: Math.max(0, sale), color: "#EAECEF" },
      {
        key: "profit",
        label: profit >= 0 ? "Utilidad" : "Déficit",
        value: profit,
        color: profit >= 0 ? "#0ECB81" : "#F6465D",
      },
    ],
    [buy, profit, rehab, sale, sellCosts],
  );

  const width = 540;
  const height = 185;
  const pad = { top: 24, right: 12, bottom: 28, left: 12 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const minVal = Math.min(0, ...bars.map((b) => b.value));
  const maxVal = Math.max(1, ...bars.map((b) => b.value)) * 1.12;

  const xScale = useMemo(
    () => createBandScale(bars.map((b) => b.key), [0, innerW], 0.28),
    [bars, innerW],
  );
  const yScale = useMemo(
    () => createLinearScale([minVal, maxVal], [innerH, 0]),
    [innerH, maxVal, minVal],
  );

  const zeroY = yScale(0);

  return (
    <div data-d3-chart="flipping-waterfall" className="border-t border-[#2B3139] p-5 sm:p-6">
      <p className="mb-3 property-tag-type text-[#848E9C]">Estructura financiera del proyecto</p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Comparativa de compra, remodelación, costos de venta, salida y utilidad"
        className="h-auto w-full overflow-visible select-none"
      >
        <g transform={`translate(${pad.left},${pad.top})`}>
          <line x1={0} x2={innerW} y1={zeroY} y2={zeroY} stroke="#2B3139" strokeWidth={1.25} />
          {bars.map((bar) => {
            const x = xScale(bar.key);
            const bw = xScale.bandwidth();
            const y = bar.value >= 0 ? yScale(bar.value) : zeroY;
            const barH = Math.max(2, Math.abs(yScale(bar.value) - zeroY));
            const labelY = bar.value >= 0 ? y - 7 : y + barH + 12;

            return (
              <g key={bar.key}>
                <rect
                  x={x}
                  y={y}
                  width={bw}
                  height={barH}
                  rx={4}
                  fill={bar.color}
                  className="transition-[y,height] duration-300 ease-out"
                />
                <text
                  x={x + bw / 2}
                  y={labelY}
                  textAnchor="middle"
                  className="fill-[#EAECEF] text-[10px] font-semibold tabular-nums"
                >
                  {formatCompactMxn(bar.value)}
                </text>
                <text
                  x={x + bw / 2}
                  y={innerH + 18}
                  textAnchor="middle"
                  className="fill-[#848E9C] text-[10px]"
                >
                  {bar.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
