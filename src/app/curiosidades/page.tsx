import type { Metadata } from "next";
import Link from "next/link";
import { motorcycles, fullName } from "@/data";
import { generalFacts } from "@/data/facts";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Curiosidades sobre motos",
  description: "Fatos curiosos sobre motos, o mercado brasileiro, recordes e tecnologia — e as histórias por trás de cada modelo.",
  alternates: { canonical: "/curiosidades/" },
};

export default function CuriosidadesPage() {
  const modelFacts = motorcycles.flatMap((m) => m.facts.map((f) => ({ m, f })));
  // seleção determinística: 1 fato por moto, das mais vendidas e das mais "lendárias"
  const picks = motorcycles
    .filter((m) => m.brRank || m.facts.length > 1)
    .map((m) => ({ m, f: m.facts[m.facts.length > 1 ? 1 : 0] }));
  return (
    <>
      <PageHeader
        eyebrow="Você sabia?"
        title="Curiosidades"
        description={`${generalFacts.length + modelFacts.length} fatos sobre motos: mercado brasileiro, história, recordes e tecnologia explicada sem complicação.`}
      />
      <Container className="py-12">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {generalFacts.map((f, i) => (
            <article key={f.title} className="animate-rise mb-4 break-inside-avoid rounded-3xl border border-line bg-gradient-to-br from-card to-bg-soft p-6" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="flex items-center justify-between">
                <span className="text-3xl" aria-hidden>{f.emoji}</span>
                <span className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-semibold text-muted">{f.tag}</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-14 font-display text-3xl font-bold">Histórias de cada modelo</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {picks.map(({ m, f }) => (
            <li key={m.slug} className="rounded-2xl border border-line bg-card p-4">
              <Link href={`/motos/${m.slug}`} className="text-sm font-bold text-accent hover:underline">
                {fullName(m)} <span className="font-normal text-muted">· “{m.nicknames[0]}”</span>
              </Link>
              <p className="mt-1 text-sm">{f}</p>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
