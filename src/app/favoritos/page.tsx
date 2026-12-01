import type { Metadata } from "next";
import { FavoritesView } from "@/components/FavoritesView";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Meus favoritos",
  description: "Suas motos favoritas e vistas recentemente, salvas no navegador.",
  robots: { index: false },
};

export default function FavoritosPage() {
  return (
    <>
      <PageHeader eyebrow="Garagem" title="Minha garagem" description="Favoritas e vistas recentemente. Tudo salvo só no seu navegador — sem cadastro." />
      <Container className="py-10">
        <FavoritesView />
      </Container>
    </>
  );
}
