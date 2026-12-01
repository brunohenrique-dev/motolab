import type { Motorcycle } from "@/data/types";

/** Fator de conversão: 1 kW = 1,35962 cv. */
export const KW_PER_CV = 1 / 1.35962;
/** Limite europeu da carteira A2: 35 kW. */
export const A2_LIMIT_CV = 35 / KW_PER_CV; // ≈ 47,6 cv

export const FUEL_PRICE_BRL = 6.3;

export interface Metrics {
  /** Quilos que cada cv precisa empurrar (menor = mais esperta). */
  kgPerCv: number;
  /** cv por tonelada (maior = melhor). */
  cvPerTon: number;
  /** Torque por tonelada (kgf·m/t). */
  torquePerTon: number;
  /** Autonomia estimada (km). */
  rangeKm: number;
  /** Custo de combustível por 100 km (R$). */
  fuelCostPer100: number;
  /** Preço por cv (R$/cv). */
  pricePerCv: number;
  /** Potência específica (cv por litro de cilindrada). */
  cvPerLiter: number;
  a2Compatible: boolean;
  beginnerFriendly: boolean;
}

export function computeMetrics(m: Motorcycle): Metrics {
  const kgPerCv = m.weightKg / m.powerCv;
  return {
    kgPerCv,
    cvPerTon: (m.powerCv / m.weightKg) * 1000,
    torquePerTon: (m.torqueKgfm / m.weightKg) * 1000,
    rangeKm: m.tankL * m.consumptionKmL,
    fuelCostPer100: (100 / m.consumptionKmL) * FUEL_PRICE_BRL,
    pricePerCv: m.priceBRL / m.powerCv,
    cvPerLiter: m.powerCv / (m.displacementCc / 1000),
    a2Compatible: m.powerCv <= A2_LIMIT_CV + 0.05,
    beginnerFriendly: isBeginnerFriendly(m),
  };
}

/**
 * Heurística "boa para iniciante": potência moderada, peso controlável
 * e banco não muito alto.
 */
export function isBeginnerFriendly(m: Motorcycle): boolean {
  return m.powerCv <= 52 && m.weightKg <= 200 && m.seatHeightMm <= 840;
}

/** Faixas usadas para normalizar notas 0–100 (escala logarítmica). */
const RANGES = {
  power: [8, 216],
  torque: [0.9, 15.8],
  weight: [89, 317],
  consumption: [13, 55],
  range: [180, 650],
  price: [10000, 185000],
} as const;

const clamp = (v: number) => Math.max(0, Math.min(100, v));
const logScore = (v: number, [min, max]: readonly [number, number]) =>
  clamp(((Math.log(v) - Math.log(min)) / (Math.log(max) - Math.log(min))) * 100);

export interface Stats {
  desempenho: number;
  torque: number;
  leveza: number;
  economia: number;
  autonomia: number;
  preco: number;
}

export const STAT_LABEL: Record<keyof Stats, string> = {
  desempenho: "Desempenho",
  torque: "Torque",
  leveza: "Leveza",
  economia: "Economia",
  autonomia: "Autonomia",
  preco: "Preço acessível",
};

/** Notas de 0 a 100 usadas no gráfico radar e no quiz. */
export function computeStats(m: Motorcycle): Stats {
  const met = computeMetrics(m);
  return {
    desempenho: Math.round(logScore(m.powerCv, RANGES.power)),
    torque: Math.round(logScore(m.torqueKgfm, RANGES.torque)),
    leveza: Math.round(100 - logScore(m.weightKg, RANGES.weight)),
    economia: Math.round(logScore(m.consumptionKmL, RANGES.consumption)),
    autonomia: Math.round(logScore(met.rangeKm, RANGES.range)),
    preco: Math.round(100 - logScore(m.priceBRL, RANGES.price)),
  };
}
