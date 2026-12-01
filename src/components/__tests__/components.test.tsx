import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Nicknames } from "@/components/Nicknames";
import { CompareButton, FavoriteButton } from "@/components/MotoActions";
import { MotoCard } from "@/components/MotoCard";
import { getMotorcycle } from "@/data";
import { COMPARE_KEY, FAVORITES_KEY } from "@/hooks/useStoredList";

// next/navigation simulado para componentes client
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

const cg = getMotorcycle("honda-cg-160")!;

describe("<Nicknames>", () => {
  it("mostra os apelidos e resume o excesso", () => {
    render(<Nicknames names={["CG", "Titan", "Titanzinha", "Fan"]} max={2} />);
    const list = screen.getByRole("list", { name: "Apelidos populares" });
    expect(within(list).getByText("“CG”")).toBeInTheDocument();
    expect(within(list).getByText("+2")).toBeInTheDocument();
  });
});

describe("<MotoCard>", () => {
  it("mostra modelo, apelido, ranking e link para a ficha", () => {
    render(<MotoCard moto={cg} />);
    expect(screen.getByRole("link", { name: "CG 160" })).toHaveAttribute("href", "/motos/honda-cg-160");
    expect(screen.getByText("“Titanzinha”")).toBeInTheDocument();
    expect(screen.getByText("#1 no Brasil")).toBeInTheDocument();
  });
});

describe("<FavoriteButton>", () => {
  it("alterna favorito e salva no localStorage", async () => {
    const user = userEvent.setup();
    render(<FavoriteButton slug="honda-cg-160" name="Honda CG 160" />);
    const btn = screen.getByRole("button", { name: /adicionar honda cg 160 aos favoritos/i });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem(FAVORITES_KEY)!)).toEqual(["honda-cg-160"]);
    await user.click(btn);
    expect(JSON.parse(localStorage.getItem(FAVORITES_KEY)!)).toEqual([]);
  });
});

describe("<CompareButton>", () => {
  it("bloqueia a 4ª moto no comparador", () => {
    localStorage.setItem(COMPARE_KEY, JSON.stringify(["a", "b", "c"]));
    render(<CompareButton slug="honda-cg-160" name="CG" />);
    expect(screen.getByRole("button", { name: /comparador cheio/i })).toBeDisabled();
  });
});
