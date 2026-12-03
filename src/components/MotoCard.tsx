import Link from "next/link";
import type { Motorcycle } from "@/data/types";
import { BRAND_COLOR, CATEGORY_LABEL } from "@/data/meta";
import { computeMetrics } from "@/lib/metrics";
import { formatBRL, formatNumber } from "@/lib/format";
import { MotoPhoto } from "./MotoPhoto";
import { Nicknames } from "./Nicknames";
import { CompareButton, FavoriteButton } from "./MotoActions";

export function MotoCard({ moto, priority = false }: { moto: Motorcycle; priority?: boolean }) {
  const met = computeMetrics(moto);
  const color = BRAND_COLOR[moto.brand];
  const name = `${moto.brand} ${moto.model}`;
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-[0_18px_40px_-20px_rgba(255,90,31,0.45)]"
      data-priority={priority || undefined}
    >
      <div
        className="relative aspect-[5/3] overflow-hidden bg-grid"
        style={{ background: `radial-gradient(120% 90% at 70% 10%, ${color}33, transparent 60%)` }}
      >
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.04]">
          <MotoPhoto moto={moto} priority={priority} fallbackClassName="relative h-full w-full px-2 pt-6" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {moto.brRank && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-accent-fg shadow">
              #{moto.brRank.position} no Brasil
            </span>
          )}
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
            {CATEGORY_LABEL[moto.category]}
          </span>
        </div>
        <div className="absolute right-3 top-3 flex gap-1.5">
          <CompareButton slug={moto.slug} name={name} />
          <FavoriteButton slug={moto.slug} name={name} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            <span className="size-2 rounded-full" style={{ background: color }} aria-hidden />
            {moto.brand}
          </p>
          <h3 className="font-display text-lg font-bold leading-tight">
            <Link href={`/motos/${moto.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {moto.model}
            </Link>
          </h3>
        </div>
        <Nicknames names={moto.nicknames} max={3} />
        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
          <div>
            <dt className="text-[11px] text-muted">Potência</dt>
            <dd className="font-mono text-sm font-bold">{formatNumber(moto.powerCv, 1)} cv</dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted">Peso/cv</dt>
            <dd className="font-mono text-sm font-bold">{formatNumber(met.kgPerCv, 1)}</dd>
          </div>
          <div>
            <dt className="text-[11px] text-muted">Preço ≈</dt>
            <dd className="font-mono text-sm font-bold">{formatBRL(moto.priceBRL)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
