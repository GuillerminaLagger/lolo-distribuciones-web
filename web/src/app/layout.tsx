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

export const metadata: Metadata = {
  metadataBase: new URL("https://lolodistribuciones.vercel.app"),
  title: "Lolo Distribuciones | Repuestos automotor y agrícola",
  description:
    "Distribuidora de repuestos automotor y agrícola en Rafaela, Santa Fe. Rodamientos, correas, filtros y kits de las principales marcas, con envíos a todo el país.",
  openGraph: {
    title: "Lolo Distribuciones",
    description: "Repuestos automotor y agrícola en Rafaela, Santa Fe. Envíos a todo el país.",
    siteName: "Lolo Distribuciones",
    locale: "es_AR",
    type: "website",
  },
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