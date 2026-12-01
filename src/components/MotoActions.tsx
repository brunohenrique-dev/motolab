"use client";

import { useEffect } from "react";
import { useCompare, useFavorites, useRecent } from "@/hooks/useStoredList";
import { MAX_COMPARE } from "@/lib/compare";
import { CompareIcon, HeartIcon } from "./icons";

export function FavoriteButton({ slug, name, variant = "icon" }: { slug: string; name: string; variant?: "icon" | "full" }) {
  const fav = useFavorites();
  const active = fav.has(slug);
  const label = active ? `Remover ${name} dos favoritos` : `Adicionar ${name} aos favoritos`;
  if (variant === "full")
    return (
      <button
        type="button"
        onClick={() => fav.toggle(slug)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
          active ? "border-accent bg-accent text-accent-fg" : "border-line bg-card hover:border-accent hover:text-accent"
        }`}
      >
        <HeartIcon filled={active} /> {active ? "Favoritada" : "Favoritar"}
      </button>
    );
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        fav.toggle(slug);
      }}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`relative z-10 grid size-9 place-items-center rounded-full border backdrop-blur transition ${
        active ? "border-accent bg-accent text-accent-fg" : "border-line bg-card/80 text-muted hover:text-accent"
      }`}
    >
      <HeartIcon filled={active} width={18} height={18} />
    </button>
  );
}

export function CompareButton({ slug, name, variant = "icon" }: { slug: string; name: string; variant?: "icon" | "full" }) {
  const cmp = useCompare();
  const active = cmp.has(slug);
  const full = !active && cmp.list.length >= MAX_COMPARE;
  const label = active
    ? `Remover ${name} do comparador`
    : full
      ? `Comparador cheio (máx. ${MAX_COMPARE})`
      : `Adicionar ${name} ao comparador`;
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!full) cmp.toggle(slug);
  };
  if (variant === "full")
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        disabled={full}
        title={label}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition disabled:opacity-50 ${
          active ? "border-fg bg-fg text-bg" : "border-line bg-card hover:border-accent hover:text-accent"
        }`}
      >
        <CompareIcon /> {active ? "No comparador" : "Comparar"}
      </button>
    );
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      disabled={full}
      className={`relative z-10 grid size-9 place-items-center rounded-full border backdrop-blur transition disabled:opacity-40 ${
        active ? "border-fg bg-fg text-bg" : "border-line bg-card/80 text-muted hover:text-accent"
      }`}
    >
      <CompareIcon width={18} height={18} />
    </button>
  );
}

/** Registra a moto no histórico de "vistas recentemente". */
export function TrackRecent({ slug }: { slug: string }) {
  const { pushFront } = useRecent();
  useEffect(() => {
    pushFront(slug);
  }, [slug, pushFront]);
  return null;
}
