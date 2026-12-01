import type { Metadata } from "next";
import { Suspense } from "react";
import { Comparator } from "@/components/Comparator";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Comparar motos",
  description: "Compare até 3 motos lado a lado: potência, torque, peso, consumo, preço e gráfico radar com o vencedor de cada item.",
  alternates: { canonical: "/comparar/" },
};

export default function CompararPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comparador"
        title="Lado a lado"
        description="Escolha até 3 motos. O Moto Lab destaca quem vence cada item e monta um placar. O link fica pronto para compartilhar."
      />
      <Container className="py-10">
        <Suspense fallback={<p className="text-muted">Carregando comparador…</p>}>
          <Comparator />
        </Suspense>
      </Container>
    </>
  );
}
