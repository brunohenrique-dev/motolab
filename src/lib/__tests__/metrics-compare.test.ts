import { describe, expect, it } from "vitest";
import { getMotorcycle, motorcycles } from "@/data";
import { A2_LIMIT_CV, computeMetrics, computeStats } from "@/lib/metrics";
import { COMPARE_ROWS, parseCompareParam, scoreboard, winners } from "@/lib/compare";

const cg = getMotorcycle("honda-cg-160")!;
const busa = getMotorcycle("suzuki-hayabusa")!;
const pop = getMotorcycle("honda-pop-110i")!;

describe("métricas", () => {
  it("calcula peso/potência e autonomia", () => {
    const m = computeMetrics(cg);
    expect(m.kgPerCv).toBeCloseTo(117 / 15.1, 5);
    expect(m.rangeKm).toBe(14 * 40);
    expect(m.cvPerTon).toBeCloseTo((15.1 / 117) * 1000, 5);
  });

  it("limite A2 ≈ 47,6 cv", () => {
    expect(A2_LIMIT_CV).toBeCloseTo(47.59, 1);
    expect(computeMetrics(cg).a2Compatible).toBe(true);
    expect(computeMetrics(busa).a2Compatible).toBe(false);
  });

  it("notas ficam entre 0 e 100 para toda a base", () => {
    for (const m of motorcycles) {
      for (const v of Object.values(computeStats(m))) {
        expect(v).toBeGreaterThanOrEqual(0);
        expect(v).toBeLessThanOrEqual(100);
      }
    }
  });

  it("Hayabusa tem mais desempenho e a Pop mais economia", () => {
    expect(computeStats(busa).desempenho).toBeGreaterThan(computeStats(pop).desempenho);
    expect(computeStats(pop).economia).toBeGreaterThan(computeStats(busa).economia);
  });
});

describe("comparador", () => {
  it("aponta o vencedor de cada linha", () => {
    const power = COMPARE_ROWS.find((r) => r.key === "power")!;
    const price = COMPARE_ROWS.find((r) => r.key === "price")!;
    expect(winners(power, [cg, busa, pop])).toEqual([busa.slug]);
    expect(winners(price, [cg, busa, pop])).toEqual([pop.slug]);
  });

  it("não marca vencedor com uma moto só ou empate total", () => {
    const power = COMPARE_ROWS.find((r) => r.key === "power")!;
    expect(winners(power, [cg])).toEqual([]);
    expect(winners(power, [cg, cg])).toEqual([]);
  });

  it("placar soma vitórias de todas as linhas", () => {
    const s = scoreboard([cg, busa]);
    const total = Object.values(s).reduce((a, b) => a + b, 0);
    expect(total).toBeGreaterThan(0);
    expect(total).toBeLessThanOrEqual(COMPARE_ROWS.length);
  });

  it("lê a URL removendo duplicados, inválidos e passando do limite", () => {
    const valid = (s: string) => !!getMotorcycle(s);
    expect(
      parseCompareParam("honda-cg-160,honda-cg-160,xxx,suzuki-hayabusa,honda-pop-110i,honda-biz-125", valid),
    ).toEqual(["honda-cg-160", "suzuki-hayabusa", "honda-pop-110i"]);
    expect(parseCompareParam(null, valid)).toEqual([]);
  });
});
