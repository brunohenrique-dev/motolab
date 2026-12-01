import { describe, expect, it } from "vitest";
import { decodeAnswers, encodeAnswers } from "@/lib/quiz-url";
import type { QuizAnswers } from "@/lib/quiz";

const a: QuizAnswers = {
  experiencia: "pouca",
  uso: "viagem",
  orcamento: "30a60",
  altura: "alta",
  prioridade: "conforto",
  cambio: "manual",
};

describe("link do resultado do quiz", () => {
  it("codifica e decodifica sem perder nada", () => {
    expect(encodeAnswers(a)).toBe("pouca.viagem.30a60.alta.conforto.manual");
    expect(decodeAnswers(encodeAnswers(a))).toEqual(a);
  });

  it("rejeita links incompletos ou adulterados", () => {
    expect(decodeAnswers(null)).toBeNull();
    expect(decodeAnswers("pouca.viagem")).toBeNull();
    expect(decodeAnswers("pouca.voar.30a60.alta.conforto.manual")).toBeNull();
  });
});
