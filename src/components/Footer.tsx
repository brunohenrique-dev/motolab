import Link from "next/link";
import { RANKING_SOURCE } from "@/data/meta";
import { LogoMark } from "./icons";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-bg-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5 font-display text-lg font-bold">
            <LogoMark />
            <span>
              Moto<span className="text-accent">Lab</span>
            </span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted">
            Laboratório de motos: ficha técnica, comparador e quiz para ajudar você a escolher a sua próxima moto.
          </p>
          <p className="mt-4 max-w-md text-xs text-muted">
            Ranking: {RANKING_SOURCE.label}. Especificações reunidas de fichas oficiais e imprensa especializada; preço,
            consumo e velocidade são aproximados. Confira sempre na concessionária. Ilustrações genéricas, sem fotos
            oficiais das marcas.
          </p>
        </div>
        <nav aria-label="Rodapé" className="grid content-start gap-2 text-sm">
          <span className="font-semibold">Explorar</span>
          <Link className="text-muted hover:text-accent" href="/motos">Catálogo</Link>
          <Link className="text-muted hover:text-accent" href="/ranking">Top 10 do Brasil</Link>
          <Link className="text-muted hover:text-accent" href="/comparar">Comparador</Link>
          <Link className="text-muted hover:text-accent" href="/quiz">Quiz</Link>
        </nav>
        <nav aria-label="Sobre" className="grid content-start gap-2 text-sm">
          <span className="font-semibold">Sobre</span>
          <Link className="text-muted hover:text-accent" href="/curiosidades">Curiosidades</Link>
          <Link className="text-muted hover:text-accent" href="/sobre">Fontes e metodologia</Link>
          <Link className="text-muted hover:text-accent" href="/creditos">Créditos das fotos</Link>
          <Link className="text-muted hover:text-accent" href="/favoritos">Meus favoritos</Link>
        </nav>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} Moto Lab · Projeto de portfólio de Bruno Henrique
      </div>
    </footer>
  );
}
