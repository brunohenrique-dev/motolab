import Image from "next/image";
import type { Motorcycle } from "@/data/types";
import { BRAND_COLOR } from "@/data/meta";
import { coverPhoto } from "@/lib/photos";
import { BikeArt } from "./BikeArt";

/**
 * Miniatura de um modelo: a primeira foto real (versão pequena, carregada sob demanda)
 * ou, se não houver foto, a ilustração SVG da categoria.
 */
export function MotoPhoto({
  moto,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  fallbackClassName = "h-full w-full p-2",
}: {
  moto: Pick<Motorcycle, "slug" | "brand" | "model" | "category">;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fallbackClassName?: string;
}) {
  const p = coverPhoto(moto);
  if (!p) {
    return <BikeArt category={moto.category} color={BRAND_COLOR[moto.brand]} className={fallbackClassName} />;
  }
  return (
    <Image
      unoptimized
      src={p.srcSmall}
      width={p.sw}
      height={p.sh}
      alt={`${moto.brand} ${moto.model}`}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      data-fit={p.fit}
      className={`h-full w-full ${p.fit === "contain" ? "object-contain p-2 drop-shadow-xl" : "object-cover"} ${className}`}
    />
  );
}
