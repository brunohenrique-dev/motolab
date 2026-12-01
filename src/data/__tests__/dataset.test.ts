import { describe, expect, it } from "vitest";
import { motorcycles, topBrazil, getMotorcycle, similarMotorcycles, CATEGORIES } from "@/data";

describe("dataset", () => {
  it("tem entre 40 e 60 motos com slugs únicos", () => {
    expect(motorcycles.length).toBeGreaterThanOrEqual(40);
    expect(motorcycles.length).toBeLessThanOrEqual(60);
    expect(new Set(motorcycles.map((m) => m.slug)).size).toBe(motorcycles.length);
  });

  it("todas têm apelido, curiosidade e números positivos", () => {
    for (const m of motorcycles) {
      expect(m.nicknames.length, m.slug).toBeGreaterThan(0);
      expect(m.facts.length, m.slug).toBeGreaterThan(0);
      for (const v of [m.powerCv, m.torqueKgfm, m.weightKg, m.priceBRL, m.tankL, m.consumptionKmL]) {
        expect(v, m.slug).toBeGreaterThan(0);
      }
      expect(CATEGORIES).toContain(m.category);
    }
  });

  it("top 10 do Brasil tem posições de 1 a 10 em ordem decrescente de vendas", () => {
    const top = topBrazil();
    expect(top.map((m) => m.brRank!.position)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (let i = 1; i < top.length; i++) {
      expect(top[i].brRank!.units).toBeLessThan(top[i - 1].brRank!.units);
    }
    expect(top[0].slug).toBe("honda-cg-160");
  });

  it("encontra moto pelo slug e sugere parecidas sem repetir a própria", () => {
    const bros = getMotorcycle("honda-nxr-160-bros")!;
    const sim = similarMotorcycles(bros, 4);
    expect(sim).toHaveLength(4);
    expect(sim.map((s) => s.slug)).not.toContain(bros.slug);
    expect(sim[0].category).toBe("trail");
  });
});
