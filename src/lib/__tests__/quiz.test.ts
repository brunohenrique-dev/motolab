import { describe, expect, it } from "vitest";
import { motorcycles } from "@/data";
import { BUDGET_RANGE, isComplete, recommend, scoreMotorcycle, type QuizAnswers } from "@/lib/quiz";

const base: QuizAnswers = {
  experiencia: "nunca",
  uso: "cidade",
  orcamento: "15a30",
  altura: "media",
  prioridade: "economia",
  cambio: "tanto-faz",
};

describe("recomendação do quiz", () => {
  it("devolve 3 motos ordenadas pela pontuação", () => {
    const r = recommend(base, motorcycles);
    expect(r).toHaveLength(3);
    expect(r[0].score).toBeGreaterThanOrEqual(r[1].score);
    expect(r[1].score).toBeGreaterThanOrEqual(r[2].score);
  });

  it("iniciante na cidade com orçamento baixo não recebe moto potente", () => {
    const r = recommend(base, motorcycles);
    expect(r.every((x) => x.moto.powerCv <= 26)).toBe(true);
  });

  it("nunca recomenda moto muito acima do orçamento", () => {
    for (const orcamento of Object.keys(BUDGET_RANGE) as QuizAnswers["orcamento"][]) {
      const [, max] = BUDGET_RANGE[orcamento];
      for (const rec of recommend({ ...base, orcamento }, motorcycles)) {
        expect(rec.moto.priceBRL).toBeLessThanOrEqual(max * 1.25);
      }
    }
  });

  it("quem quer terra recebe trail", () => {
    const r = recommend({ ...base, uso: "terra", experiencia: "pouca" }, motorcycles);
    expect(["trail", "bigtrail"]).toContain(r[0].moto.category);
  });

  it("experiente com orçamento alto e foco em pista recebe esportiva/naked potente", () => {
    const r = recommend(
      { ...base, experiencia: "experiente", uso: "esportivo", orcamento: "acima100", prioridade: "desempenho", cambio: "manual" },
      motorcycles,
    );
    expect(["esportiva", "naked"]).toContain(r[0].moto.category);
    expect(r[0].moto.powerCv).toBeGreaterThan(150);
  });

  it("preferência por câmbio automático favorece scooter/motoneta", () => {
    const r = recommend({ ...base, cambio: "automatico" }, motorcycles);
    expect(["scooter", "cub"]).toContain(r[0].moto.category);
  });

  it("viajante com R$ 60–100 mil recebe big trail", () => {
    const r = recommend(
      { ...base, experiencia: "experiente", uso: "viagem", orcamento: "60a100", prioridade: "conforto", altura: "alta" },
      motorcycles,
    );
    expect(r[0].moto.category).toBe("bigtrail");
  });

  it("compatibilidade fica entre 1 e 99 e há motivos legíveis", () => {
    for (const rec of recommend(base, motorcycles)) {
      expect(rec.match).toBeGreaterThanOrEqual(1);
      expect(rec.match).toBeLessThanOrEqual(99);
      expect(rec.reasons.length).toBeGreaterThan(0);
    }
  });

  it("piloto baixo pontua mais em moto de banco baixo", () => {
    const low = motorcycles.find((m) => m.slug === "honda-pop-110i")!;
    const high = motorcycles.find((m) => m.slug === "yamaha-lander-250")!;
    const a = { ...base, altura: "baixa" as const };
    expect(scoreMotorcycle(low, a).score).toBeGreaterThan(scoreMotorcycle(high, a).score);
  });

  it("isComplete detecta respostas faltando", () => {
    expect(isComplete(base)).toBe(true);
    expect(isComplete({ ...base, cambio: undefined })).toBe(false);
  });
});
