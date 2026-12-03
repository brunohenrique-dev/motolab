import type { Motorcycle, Photo } from "@/data/types";
import { PHOTOS } from "@/data/photos";

export interface ResolvedPhoto extends Photo {
  src: string;
  srcSmall: string;
  alt: string;
  /** "contain" para recortes e fotos em pé; "cover" para fotos de paisagem */
  fit: "contain" | "cover";
}

export function photoPath(slug: string, n: number, small = false): string {
  return `/fotos/${slug}/${n}${small ? "-sm" : ""}.webp`;
}

/** Fotos reais do modelo, já com caminho, texto alternativo e encaixe. Vazio = usar a ilustração. */
export function photosFor(moto: Pick<Motorcycle, "slug" | "brand" | "model">): ResolvedPhoto[] {
  const list = PHOTOS[moto.slug] ?? [];
  const name = `${moto.brand} ${moto.model}`;
  return list.map((p, i) => ({
    ...p,
    src: photoPath(moto.slug, p.n),
    srcSmall: photoPath(moto.slug, p.n, true),
    alt: `${name}${p.variant ? ` (${p.variant})` : ""} — foto ${i + 1} de ${list.length}`,
    fit: p.cutout || p.h > p.w * 0.9 ? "contain" : "cover",
  }));
}

export function coverPhoto(moto: Pick<Motorcycle, "slug" | "brand" | "model">): ResolvedPhoto | null {
  return photosFor(moto)[0] ?? null;
}

/** Todos os créditos, agrupados por modelo (para a página /creditos). */
export function allCredits() {
  return Object.entries(PHOTOS);
}
