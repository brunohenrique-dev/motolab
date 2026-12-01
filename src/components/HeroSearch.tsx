"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon } from "./icons";

const EXAMPLES = ["Titanzinha", "Bros", "Twister", "Bizinha", "Fazer", "Busa"];

export function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const go = (term: string) => router.push(`/motos?q=${encodeURIComponent(term)}`);
  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex items-center gap-2 rounded-2xl border border-line bg-card p-2 shadow-xl focus-within:border-accent"
      >
        <SearchIcon className="ml-2 shrink-0 text-muted" />
        <label htmlFor="hero-q" className="sr-only">
          Buscar moto por nome ou apelido
        </label>
        <input
          id="hero-q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busque por modelo ou apelido: CG, Bros, Fazer…"
          className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted"
        />
        <button type="submit" className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-fg hover:brightness-110">
          Buscar
        </button>
      </form>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
        Experimente:
        {EXAMPLES.map((e) => (
          <button
            key={e}
            type="button"
            onClick={() => go(e)}
            className="rounded-full border border-line px-2.5 py-0.5 text-xs font-medium hover:border-accent hover:text-accent"
          >
            {e}
          </button>
        ))}
      </p>
    </div>
  );
}
