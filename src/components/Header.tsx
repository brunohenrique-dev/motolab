"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, HeartIcon, LogoMark, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { useFavorites } from "@/hooks/useStoredList";

export const NAV = [
  { href: "/motos", label: "Motos" },
  { href: "/ranking", label: "Top 10 Brasil" },
  { href: "/comparar", label: "Comparar" },
  { href: "/quiz", label: "Quiz" },
  { href: "/curiosidades", label: "Curiosidades" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const fav = useFavorites();
  // fecha o menu ao trocar de página
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-fg">
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <LogoMark />
          <span>
            Moto<span className="text-accent">Lab</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="ml-6 hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(n.href) ? "bg-accent/10 text-accent" : "text-muted hover:text-fg"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/favoritos"
            className="relative grid size-10 place-items-center rounded-xl border border-line bg-card transition hover:border-accent hover:text-accent"
            aria-label={`Favoritos (${fav.list.length})`}
          >
            <HeartIcon />
            {fav.list.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-fg">
                {fav.list.length}
              </span>
            )}
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-line bg-card lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-line bg-bg px-4 pb-4 lg:hidden">
          {[{ href: "/", label: "Início" }, ...NAV, { href: "/favoritos", label: "Favoritos" }].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="block rounded-lg px-3 py-3 text-base font-medium text-fg hover:bg-bg-soft"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
