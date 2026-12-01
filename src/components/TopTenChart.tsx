import Link from "next/link";
import { topBrazil, fullName } from "@/data";
import { BRAND_COLOR, RANKING_SOURCE } from "@/data/meta";
import { formatNumber } from "@/lib/format";

/** Gráfico de barras horizontais das 10 mais vendidas (HTML/CSS puro). */
export function TopTenChart({ compact = false }: { compact?: boolean }) {
  const top = topBrazil();
  const max = top[0].brRank!.units;
  return (
    <figure>
      <ol className="space-y-2.5">
        {top.map((m, i) => {
          const units = m.brRank!.units;
          const share = (units / RANKING_SOURCE.totalUnits) * 100;
          return (
            <li key={m.slug}>
              <Link
                href={`/motos/${m.slug}`}
                className="group grid grid-cols-[2rem_1fr] items-center gap-3 rounded-xl p-1.5 transition hover:bg-bg-soft sm:grid-cols-[2.5rem_14rem_1fr]"
              >
                <span className="font-display text-xl font-bold text-muted group-hover:text-accent">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{fullName(m)}</span>
                  <span className="block truncate text-xs text-accent">“{m.nicknames.slice(0, 2).join("”, “")}”</span>
                </span>
                <span className="col-span-2 flex items-center gap-3 sm:col-span-1">
                  <span className="relative h-7 flex-1 overflow-hidden rounded-lg bg-bg-soft">
                    <span
                      className="animate-grow absolute inset-y-0 left-0 rounded-lg"
                      style={{
                        width: `${(units / max) * 100}%`,
                        background: `linear-gradient(90deg, ${BRAND_COLOR[m.brand]}, var(--accent))`,
                        animationDelay: `${i * 60}ms`,
                      }}
                    />
                  </span>
                  <span className="w-28 shrink-0 text-right font-mono text-sm font-bold">
                    {formatNumber(units)}
                    {!compact && <span className="block text-[11px] font-normal text-muted">{formatNumber(share, 1)}% do mercado</span>}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <figcaption className="mt-4 text-xs text-muted">
        Fonte: {RANKING_SOURCE.label} (divulgado em janeiro de 2026). Unidades emplacadas.
      </figcaption>
    </figure>
  );
}
