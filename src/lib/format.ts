const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const num = (d = 0) => new Intl.NumberFormat("pt-BR", { maximumFractionDigits: d, minimumFractionDigits: 0 });

export const formatBRL = (v: number) => brl.format(v);
export const formatNumber = (v: number, digits = 0) => num(digits).format(v);

/** Remove acentos e caixa para buscas tolerantes ("Ténéré" ≈ "tenere"). */
export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
