import { describe, expect, it } from "vitest";
import { motorcycles, BRANDS, CATEGORIES } from "@/data";
import {
  applyFilters,
  countActiveFilters,
  DEFAULT_FILTERS,
  filtersFromSearchParams,
  filtersToSearchParams,
  matchesQuery,
  type Filters,
} from "@/lib/filters";

const f = (over: Partial<Filters>): Filters => ({ ...DEFAULT_FILTERS, ...over });
const valid = { brands: BRANDS, categories: CATEGORIES };

describe("busca", () => {
  it("encontra pelo apelido popular", () => {
    const r = applyFilters(motorcycles, f({ q: "titanzinha" }));
    expect(r.map((m) => m.slug)).toEqual(["honda-cg-160"]);
  });

  it("ignora acentos e maiúsculas", () => {
    const r = applyFilters(motorcycles, f({ q: "TENERE" }));
    expect(r[0].slug).toBe("yamaha-tenere-700");
  });

  it("exige todos os termos (AND)", () => {
    expect(applyFilters(motorcycles, f({ q: "honda bros" })).map((m) => m.slug)).toEqual(["honda-nxr-160-bros"]);
    expect(applyFilters(motorcycles, f({ q: "yamaha bros" }))).toHaveLength(0);
  });

  it("busca vazia combina com tudo", () => {
    expect(matchesQuery(motorcycles[0], "   ")).toBe(true);
  });
});

describe("filtros", () => {
  it("filtra por marca e categoria ao mesmo tempo", () => {
    const r = applyFilters(motorcycles, f({ brands: ["Honda"], categories: ["scooter"] }));
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((m) => m.brand === "Honda" && m.category === "scooter")).toBe(true);
  });

  it("respeita faixas de cilindrada, potência, peso e preço", () => {
    const r = applyFilters(
      motorcycles,
      f({ ccMin: 150, ccMax: 300, powerMax: 25, weightMax: 150, priceMax: 25000 }),
    );
    expect(r.length).toBeGreaterThan(0);
    for (const m of r) {
      expect(m.displacementCc).toBeGreaterThanOrEqual(150);
      expect(m.displacementCc).toBeLessThanOrEqual(300);
      expect(m.powerCv).toBeLessThanOrEqual(25);
      expect(m.weightKg).toBeLessThanOrEqual(150);
      expect(m.priceBRL).toBeLessThanOrEqual(25000);
    }
  });

  it("filtro A2 deixa só motos até 35 kW", () => {
    const r = applyFilters(motorcycles, f({ a2: true }));
    expect(r.every((m) => m.powerCv <= 47.65)).toBe(true);
    expect(r.some((m) => m.slug === "kawasaki-z900")).toBe(false);
  });

  it("filtro top Brasil devolve as 10 mais vendidas", () => {
    expect(applyFilters(motorcycles, f({ topBr: true }))).toHaveLength(10);
  });
});

describe("ordenação", () => {
  it("ordena por popularidade com a CG em primeiro", () => {
    expect(applyFilters(motorcycles, f({}))[0].slug).toBe("honda-cg-160");
  });

  it("ordena por preço crescente", () => {
    const prices = applyFilters(motorcycles, f({ sort: "preco-asc" })).map((m) => m.priceBRL);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("ordena pela melhor relação peso/potência", () => {
    const r = applyFilters(motorcycles, f({ sort: "relacao-peso-potencia" }));
    expect(["bmw-s-1000-rr", "ducati-panigale-v4"]).toContain(r[0].slug);
  });
});

describe("sincronização com a URL", () => {
  it("ida e volta preserva os filtros", () => {
    const original = f({
      q: "naked",
      brands: ["Honda", "Yamaha"],
      categories: ["naked"],
      powerMin: 20,
      priceMax: 60000,
      abs: true,
      sort: "potencia-desc",
    });
    const params = filtersToSearchParams(original);
    expect(params.get("marca")).toBe("Honda,Yamaha");
    expect(filtersFromSearchParams(params, valid)).toEqual(original);
  });

  it("descarta valores inválidos da URL", () => {
    const p = new URLSearchParams("marca=Honda,Fake&cat=voadora&powerMin=abc&ordem=hack");
    const r = filtersFromSearchParams(p, valid);
    expect(r.brands).toEqual(["Honda"]);
    expect(r.categories).toEqual([]);
    expect(r.powerMin).toBeUndefined();
    expect(r.sort).toBe("popularidade");
  });

  it("filtros padrão geram URL limpa e zero filtros ativos", () => {
    expect(filtersToSearchParams(DEFAULT_FILTERS).toString()).toBe("");
    expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0);
    expect(countActiveFilters(f({ q: "x", brands: ["BMW"], abs: true }))).toBe(3);
  });
});
