"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { ResolvedPhoto } from "@/lib/photos";
import { ChevronIcon } from "./icons";

const SWIPE_PX = 40;

/**
 * Carrossel de fotos acessível:
 * - setas anterior/próxima e bolinhas (dots) clicáveis;
 * - teclado: ← → trocam de foto, Home/End vão para a primeira/última;
 * - arrastar com o dedo no celular (swipe);
 * - só baixa a foto atual e as vizinhas (lazy loading de verdade).
 */
export function PhotoCarousel({ photos, label }: { photos: ResolvedPhoto[]; label: string }) {
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1, count - 1]));
  const touchX = useRef<number | null>(null);
  const id = useId();

  const go = useCallback(
    (to: number) => {
      const next = ((to % count) + count) % count;
      setIndex(next);
      setSeen((s) => {
        const n = new Set(s);
        [next - 1, next, next + 1].forEach((i) => n.add(((i % count) + count) % count));
        return n;
      });
    },
    [count],
  );

  if (count === 0) return null;
  const current = photos[index];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const map: Record<string, number | undefined> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    };
    const to = map[e.key];
    if (to === undefined || count < 2) return;
    e.preventDefault();
    go(to);
  }

  function onTouchStart(e: TouchEvent) {
    touchX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: TouchEvent) {
    const start = touchX.current;
    touchX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (start == null || end == null || count < 2) return;
    const dx = end - start;
    if (Math.abs(dx) < SWIPE_PX) return;
    go(dx < 0 ? index + 1 : index - 1);
  }

  return (
    <figure className="m-0">
      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="group/car relative overflow-hidden rounded-3xl border border-line bg-bg-soft shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent [touch-action:pan-y]"
      >
        <div
          id={`${id}-track`}
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {photos.map((p, i) => (
            <div
              key={p.src}
              role="group"
              aria-roledescription="foto"
              aria-label={`Foto ${i + 1} de ${count}`}
              aria-hidden={i !== index}
              className="relative aspect-[3/2] w-full shrink-0 bg-grid"
            >
              {seen.has(i) ? (
                <Image
                  unoptimized
                  src={p.src}
                  width={p.w}
                  height={p.h}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority={i === 0}
                  loading={i === 0 ? undefined : "lazy"}
                  draggable={false}
                  className={`h-full w-full select-none ${p.fit === "contain" ? "object-contain p-4 drop-shadow-2xl" : "object-cover"}`}
                />
              ) : (
                <span className="sr-only">Carregando foto {i + 1}</span>
              )}
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-controls={`${id}-track`}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-accent sm:opacity-0 sm:group-hover/car:opacity-100 sm:group-focus-within/car:opacity-100"
            >
              <ChevronIcon width={20} height={20} className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-controls={`${id}-track`}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-accent sm:opacity-0 sm:group-hover/car:opacity-100 sm:group-focus-within/car:opacity-100"
            >
              <ChevronIcon width={20} height={20} />
            </button>
            <span className="sr-only" aria-live="polite">
              Foto {index + 1} de {count}
            </span>
            <span aria-hidden className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-xs font-bold text-white backdrop-blur">
              {index + 1} / {count}
            </span>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2" role="group" aria-label="Escolher foto">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ir para a foto ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-2.5 rounded-full shadow transition-all ${i === index ? "w-7 bg-accent" : "w-2.5 bg-white/80 ring-1 ring-black/25 hover:bg-white"}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <figcaption className="mt-2 px-1 text-[11px] leading-snug text-muted" data-testid="photo-credit">
        {current.variant && <span className="font-semibold text-fg">Na foto: {current.variant}. </span>}
        Foto: {current.credit} · {current.license} ·{" "}
        <a href={current.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
          fonte
        </a>{" "}
        · <Link href="/creditos" className="underline hover:text-accent">todos os créditos</Link>
      </figcaption>
    </figure>
  );
}
