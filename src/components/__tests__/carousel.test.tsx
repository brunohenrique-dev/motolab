import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { MotoPhoto } from "@/components/MotoPhoto";
import { getMotorcycle } from "@/data";
import { photosFor } from "@/lib/photos";

const cg = getMotorcycle("honda-cg-160")!;
const photos = photosFor(cg);

function current() {
  return screen.getByText(/^Foto \d de \d$/, { selector: "[aria-live]" }).textContent;
}

describe("<PhotoCarousel>", () => {
  it("é uma região de carrossel rotulada, com uma foto por vez", () => {
    const { container } = render(<PhotoCarousel photos={photos} label="Fotos da Honda CG 160" />);
    const region = screen.getByRole("region", { name: "Fotos da Honda CG 160" });
    expect(region).toHaveAttribute("aria-roledescription", "carrossel");
    const slides = Array.from(container.querySelectorAll('[aria-roledescription="foto"]'));
    expect(slides.map((s) => s.getAttribute("aria-label"))).toEqual(photos.map((_, i) => `Foto ${i + 1} de ${photos.length}`));
    expect(slides).toHaveLength(photos.length);
    expect(slides.filter((s) => s.getAttribute("aria-hidden") === "false")).toHaveLength(1);
    expect(current()).toBe(`Foto 1 de ${photos.length}`);
  });

  it("avança e volta pelas setas, dando a volta no fim", async () => {
    const user = userEvent.setup();
    render(<PhotoCarousel photos={photos} label="Fotos" />);
    await user.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(current()).toBe(`Foto 2 de ${photos.length}`);
    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(current()).toBe(`Foto ${photos.length} de ${photos.length}`);
  });

  it("os dots levam direto a uma foto e marcam a atual", async () => {
    const user = userEvent.setup();
    render(<PhotoCarousel photos={photos} label="Fotos" />);
    const dot = screen.getByRole("button", { name: "Ir para a foto 3" });
    await user.click(dot);
    expect(dot).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Ir para a foto 1" })).not.toHaveAttribute("aria-current");
    expect(current()).toBe(`Foto 3 de ${photos.length}`);
  });

  it("responde ao teclado (← → Home End)", async () => {
    const user = userEvent.setup();
    render(<PhotoCarousel photos={photos} label="Fotos" />);
    screen.getByRole("region", { name: "Fotos" }).focus();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(current()).toBe(`Foto 3 de ${photos.length}`);
    await user.keyboard("{ArrowLeft}");
    expect(current()).toBe(`Foto 2 de ${photos.length}`);
    await user.keyboard("{End}");
    expect(current()).toBe(`Foto ${photos.length} de ${photos.length}`);
    await user.keyboard("{Home}");
    expect(current()).toBe(`Foto 1 de ${photos.length}`);
  });

  it("troca de foto com swipe e ignora toques curtos", () => {
    render(<PhotoCarousel photos={photos} label="Fotos" />);
    const region = screen.getByRole("region", { name: "Fotos" });
    fireEvent.touchStart(region, { touches: [{ clientX: 300 }] });
    fireEvent.touchEnd(region, { changedTouches: [{ clientX: 180 }] });
    expect(current()).toBe(`Foto 2 de ${photos.length}`);
    fireEvent.touchStart(region, { touches: [{ clientX: 100 }] });
    fireEvent.touchEnd(region, { changedTouches: [{ clientX: 120 }] });
    expect(current()).toBe(`Foto 2 de ${photos.length}`);
    fireEvent.touchStart(region, { touches: [{ clientX: 100 }] });
    fireEvent.touchEnd(region, { changedTouches: [{ clientX: 260 }] });
    expect(current()).toBe(`Foto 1 de ${photos.length}`);
  });

  it("só carrega a foto atual e as vizinhas (lazy) e mostra o crédito da foto visível", async () => {
    const user = userEvent.setup();
    render(<PhotoCarousel photos={photos} label="Fotos" />);
    // 4 fotos: atual (1), próxima (2) e anterior em loop (4) — a 3 ainda não
    expect(screen.queryAllByRole("img", { hidden: true })).toHaveLength(3);
    await user.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.queryAllByRole("img", { hidden: true })).toHaveLength(4);
    const credit = screen.getByTestId("photo-credit");
    expect(credit).toHaveTextContent(photos[1].credit);
    expect(screen.getByRole("link", { name: "fonte" })).toHaveAttribute("href", photos[1].source);
  });

  it("com uma foto só, não mostra setas nem dots", () => {
    render(<PhotoCarousel photos={photos.slice(0, 1)} label="Fotos" />);
    expect(screen.queryByRole("button", { name: "Próxima foto" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Ir para a foto/ })).not.toBeInTheDocument();
  });
});

describe("<MotoPhoto>", () => {
  it("usa a versão pequena da primeira foto", () => {
    render(<MotoPhoto moto={cg} />);
    const img = screen.getByRole("img", { name: "Honda CG 160" });
    expect(img.getAttribute("src")).toContain("/fotos/honda-cg-160/1-sm.webp");
    expect(img).toHaveAttribute("loading", "lazy");
  });

  it("cai na ilustração quando o modelo não tem foto", () => {
    const { container } = render(<MotoPhoto moto={{ ...cg, slug: "modelo-sem-foto" }} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("svg")).not.toBeNull();
  });
});
