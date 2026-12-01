import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CompareTray } from "@/components/CompareTray";
import { BikeArtDefs } from "@/components/BikeArt";
import { themeScript } from "@/components/ThemeToggle";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Moto Lab — encontre a moto certa para você", template: "%s · Moto Lab" },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["motos", "ficha técnica", "comparar motos", "motos mais vendidas", "Fenabrave", "CG 160", "Bros", "quiz moto"],
  authors: [{ name: "Bruno Henrique", url: "https://github.com/brunohenrique-dev" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE.name,
    title: "Moto Lab — encontre a moto certa para você",
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Moto Lab" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c0f" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4f0" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${display.variable} min-h-dvh antialiased`}>
        <BikeArtDefs />
        <Header />
        <main id="conteudo" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <CompareTray />
      </body>
    </html>
  );
}
