export const SITE = {
  name: "Moto Lab",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://motolab.vercel.app").replace(/\/$/, ""),
  description:
    "Ficha técnica, comparador, ranking das mais vendidas do Brasil e quiz para descobrir a moto ideal para você.",
};
