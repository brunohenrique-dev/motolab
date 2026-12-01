import type { Metadata } from "next";
import { Suspense } from "react";
import { Quiz } from "@/components/Quiz";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Quiz: qual moto combina com você?",
  description: "Responda 6 perguntas e descubra as 3 motos que mais combinam com o seu uso, orçamento e experiência.",
  alternates: { canonical: "/quiz/" },
};

export default function QuizPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quiz"
        title="Qual moto combina com você?"
        description="6 perguntas rápidas. No fim, um algoritmo de pontuação indica as 3 motos ideais e explica o porquê."
      />
      <Container className="py-12">
        <Suspense fallback={<p className="text-muted">Carregando quiz…</p>}>
          <Quiz />
        </Suspense>
      </Container>
    </>
  );
}
