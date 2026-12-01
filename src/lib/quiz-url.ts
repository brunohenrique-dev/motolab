import { QUESTIONS, type QuizAnswers } from "./quiz";

/** Codifica as respostas como "nunca.cidade.15a30..." para gerar um link compartilhável. */
export function encodeAnswers(a: QuizAnswers): string {
  return QUESTIONS.map((q) => a[q.id]).join(".");
}

export function decodeAnswers(raw: string | null): QuizAnswers | null {
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length !== QUESTIONS.length) return null;
  const out: Partial<Record<keyof QuizAnswers, string>> = {};
  for (let i = 0; i < QUESTIONS.length; i++) {
    const q = QUESTIONS[i];
    if (!q.options.some((o) => o.value === parts[i])) return null;
    out[q.id] = parts[i];
  }
  return out as QuizAnswers;
}
