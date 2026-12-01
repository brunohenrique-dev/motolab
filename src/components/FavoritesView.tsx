"use client";

import Link from "next/link";
import { getMotorcycle } from "@/data";
import { useFavorites } from "@/hooks/useStoredList";
import { MotoCard } from "./MotoCard";
import { RecentlyViewed } from "./RecentlyViewed";

export function FavoritesView() {
  const fav = useFavorites();
  const bikes = fav.list.map(getMotorcycle).filter((m) => m !== undefined);
  return (
    <>
      {bikes.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line p-12 text-center">
          <p className="text-4xl" aria-hidden>🤍</p>
          <h2 className="mt-3 font-display text-xl font-bold">Nenhuma moto favoritada ainda</h2>
          <p className="mt-2 text-muted">Toque no coração de qualquer moto para guardar aqui. Fica salvo neste navegador.</p>
          <Link href="/motos" className="mt-5 inline-block rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-fg">
            Explorar catálogo
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-muted">
              <strong className="text-fg">{bikes.length}</strong> favorita{bikes.length > 1 ? "s" : ""}
            </p>
            <div className="flex gap-2">
              {bikes.length >= 2 && (
                <Link
                  href={`/comparar?m=${bikes.slice(0, 3).map((b) => b.slug).join(",")}`}
                  className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-fg"
                >
                  Comparar {Math.min(3, bikes.length)} primeiras
                </Link>
              )}
              <button type="button" onClick={fav.clear} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:border-accent">
                Limpar
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bikes.map((m) => (
              <MotoCard key={m.slug} moto={m} />
            ))}
          </div>
        </>
      )}
      <RecentlyViewed />
    </>
  );
}
