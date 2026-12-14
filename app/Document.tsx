import type { Metadata } from "next";
import { Familjen_Grotesk, La_Belle_Aurore } from "next/font/google";
import type { ReactNode } from "react";
import { ui, type Lang } from "./content";
import "./globals.css";

const text = Familjen_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-text" });
const ink = La_Belle_Aurore({ subsets: ["latin"], weight: "400", variable: "--font-ink" });

const paths = { en: "/Portfolio/", pl: "/Portfolio/pl/" };

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = ui[lang];
  const images = [{ url: "/Portfolio/og.png", width: 1200, height: 630, alt: description }];
  return {
    metadataBase: new URL("https://sagittarius-py.github.io"),
    title,
    description,
    alternates: { canonical: paths[lang], languages: { ...paths, "x-default": paths.en } },
    openGraph: { title, description, type: "website", locale: lang === "pl" ? "pl_PL" : "en_US", images },
    twitter: { card: "summary_large_image" },
  };
}

export default function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${text.variable} ${ink.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
