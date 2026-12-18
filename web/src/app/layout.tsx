import type { Metadata } from "next";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import Encabezado from "@/components/Encabezado";
import Pie from "@/components/Pie";
import BotonWhatsapp from "@/components/BotonWhatsapp";

// Tipografía para textos
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

// Tipografía para títulos
const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-semi-condensed",
});

// Título y descripción que muestran el navegador y Google
export const metadata: Metadata = {
  title: "Lolo Distribuciones | Repuestos automotor y agrícola",
  description:
    "Rodamientos, correas, filtros, kits y mucho más para talleres, comercios y el campo. Envíos a todo el país.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body
        className={`${barlow.variable} ${barlowSemiCondensed.variable} font-cuerpo text-grafito antialiased`}
      >
        <Encabezado />
        {children}
        <Pie />
        <BotonWhatsapp />
      </body>
    </html>
  );
}