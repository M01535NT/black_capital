/**
 * Motor matemático ligero para gráficas SVG (escalas lineales/banda, curvas cúbicas
 * monótonas Fritsch-Carlson y arcos radiales). Equivalente en precisión a d3-scale/d3-shape
 * sin inflar el bundle ni introducir dependencias externas sin bloquear en package-lock.json.
 */

export interface Point2D {
  x: number;
  y: number;
}

export function createLinearScale(
  domain: readonly [number, number],
  range: readonly [number, number],
) {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0;

  const scale = (value: number): number => {
    if (!Number.isFinite(value) || span === 0) return r0;
    return r0 + ((value - d0) / span) * (r1 - r0);
  };

  scale.ticks = (approxCount = 4): number[] => {
    const count = Math.max(2, approxCount);
    const lo = Math.min(d0, d1);
    const hi = Math.max(d0, d1);
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi === lo) return [lo];

    const rawStep = (hi - lo) / count;
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const normalized = rawStep / magnitude;
    const niceNorm = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
    const step = niceNorm * magnitude;

    const start = Math.ceil(lo / step) * step;
    const result: number[] = [];
    for (let v = start; v <= hi + step * 1e-6; v += step) {
      result.push(Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(10)));
      if (result.length > 16) break;
    }
    return result.length > 0 ? result : [lo, hi];
  };

  return scale;
}

export function createBandScale(
  domain: readonly string[],
  range: readonly [number, number],
  padding = 0.25,
) {
  const [r0, r1] = range;
  const n = domain.length;
  const total = r1 - r0;
  const step = n > 0 ? total / (n + padding) : 0;
  const bandwidth = Math.max(0, step * (1 - padding));
  const offset = r0 + (step - bandwidth) / 2;
  const indexMap = new Map<string, number>(domain.map((key, idx) => [key, idx] as const));

  const scale = (key: string): number => {
    const idx = indexMap.get(key);
    if (idx === undefined) return offset;
    return offset + idx * step;
  };

  scale.bandwidth = () => bandwidth;
  return scale;
}

/** Curva cúbica monótona (Fritsch-Carlson, sin sobreimpulsos). */
export function monotoneLinePath(points: readonly Point2D[]): string {
  const n = points.length;
  if (n === 0) return "";
  if (n === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  if (n === 2) {
    return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)} L ${points[1].x.toFixed(2)} ${points[1].y.toFixed(2)}`;
  }

  const dx: number[] = [];
  const dy: number[] = [];
  const slopes: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dxi = points[i + 1].x - points[i].x;
    const dyi = points[i + 1].y - points[i].y;
    dx.push(dxi);
    dy.push(dyi);
    slopes.push(dxi === 0 ? 0 : dyi / dxi);
  }

  const tangents: number[] = new Array<number>(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i++) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      const common = dx[i - 1] + dx[i];
      tangents[i] =
        (3 * common) /
        ((common + dx[i]) / slopes[i - 1] + (common + dx[i - 1]) / slopes[i]);
    }
  }

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = dx[i] / 3;
    const p0 = points[i];
    const p1 = points[i + 1];
    const c1x = p0.x + seg;
    const c1y = p0.y + tangents[i] * seg;
    const c2x = p1.x - seg;
    const c2y = p1.y - tangents[i + 1] * seg;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return d;
}

export function monotoneAreaPath(points: readonly Point2D[], baselineY: number): string {
  if (points.length === 0) return "";
  const linePart = monotoneLinePath(points);
  const first = points[0];
  const last = points[points.length - 1];
  return `${linePart} L ${last.x.toFixed(2)} ${baselineY.toFixed(2)} L ${first.x.toFixed(2)} ${baselineY.toFixed(2)} Z`;
}

export interface DonutInput {
  label: string;
  value: number;
  color: string;
}

export interface DonutSegment<T extends DonutInput> {
  data: T;
  path: string;
}

function polar(radius: number, angleRad: number) {
  return {
    x: radius * Math.cos(angleRad - Math.PI / 2),
    y: radius * Math.sin(angleRad - Math.PI / 2),
  };
}

function ringArcPath(innerR: number, outerR: number, startAngle: number, endAngle: number): string {
  const sweep = endAngle - startAngle;
  if (sweep <= 0.0001) return "";

  // Anillo completo (~2π): partir en dos semicírculos para que SVG arc no colapse.
  if (sweep >= Math.PI * 2 - 0.002) {
    const mid = startAngle + Math.PI;
    return `${ringArcPath(innerR, outerR, startAngle, mid)} ${ringArcPath(innerR, outerR, mid, endAngle - 0.002)}`;
  }

  const largeArc = sweep > Math.PI ? 1 : 0;
  const oStart = polar(outerR, startAngle);
  const oEnd = polar(outerR, endAngle);
  const iEnd = polar(innerR, endAngle);
  const iStart = polar(innerR, startAngle);

  return [
    `M ${oStart.x.toFixed(2)} ${oStart.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${oEnd.x.toFixed(2)} ${oEnd.y.toFixed(2)}`,
    `L ${iEnd.x.toFixed(2)} ${iEnd.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${iStart.x.toFixed(2)} ${iStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export function buildDonutArcs<T extends DonutInput>(
  items: readonly T[],
  innerRadius: number,
  outerRadius: number,
  padAngle = 0.03,
): DonutSegment<T>[] {
  const total = items.reduce((acc, item) => acc + Math.max(0, item.value), 0);
  if (total <= 0) return [];

  const nonZeroCount = items.filter((item) => item.value > 0).length;
  const effectivePad = nonZeroCount > 1 ? padAngle : 0;
  let cursor = 0;

  return items.map((item) => {
    const ratio = Math.max(0, item.value) / total;
    const sweep = ratio * Math.PI * 2;
    const start = cursor + effectivePad / 2;
    const end = cursor + sweep - effectivePad / 2;
    cursor += sweep;
    return {
      data: item,
      path: end > start ? ringArcPath(innerRadius, outerRadius, start, end) : "",
    };
  });
}
