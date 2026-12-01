import type { Category, Motorcycle } from "@/data/types";
import { computeStats } from "./metrics";
import { formatBRL } from "./format";

export type Experience = "nunca" | "pouca" | "experiente";
export type Usage = "cidade" | "trabalho" | "viagem" | "terra" | "esportivo" | "passeio";
export type Budget = "ate15" | "15a30" | "30a60" | "60a100" | "acima100";
export type Height = "baixa" | "media" | "alta";
export type Priority = "economia" | "desempenho" | "conforto" | "estilo" | "preco";
export type Gearbox = "tanto-faz" | "automatico" | "manual";

export interface QuizAnswers {
  experiencia: Experience;
  uso: Usage;
  orcamento: Budget;
  altura: Height;
  prioridade: Priority;
  cambio: Gearbox;
}

export interface QuizOption<T extends string> {
  value: T;
  label: string;
  hint?: string;
  emoji: string;
}

export interface QuizQuestion<K extends keyof QuizAnswers = keyof QuizAnswers> {
  id: K;
  title: string;
  options: QuizOption<QuizAnswers[K]>[];
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "experiencia",
    title: "Qual é a sua experiência pilotando moto?",
    options: [
      { value: "nunca", label: "Nunca pilotei / estou tirando a CNH", emoji: "🐣" },
      { value: "pouca", label: "Já piloto há pouco tempo", emoji: "🛵" },
      { value: "experiente", label: "Piloto há anos", emoji: "🏁" },
    ],
  },
  {
    id: "uso",
    title: "Para que você vai usar a moto, principalmente?",
    options: [
      { value: "cidade", label: "Dia a dia na cidade", emoji: "🏙️" },
      { value: "trabalho", label: "Trabalho / entregas", emoji: "📦" },
      { value: "viagem", label: "Viagens e estrada", emoji: "🛣️" },
      { value: "terra", label: "Estrada de terra e trilha leve", emoji: "⛰️" },
      { value: "esportivo", label: "Curvas, adrenalina, track day", emoji: "⚡" },
      { value: "passeio", label: "Passeio de fim de semana com estilo", emoji: "😎" },
    ],
  },
  {
    id: "orcamento",
    title: "Quanto você pretende investir (moto 0 km)?",
    options: [
      { value: "ate15", label: "Até R$ 15 mil", emoji: "🪙" },
      { value: "15a30", label: "R$ 15 mil a R$ 30 mil", emoji: "💵" },
      { value: "30a60", label: "R$ 30 mil a R$ 60 mil", emoji: "💰" },
      { value: "60a100", label: "R$ 60 mil a R$ 100 mil", emoji: "💎" },
      { value: "acima100", label: "Acima de R$ 100 mil", emoji: "👑" },
    ],
  },
  {
    id: "altura",
    title: "Qual é a sua altura?",
    options: [
      { value: "baixa", label: "Até 1,65 m", emoji: "📏" },
      { value: "media", label: "Entre 1,65 m e 1,80 m", emoji: "📐" },
      { value: "alta", label: "Acima de 1,80 m", emoji: "🦒" },
    ],
  },
  {
    id: "prioridade",
    title: "O que é mais importante para você?",
    options: [
      { value: "economia", label: "Gastar pouco combustível", emoji: "⛽" },
      { value: "desempenho", label: "Desempenho e aceleração", emoji: "🚀" },
      { value: "conforto", label: "Conforto e autonomia", emoji: "🛋️" },
      { value: "estilo", label: "Visual e personalidade", emoji: "🎨" },
      { value: "preco", label: "O menor preço possível", emoji: "🏷️" },
    ],
  },
  {
    id: "cambio",
    title: "Câmbio: você prefere…",
    options: [
      { value: "tanto-faz", label: "Tanto faz", emoji: "🤷" },
      { value: "automatico", label: "Sem embreagem (scooter/motoneta)", emoji: "🅰️" },
      { value: "manual", label: "Manual, com embreagem", emoji: "⚙️" },
    ],
  },
];

export const BUDGET_RANGE: Record<Budget, [number, number]> = {
  ate15: [0, 15000],
  "15a30": [15000, 30000],
  "30a60": [30000, 60000],
  "60a100": [60000, 100000],
  acima100: [100000, Infinity],
};

/** Afinidade (0 a 1) de cada categoria com cada tipo de uso. */
export const USAGE_AFFINITY: Record<Usage, Record<Category, number>> = {
  cidade: { street: 1, cub: 0.9, scooter: 1, naked: 0.75, trail: 0.6, esportiva: 0.35, custom: 0.4, bigtrail: 0.3 },
  trabalho: { street: 1, cub: 0.95, scooter: 0.8, trail: 0.7, naked: 0.4, esportiva: 0.1, custom: 0.15, bigtrail: 0.2 },
  viagem: { bigtrail: 1, naked: 0.6, custom: 0.7, esportiva: 0.55, trail: 0.6, scooter: 0.35, street: 0.3, cub: 0.05 },
  terra: { trail: 1, bigtrail: 0.95, street: 0.3, naked: 0.2, cub: 0.25, scooter: 0.1, custom: 0.05, esportiva: 0 },
  esportivo: { esportiva: 1, naked: 0.85, bigtrail: 0.35, trail: 0.2, street: 0.15, custom: 0.1, scooter: 0.05, cub: 0 },
  passeio: { custom: 1, naked: 0.8, esportiva: 0.6, bigtrail: 0.6, scooter: 0.45, trail: 0.4, street: 0.3, cub: 0.2 },
};

const AUTOMATIC: Category[] = ["scooter", "cub"];

export interface Recommendation {
  moto: Motorcycle;
  /** Pontuação bruta. */
  score: number;
  /** Compatibilidade de 0 a 100 (para exibir). */
  match: number;
  reasons: string[];
}

/**
 * Algoritmo de recomendação por pontuação ponderada.
 *
 * 1. Filtro duro: corta motos muito acima do orçamento (> 25% acima do teto).
 * 2. Soma pontos por critério (uso, orçamento, experiência, altura,
 *    prioridade e câmbio), cada um com peso próprio.
 * 3. Ordena e converte a pontuação para uma "compatibilidade" de 0–100.
 *
 * Tudo é determinístico e explicável: cada ponto gera um motivo legível.
 */
export function scoreMotorcycle(m: Motorcycle, a: QuizAnswers): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  const stats = computeStats(m);
  let score = 0;

  // 1) Uso — peso 35
  const aff = USAGE_AFFINITY[a.uso][m.category];
  score += aff * 35;
  if (aff >= 0.9) reasons.push("Perfeita para o tipo de uso que você escolheu");
  else if (aff >= 0.7) reasons.push("Combina bem com o seu uso");

  // 2) Orçamento — peso 25
  const [min, max] = BUDGET_RANGE[a.orcamento];
  if (m.priceBRL <= max && m.priceBRL >= min) {
    score += 25;
    reasons.push(`Cabe no orçamento (≈ ${formatBRL(m.priceBRL)})`);
  } else if (m.priceBRL < min) {
    // Abaixo do orçamento: ainda é boa, mas talvez "pouca moto" para o investimento.
    const ratio = m.priceBRL / Math.max(min, 1);
    score += 12 + 10 * ratio;
    if (ratio > 0.7) reasons.push("Abaixo do orçamento — sobra dinheiro para equipamentos");
  } else {
    const over = m.priceBRL / max - 1; // 0 a 0,25
    score += 25 - over * 120;
  }

  // 3) Experiência — peso 15 (pode penalizar)
  const p = m.powerCv;
  if (a.experiencia === "nunca") {
    if (p <= 26) {
      score += 15;
      reasons.push("Potência tranquila para quem está começando");
    } else if (p <= 50) score += 6;
    else score -= 25;
    if (m.weightKg > 200) score -= 8;
  } else if (a.experiencia === "pouca") {
    if (p <= 52) score += 15;
    else if (p <= 100) score += 6;
    else score -= 12;
  } else {
    score += 5 + Math.min(10, stats.desempenho / 10);
  }

  // 4) Altura x altura do banco — peso 10
  const seat = m.seatHeightMm;
  if (a.altura === "baixa") {
    if (seat <= 780) {
      score += 10;
      reasons.push("Banco baixo: os pés alcançam o chão com facilidade");
    } else if (seat <= 810) score += 5;
    else if (seat > 840) score -= 6;
  } else if (a.altura === "alta") {
    score += seat >= 800 ? 10 : 4;
    if (seat >= 840) reasons.push("Ergonomia boa para pilotos altos");
  } else {
    score += seat <= 860 ? 9 : 5;
  }

  // 5) Prioridade — peso 15
  const priorityScore: Record<Priority, number> = {
    economia: stats.economia,
    desempenho: stats.desempenho,
    conforto: (stats.autonomia + (["bigtrail", "custom", "scooter"].includes(m.category) ? 100 : 40)) / 2,
    estilo:
      (["custom", "naked", "esportiva"].includes(m.category) ? 70 : 30) +
      (["Ducati", "Triumph", "Harley-Davidson", "Royal Enfield", "BMW", "KTM"].includes(m.brand) ? 30 : 0),
    preco: stats.preco,
  };
  const ps = priorityScore[a.prioridade];
  score += (ps / 100) * 15;
  if (ps >= 75) {
    const label: Record<Priority, string> = {
      economia: "Muito econômica no combustível",
      desempenho: "Desempenho de sobra",
      conforto: "Confortável e com boa autonomia",
      estilo: "Visual cheio de personalidade",
      preco: "Uma das opções mais em conta",
    };
    reasons.push(label[a.prioridade]);
  }

  // 6) Câmbio — peso 10
  const isAuto = AUTOMATIC.includes(m.category);
  if (a.cambio === "automatico") {
    score += isAuto ? 10 : -10;
    if (isAuto) reasons.push("Sem embreagem manual, do jeito que você prefere");
  } else if (a.cambio === "manual") {
    score += isAuto ? -15 : 5;
  }

  // Bônus: modelos populares no Brasil têm peças baratas e revenda fácil.
  if (m.brRank && (a.orcamento === "ate15" || a.orcamento === "15a30" || a.uso === "trabalho")) {
    score += 4;
    reasons.push(`Top ${m.brRank.position} do Brasil: peças fáceis e boa revenda`);
  }

  return { score, reasons: reasons.slice(0, 4) };
}

/** Pontuação máxima teórica, usada para converter em %. */
const MAX_SCORE = 35 + 25 + 15 + 10 + 15 + 10 + 4;

export function recommend(answers: QuizAnswers, list: Motorcycle[], limit = 3): Recommendation[] {
  const [, max] = BUDGET_RANGE[answers.orcamento];
  let pool = list.filter((m) => m.priceBRL <= max * 1.25);
  if (pool.length === 0) pool = list; // nunca devolve vazio

  return pool
    .map((moto) => {
      const { score, reasons } = scoreMotorcycle(moto, answers);
      const match = Math.max(1, Math.min(99, Math.round((score / MAX_SCORE) * 100)));
      return { moto, score, match, reasons };
    })
    .sort((a, b) => b.score - a.score || a.moto.priceBRL - b.moto.priceBRL)
    .slice(0, limit);
}

export function isComplete(a: Partial<QuizAnswers>): a is QuizAnswers {
  return QUESTIONS.every((q) => a[q.id] !== undefined);
}
