"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { BRANDS, fullName, getMotorcycle, motorcycles, type Motorcycle } from "@/data";
import { CATEGORY_LABEL } from "@/data/meta";
import { useCompare } from "@/hooks/useStoredList";
import { COMPARE_ROWS, MAX_COMPARE, parseCompareParam, scoreboard, winners } from "@/lib/compare";
import { computeStats } from "@/lib/metrics";
import { MotoPhoto } from "./MotoPhoto";
import { Nicknames } from "./Nicknames";
import { RadarChart } from "./RadarChart";
import { CloseIcon, TrophyIcon } from "./icons";

const SERIES_COLORS = ["#ff5a1f", "#3b82f6", "#22c55e"];
const SUGGESTIONS: string[][] = [
  ["honda-cg-160", "yamaha-factor-150", "mottu-sport-110i"],
  ["honda-cb-300f-twister", "yamaha-fazer-fz25", "yamaha-mt-03"],
  ["honda-nxr-160-bros", "honda-xre-190", "yamaha-crosser-150"],
  ["bmw-r-1300-gs", "ducati-multistrada-v4", "harley-davidson-pan-america-1250"],
];

export function Comparator() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const stored = useCompare();
  const fromUrl = parseCompareParam(params.get("m"), (s) => !!getMotorcycle(s));
  const slugs = params.has("m") ? fromUrl : stored.list;
  const bikes = slugs.map(getMotorcycle).filter((m): m is Motorcycle => !!m);

  // A URL é a fonte da verdade; o localStorage acompanha para a barra flutuante.
  const key = slugs.join(",");
  const { set } = stored;
  useEffect(() => {
    if (params.has("m")) set(key ? key.split(",") : []);
  }, [key, params, set]);

  const go = (next: string[]) => {
    const qs = next.length ? `?m=${next.join(",")}` : "?m=";
    router.replace(`${pathname}${qs}`, { scroll: false });
    set(next);
  };

  const board = scoreboard(bikes);
  const best = Math.max(0, ...Object.values(board));
  const leaders = bikes.filter((b) => board[b.slug] === best && best > 0);

  return (
    <div>
      {/* Slots */}
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: MAX_COMPARE }).map((_, i) => {
          const m = bikes[i];
          return (
            <div key={i} className="relative rounded-3xl border border-line bg-card p-4" style={m ? { borderColor: `${SERIES_COLORS[i]}88` } : undefined}>
              {m ? (
                <>
                  <button
                    type="button"
                    onClick={() => go(slugs.filter((s) => s !== m.slug))}
                    className="absolute right-3 top-3 z-10 grid size-8 place-items-center rounded-full bg-bg-soft text-muted hover:text-fg"
                    aria-label={`Remover ${fullName(m)}`}
                  >
                    <CloseIcon width={16} height={16} />
                  </button>
                  <div className="h-36 overflow-hidden rounded-2xl bg-grid bg-bg-soft">
                    <MotoPhoto moto={m} sizes="(min-width: 1024px) 30vw, 90vw" fallbackClassName="mx-auto h-32 w-full p-2" />
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                    <span className="size-2.5 rounded-full" style={{ background: SERIES_COLORS[i] }} /> {m.brand} · {CATEGORY_LABEL[m.category]}
                  </p>
                  <Link href={`/motos/${m.slug}`} className="font-display text-xl font-bold hover:text-accent">
                    {m.model}
                  </Link>
                  <div className="mt-2">
                    <Nicknames names={m.nicknames} max={3} />
                  </div>
                  {bikes.length > 1 && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-bg-soft px-3 py-1 text-xs font-semibold">
                      <TrophyIcon width={14} height={14} className="text-accent-2" /> {board[m.slug]} vitória{board[m.slug] === 1 ? "" : "s"}
                    </p>
                  )}
                </>
              ) : (
                <div className="flex h-full min-h-56 flex-col justify-center gap-3 text-center">
                  <p className="font-display text-lg font-bold text-muted">Moto {i + 1}</p>
                  <label htmlFor={`slot-${i}`} className="sr-only">
                    Escolher moto {i + 1}
                  </label>
                  <select
                    id={`slot-${i}`}
                    value=""
                    onChange={(e) => e.target.value && go([...slugs, e.target.value])}
                    className="rounded-xl border border-line bg-bg px-3 py-3 text-sm font-semibold"
                  >
                    <option value="">+ Adicionar moto…</option>
                    {BRANDS.map((b) => (
                      <optgroup key={b} label={b}>
                        {motorcycles
                          .filter((x) => x.brand === b && !slugs.includes(x.slug))
                          .map((x) => (
                            <option key={x.slug} value={x.slug}>
                              {x.model} {x.nicknames[0] && x.nicknames[0] !== x.model ? `(“${x.nicknames[0]}”)` : ""}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {bikes.length < 2 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-line p-8 text-center">
          <h2 className="font-display text-xl font-bold">Escolha pelo menos 2 motos</h2>
          <p className="mt-2 text-muted">Ou comece por um destes duelos clássicos:</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s.join()}
                type="button"
                onClick={() => go(s)}
                className="rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold hover:border-accent hover:text-accent"
              >
                {s.map((x) => getMotorcycle(x)!.nicknames[0]).join(" × ")}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-8 rounded-3xl border border-accent/40 bg-accent/5 p-5 text-center" aria-live="polite">
            <p className="text-sm text-muted">Placar geral</p>
            <p className="mt-1 font-display text-2xl font-bold">
              {leaders.length === 1 ? (
                <>
                  🏆 {fullName(leaders[0])} vence em {best} de {COMPARE_ROWS.filter((r) => r.better).length} itens
                </>
              ) : (
                <>Empate técnico entre {leaders.map((l) => l.model).join(" e ")}</>
              )}
            </p>
            <p className="mt-1 text-xs text-muted">Cada item tem um vencedor (maior ou menor é melhor). Escolha pelo que importa para você.</p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <section className="rounded-3xl border border-line bg-card p-5" aria-labelledby="radar">
              <h2 id="radar" className="font-display text-xl font-bold">Raio-X comparado</h2>
              <RadarChart series={bikes.map((b, i) => ({ label: b.model, color: SERIES_COLORS[i], stats: computeStats(b) }))} />
            </section>

            <section className="overflow-hidden rounded-3xl border border-line bg-card" aria-labelledby="tabela">
              <h2 id="tabela" className="px-5 pt-5 font-display text-xl font-bold">Item a item</h2>
              <div className="overflow-x-auto">
                <table className="mt-3 w-full min-w-[520px] text-sm">
                  <thead>
                    <tr className="border-b border-line text-left text-xs text-muted">
                      <th scope="col" className="px-5 py-2 font-semibold">Item</th>
                      {bikes.map((b, i) => (
                        <th key={b.slug} scope="col" className="px-3 py-2 font-semibold">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="size-2 rounded-full" style={{ background: SERIES_COLORS[i] }} /> {b.model}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map((row) => {
                      const win = winners(row, bikes);
                      const values = bikes.map(row.value);
                      const max = Math.max(...values);
                      return (
                        <tr key={row.key} className="border-b border-line/60 last:border-0">
                          <th scope="row" className="px-5 py-3 text-left font-medium text-muted">
                            {row.label}
                            {row.better && (
                              <span className="block text-[10px] font-normal uppercase tracking-wide">
                                {row.better === "max" ? "maior é melhor" : "menor é melhor"}
                              </span>
                            )}
                          </th>
                          {bikes.map((b, i) => {
                            const won = win.includes(b.slug);
                            return (
                              <td key={b.slug} className={`px-3 py-3 align-top ${won ? "bg-good/10" : ""}`}>
                                <span className={`font-mono font-bold ${won ? "text-good" : ""}`}>
                                  {row.format(values[i])} {won && <span aria-label="vencedor">🏆</span>}
                                </span>
                                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-bg-soft" aria-hidden>
                                  <span className="block h-full rounded-full" style={{ width: `${(values[i] / max) * 100}%`, background: SERIES_COLORS[i] }} />
                                </span>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
