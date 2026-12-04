import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Donovan Aesthetics | Dr Marija Knežević — Estetska Medicina & Edukacije",
  description:
    "Dr Marija Knežević, akademski spec. dr med. iz oblasti dermatopatologije. Prirodna estetska i anti-aging medicina, program mršavljenja i edukacije lekara — Novi Beograd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#EAE2D8] text-[#1C1216] antialiased selection:bg-[#8B435B]/20 selection:text-[#1C1216]">
        {children}
      </body>
    </html>
  );
}
