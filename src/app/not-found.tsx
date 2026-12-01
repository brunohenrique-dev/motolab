import Link from "next/link";
import { BikeArt } from "@/components/BikeArt";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <BikeArt category="trail" color="#ff5a1f" className="mx-auto w-72 opacity-80" />
      <h1 className="mt-6 font-display text-4xl font-bold">Ops, caiu a corrente!</h1>
      <p className="mt-3 text-muted">Essa página não existe (ou a moto saiu de linha).</p>
      <Link href="/motos" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-fg">
        Voltar ao catálogo
      </Link>
    </div>
  );
}
