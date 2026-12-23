import type { Metadata } from "next";
import { MARCAS } from "@/lib/datos";
import TituloPagina from "@/components/TituloPagina";
import LogoMarca from "@/components/LogoMarca";

export const metadata: Metadata = {
  title: "Marcas | Lolo Distribuciones",
};

export default function Marcas() {
  return (
    <main>
      <TituloPagina
        titulo="Marcas"
      />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {MARCAS.map((marca) => (
            <li key={marca.nombre} className="rounded-xl transition hover:-translate-y-1 hover:shadow-lg">
              <LogoMarca {...marca} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}