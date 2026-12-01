"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "motolab:storage";
const EMPTY: string[] = [];
const cache = new Map<string, { raw: string | null; value: string[] }>();

function read(key: string): string[] {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return EMPTY;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;
  let value: string[] = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    value = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : EMPTY;
  } catch {
    value = EMPTY;
  }
  cache.set(key, { raw, value });
  return value;
}

function write(key: string, value: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* modo privado / cota cheia: ignora */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }));
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

/**
 * Lista de strings persistida no localStorage e sincronizada entre
 * componentes e abas (useSyncExternalStore evita erros de hidratação).
 */
export function useStoredList(key: string, max = Infinity) {
  const list = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY,
  );

  const set = useCallback((next: string[]) => write(key, next.slice(0, max)), [key, max]);

  const toggle = useCallback(
    (id: string) => {
      const cur = read(key);
      set(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
    },
    [key, set],
  );

  const remove = useCallback((id: string) => set(read(key).filter((x) => x !== id)), [key, set]);

  /** Coloca no início (usado no histórico de vistos recentemente). */
  const pushFront = useCallback(
    (id: string) => set([id, ...read(key).filter((x) => x !== id)]),
    [key, set],
  );

  const clear = useCallback(() => set([]), [set]);

  return { list, has: (id: string) => list.includes(id), toggle, remove, pushFront, set, clear };
}

export const FAVORITES_KEY = "motolab:favoritos";
export const RECENT_KEY = "motolab:recentes";
export const COMPARE_KEY = "motolab:comparar";

export const useFavorites = () => useStoredList(FAVORITES_KEY);
export const useRecent = () => useStoredList(RECENT_KEY, 8);
export const useCompare = () => useStoredList(COMPARE_KEY, 3);
