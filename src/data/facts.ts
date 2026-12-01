export interface Fact {
  title: string;
  text: string;
  tag: "Brasil" | "História" | "Técnica" | "Recordes" | "Cultura";
  emoji: string;
}

/** Curiosidades gerais (não ligadas a um modelo específico). */
export const generalFacts: Fact[] = [
  {
    title: "Recorde de vendas em 2025",
    text: "O Brasil emplacou 2.197.308 motos em 2025, alta de cerca de 17% sobre 2024 e o melhor resultado desde 2011, segundo a Fenabrave.",
    tag: "Brasil",
    emoji: "📈",
  },
  {
    title: "A Honda domina",
    text: "Em 2025 a Honda ficou com cerca de dois terços do mercado brasileiro de motos. A Yamaha veio em segundo, com cerca de 14%.",
    tag: "Brasil",
    emoji: "🏆",
  },
  {
    title: "Manaus, capital das motos",
    text: "A maioria das motos vendidas no Brasil sai do Polo Industrial de Manaus, que tem incentivos fiscais da Zona Franca.",
    tag: "Brasil",
    emoji: "🏭",
  },
  {
    title: "A primeira moto flex do mundo",
    text: "Em 2009 a Honda lançou no Brasil a CG 150 Titan Mix, a primeira moto do mundo capaz de rodar com gasolina, etanol ou qualquer mistura dos dois.",
    tag: "História",
    emoji: "🌱",
  },
  {
    title: "A moto mais produzida da história",
    text: "A Honda Super Cub, lançada em 1958, passou de 100 milhões de unidades fabricadas — é o veículo motorizado mais produzido do mundo. A Biz e a Pop são 'primas' dela.",
    tag: "Recordes",
    emoji: "🌍",
  },
  {
    title: "Por que 'cavalos'?",
    text: "O termo cavalo-vapor foi popularizado por James Watt no século 18 para comparar máquinas a vapor com a força de cavalos. 1 cv ≈ 0,735 kW.",
    tag: "Técnica",
    emoji: "🐎",
  },
  {
    title: "Peso/potência é o que importa",
    text: "Quanto menos quilos cada cavalo precisa empurrar, mais esperta é a moto. Uma CG tem cerca de 7,7 kg/cv; uma superesportiva fica abaixo de 1 kg/cv.",
    tag: "Técnica",
    emoji: "⚖️",
  },
  {
    title: "Torque x potência",
    text: "Torque é a 'força' que empurra a moto na saída e na retomada; potência é a rapidez com que esse trabalho é feito, e aparece em rotações mais altas.",
    tag: "Técnica",
    emoji: "🔧",
  },
  {
    title: "Acordo dos 300 km/h",
    text: "Depois que motos como a Suzuki Hayabusa e a Kawasaki ZX-12R passaram dos 300 km/h, fabricantes passaram a limitar eletronicamente suas motos em cerca de 299 km/h.",
    tag: "Recordes",
    emoji: "🚀",
  },
  {
    title: "Motor boxer",
    text: "Os cilindros opostos do motor boxer da BMW ficam 'para fora' da moto, o que ajuda a resfriar e baixa o centro de gravidade. A marca usa essa arquitetura desde 1923.",
    tag: "História",
    emoji: "🇩🇪",
  },
  {
    title: "O que é ABS?",
    text: "O sistema antitravamento (ABS) evita que a roda trave numa freada forte, o que reduz bastante o risco de queda. Ele é especialmente útil para iniciantes.",
    tag: "Técnica",
    emoji: "🛑",
  },
  {
    title: "Carteira A2 na Europa",
    text: "Na Europa, a carteira A2 limita motos a 35 kW (≈ 47,6 cv). Por isso muitas motos de entrada têm potência perto desse número.",
    tag: "Cultura",
    emoji: "🇪🇺",
  },
  {
    title: "Carenagem: a 'roupa' da moto",
    text: "Carenagem é a capa de plástico ou fibra que cobre a moto. Ela protege as peças, melhora a aerodinâmica e define o visual das esportivas.",
    tag: "Técnica",
    emoji: "🛡️",
  },
  {
    title: "Motoboys movem o país",
    text: "Boa parte das motos de baixa cilindrada vendidas no Brasil vai para trabalho: entregas, mototáxi e locação, como a frota da Mottu.",
    tag: "Cultura",
    emoji: "📦",
  },
];
