"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRANDS, CATEGORIES, motorcycles, type Brand, type Category } from "@/data";
import { CATEGORY_LABEL } from "@/data/meta";
import {
  applyFilters,
  countActiveFilters,
  DEFAULT_FILTERS,
  filtersFromSearchParams,
  filtersToSearchParams,
  SORT_LABEL,
  type Filters,
  type SortKey,
} from "@/lib/filters";
import { MotoCard } from "./MotoCard";
import { CloseIcon, FilterIcon, SearchIcon } from "./icons";

type NumKey = "ccMin" | "ccMax" | "powerMin" | "powerMax" | "weightMax" | "priceMin" | "priceMax";

const PRESETS: Record<"cc" | "power" | "price", { label: string; min?: number; max?: number }[]> = {
  cc: [
    { label: "até 160", max: 160 },
    { label: "160–300", min: 160, max: 300 },
    { label: "300–700", min: 300, max: 700 },
    { label: "700+", min: 700 },
  ],
  power: [
    { label: "até 20 cv", max: 20 },
    { label: "20–50 cv", min: 20, max: 50 },
    { label: "50–100 cv", min: 50, max: 100 },
    { label: "100+ cv", min: 100 },
  ],
  price: [
    { label: "até 20 mil", max: 20000 },
    { label: "20–40 mil", min: 20000, max: 40000 },
    { label: "40–80 mil", min: 40000, max: 80000 },
    { label: "80 mil+", min: 80000 },
  ],
};

const valid = { brands: BRANDS, categories: CATEGORIES };

export function Catalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState<Filters>(() => filtersFromSearchParams(new URLSearchParams(params.toString()), valid));
  const [query, setQuery] = useState(filters.q);
  const [drawer, setDrawer] = useState(false);

  // Mantém o estado sincronizado quando a URL muda por fora (voltar/avançar, links).
  const paramString = params.toString();
  useEffect(() => {
    const next = filtersFromSearchParams(new URLSearchParams(paramString), valid);
    setFilters((cur) => (filtersToSearchParams(cur).toString() === paramString ? cur : next));
    setQuery((cur) => (cur.trim() === next.q ? cur : next.q));
  }, [paramString]);

  const latest = useRef(filters);
  latest.current = filters;

  const update = (patch: Partial<Filters>) => {
    const next = { ...latest.current, ...patch };
    latest.current = next;
    setFilters(next);
    const qs = filtersToSearchParams(next).toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Busca com debounce de 250 ms para não reescrever a URL a cada tecla.
  useEffect(() => {
    if (query === filters.q) return;
    const t = setTimeout(() => update({ q: query }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const results = useMemo(() => applyFilters(motorcycles, filters), [filters]);
  const active = countActiveFilters(filters);

  const toggleIn = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const brandCount = (b: Brand) => motorcycles.filter((m) => m.brand === b).length;
  const catCount = (c: Category) => motorcycles.filter((m) => m.category === c).length;

  const reset = () => {
    setQuery("");
    update({ ...DEFAULT_FILTERS, sort: filters.sort });
  };

  const panel = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-sm font-bold">Categoria</legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const on = filters.categories.includes(c);
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => update({ categories: toggleIn(filters.categories, c) })}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  on ? "border-accent bg-accent text-accent-fg" : "border-line hover:border-accent"
                }`}
              >
                {CATEGORY_LABEL[c]} <span className="opacity-60">{catCount(c)}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-bold">Marca</legend>
        <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
          {BRANDS.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-bg-soft">
              <input
                type="checkbox"
                className="size-4 accent-[var(--accent)]"
                checked={filters.brands.includes(b)}
                onChange={() => update({ brands: toggleIn(filters.brands, b) })}
              />
              <span className="truncate">{b}</span>
              <span className="ml-auto text-xs text-muted">{brandCount(b)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Range
        legend="Cilindrada (cm³)"
        minKey="ccMin"
        maxKey="ccMax"
        filters={filters}
        update={update}
        presets={PRESETS.cc}
      />
      <Range
        legend="Potência (cv)"
        minKey="powerMin"
        maxKey="powerMax"
        filters={filters}
        update={update}
        presets={PRESETS.power}
      />
      <Range
        legend="Preço aproximado (R$)"
        minKey="priceMin"
        maxKey="priceMax"
        filters={filters}
        update={update}
        presets={PRESETS.price}
        step={1000}
      />

      <fieldset>
        <legend className="mb-2 flex w-full justify-between text-sm font-bold">
          Peso máximo
          <span className="font-mono text-xs font-normal text-muted">
            {filters.weightMax ? `${filters.weightMax} kg` : "qualquer"}
          </span>
        </legend>
        <input
          type="range"
          min={90}
          max={320}
          step={5}
          value={filters.weightMax ?? 320}
          onChange={(e) => {
            const v = Number(e.target.value);
            update({ weightMax: v >= 320 ? undefined : v });
          }}
          className="w-full"
          aria-label="Peso máximo em quilos"
        />
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-bold">Perfil</legend>
        <Toggle label="🐣 Boa para iniciantes" checked={filters.beginner} onChange={(v) => update({ beginner: v })} />
        <Toggle label="🇪🇺 Compatível com A2 (≤ 35 kW)" checked={filters.a2} onChange={(v) => update({ a2: v })} />
        <Toggle label="🛑 Com freio ABS" checked={filters.abs} onChange={(v) => update({ abs: v })} />
        <Toggle label="🏆 Top 10 do Brasil" checked={filters.topBr} onChange={(v) => update({ topBr: v })} />
      </fieldset>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <aside className="hidden lg:block" aria-label="Filtros">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-3xl border border-line bg-card p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Filtros</h2>
            {active > 0 && (
              <button type="button" onClick={reset} className="text-xs font-semibold text-accent">
                Limpar ({active})
              </button>
            )}
          </div>
          {panel}
        </div>
      </aside>

      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-line bg-card px-3 focus-within:border-accent">
            <SearchIcon className="shrink-0 text-muted" />
            <label htmlFor="busca" className="sr-only">
              Buscar por modelo, marca ou apelido
            </label>
            <input
              id="busca"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Modelo, marca ou apelido (ex.: Titanzinha, Bros)…"
              className="min-w-0 flex-1 bg-transparent py-3 outline-none placeholder:text-muted"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-line bg-card px-4 py-3 text-sm font-semibold lg:hidden"
            >
              <FilterIcon /> Filtros{active > 0 && <span className="rounded-full bg-accent px-1.5 text-xs text-accent-fg">{active}</span>}
            </button>
            <label htmlFor="ordem" className="sr-only">
              Ordenar por
            </label>
            <select
              id="ordem"
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value as SortKey })}
              className="flex-1 rounded-2xl border border-line bg-card px-3 py-3 text-sm font-semibold sm:flex-none"
            >
              {(Object.keys(SORT_LABEL) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {SORT_LABEL[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="mt-4 text-sm text-muted" aria-live="polite">
          <strong className="text-fg">{results.length}</strong> {results.length === 1 ? "moto encontrada" : "motos encontradas"}
        </p>

        {results.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((m) => (
              <MotoCard key={m.slug} moto={m} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-line p-12 text-center">
            <p className="text-4xl" aria-hidden>🔧</p>
            <h2 className="mt-3 font-display text-xl font-bold">Nenhuma moto com esses filtros</h2>
            <p className="mt-2 text-muted">Tente afrouxar algum filtro ou buscar por outro apelido.</p>
            <button type="button" onClick={reset} className="mt-5 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-fg">
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <button type="button" className="absolute inset-0 bg-black/60" aria-label="Fechar filtros" onClick={() => setDrawer(false)} />
          <div className="animate-rise absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-3xl border-t border-line bg-card p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filtros</h2>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Fechar filtros" className="grid size-9 place-items-center rounded-full bg-bg-soft">
                <CloseIcon />
              </button>
            </div>
            {panel}
            <div className="sticky bottom-0 mt-6 flex gap-2 bg-card pt-3">
              <button type="button" onClick={reset} className="flex-1 rounded-xl border border-line py-3 text-sm font-semibold">
                Limpar
              </button>
              <button type="button" onClick={() => setDrawer(false)} className="flex-[2] rounded-xl bg-accent py-3 text-sm font-bold text-accent-fg">
                Ver {results.length} motos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-bg-soft">
      {label}
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden
        className="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5"
      />
    </label>
  );
}

function Range({
  legend,
  minKey,
  maxKey,
  filters,
  update,
  presets,
  step = 1,
}: {
  legend: string;
  minKey: NumKey;
  maxKey: NumKey;
  filters: Filters;
  update: (p: Partial<Filters>) => void;
  presets: { label: string; min?: number; max?: number }[];
  step?: number;
}) {
  const parse = (v: string) => (v === "" ? undefined : Math.max(0, Number(v)));
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold">{legend}</legend>
      <div className="mb-2 flex flex-wrap gap-1.5">
        {presets.map((p) => {
          const on = filters[minKey] === p.min && filters[maxKey] === p.max;
          return (
            <button
              key={p.label}
              type="button"
              aria-pressed={on}
              onClick={() => update(on ? { [minKey]: undefined, [maxKey]: undefined } : { [minKey]: p.min, [maxKey]: p.max })}
              className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${
                on ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:border-accent"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          inputMode="numeric"
          min={0}
          step={step}
          placeholder="mín."
          aria-label={`${legend} mínimo`}
          value={filters[minKey] ?? ""}
          onChange={(e) => update({ [minKey]: parse(e.target.value) })}
          className="w-full rounded-lg border border-line bg-bg px-2.5 py-2 text-sm"
        />
        <span className="text-muted">–</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          step={step}
          placeholder="máx."
          aria-label={`${legend} máximo`}
          value={filters[maxKey] ?? ""}
          onChange={(e) => update({ [maxKey]: parse(e.target.value) })}
          className="w-full rounded-lg border border-line bg-bg px-2.5 py-2 text-sm"
        />
      </div>
    </fieldset>
  );
}
