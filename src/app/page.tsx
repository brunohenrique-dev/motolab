import Image from "next/image";
import Link from "next/link";
import { fullName, getMotorcycle, motorcycles, topBrazil, BRANDS, CATEGORIES } from "@/data";
import { BRAND_COLOR, CATEGORY_DESCRIPTION, CATEGORY_LABEL, RANKING_SOURCE } from "@/data/meta";
import { generalFacts } from "@/data/facts";
import { BikeArt } from "@/components/BikeArt";
import { MotoCard } from "@/components/MotoCard";
import { TopTenChart } from "@/components/TopTenChart";
import { HeroSearch } from "@/components/HeroSearch";
import { RecentlyViewed } from "@/components/RecentlyViewed";
import { ButtonLink, Container, Eyebrow, SectionHeading } from "@/components/ui";
import { ArrowRightIcon, CompareIcon, SparkIcon, TrophyIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { coverPhoto } from "@/lib/photos";

const heroMoto = getMotorcycle("yamaha-fazer-fz25")!;
const hero = coverPhoto(heroMoto);
const heroName = fullName(heroMoto);

export default function Home() {
  const top = topBrazil();
  const featuredFacts = generalFacts.slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_70%_at_50%_30%,black,transparent)]" />
        <div className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-accent/20 blur-3xl" />
        <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="animate-rise">
            <Eyebrow>🏍️ Laboratório de motos</Eyebrow>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Descubra a moto <span className="text-gradient">feita pra você.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Ficha técnica completa, comparador lado a lado, o ranking das mais vendidas do Brasil e um quiz que
              indica a moto certa para o seu bolso e o seu estilo.
            </p>
            <div className="mt-8 max-w-xl">
              <HeroSearch />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/quiz">
                <SparkIcon width={18} height={18} /> Fazer o quiz
              </ButtonLink>
              <ButtonLink href="/motos" variant="ghost">
                Ver catálogo <ArrowRightIcon width={16} height={16} />
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-x-6 bottom-6 top-10 rounded-[2rem] border border-line bg-card/60 backdrop-blur" />
            {hero ? (
              <Link href="/motos/yamaha-fazer-fz25" className="relative block" aria-label={`Ver a ficha da ${heroName}`}>
                <Image
                  unoptimized
                  src={hero.src}
                  width={hero.w}
                  height={hero.h}
                  alt={heroName}
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="animate-ride relative mx-auto w-full max-w-xl px-6 pt-6 drop-shadow-2xl"
                />
                <span className="absolute left-10 top-12 text-[10px] text-muted">Foto: {hero.credit}</span>
              </Link>
            ) : (
              <BikeArt category="naked" color="#ff5a1f" className="animate-ride relative mx-auto w-full max-w-xl drop-shadow-2xl" title="Ilustração de uma moto naked" />
            )}
            <dl className="relative -mt-4 grid grid-cols-3 gap-3 px-6">
              {[
                { k: "Motos na base", v: motorcycles.length },
                { k: "Marcas", v: BRANDS.length },
                { k: "Emplacadas em 2025", v: `${formatNumber(RANKING_SOURCE.totalUnits / 1e6, 2)} mi` },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl border border-line bg-card p-3 text-center shadow-lg">
                  <dd className="font-display text-2xl font-bold text-accent">{s.v}</dd>
                  <dt className="text-[11px] text-muted">{s.k}</dt>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* TOP 10 */}
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow={`Fenabrave ${RANKING_SOURCE.year}`}
            title={
              <>
                As 10 motos <span className="text-gradient">mais vendidas</span> do Brasil
              </>
            }
            description="Do 'Titanzinha' à 'Bizinha': os apelidos que todo mundo conhece e o tamanho de cada sucesso."
            action={{ href: "/ranking", label: "Ver ranking completo" }}
          />
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-line bg-card p-4 sm:p-6">
              <TopTenChart compact />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {top.slice(0, 4).map((m, i) => (
                <MotoCard key={m.slug} moto={m} priority={i < 2} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FERRAMENTAS */}
      <section className="py-8">
        <Container className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/quiz", icon: <SparkIcon />, t: "Qual moto combina com você?", d: "6 perguntas rápidas e um algoritmo de pontuação indica as 3 motos ideais, explicando o porquê." },
            { href: "/comparar", icon: <CompareIcon />, t: "Comparador lado a lado", d: "Até 3 motos com gráfico radar, vencedor de cada item destacado e placar final." },
            { href: "/ranking", icon: <TrophyIcon />, t: "Top 10 do Brasil", d: "Unidades vendidas, fatia de mercado e os apelidos populares de cada moto." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group rounded-3xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-accent">
              <span className="grid size-11 place-items-center rounded-xl bg-accent/10 text-accent">{c.icon}</span>
              <h3 className="mt-4 font-display text-xl font-bold">{c.t}</h3>
              <p className="mt-2 text-sm text-muted">{c.d}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                Abrir <ArrowRightIcon width={16} height={16} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Container>
      </section>

      {/* CATEGORIAS */}
      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Estilos" title="Escolha pelo estilo" description="Cada categoria resolve um tipo de rotina. Clique para filtrar o catálogo." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {CATEGORIES.map((c) => {
              const count = motorcycles.filter((m) => m.category === c).length;
              return (
                <Link key={c} href={`/motos?cat=${c}`} className="group overflow-hidden rounded-2xl border border-line bg-card transition hover:border-accent">
                  <div className="bg-grid bg-bg-soft">
                    <BikeArt category={c} color={BRAND_COLOR.KTM} className="mx-auto h-28 w-full p-2 transition group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="flex items-baseline justify-between font-display font-bold">
                      {CATEGORY_LABEL[c]} <span className="text-xs font-medium text-muted">{count} motos</span>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">{CATEGORY_DESCRIPTION[c]}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CURIOSIDADES */}
      <section className="py-8">
        <Container>
          <SectionHeading eyebrow="Você sabia?" title="Curiosidades de garagem" action={{ href: "/curiosidades", label: "Ver todas" }} />
          <div className="grid gap-4 md:grid-cols-3">
            {featuredFacts.map((f) => (
              <article key={f.title} className="rounded-3xl border border-line bg-gradient-to-br from-card to-bg-soft p-6">
                <span className="text-3xl" aria-hidden>{f.emoji}</span>
                <h3 className="mt-3 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.text}</p>
              </article>
            ))}
          </div>
          <RecentlyViewed />
        </Container>
      </section>
    </>
  );
}
