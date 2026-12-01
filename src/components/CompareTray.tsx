"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMotorcycle } from "@/data";
import { useCompare } from "@/hooks/useStoredList";
import { MAX_COMPARE } from "@/lib/compare";
import { CloseIcon, CompareIcon } from "./icons";

/** Barra flutuante com as motos escolhidas para comparar. */
export function CompareTray() {
  const cmp = useCompare();
  const pathname = usePathname();
  const bikes = cmp.list.map(getMotorcycle).filter((m) => m !== undefined);
  if (bikes.length === 0 || pathname.startsWith("/comparar")) return null;
  return (
    <div className="fixed inset-x-0 bottom-4 z-30 px-4 animate-rise" role="region" aria-label="Comparador">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-line bg-card/95 p-2.5 pl-4 shadow-2xl backdrop-blur">
        <CompareIcon className="hidden shrink-0 text-accent sm:block" />
        <ul className="flex min-w-0 flex-1 gap-2 overflow-x-auto">
          {bikes.map((m) => (
            <li key={m.slug} className="flex shrink-0 items-center gap-1 rounded-full bg-bg-soft py-1 pl-3 pr-1 text-sm font-medium">
              {m.model}
              <button
                type="button"
                className="grid size-6 place-items-center rounded-full text-muted hover:bg-line hover:text-fg"
                onClick={() => cmp.remove(m.slug)}
                aria-label={`Remover ${m.model} do comparador`}
              >
                <CloseIcon width={14} height={14} />
              </button>
            </li>
          ))}
          <li className="hidden shrink-0 self-center text-xs text-muted sm:block">
            {bikes.length}/{MAX_COMPARE}
          </li>
        </ul>
        <Link
          href={`/comparar?m=${bikes.map((b) => b.slug).join(",")}`}
          className="shrink-0 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-accent-fg transition hover:brightness-110"
        >
          Comparar{bikes.length < 2 ? "" : ` (${bikes.length})`}
        </Link>
      </div>
    </div>
  );
}
