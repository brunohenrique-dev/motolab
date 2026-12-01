import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/Catalog";
import { Container, PageHeader } from "@/components/ui";
import { motorcycles } from "@/data";

export const metadata: Metadata = {
  title: "Catálogo de motos",
  description: "Filtre motos por marca, categoria, cilindrada, potência, peso e preço. Busque também pelo apelido popular.",
  alternates: { canonical: "/motos/" },
};

export default function MotosPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catálogo"
        title="Todas as motos"
        description={`${motorcycles.length} motos de street a superesportiva. Filtre, ordene e busque pelo apelido — os filtros ficam salvos no link para você compartilhar.`}
      />
      <Container className="py-10">
        <Suspense fallback={<p className="text-muted">Carregando catálogo…</p>}>
          <Catalog />
        </Suspense>
      </Container>
    </>
  );
}
