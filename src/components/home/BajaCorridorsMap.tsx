"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionShell } from "@/components/blocks/section-shell";
import { createLinearScale } from "@/lib/chart-math";
import { ensureGsapRegistered, GSAP_EASE, MOTION_MEDIA } from "@/lib/gsap-register";

type CorridorCounts = Record<string, number>;

interface CorridorNode {
  id: string;
  name: string;
  city: string;
  focus: string;
  summary: string;
  zoneQuery: string;
  /** Coordenadas esquemáticas normalizadas [0..100] sobre Baja California Norte. */
  x: number;
  y: number;
}

const CORRIDORS: readonly CorridorNode[] = [
  {
    id: "playas",
    name: "Playas de Tijuana",
    city: "Tijuana",
    focus: "Residencial costero",
    summary: "Casas frente al mar, departamentos y fraccionamientos privados con salida al corredor escénico.",
    zoneQuery: "Playas",
    x: 16,
    y: 24,
  },
  {
    id: "zona-rio",
    name: "Zona Río",
    city: "Tijuana",
    focus: "Corporativo y comercial",
    summary: "Oficinas, consultorios, locales de alto flujo y torres mixtas a minutos de la garita de San Ysidro.",
    zoneQuery: "Zona Río",
    x: 34,
    y: 22,
  },
  {
    id: "chapultepec",
    name: "Chapultepec y Cacho",
    city: "Tijuana",
    focus: "Residencial consolidado",
    summary: "Colonias tradicionales de alta demanda con conectividad central y valor patrimonial probado.",
    zoneQuery: "Chapultepec",
    x: 38,
    y: 38,
  },
  {
    id: "otay",
    name: "Otay Industrial",
    city: "Tijuana",
    focus: "Industrial y logística",
    summary: "Naves, bodegas y patios de maniobra junto al cruce comercial de Otay y el aeropuerto.",
    zoneQuery: "Otay",
    x: 56,
    y: 24,
  },
  {
    id: "tecate",
    name: "Tecate",
    city: "Tecate",
    focus: "Industrial y terrenos",
    summary: "Parques industriales ligeros, reservas de tierra y conectividad hacia el corredor este.",
    zoneQuery: "Tecate",
    x: 84,
    y: 30,
  },
  {
    id: "rosarito",
    name: "Rosarito",
    city: "Playas de Rosarito",
    focus: "Residencial y turístico",
    summary: "Condominios, terrenos y residencias sobre la franja costera a 25 minutos de Tijuana.",
    zoneQuery: "Rosarito",
    x: 24,
    y: 60,
  },
  {
    id: "ensenada",
    name: "Ensenada",
    city: "Ensenada",
    focus: "Patrimonial y puerto",
    summary: "Propiedades residenciales, comerciales y proyectos vinculados al corredor puerto-valle.",
    zoneQuery: "Ensenada",
    x: 42,
    y: 86,
  },
] as const;

const EDGES: readonly [string, string][] = [
  ["playas", "zona-rio"],
  ["zona-rio", "chapultepec"],
  ["zona-rio", "otay"],
  ["chapultepec", "otay"],
  ["otay", "tecate"],
  ["playas", "rosarito"],
  ["chapultepec", "rosarito"],
  ["rosarito", "ensenada"],
];

function edgePath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.abs(b.x - a.x) * 0.08;
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

/**
 * Mapa interactivo esquemático de corredores de Baja California (SVG escalado + GSAP draw-in).
 * Alimentado por conteos públicos reales de Supabase sin claims inventados.
 */
export function BajaCorridorsMap({ counts }: { counts: CorridorCounts }) {
  const [selectedId, setSelectedId] = useState<string>("zona-rio");
  const svgRef = useRef<SVGSVGElement>(null);

  const width = 480;
  const height = 285;
  const xScale = createLinearScale([0, 100], [28, width - 28]);
  const yScale = createLinearScale([0, 100], [34, height - 26]);

  const byId = new Map(
    CORRIDORS.map((c) => [c.id, { ...c, sx: xScale(c.x), sy: yScale(c.y) }] as const),
  );

  const active = CORRIDORS.find((c) => c.id === selectedId) ?? CORRIDORS[0];
  const activeCount = counts[active.id] ?? 0;

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      MOTION_MEDIA.allowMotion,
      () => {
        if (!svgRef.current) return;
        const paths = Array.from(svgRef.current.querySelectorAll<SVGPathElement>("[data-corridor-edge]"));
        paths.forEach((pathEl) => {
          const length = pathEl.getTotalLength();
          gsap.fromTo(
            pathEl,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: GSAP_EASE.editorial,
              scrollTrigger: {
                trigger: svgRef.current,
                start: "top 82%",
                once: true,
              },
            },
          );
        });
      },
      svgRef,
    );

    return () => mm.revert();
  }, []);

  return (
    <SectionShell
      id="corredores"
      dataSection="home-corridors"
      title="Cobertura en Baja California."
      subtitle="Siete corredores activos."
      titleId="home-corridors-title"
      description="Explora las zonas donde evaluamos precio real, documentación y colocación."
      spacing="compact"
    >
      <div
        data-d3-chart="baja-corridors-map"
        className="grid min-w-0 gap-6 overflow-hidden rounded-3xl border border-border bg-surface-subtle p-4 sm:gap-8 sm:p-7 lg:grid-cols-12 lg:items-center lg:p-8"
      >
        {/* Mapa esquemático interactivo */}
        <div className="min-w-0 lg:col-span-7">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label="Mapa interactivo de corredores inmobiliarios de Baja California"
            className="h-auto w-full select-none"
          >
            {/* Retícula cartográfica sutil */}
            {[25, 50, 75].map((pct) => (
              <g key={pct}>
                <line
                  x1={xScale(pct)}
                  x2={xScale(pct)}
                  y1={12}
                  y2={height - 12}
                  stroke="var(--color-border)"
                  strokeOpacity={0.75}
                  strokeDasharray="2 4"
                />
                <line
                  x1={12}
                  x2={width - 12}
                  y1={yScale(pct)}
                  y2={yScale(pct)}
                  stroke="var(--color-border)"
                  strokeOpacity={0.75}
                  strokeDasharray="2 4"
                />
              </g>
            ))}

            {/* Línea costera esquemática del Pacífico */}
            <path
              d={`M ${xScale(8)} ${yScale(12)} Q ${xScale(10)} ${yScale(45)}, ${xScale(16)} ${yScale(68)} T ${xScale(32)} ${yScale(96)}`}
              fill="none"
              stroke="var(--color-border-strong)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            <text
              x={xScale(5)}
              y={yScale(58)}
              className="fill-ink-tertiary font-sans text-[10px] font-medium uppercase tracking-[0.14em]"
              transform={`rotate(-78, ${xScale(5)}, ${yScale(58)})`}
            >
              Pacífico
            </text>

            {/* Conexiones entre corredores */}
            {EDGES.map(([fromId, toId]) => {
              const from = byId.get(fromId);
              const to = byId.get(toId);
              if (!from || !to) return null;
              const isHighlighted = fromId === selectedId || toId === selectedId;
              return (
                <path
                  key={`${fromId}-${toId}`}
                  data-corridor-edge=""
                  d={edgePath({ x: from.sx, y: from.sy }, { x: to.sx, y: to.sy })}
                  fill="none"
                  stroke={isHighlighted ? "var(--color-primary)" : "var(--color-border-hover)"}
                  strokeOpacity={isHighlighted ? 0.9 : 0.65}
                  strokeWidth={isHighlighted ? 2.25 : 1.35}
                  className="transition-[stroke,stroke-opacity] duration-200"
                />
              );
            })}

            {/* Nodos de corredor */}
            {CORRIDORS.map((corridor) => {
              const pt = byId.get(corridor.id);
              if (!pt) return null;
              const isActive = corridor.id === selectedId;
              const count = counts[corridor.id] ?? 0;

              const labelX =
                corridor.id === "playas"
                  ? -12
                  : corridor.id === "zona-rio"
                    ? 0
                    : corridor.id === "otay"
                      ? 6
                      : corridor.id === "tecate"
                        ? 0
                        : 12;
              const labelY =
                corridor.id === "playas"
                  ? 20
                  : corridor.id === "zona-rio"
                    ? -16
                    : corridor.id === "otay"
                      ? -16
                      : corridor.id === "chapultepec"
                        ? 18
                        : corridor.id === "tecate"
                          ? 20
                          : 5;
              const labelAnchor =
                corridor.id === "playas"
                  ? "start"
                  : corridor.id === "zona-rio" || corridor.id === "otay"
                    ? "middle"
                    : corridor.id === "tecate"
                      ? "end"
                      : "start";

              return (
                <g
                  key={corridor.id}
                  transform={`translate(${pt.sx},${pt.sy})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setSelectedId(corridor.id)}
                  onClick={() => setSelectedId(corridor.id)}
                >
                  {isActive && (
                    <circle
                      r={16}
                      fill="var(--color-primary)"
                      fillOpacity={0.14}
                      stroke="var(--color-primary)"
                      strokeOpacity={0.5}
                      strokeWidth={1}
                    />
                  )}
                  <circle
                    r={isActive ? 7 : 5}
                    fill={isActive ? "var(--color-primary)" : "var(--color-surface)"}
                    stroke={isActive ? "var(--color-background)" : "var(--color-ink-tertiary)"}
                    strokeWidth={1.75}
                    className="transition-[fill,stroke] duration-200"
                  />
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={labelAnchor}
                    className={
                      isActive
                        ? "fill-foreground text-[13px] font-medium"
                        : "fill-muted-foreground text-[12px] font-normal"
                    }
                  >
                    {corridor.name}
                    {count > 0 ? ` (${count})` : ""}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selector accesible por teclado + ficha del corredor */}
        <div className="flex min-w-0 flex-col justify-between gap-5 border-t border-border pt-5 sm:gap-6 sm:pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div
            role="tablist"
            aria-label="Seleccionar corredor"
            className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto no-scrollbar px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {CORRIDORS.map((corridor) => {
              const isActive = corridor.id === selectedId;
              return (
                <button
                  key={corridor.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(corridor.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isActive
                      ? "border-foreground bg-foreground text-on-primary"
                      : "border-border-strong bg-surface text-muted-foreground hover:border-border-hover hover:text-foreground"
                  }`}
                >
                  {corridor.name}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" aria-live="polite" className="space-y-2.5 sm:space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
                {active.name}
              </h3>
              <span className="text-xs font-medium text-primary">{active.focus}</span>
            </div>
            <p className="text-body-sm leading-relaxed text-muted-foreground">{active.summary}</p>
            {activeCount > 0 && (
              <p className="text-xs font-medium tabular-nums text-success">
                {activeCount} {activeCount === 1 ? "propiedad disponible" : "propiedades disponibles"} en catálogo
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <Link
              href={`/inventario?zona=${encodeURIComponent(active.zoneQuery)}`}
              className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition-[background-color,transform] duration-180 ease-out hover:bg-primary-hover active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Explorar {active.name}
              <ArrowUpRight
                className="size-4 transition-transform duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/herramientas"
              className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            >
              Calcular escenarios
            </Link>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
