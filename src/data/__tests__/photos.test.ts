import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { motorcycles, topBrazil } from "@/data";
import { PHOTOS } from "@/data/photos";
import { photoPath, photosFor } from "@/lib/photos";

const PUBLIC = join(process.cwd(), "public");

describe("fotos", () => {
  it("toda moto tem foto real e o top 10 tem de 2 a 4", () => {
    for (const m of motorcycles) expect(photosFor(m).length, m.slug).toBeGreaterThan(0);
    for (const m of topBrazil()) {
      const n = photosFor(m).length;
      expect(n, m.slug).toBeGreaterThanOrEqual(2);
      expect(n, m.slug).toBeLessThanOrEqual(4);
    }
  });

  it("não há fotos de slugs que não existem", () => {
    const slugs = new Set(motorcycles.map((m) => m.slug));
    for (const s of Object.keys(PHOTOS)) expect(slugs.has(s), s).toBe(true);
  });

  it("cada foto tem arquivos grande e pequeno, crédito, licença e fonte", () => {
    for (const [slug, list] of Object.entries(PHOTOS)) {
      for (const p of list) {
        expect(existsSync(join(PUBLIC, photoPath(slug, p.n))), `${slug}/${p.n}`).toBe(true);
        expect(existsSync(join(PUBLIC, photoPath(slug, p.n, true))), `${slug}/${p.n}-sm`).toBe(true);
        expect(p.credit.length, slug).toBeGreaterThan(2);
        expect(p.license.length, slug).toBeGreaterThan(2);
        expect(p.source, slug).toMatch(/^https:\/\//);
        expect(p.w, slug).toBeLessThanOrEqual(1600);
        expect(p.sw, slug).toBeLessThanOrEqual(640);
      }
    }
  });

  it("o texto alternativo cita o modelo e a posição", () => {
    const m = motorcycles[0];
    const list = photosFor(m);
    expect(list[0].alt).toContain(`${m.brand} ${m.model}`);
    expect(list[0].alt).toContain(`foto 1 de ${list.length}`);
  });
});
