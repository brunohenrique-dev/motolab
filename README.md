<div align="center">

# 🏍️ Moto Lab

**Descubra a moto feita pra você.**

Ficha técnica completa, comparador lado a lado, o **Top 10 das motos mais vendidas do Brasil (Fenabrave 2025)** com os apelidos que todo mundo conhece e um **quiz** que indica a moto ideal para o seu bolso e o seu estilo.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/testes-Vitest-6e9f18?logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)

![Página inicial do Moto Lab](docs/screenshots/home.png)

</div>

## ✨ O que o site faz

| Recurso | Descrição |
| --- | --- |
| 🔎 **Catálogo com filtros avançados** | 58 motos de 11 marcas. Filtra por marca, categoria, cilindrada, potência, peso, preço, ABS, “boa para iniciantes”, compatível com A2 e Top 10. Ordena de 9 jeitos. |
| 🏷️ **Busca por apelido** | Digite *Titanzinha*, *Bros*, *Bizinha*, *Fazer* ou *Busa* — a busca ignora acentos e maiúsculas. |
| 🔗 **Filtros na URL** | Todo filtro vira parte do link (`/motos?cat=naked&ordem=potencia-desc`), então dá para compartilhar a busca. |
| 📸 **Fotos reais + carrossel** | 150 fotos reais do modelo certo (58/58 motos), de preferência imagens oficiais dos fabricantes. Carrossel acessível com setas, bolinhas, teclado (← → Home End) e swipe no celular; o Top 10 tem de 3 a 4 fotos cada. |
| 🧾 **Créditos das fotos** | Autor, licença e link da fonte de cada imagem na legenda e na página `/creditos`. |
| 📋 **Ficha técnica** | Especificações completas, gráfico radar, números calculados (peso/potência, autonomia, custo por 100 km, preço por cv), curiosidades e motos parecidas. |
| ⚖️ **Comparador** | Até 3 motos lado a lado, vencedor destacado em cada item, placar geral e radar sobreposto. |
| 🧠 **Quiz “Qual moto combina com você?”** | 6 perguntas e um algoritmo de pontuação ponderada que explica o porquê de cada indicação. O resultado gera um link compartilhável. |
| 🏆 **Top 10 do Brasil** | Ranking Fenabrave 2025 com unidades, fatia de mercado e apelidos populares. |
| 💡 **Curiosidades** | Fatos sobre o mercado brasileiro, história, recordes e técnica. |
| ❤️ **Favoritos e histórico** | Salvos no navegador (localStorage), sem cadastro. |
| 🌗 **Tema claro/escuro** | Respeita a preferência do sistema e lembra a sua escolha. |
| 📱 **Mobile first + PWA** | Layout responsivo, manifesto e ícones para “adicionar à tela inicial”. |
| ♿ **Acessibilidade** | HTML semântico, navegação por teclado, foco visível, `aria-*`, tabela alternativa nos gráficos e respeito a “reduzir movimento”. |
| 🔍 **SEO** | Metadados por página, Open Graph, `sitemap.xml`, `robots.txt` e dados estruturados (JSON-LD). |

## 🏆 Top 10 do Brasil em 2025

| # | Moto | Apelidos populares | Emplacadas |
| --- | --- | --- | ---: |
| 1 | Honda CG 160 | CG, Titanzinha, Titan, Fan, Start | 478.430 |
| 2 | Honda Biz 125 | Biz, Bizinha | 267.052 |
| 3 | Honda Pop 110i ES | Pop, Popzinha | 236.519 |
| 4 | Honda NXR 160 Bros | Bros | 199.067 |
| 5 | Mottu Sport 110i | Mottu, Sport ESD | 99.454 |
| 6 | Yamaha Factor 150 | Factor, YBR, YBR 150 | 71.847 |
| 7 | Honda CB 300F Twister | Twister, CB 300F | 66.461 |
| 8 | Honda PCX 160 | PCX | 53.728 |
| 9 | Yamaha Fazer FZ25 | Fazer, Fazer 250, FZ25 | 46.173 |
| 10 | Honda XRE 190 | XRE | 43.750 |

Fonte: Fenabrave — emplacamentos de motocicletas, acumulado de janeiro a dezembro de 2025 (divulgado em 13/01/2026). Total do ano: 2.197.308 motos.

## 📸 Telas

| Catálogo com filtros | Ficha técnica |
| --- | --- |
| ![Catálogo](docs/screenshots/catalogo.png) | ![Ficha técnica](docs/screenshots/ficha.png) |
| **Comparador** | **Resultado do quiz** |
| ![Comparador](docs/screenshots/comparador.png) | ![Quiz](docs/screenshots/quiz.png) |
| **Top 10 do Brasil** | **Tema claro** |
| ![Ranking](docs/screenshots/ranking.png) | ![Tema claro](docs/screenshots/tema-claro.png) |

<p align="center"><img src="docs/screenshots/mobile.png" alt="Versão mobile" width="300"></p>

## 🧰 Tecnologias

- **[Next.js 15](https://nextjs.org/) (App Router)** com exportação estática: cada página vira HTML pronto no build (58 fichas geradas com `generateStaticParams`).
- **React 19** para os componentes e a interatividade.
- **TypeScript** com tipos para todo o dataset (`Motorcycle`, `Category`, `Brand`…).
- **Tailwind CSS 4** com tokens de tema (variáveis CSS) para claro/escuro.
- **Fotos em WebP** (máx. 1600 px, versão de 640 px para os cards) em `public/fotos/`, com `next/image` sem otimizador (compatível com exportação estática) e carregamento sob demanda.
- **SVG puro** para as ilustrações de categoria, o gráfico radar e o anel de compatibilidade — sem bibliotecas de gráficos.
- **Vitest + Testing Library** para testes de lógica e de componentes.
- **ESLint** (regras do Next.js) e **GitHub Actions** para CI.
- **Vercel** para hospedagem (CDN global, deploy a cada push).

## 🗂️ Estrutura

```
src/
├── app/                 # rotas (App Router)
│   ├── page.tsx         # início
│   ├── motos/           # catálogo e /motos/[slug] (ficha)
│   ├── comparar/        # comparador
│   ├── quiz/            # quiz
│   ├── ranking/         # Top 10 do Brasil
│   ├── curiosidades/    # fatos
│   ├── favoritos/       # favoritos e vistos recentemente
│   ├── sobre/           # fontes e metodologia
│   ├── creditos/        # autor, licença e fonte de cada foto
│   ├── sitemap.ts, robots.ts, manifest.ts
├── components/          # UI (cards, filtros, radar, comparador, quiz…)
├── data/                # dataset tipado, metadados, curiosidades e fotos (photos.ts)
├── hooks/               # useStoredList (localStorage reativo)
└── lib/                 # lógica pura e testada
    ├── filters.ts       # busca, filtros, ordenação e sync com URL
    ├── metrics.ts       # métricas calculadas e notas 0–100
    ├── compare.ts       # vencedores e placar do comparador
    ├── photos.ts        # caminhos, texto alternativo e encaixe das fotos
    ├── quiz.ts          # algoritmo de recomendação
    └── quiz-url.ts      # link compartilhável do resultado
```

## 🧠 Como o quiz decide

Cada moto ganha pontos por critério e o total vira uma “compatibilidade” de 0 a 100%:

| Critério | Peso | Ideia |
| --- | ---: | --- |
| Uso | 35 | Tabela de afinidade categoria × uso (ex.: terra → trail 1,0; esportiva 0,0). |
| Orçamento | 25 | Dentro da faixa = nota cheia; acima perde pontos; > 25% acima é descartada. |
| Experiência | 15 | Iniciante + moto muito potente = penalidade. |
| Prioridade | 15 | Usa as notas do Raio-X (economia, desempenho, preço…). |
| Altura | 10 | Altura do piloto × altura do banco. |
| Câmbio | 10 | Preferência por scooter/motoneta ou câmbio manual. |

Tudo é determinístico e testado; cada ponto gera um motivo legível no resultado.

## 🚀 Rodando localmente

Requisitos: **Node.js 20+** e npm.

```bash
npm install        # instala as dependências
npm run dev        # http://localhost:3000
```

Outros comandos:

```bash
npm test           # testes (Vitest)
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # gera o site estático em out/
npm start          # serve a pasta out/ localmente
```

## ☁️ Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. A Vercel detecta **Next.js** sozinha — não precisa mudar nada (build `next build`, saída `out/`).
3. Opcional: defina `NEXT_PUBLIC_SITE_URL` com o domínio final (usado no sitemap e no Open Graph).

Não há backend nem banco de dados: o site é 100% estático.

## 📏 Sobre os dados

- Especificações reunidas de fichas técnicas dos fabricantes e da imprensa especializada, para a versão mais comum de cada modelo.
- **Consumo, velocidade máxima e preço são aproximados** e servem só para comparação. Confira sempre na concessionária.
- As fotos vêm de salas de imprensa e sites oficiais dos fabricantes (divulgação) e do Wikimedia Commons (CC BY, CC BY-SA ou CC0); os direitos são dos autores. Cada crédito está na página `/creditos` do site. Se você é dono de alguma imagem e quer que ela saia, abra uma issue.
- Marcas e modelos pertencem aos seus donos; este é um projeto independente de portfólio, sem fins comerciais.

## 👤 Autor

**Bruno Henrique** — [github.com/brunohenrique-dev](https://github.com/brunohenrique-dev)

Licença [MIT](LICENSE).
