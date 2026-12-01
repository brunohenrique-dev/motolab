import type { Brand, Category, Motorcycle } from "@/data/types";
import { computeMetrics } from "./metrics";
import { normalize } from "./format";

export type SortKey =
  | "popularidade"
  | "preco-asc"
  | "preco-desc"
  | "potencia-desc"
  | "peso-asc"
  | "cc-desc"
  | "economia-desc"
  | "relacao-peso-potencia"
  | "nome";

export const SORT_LABEL: Record<SortKey, string> = {
  popularidade: "Mais vendidas no Brasil",
  "preco-asc": "Menor preço",
  "preco-desc": "Maior preço",
  "potencia-desc": "Mais potentes",
  "peso-asc": "Mais leves",
  "cc-desc": "Maior cilindrada",
  "economia-desc": "Mais econômicas",
  "relacao-peso-potencia": "Melhor relação peso/potência",
  nome: "Nome (A–Z)",
};

export interface Filters {
  q: string;
  brands: Brand[];
  categories: Category[];
  ccMin?: number;
  ccMax?: number;
  powerMin?: number;
  powerMax?: number;
  weightMax?: number;
  priceMin?: number;
  priceMax?: number;
  beginner: boolean;
  a2: boolean;
  abs: boolean;
  topBr: boolean;
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = {
  q: "",
  brands: [],
  categories: [],
  beginner: false,
  a2: false,
  abs: false,
  topBr: false,
  sort: "popularidade",
};

/** Texto pesquisável: marca, modelo, apelidos, categoria e origem. */
export function searchText(m: Motorcycle): string {
  return normalize([m.brand, m.model, ...m.nicknames, m.category, m.origin].join(" "));
}

export function matchesQuery(m: Motorcycle, q: string): boolean {
  const terms = normalize(q).split(" ").filter(Boolean);
  if (terms.length === 0) return true;
  const hay = searchText(m);
  return terms.every((t) => hay.includes(t));
}

const inRange = (v: number, min?: number, max?: number) =>
  (min === undefined || v >= min) && (max === undefined || v <= max);

export function applyFilters(list: Motorcycle[], f: Filters): Motorcycle[] {
  const out = list.filter((m) => {
    if (!matchesQuery(m, f.q)) return false;
    if (f.brands.length && !f.brands.includes(m.brand)) return false;
    if (f.categories.length && !f.categories.includes(m.category)) return false;
    if (!inRange(m.displacementCc, f.ccMin, f.ccMax)) return false;
    if (!inRange(m.powerCv, f.powerMin, f.powerMax)) return false;
    if (!inRange(m.weightKg, undefined, f.weightMax)) return false;
    if (!inRange(m.priceBRL, f.priceMin, f.priceMax)) return false;
    const met = computeMetrics(m);
    if (f.beginner && !met.beginnerFriendly) return false;
    if (f.a2 && !met.a2Compatible) return false;
    if (f.abs && !m.abs) return false;
    if (f.topBr && !m.brRank) return false;
    return true;
  });
  return sortMotorcycles(out, f.sort);
}

export function sortMotorcycles(list: Motorcycle[], sort: SortKey): Motorcycle[] {
  const arr = [...list];
  const rank = (m: Motorcycle) => m.brRank?.position ?? 999;
  const cmp: Record<SortKey, (a: Motorcycle, b: Motorcycle) => number> = {
    popularidade: (a, b) => rank(a) - rank(b) || a.priceBRL - b.priceBRL,
    "preco-asc": (a, b) => a.priceBRL - b.priceBRL,
    "preco-desc": (a, b) => b.priceBRL - a.priceBRL,
    "potencia-desc": (a, b) => b.powerCv - a.powerCv,
    "peso-asc": (a, b) => a.weightKg - b.weightKg,
    "cc-desc": (a, b) => b.displacementCc - a.displacementCc,
    "economia-desc": (a, b) => b.consumptionKmL - a.consumptionKmL,
    "relacao-peso-potencia": (a, b) => computeMetrics(a).kgPerCv - computeMetrics(b).kgPerCv,
    nome: (a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`, "pt-BR"),
  };
  return arr.sort(cmp[sort]);
}

// ───────────── Sincronização com a URL ─────────────

const NUM_KEYS = ["ccMin", "ccMax", "powerMin", "powerMax", "weightMax", "priceMin", "priceMax"] as const;
const BOOL_KEYS = ["beginner", "a2", "abs", "topBr"] as const;

export function filtersToSearchParams(f: Filters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set("q", f.q.trim());
  if (f.brands.length) p.set("marca", f.brands.join(","));
  if (f.categories.length) p.set("cat", f.categories.join(","));
  for (const k of NUM_KEYS) if (f[k] !== undefined) p.set(k, String(f[k]));
  for (const k of BOOL_KEYS) if (f[k]) p.set(k, "1");
  if (f.sort !== DEFAULT_FILTERS.sort) p.set("ordem", f.sort);
  return p;
}

export function filtersFromSearchParams(
  p: URLSearchParams,
  valid: { brands: readonly string[]; categories: readonly string[] },
): Filters {
  const list = (key: string, allowed: readonly string[]) =>
    (p.get(key) ?? "").split(",").filter((v) => allowed.includes(v));
  const f: Filters = {
    ...DEFAULT_FILTERS,
    q: p.get("q") ?? "",
    brands: list("marca", valid.brands) as Brand[],
    categories: list("cat", valid.categories) as Category[],
  };
  for (const k of NUM_KEYS) {
    const raw = p.get(k);
    const n = raw === null ? NaN : Number(raw);
    if (Number.isFinite(n)) f[k] = n;
  }
  for (const k of BOOL_KEYS) f[k] = p.get(k) === "1";
  const sort = p.get("ordem");
  if (sort && sort in SORT_LABEL) f.sort = sort as SortKey;
  return f;
}

export function countActiveFilters(f: Filters): number {
  let n = 0;
  if (f.q.trim()) n++;
  n += f.brands.length + f.categories.length;
  for (const k of NUM_KEYS) if (f[k] !== undefined) n++;
  for (const k of BOOL_KEYS) if (f[k]) n++;
  return n;
}
