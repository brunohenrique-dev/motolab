import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fullName, getMotorcycle, motorcycles, similarMotorcycles } from "@/data";
import { BRAND_COLOR, CATEGORY_DESCRIPTION, CATEGORY_LABEL, RANKING_SOURCE } from "@/data/meta";
import { BikeArt } from "@/components/BikeArt";
import { MotoCard } from "@/components/MotoCard";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { photosFor } from "@/lib/photos";
import { Nicknames } from "@/components/Nicknames";
import { RadarChart } from "@/components/RadarChart";
import { CompareButton, FavoriteButton, TrackRecent } from "@/components/MotoActions";
import { RecentlyViewed } from "@/components/RecentlyViewed";
import { Container } from "@/components/ui";
import { computeMetrics, computeStats, STAT_LABEL, type Stats } from "@/lib/metrics";
import { formatBRL, formatNumber } from "@/lib/format";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return motorcycles.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getMotorcycle(slug);
  if (!m) return {};
  const nick = m.nicknames.length ? ` (“${m.nicknames[0]}”)` : "";
  const title = `${fullName(m)}${nick}: ficha técnica, preço e curiosidades`;
  const description = `${fullName(m)}: ${formatNumber(m.displacementCc, 1)} cm³, ${formatNumber(m.powerCv, 1)} cv, ${m.weightKg} kg. Apelidos: ${m.nicknames.join(", ")}. Compare e veja curiosidades.`;
  return {
    title,
    description,
    alternates: { canonical: `/motos/${m.slug}/` },
    openGraph: { title, description, url: `${SITE.url}/motos/${m.slug}/` },
  };
}

export default async function MotoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMotorcycle(slug);
  if (!m) notFound();

  const met = computeMetrics(m);
  const stats = computeStats(m);
  const color = BRAND_COLOR[m.brand];
  const name = fullName(m);
  const similar = similarMotorcycles(m, 4);
  const photos = photosFor(m);
  // apelido de destaque: o primeiro que não seja só um pedaço do nome do modelo
  const headlineNick =
    m.nicknames.find((n) => !m.model.toLowerCase().includes(n.toLowerCase())) ?? null;

  const specs: [string, string, boolean?][] = [
    ["Motor", `${m.cylinders} cilindro${m.cylinders > 1 ? "s" : ""}, refrigeração a ${m.cooling}`],
    ["Cilindrada", `${formatNumber(m.displacementCc, 1)} cm³`],
    ["Potência máxima", `${formatNumber(m.powerCv, 1)} cv${m.flex ? " (etanol)" : ""}`],
    ["Torque máximo", `${formatNumber(m.torqueKgfm, 2)} kgf·m`],
    ["Câmbio", m.gears === "CVT" ? "Automático CVT" : `${m.gears} marchas`],
    ["Combustível", m.flex ? "Flex (gasolina/etanol)" : "Gasolina"],
    ["Peso", `${m.weightKg} kg (${m.weightType})`],
    ["Altura do banco", `${m.seatHeightMm} mm`],
    ["Tanque", `${formatNumber(m.tankL, 1)} litros`],
    ["Freio ABS", m.abs ? "Sim" : "Não (CBS ou convencional)"],
    ["Consumo médio", `≈ ${m.consumptionKmL} km/l`, true],
    ["Velocidade máxima", `≈ ${m.topSpeedKmh} km/h`, true],
    ["Preço de referência", `≈ ${formatBRL(m.priceBRL)}`, true],
    ["Origem", m.origin],
    ["Linhagem desde", String(m.since)],
  ];

  const computed = [
    { label: "Peso/potência", value: `${formatNumber(met.kgPerCv, 1)} kg/cv`, hint: "Quantos kg cada cv empurra. Menor = mais esperta." },
    { label: "Potência por tonelada", value: `${formatNumber(met.cvPerTon)} cv/t`, hint: "A mesma ideia, ao contrário: maior = melhor." },
    { label: "Autonomia estimada", value: `${formatNumber(met.rangeKm)} km`, hint: "Tanque × consumo médio." },
    { label: "Combustível a cada 100 km", value: formatBRL(met.fuelCostPer100), hint: "Considerando R$ 6,30 por litro." },
    { label: "Preço por cv", value: formatBRL(met.pricePerCv), hint: "Quanto custa cada cavalo." },
    { label: "Potência específica", value: `${formatNumber(met.cvPerLiter)} cv/l`, hint: "Potência por litro de cilindrada." },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    brand: { "@type": "Brand", name: m.brand },
    category: `Motocicleta ${CATEGORY_LABEL[m.category]}`,
    alternateName: m.nicknames,
    description: m.facts[0],
    offers: { "@type": "Offer", priceCurrency: "BRL", price: m.priceBRL, availability: "https://schema.org/InStock" },
  };

  return (
    <>
      <TrackRecent slug={m.slug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0" style={{ background: `radial-gradient(80% 90% at 75% 20%, ${color}40, transparent 65%)` }} />
        <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Container className="relative grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-14">
          <div className="animate-rise">
            <nav aria-label="Trilha" className="mb-5 text-sm text-muted">
              <Link href="/motos" className="hover:text-accent">Motos</Link> <span aria-hidden>/</span>{" "}
              <Link href={`/motos?marca=${encodeURIComponent(m.brand)}`} className="hover:text-accent">{m.brand}</Link>{" "}
              <span aria-hidden>/</span> <span className="text-fg">{m.model}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              {m.brRank && (
                <Link href="/ranking" className="rounded-full bg-accent px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-accent-fg">
                  🏆 #{m.brRank.position} mais vendida do Brasil em {m.brRank.year}
                </Link>
              )}
              <Link href={`/motos?cat=${m.category}`} className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold hover:border-accent">
                {CATEGORY_LABEL[m.category]}
              </Link>
              {met.beginnerFriendly && <span className="rounded-full border border-good/40 bg-good/10 px-3 py-1 text-xs font-semibold text-good">Boa para iniciantes</span>}
              {met.a2Compatible && <span className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold">A2</span>}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-muted">
              <span className="size-2.5 rounded-full" style={{ background: color }} /> {m.brand}
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">{m.model}</h1>
            {headlineNick && (
              <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                <span className="text-muted">a famosa </span>
                <span className="text-gradient">“{headlineNick}”</span>
              </p>
            )}
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Conhecida como</p>
              <Nicknames names={m.nicknames} size="lg" />
            </div>
            <p className="mt-5 max-w-xl text-muted">{CATEGORY_DESCRIPTION[m.category]}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <FavoriteButton slug={m.slug} name={name} variant="full" />
              <CompareButton slug={m.slug} name={name} variant="full" />
            </div>
          </div>
          <div className="relative order-first lg:order-none">
            {photos.length > 0 ? (
              <PhotoCarousel photos={photos} label={`Fotos da ${name}`} />
            ) : (
              <BikeArt category={m.category} color={color} className="relative mx-auto w-full max-w-xl drop-shadow-2xl" title={`Ilustração genérica de uma moto ${CATEGORY_LABEL[m.category]}`} />
            )}
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Potência", `${formatNumber(m.powerCv, 1)} cv`],
                ["Torque", `${formatNumber(m.torqueKgfm, 2)} kgf·m`],
                ["Peso", `${m.weightKg} kg`],
                ["Preço ≈", formatBRL(m.priceBRL)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-line bg-card/90 p-3 text-center backdrop-blur">
                  <dt className="text-[11px] text-muted">{k}</dt>
                  <dd className="font-mono text-sm font-bold sm:text-base">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <section aria-labelledby="ficha" className="rounded-3xl border border-line bg-card p-6">
            <h2 id="ficha" className="font-display text-2xl font-bold">Ficha técnica</h2>
            <dl className="mt-4 divide-y divide-line">
              {specs.map(([k, v, approx]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-semibold">
                    {v}
                    {approx && <span className="ml-1 text-[10px] font-normal uppercase text-muted" title="Valor aproximado">aprox.</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted">
              Valores de referência para a versão mais comum. Podem variar com ano-modelo e versão.{" "}
              <Link href="/sobre" className="underline hover:text-accent">Ver metodologia</Link>.
            </p>
          </section>

          <section aria-labelledby="stats" className="rounded-3xl border border-line bg-card p-6">
            <h2 id="stats" className="font-display text-2xl font-bold">Raio-X</h2>
            <p className="mt-1 text-sm text-muted">Notas de 0 a 100 comparando com toda a base do Moto Lab.</p>
            <RadarChart series={[{ label: name, color: "var(--accent)", stats }]} />
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {(Object.keys(STAT_LABEL) as (keyof Stats)[]).map((k) => (
                <li key={k}>
                  <div className="flex justify-between text-xs"><span className="text-muted">{STAT_LABEL[k]}</span><span className="font-mono font-bold">{stats[k]}</span></div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bg-soft">
                    <div className="animate-grow h-full rounded-full bg-accent" style={{ width: `${stats[k]}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="metricas" className="mt-8">
          <h2 id="metricas" className="font-display text-2xl font-bold">Números calculados</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {computed.map((c) => (
              <div key={c.label} className="rounded-2xl border border-line bg-card p-4">
                <p className="text-xs text-muted">{c.label}</p>
                <p className="mt-1 font-display text-2xl font-bold">{c.value}</p>
                <p className="mt-1 text-xs text-muted">{c.hint}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="fatos" className="mt-12">
          <h2 id="fatos" className="font-display text-2xl font-bold">Curiosidades</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {m.facts.map((f, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-line bg-gradient-to-br from-card to-bg-soft p-5">
                <span className="font-display text-3xl font-bold text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-sm leading-relaxed">{f}</p>
              </li>
            ))}
          </ol>
          {m.brRank && (
            <p className="mt-4 text-xs text-muted">
              Ranking: {formatNumber(m.brRank.units)} unidades emplacadas em {m.brRank.year} — {RANKING_SOURCE.label}.
            </p>
          )}
        </section>

        <section aria-labelledby="parecidas" className="mt-16">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 id="parecidas" className="font-display text-2xl font-bold">Motos parecidas</h2>
            <Link
              href={`/comparar?m=${[m.slug, ...similar.slice(0, 2).map((s) => s.slug)].join(",")}`}
              className="text-sm font-semibold text-accent"
            >
              Comparar com as 2 mais parecidas →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((s) => (
              <MotoCard key={s.slug} moto={s} />
            ))}
          </div>
        </section>

        <RecentlyViewed exclude={m.slug} />
      </Container>
    </>
  );
}
