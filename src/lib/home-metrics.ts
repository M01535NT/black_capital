import "server-only";
import { createClient } from "./supabase/server";

export type HomeMetrics = {
  properties: number | null;
  sectors: number;
  cities: number;
  advisors: number | null;
};

export type CorridorCounts = Record<string, number>;

const CORRIDOR_PATTERNS: Array<{ id: string; pattern: RegExp }> = [
  { id: "chapultepec", pattern: /chapultepec|hip[oó]dromo|agua caliente|cacho/i },
  { id: "zona-rio", pattern: /zona r[ií]o|r[ií]o tijuana|centro/i },
  { id: "otay", pattern: /otay|mesa de otay|garita|parque industrial/i },
  { id: "playas", pattern: /playas de tijuana|playas/i },
  { id: "rosarito", pattern: /rosarito/i },
  { id: "tecate", pattern: /tecate/i },
  { id: "ensenada", pattern: /ensenada|valle de guadalupe/i },
];

/** Public inventory and visible active advisors; never includes CRM totals. */
export async function getHomeMetrics(): Promise<HomeMetrics> {
  // Three business lines and four advertised service cities, not sales claims.
  const metrics: HomeMetrics = { properties: null, sectors: 3, cities: 4, advisors: null };
  try {
    const client = await createClient();
    const [properties, advisors] = await Promise.all([
      client.from("properties").select("id", { count: "exact", head: true }).eq("status", "Available"),
      client.from("agents").select("id", { count: "exact", head: true }).eq("is_active", true),
    ]);
    if (!properties.error) metrics.properties = properties.count ?? null;
    if (!advisors.error) metrics.advisors = advisors.count ?? null;
  } catch {
    /* Unavailable data stays unknown, rather than becoming a false zero. */
  }
  return metrics;
}

/** Public available listing counts grouped by Baja California corridor (never includes CRM data). */
export async function getCorridorCounts(): Promise<CorridorCounts> {
  const counts: CorridorCounts = {};
  for (const { id } of CORRIDOR_PATTERNS) counts[id] = 0;

  try {
    const client = await createClient();
    const { data, error } = await client
      .from("properties")
      .select("address")
      .eq("status", "Available")
      .limit(200);

    if (error || !Array.isArray(data)) return counts;

    for (const row of data) {
      const raw =
        typeof row.address === "string"
          ? row.address
          : row.address && typeof row.address === "object"
            ? JSON.stringify(row.address)
            : "";
      for (const { id, pattern } of CORRIDOR_PATTERNS) {
        if (pattern.test(raw)) {
          counts[id] = (counts[id] ?? 0) + 1;
          break;
        }
      }
    }
  } catch {
    /* Safe zero fallback when DB is unreachable during static render or preview. */
  }

  return counts;
}
