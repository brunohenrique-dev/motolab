import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fullName, motorcycles } from "@/data";
import { Container, PageHeader } from "@/components/ui";
import { photosFor } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Créditos das fotos",
  description: "Autor, licença e fonte de cada foto usada no Moto Lab.",
  alternates: { canonical: "/creditos/" },
};

export default function CreditosPage() {
  const rows = motorcycles.map((m) => ({ m, photos: photosFor(m) }));
  const total = rows.reduce((n, r) => n + r.photos.length, 0);
  const withPhotos = rows.filter((r) => r.photos.length > 0).length;

  return (
    <>
      <PageHeader
        eyebrow="Transparência"
        title="Créditos das fotos"
        description={`${total} fotos reais de ${withPhotos} modelos. Cada uma com autor, licença e link para a fonte original.`}
      />
      <Container className="max-w-5xl py-12">
        <div className="rounded-3xl border border-line bg-card p-6 text-sm leading-relaxed text-muted">
          <p>
            As fotos pertencem aos seus autores e fabricantes. As imagens de <strong className="text-fg">divulgação</strong>{" "}
            vêm das salas de imprensa e sites oficiais das marcas; as do <strong className="text-fg">Wikimedia Commons</strong>{" "}
            seguem a licença indicada (CC BY, CC BY-SA ou CC0). Todas foram apenas redimensionadas e convertidas para
            WebP. Este é um projeto pessoal, sem fins comerciais.
          </p>
          <p className="mt-2">
            É dono de alguma imagem e prefere que ela não apareça aqui?{" "}
            <a
              href="https://github.com/brunohenrique-dev/motolab/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline"
            >
              Abra uma issue
            </a>{" "}
            e ela será removida.
          </p>
        </div>

        <ul className="mt-10 space-y-8">
          {rows.map(({ m, photos }) => (
            <li key={m.slug} id={m.slug} className="scroll-mt-24">
              <h2 className="font-display text-xl font-bold">
                <Link href={`/motos/${m.slug}`} className="hover:text-accent">
                  {fullName(m)}
                </Link>
              </h2>
              {photos.length === 0 ? (
                <p className="mt-2 text-sm text-muted">Sem foto real: usamos a ilustração da categoria.</p>
              ) : (
                <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {photos.map((p, i) => (
                    <li key={p.src} className="overflow-hidden rounded-2xl border border-line bg-card text-xs">
                      <div className="aspect-[3/2] bg-bg-soft">
                        <Image
                          unoptimized
                          src={p.srcSmall}
                          width={p.sw}
                          height={p.sh}
                          alt={p.alt}
                          loading="lazy"
                          sizes="(min-width: 1024px) 15rem, 50vw"
                          className={`h-full w-full ${p.fit === "contain" ? "object-contain p-2" : "object-cover"}`}
                        />
                      </div>
                      <div className="space-y-0.5 p-3 text-muted">
                        <p className="font-semibold text-fg">Foto {i + 1}{p.variant ? ` · ${p.variant}` : ""}</p>
                        <p>Autor: {p.credit}</p>
                        <p>Licença: {p.license}</p>
                        <p>
                          <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                            Página de origem
                          </a>{" "}
                          ·{" "}
                          <a href={p.file} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                            arquivo original
                          </a>
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
