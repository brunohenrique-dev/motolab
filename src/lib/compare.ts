import type { Motorcycle } from "@/data/types";
import { computeMetrics } from "./metrics";
import { formatBRL, formatNumber } from "./format";

export interface CompareRow {
  key: string;
  label: string;
  /** "max" = maior vence, "min" = menor vence, null = sem vencedor. */
  better: "max" | "min" | null;
  value: (m: Motorcycle) => number;
  format: (v: number) => string;
}

export const COMPARE_ROWS: CompareRow[] = [
  { key: "price", label: "Preço (aprox.)", better: "min", value: (m) => m.priceBRL, format: formatBRL },
  { key: "cc", label: "Cilindrada", better: null, value: (m) => m.displacementCc, format: (v) => `${formatNumber(v, 1)} cm³` },
  { key: "power", label: "Potência", better: "max", value: (m) => m.powerCv, format: (v) => `${formatNumber(v, 1)} cv` },
  { key: "torque", label: "Torque", better: "max", value: (m) => m.torqueKgfm, format: (v) => `${formatNumber(v, 2)} kgf·m` },
  { key: "weight", label: "Peso", better: "min", value: (m) => m.weightKg, format: (v) => `${formatNumber(v)} kg` },
  { key: "kgcv", label: "Peso/potência", better: "min", value: (m) => computeMetrics(m).kgPerCv, format: (v) => `${formatNumber(v, 1)} kg/cv` },
  { key: "seat", label: "Altura do banco", better: "min", value: (m) => m.seatHeightMm, format: (v) => `${formatNumber(v)} mm` },
  { key: "consumption", label: "Consumo (aprox.)", better: "max", value: (m) => m.consumptionKmL, format: (v) => `${formatNumber(v)} km/l` },
  { key: "range", label: "Autonomia (estim.)", better: "max", value: (m) => computeMetrics(m).rangeKm, format: (v) => `${formatNumber(v)} km` },
  { key: "top", label: "Velocidade máx. (aprox.)", better: "max", value: (m) => m.topSpeedKmh, format: (v) => `${formatNumber(v)} km/h` },
  { key: "tank", label: "Tanque", better: "max", value: (m) => m.tankL, format: (v) => `${formatNumber(v, 1)} L` },
];

/** Retorna os slugs vencedores de uma linha (empates contam para todos). */
export function winners(row: CompareRow, bikes: Motorcycle[]): string[] {
  if (!row.better || bikes.length < 2) return [];
  const values = bikes.map(row.value);
  const best = row.better === "max" ? Math.max(...values) : Math.min(...values);
  if (values.every((v) => v === best)) return [];
  return bikes.filter((_, i) => values[i] === best).map((m) => m.slug);
}

/** Placar geral: quantas linhas cada moto venceu. */
export function scoreboard(bikes: Motorcycle[]): Record<string, number> {
  const score: Record<string, number> = Object.fromEntries(bikes.map((b) => [b.slug, 0]));
  for (const row of COMPARE_ROWS) for (const s of winners(row, bikes)) score[s]++;
  return score;
}

export const MAX_COMPARE = 3;

export function parseCompareParam(raw: string | null, valid: (slug: string) => boolean): string[] {
  if (!raw) return [];
  const unique = Array.from(new Set(raw.split(",").map((s) => s.trim()).filter(Boolean)));
  return unique.filter(valid).slice(0, MAX_COMPARE);
}
