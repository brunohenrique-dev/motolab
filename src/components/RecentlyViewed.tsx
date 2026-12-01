"use client";

import { getMotorcycle } from "@/data";
import { useRecent } from "@/hooks/useStoredList";
import { MotoCard } from "./MotoCard";

export function RecentlyViewed({ exclude, title = "Vistas recentemente" }: { exclude?: string; title?: string }) {
  const recent = useRecent();
  const bikes = recent.list
    .filter((s) => s !== exclude)
    .map(getMotorcycle)
    .filter((m) => m !== undefined)
    .slice(0, 4);
  if (bikes.length === 0) return null;
  return (
    <section aria-labelledby="recentes" className="mt-16">
      <div className="mb-5 flex items-center justify-between">
        <h2 id="recentes" className="font-display text-2xl font-bold">{title}</h2>
        <button type="button" onClick={recent.clear} className="text-sm text-muted hover:text-accent">
          Limpar histórico
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {bikes.map((m) => (
          <MotoCard key={m.slug} moto={m} />
        ))}
      </div>
    </section>
  );
}
