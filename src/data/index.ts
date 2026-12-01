import { motorcycles } from "./motorcycles";
import type { Brand, Category, Motorcycle } from "./types";
import { CATEGORY_LABEL } from "./meta";

export { motorcycles };
export * from "./types";

export const BRANDS = Array.from(new Set(motorcycles.map((m) => m.brand))).sort((a, b) =>
  a.localeCompare(b, "pt-BR"),
) as Brand[];

export const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];

const bySlug = new Map(motorcycles.map((m) => [m.slug, m]));

export function getMotorcycle(slug: string): Motorcycle | undefined {
  return bySlug.get(slug);
}

export function fullName(m: Motorcycle): string {
  return `${m.brand} ${m.model}`;
}

export function topBrazil(list: Motorcycle[] = motorcycles): Motorcycle[] {
  return list
    .filter((m) => m.brRank)
    .sort((a, b) => a.brRank!.position - b.brRank!.position);
}

/**
 * Motos parecidas: mesma categoria pesa mais, depois proximidade de
 * potência, preço e peso (distância normalizada).
 */
export function similarMotorcycles(m: Motorcycle, n = 4, list: Motorcycle[] = motorcycles): Motorcycle[] {
  const dist = (o: Motorcycle) =>
    Math.abs(Math.log(o.powerCv / m.powerCv)) +
    Math.abs(Math.log(o.priceBRL / m.priceBRL)) +
    0.5 * Math.abs(Math.log(o.weightKg / m.weightKg)) +
    (o.category === m.category ? 0 : 0.8);
  return list
    .filter((o) => o.slug !== m.slug)
    .map((o) => ({ o, d: dist(o) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((x) => x.o);
}
