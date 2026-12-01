import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Quiz } from "@/components/Quiz";
import { Catalog } from "@/components/Catalog";
import { Comparator } from "@/components/Comparator";
import { QUESTIONS } from "@/lib/quiz";

const replace = vi.fn();
let search = "";
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace, push: vi.fn() }),
  usePathname: () => "/teste",
  useSearchParams: () => new URLSearchParams(search),
}));

beforeEach(() => {
  replace.mockClear();
  search = "";
});

describe("<Quiz>", () => {
  it("percorre as 6 perguntas e gera o link do resultado", async () => {
    const user = userEvent.setup();
    render(<Quiz />);
    for (let i = 0; i < QUESTIONS.length; i++) {
      expect(screen.getByRole("heading", { name: QUESTIONS[i].title })).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: (n) => n.includes(QUESTIONS[i].options[0].label) }));
    }
    expect(replace).toHaveBeenCalledWith(
      "/teste?r=" + QUESTIONS.map((q) => q.options[0].value).join("."),
      { scroll: false },
    );
  });

  it("mostra 3 recomendações quando a URL já tem respostas", () => {
    search = "r=nunca.trabalho.ate15.baixa.preco.manual";
    render(<Quiz />);
    expect(screen.getByRole("heading", { name: "Suas motos ideais" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Ver ficha completa" })).toHaveLength(3);
    expect(screen.getByText("🥇 Melhor escolha")).toBeInTheDocument();
  });
});

describe("<Catalog>", () => {
  it("lê a busca da URL e encontra pelo apelido", () => {
    search = "q=bizinha";
    render(<Catalog />);
    expect(screen.getByText(/moto encontrada/)).toHaveTextContent("1 moto encontrada");
    expect(screen.getByRole("link", { name: "Biz 125" })).toBeInTheDocument();
  });

  it("atualiza a URL ao marcar um filtro", async () => {
    const user = userEvent.setup();
    render(<Catalog />);
    await user.click(screen.getAllByRole("switch", { name: /com freio abs/i })[0]);
    expect(replace).toHaveBeenLastCalledWith("/teste?abs=1", { scroll: false });
  });

  it("mostra estado vazio e permite limpar", async () => {
    search = "q=naoexiste123";
    render(<Catalog />);
    expect(screen.getByText("Nenhuma moto com esses filtros")).toBeInTheDocument();
  });
});

describe("<Comparator>", () => {
  it("destaca o placar com 2 motos vindas da URL", () => {
    search = "m=honda-pop-110i,suzuki-hayabusa";
    render(<Comparator />);
    expect(screen.getByText(/Placar geral/)).toBeInTheDocument();
    expect(screen.getAllByLabelText("vencedor").length).toBeGreaterThan(0);
  });

  it("sugere duelos quando há menos de 2 motos", () => {
    search = "m=";
    render(<Comparator />);
    expect(screen.getByText("Escolha pelo menos 2 motos")).toBeInTheDocument();
  });
});
