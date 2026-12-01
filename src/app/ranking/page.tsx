import type { Metadata } from "next";
import Link from "next/link";
import { topBrazil, fullName } from "@/data";
import { BRAND_COLOR, CATEGORY_LABEL, RANKING_SOURCE } from "@/data/meta";
import { TopTenChart } from "@/components/TopTenChart";
import { BikeArt } from "@/components/BikeArt";
import { Nicknames } from "@/components/Nicknames";
import { Container, PageHeader } from "@/components/ui";
import { formatBRL, formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Top 10 motos mais vendidas do Brasil em 2025",
  description: "Ranking Fenabrave 2025 das motos mais emplacadas do Brasil, com apelidos populares, unidades vendidas e fatia de mercado.",
  alternates: { canonical: "/ranking/" },
};

export default function RankingPage() {
  const top = topBrazil();
  const top10Units = top.reduce((s, m) => s + m.brRank!.units, 0);
  const hondaShare = top.filter((m) => m.brand === "Honda").length;
  return (
    <>
      <PageHeader
        eyebrow={`Fenabrave · ${RANKING_SOURCE.year}`}
        title={<>Top 10 do <span className="text-gradient">Brasil</span></>}
        description={`As motos mais emplacadas de ${RANKING_SOURCE.year}. Juntas, elas somam ${formatNumber(top10Units)} unidades — ${formatNumber((top10Units / RANKING_SOURCE.totalUnits) * 100, 0)}% de todas as ${formatNumber(RANKING_SOURCE.totalUnits)} motos vendidas no ano.`}
      />
      <Container className="py-12">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Motos emplacadas em 2025", formatNumber(RANKING_SOURCE.totalUnits)],
            ["Fatia do top 10", `${formatNumber((top10Units / RANKING_SOURCE.totalUnits) * 100, 1)}%`],
            ["Modelos Honda no top 10", `${hondaShare} de 10`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-3xl border border-line bg-card p-5">
              <p className="text-sm text-muted">{k}</p>
              <p className="mt-1 font-display text-3xl font-bold text-accent">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-line bg-card p-4 sm:p-6">
          <TopTenChart />
        </div>

        <ol className="mt-12 grid gap-4">
          {top.map((m) => (
            <li key={m.slug} className="grid items-center gap-4 rounded-3xl border border-line bg-card p-4 sm:grid-cols-[4rem_12rem_1fr_auto] sm:p-5">
              <span className="font-display text-5xl font-bold text-accent/80">{m.brRank!.position}º</span>
              <div className="rounded-2xl bg-grid bg-bg-soft">
                <BikeArt category={m.category} color={BRAND_COLOR[m.brand]} className="h-24 w-full p-1" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted">{m.brand} · {CATEGORY_LABEL[m.category]}</p>
                <h2 className="font-display text-2xl font-bold">
                  <Link href={`/motos/${m.slug}`} className="hover:text-accent">{m.model}</Link>
                </h2>
                <div className="mt-2"><Nicknames names={m.nicknames} /></div>
                <p className="mt-2 text-sm text-muted">{m.facts[0]}</p>
              </div>
              <dl className="grid grid-cols-3 gap-3 text-center sm:grid-cols-1 sm:text-right">
                <div><dt className="text-[11px] text-muted">Emplacadas</dt><dd className="font-mono font-bold">{formatNumber(m.brRank!.units)}</dd></div>
                <div><dt className="text-[11px] text-muted">Potência</dt><dd className="font-mono font-bold">{formatNumber(m.powerCv, 1)} cv</dd></div>
                <div><dt className="text-[11px] text-muted">Preço ≈</dt><dd className="font-mono font-bold">{formatBRL(m.priceBRL)}</dd></div>
              </dl>
            </li>
          ))}
        </ol>

        <aside className="mt-10 rounded-3xl border border-line bg-bg-soft p-6 text-sm text-muted">
          <h2 className="font-display text-lg font-bold text-fg">Sobre os números</h2>
          <p className="mt-2">
            Fonte: {RANKING_SOURCE.label}, divulgado em 13/01/2026 e repercutido pela imprensa (ex.:{" "}
            <a href={RANKING_SOURCE.press} className="underline hover:text-accent" target="_blank" rel="noreferrer">Autoesporte</a>). Emplacamento é o registro da moto 0 km no
            Detran, a medida usada pelo mercado para vendas. A Fenabrave registra a Factor 150 como “YBR 150”, a CB 300F
            Twister como “CB 300F” e a Fazer FZ25 como “Fazer 250”. Os apelidos são os nomes populares usados por
            motociclistas e lojistas.
          </p>
          <p className="mt-2">
            Site oficial: <a href={RANKING_SOURCE.url} className="underline hover:text-accent" target="_blank" rel="noreferrer">fenabrave.org.br</a>
          </p>
        </aside>
        <p className="sr-only">{top.map(fullName).join(", ")}</p>
      </Container>
    </>
  );
}
