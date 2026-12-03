export type Category =
  | "street"
  | "naked"
  | "esportiva"
  | "trail"
  | "bigtrail"
  | "custom"
  | "scooter"
  | "cub";

export type Brand =
  | "Honda"
  | "Yamaha"
  | "Mottu"
  | "Kawasaki"
  | "Suzuki"
  | "BMW"
  | "Ducati"
  | "KTM"
  | "Triumph"
  | "Harley-Davidson"
  | "Royal Enfield";

export type WeightType = "seco" | "ordem de marcha";

export interface BrazilRank {
  /** Posição no ranking anual de emplacamentos (Fenabrave). */
  position: number;
  /** Unidades emplacadas no ano. */
  units: number;
  year: number;
}

export interface Motorcycle {
  slug: string;
  brand: Brand;
  model: string;
  /** Apelidos populares no Brasil (pesquisáveis). */
  nicknames: string[];
  category: Category;
  /** Cilindrada em cm³. */
  displacementCc: number;
  cylinders: number;
  cooling: "ar" | "ar/óleo" | "líquido";
  /** Potência máxima em cv (no combustível de melhor desempenho, quando flex). */
  powerCv: number;
  /** Torque máximo em kgf·m. */
  torqueKgfm: number;
  weightKg: number;
  weightType: WeightType;
  seatHeightMm: number;
  tankL: number;
  /** Consumo médio estimado (km/l) — valor aproximado. */
  consumptionKmL: number;
  /** Velocidade máxima aproximada (km/h). */
  topSpeedKmh: number;
  /** Preço de referência aproximado no Brasil (R$), 0 km. */
  priceBRL: number;
  gears: number | "CVT";
  abs: boolean;
  flex: boolean;
  origin: string;
  /** Ano em que a linhagem/nome estreou (aproximado). */
  since: number;
  facts: string[];
  brRank?: BrazilRank;
}

/** Foto real de um modelo (arquivos em public/fotos/<slug>/<n>.webp e <n>-sm.webp). */
export interface Photo {
  /** índice do arquivo (1, 2, 3…) */
  n: number;
  /** dimensões da versão grande (máx. 1600 px) */
  w: number;
  h: number;
  /** dimensões da versão pequena (máx. 640 px), usada nos cards */
  sw: number;
  sh: number;
  /** recorte com fundo transparente (foto de estúdio) */
  cutout: boolean;
  /** autor ou dono da imagem */
  credit: string;
  /** licença ou tipo de uso */
  license: string;
  /** página onde a imagem foi encontrada */
  source: string;
  /** endereço do arquivo original */
  file: string;
  /** quando a foto mostra uma versão específica do modelo */
  variant?: string;
}
