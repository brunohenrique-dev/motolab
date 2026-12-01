import type { Brand, Category } from "./types";

export const CATEGORY_LABEL: Record<Category, string> = {
  street: "Street",
  naked: "Naked",
  esportiva: "Esportiva",
  trail: "Trail",
  bigtrail: "Big Trail",
  custom: "Custom",
  scooter: "Scooter",
  cub: "Cub / Motoneta",
};

export const CATEGORY_DESCRIPTION: Record<Category, string> = {
  street: "Moto de uso diário: econômica, simples e boa para a cidade e para o trabalho.",
  naked: "Sem carenagem, posição mais ereta e motor em evidência. Esportividade com conforto.",
  esportiva: "Carenagem completa, posição agressiva e foco em desempenho.",
  trail: "Suspensão longa e pneus mistos para encarar asfalto ruim e estrada de terra.",
  bigtrail: "Trail de média/alta cilindrada, feita para viajar longe em qualquer piso.",
  custom: "Estilo, banco baixo e torque de sobra para passear sem pressa.",
  scooter: "Câmbio automático (CVT), espaço sob o banco e praticidade urbana.",
  cub: "Rodas grandes, câmbio sem embreagem manual e muita economia.",
};

export const BRAND_COLOR: Record<Brand, string> = {
  Honda: "#e4002b",
  Yamaha: "#1f4fb4",
  Mottu: "#10b981",
  Kawasaki: "#5bb318",
  Suzuki: "#0b5fd1",
  BMW: "#1c69d4",
  Ducati: "#d1001f",
  KTM: "#ff6a00",
  Triumph: "#3a3a3a",
  "Harley-Davidson": "#f26b21",
  "Royal Enfield": "#9a6b2f",
};

export const RANKING_SOURCE = {
  label: "Fenabrave — emplacamentos de motocicletas, acumulado de janeiro a dezembro de 2025",
  year: 2025,
  totalUnits: 2197308,
  url: "https://www.fenabrave.org.br/",
  press:
    "https://autoesporte.globo.com/setor-automotivo/mercado-automotivo/noticia/2026/01/20-motos-mais-vendidas-brasil-2025.ghtml",
};
