import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import BlackFridayLanding from "@/components/black-friday/BlackFridayLanding";

const display = Bricolage_Grotesque({
  variable: "--bf-display",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--bf-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Geist({
  variable: "--bf-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Edición Especial · Pack «Empezar por dentro» (89 €) | Ainara Unamunzaga",
  description:
    "Edición Especial: Guía integral de transformación (edición impresa 80 págs., envío a España) + Agenda de reflexión digital + Formación Emulsión Energética en Mitra (8 clases). Antes 159 €, ahora 89 €.",
  openGraph: {
    title: "Pack «Empezar por dentro» · Edición Especial — 89 € (antes 159 €)",
    description:
      "Guía integral impresa (80 págs., envío a España) + Agenda de reflexión digital + Emulsión Energética (8 clases en Mitra). Ahorras 70 €.",
    type: "website",
    locale: "es_ES",
    images: [
      {
        url: "/images/editorial/guia-ritual.webp",
        width: 1200,
        height: 896,
        alt: "Pack Empezar por dentro — Edición Especial de Ainara Coaching",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pack «Empezar por dentro» · Edición Especial — 89 €",
    description:
      "Guía integral impresa + Agenda digital + Emulsión Energética en Mitra. Ahorras 70 €.",
    images: ["/images/editorial/guia-ritual.webp"],
  },
};

export default function PackPage() {
  return (
    <div className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <BlackFridayLanding />
    </div>
  );
}
