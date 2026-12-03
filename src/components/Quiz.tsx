"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { fullName, motorcycles } from "@/data";
import { BRAND_COLOR, CATEGORY_LABEL } from "@/data/meta";
import { QUESTIONS, recommend, type QuizAnswers } from "@/lib/quiz";
import { decodeAnswers, encodeAnswers } from "@/lib/quiz-url";
import { formatBRL, formatNumber } from "@/lib/format";
import { MotoPhoto } from "./MotoPhoto";
import { Nicknames } from "./Nicknames";
import { FavoriteButton } from "./MotoActions";

export function Quiz() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const shared = decodeAnswers(params.get("r"));

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  // move o foco para a pergunta nova (acessibilidade com leitor de tela/teclado)
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const restart = () => {
    setAnswers({});
    setStep(0);
    router.replace(pathname, { scroll: false });
  };

  if (shared) return <Results answers={shared} onRestart={restart} />;

  const q = QUESTIONS[step];
  const choose = (value: string) => {
    const next = { ...answers, [q.id]: value } as Partial<QuizAnswers>;
    setAnswers(next);
    if (step < QUESTIONS.length - 1) setStep(step + 1);
    else router.replace(`${pathname}?r=${encodeAnswers(next as QuizAnswers)}`, { scroll: false });
  };

  const progress = (step / QUESTIONS.length) * 100;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between text-sm text-muted">
        <span>
          Pergunta <strong className="text-fg">{step + 1}</strong> de {QUESTIONS.length}
        </span>
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="font-semibold hover:text-accent">
            ← Voltar
          </button>
        )}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-bg-soft" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso do quiz">
        <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all duration-500" style={{ width: `${Math.max(4, progress)}%` }} />
      </div>

      <fieldset key={q.id} className="animate-rise mt-8">
        <legend className="w-full">
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-3xl font-bold outline-none">
            {q.title}
          </h2>
        </legend>
        <div className="mt-6 grid gap-3">
          {q.options.map((o) => {
            const selected = answers[q.id] === o.value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => choose(o.value)}
                aria-pressed={selected}
                className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-accent ${
                  selected ? "border-accent bg-accent/10" : "border-line bg-card"
                }`}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-bg-soft text-2xl" aria-hidden>
                  {o.emoji}
                </span>
                <span className="font-semibold">{o.label}</span>
                <span className="ml-auto text-muted transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden>
                  →
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

function Results({ answers, onRestart }: { answers: QuizAnswers; onRestart: () => void }) {
  const recs = recommend(answers, motorcycles);
  const [copied, setCopied] = useState(false);
  const summary = QUESTIONS.map((q) => q.options.find((o) => o.value === answers[q.id])!);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão de clipboard */
    }
  };

  return (
    <div className="animate-rise">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-accent">Resultado</p>
        <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Suas motos ideais</h2>
        <ul className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Suas respostas">
          {summary.map((o) => (
            <li key={o.value} className="rounded-full border border-line bg-card px-3 py-1 text-xs">
              {o.emoji} {o.label}
            </li>
          ))}
        </ul>
      </div>

      <ol className="mt-10 grid gap-5 lg:grid-cols-3">
        {recs.map((r, i) => (
          <li
            key={r.moto.slug}
            className={`relative flex flex-col overflow-hidden rounded-3xl border bg-card ${i === 0 ? "border-accent shadow-[0_20px_60px_-25px_var(--accent)] lg:-translate-y-2" : "border-line"}`}
          >
            <div className="relative bg-grid bg-bg-soft" style={{ background: `radial-gradient(100% 90% at 70% 10%, ${BRAND_COLOR[r.moto.brand]}33, transparent 60%)` }}>
              <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white">
                {i === 0 ? "🥇 Melhor escolha" : i === 1 ? "🥈 2ª opção" : "🥉 3ª opção"}
              </span>
              <div className="absolute right-4 top-4">
                <FavoriteButton slug={r.moto.slug} name={fullName(r.moto)} />
              </div>
              <div className="h-52 overflow-hidden">
                <MotoPhoto moto={r.moto} sizes="(min-width: 1024px) 30vw, 90vw" fallbackClassName="mx-auto h-44 w-full p-3" />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    {r.moto.brand} · {CATEGORY_LABEL[r.moto.category]}
                  </p>
                  <h3 className="font-display text-2xl font-bold">{r.moto.model}</h3>
                </div>
                <MatchRing value={r.match} />
              </div>
              <div className="mt-2">
                <Nicknames names={r.moto.nicknames} max={3} />
              </div>
              <ul className="mt-4 space-y-1.5 text-sm">
                {r.reasons.map((reason) => (
                  <li key={reason} className="flex gap-2">
                    <span className="text-good" aria-hidden>✓</span> {reason}
                  </li>
                ))}
              </ul>
              <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-4 text-center text-xs">
                <div><dt className="text-muted">Potência</dt><dd className="font-mono font-bold">{formatNumber(r.moto.powerCv, 1)} cv</dd></div>
                <div><dt className="text-muted">Banco</dt><dd className="font-mono font-bold">{r.moto.seatHeightMm} mm</dd></div>
                <div><dt className="text-muted">Preço ≈</dt><dd className="font-mono font-bold">{formatBRL(r.moto.priceBRL)}</dd></div>
              </dl>
              <Link href={`/motos/${r.moto.slug}`} className="mt-4 rounded-xl bg-fg py-2.5 text-center text-sm font-bold text-bg hover:opacity-90">
                Ver ficha completa
              </Link>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href={`/comparar?m=${recs.map((r) => r.moto.slug).join(",")}`}
          className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-fg hover:brightness-110"
        >
          Comparar as 3
        </Link>
        <button type="button" onClick={share} className="rounded-xl border border-line bg-card px-5 py-3 text-sm font-bold hover:border-accent">
          {copied ? "Link copiado! ✓" : "Copiar link do resultado"}
        </button>
        <button type="button" onClick={onRestart} className="rounded-xl border border-line bg-card px-5 py-3 text-sm font-bold hover:border-accent">
          Refazer quiz
        </button>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted">
        A compatibilidade é calculada por um algoritmo de pontuação: uso (35 pts), orçamento (25), experiência (15),
        prioridade (15), altura (10) e câmbio (10). É uma sugestão — faça sempre um test-ride antes de comprar.
      </p>
    </div>
  );
}

function MatchRing({ value }: { value: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-16 shrink-0 place-items-center" aria-label={`${value}% de compatibilidade`} role="img">
      <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--bg-soft)" strokeWidth="6" />
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <span className="font-mono text-sm font-bold">{value}%</span>
    </div>
  );
}
