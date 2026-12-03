import type { Metadata } from "next";
import Link from "next/link";
import { RANKING_SOURCE } from "@/data/meta";
import { Container, PageHeader } from "@/components/ui";
import { A2_LIMIT_CV, FUEL_PRICE_BRL } from "@/lib/metrics";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "Fontes e metodologia",
  description: "De onde vêm os dados do Moto Lab, como as notas são calculadas e como funciona o quiz.",
  alternates: { canonical: "/sobre/" },
};

export default function SobrePage() {
  return (
    <>
      <PageHeader eyebrow="Transparência" title="Fontes e metodologia" description="Como o Moto Lab monta cada número que você vê." />
      <Container className="max-w-3xl py-12">
        <div className="space-y-8 leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_p]:mt-2 [&_p]:text-muted [&_li]:text-muted">
          <section>
            <h2>Ranking</h2>
            <p>
              {RANKING_SOURCE.label}. Total do ano: {formatNumber(RANKING_SOURCE.totalUnits)} motos. Emplacamento é o
              registro da moto 0 km — a métrica oficial de vendas do mercado.
            </p>
          </section>
          <section>
            <h2>Fotos</h2>
            <p>
              Cada modelo tem fotos reais do modelo certo — de preferência imagens oficiais de divulgação dos
              fabricantes (salas de imprensa e sites oficiais) e, quando não há, fotos do Wikimedia Commons com licença
              livre. Autor, licença e fonte de cada imagem estão em{" "}
              <Link href="/creditos" className="font-semibold text-accent underline">Créditos das fotos</Link>.
            </p>
          </section>
          <section>
            <h2>Especificações</h2>
            <p>
              Potência, torque, peso, tanque e altura do banco vêm de fichas técnicas divulgadas pelos fabricantes e pela
              imprensa especializada, para a versão mais comum do modelo. Nas motos flex, usamos a potência com etanol.
              O tipo de peso (seco ou em ordem de marcha) é indicado em cada ficha, porque os fabricantes divulgam de
              formas diferentes.
            </p>
            <p>
              <strong>Consumo, velocidade máxima e preço são aproximados</strong> e servem só para comparação. Preços
              mudam com frequência e variam por região: confira sempre na concessionária.
            </p>
          </section>
          <section>
            <h2>Notas do Raio-X (0 a 100)</h2>
            <p>
              Cada nota compara a moto com toda a base usando escala logarítmica (assim uma diferença de 10 cv pesa mais
              entre motos pequenas do que entre superesportivas). Desempenho usa potência; Torque usa kgf·m; Leveza é o
              inverso do peso; Economia usa km/l; Autonomia é tanque × consumo; Preço acessível é o inverso do preço.
            </p>
          </section>
          <section>
            <h2>Métricas calculadas</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Peso/potência = peso ÷ potência (kg/cv). Menor é melhor.</li>
              <li>Autonomia = tanque × consumo médio.</li>
              <li>Combustível a cada 100 km com preço de referência de R$ {formatNumber(FUEL_PRICE_BRL, 2)}/litro.</li>
              <li>“A2” = até 35 kW (≈ {formatNumber(A2_LIMIT_CV, 1)} cv), limite da carteira A2 europeia.</li>
              <li>“Boa para iniciantes” = até 52 cv, até 200 kg e banco até 840 mm.</li>
            </ul>
          </section>
          <section>
            <h2>Quiz</h2>
            <p>
              O quiz soma pontos por critério: uso (até 35), orçamento (25), experiência (15), prioridade (15), altura (10)
              e câmbio (10), com penalidades para combinações ruins (ex.: iniciante em moto de 200 cv). Motos mais de 25%
              acima do orçamento são descartadas. O resultado é uma sugestão, não uma recomendação de compra.
            </p>
          </section>
          <section>
            <h2>Imagens e marcas</h2>
            <p>
              As ilustrações são desenhos genéricos por categoria, coloridos com a cor associada à marca. Não usamos fotos
              oficiais. Nomes de marcas e modelos pertencem aos seus donos; este é um projeto independente de portfólio.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
