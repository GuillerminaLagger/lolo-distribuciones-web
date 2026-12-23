import type { Metadata } from "next";
import Image from "next/image";
import { FaAward } from "react-icons/fa";
import TituloPagina from "@/components/TituloPagina";

export const metadata: Metadata = {
  title: "Empresa | Lolo Distribuciones",
  description: "Distribuidora de repuestos automotor y agrícola en Rafaela, Santa Fe, desde 2006.",
};

export default function Empresa() {
  return (
    <main>
      <TituloPagina titulo="Empresa" />
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-16 lg:grid-cols-2">
        <div className="flex flex-col gap-5 text-lg leading-relaxed">
          <p>
            Lolo Distribuciones nació en 2006 en Rafaela, Santa Fe, fundada por Norberto Lagger con
            el objetivo de brindar soluciones y atención personalizada.
          </p>
          <p>
            Acompañando su crecimiento sostenido, en 2012 inauguró su local comercial en Av. Roque
            Sáenz Peña 685, sede desde la cual continúa operando al día de hoy.
          </p>
          <p>
            Con los años incorporó marcas internacionales en rodamientos, correas y kits, como SKF,
            Dayco, ZKL, NSK y NTN, además de líneas completas de filtros y lubricantes.
          </p>
          <p>
            Norberto fue distinguido en los SKF Awards como mejor vendedor automotriz en 2020 y
            2022.
          </p>
          <p>
            Hoy cuenta con más de 45.000 artículos para los sectores automotor y agrícola, vende al
            por mayor y por menor, y hace envíos a todo el país.
          </p>

          <div className="mt-2 flex items-center gap-4 rounded-2xl bg-marino p-5 text-white">
            <FaAward className="size-10 shrink-0 text-[#8fa6cf]" aria-hidden="true" />
            <div>
              <p className="font-titulo text-xl font-extrabold">SKF Awards 2020 y 2022</p>
              <p className="text-[#d5deee]">Mejor vendedor automotriz</p>
            </div>
          </div>
        </div>

        <figure className="flex w-full max-w-md flex-col gap-3 justify-self-center">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <Image
              src="/fotos/norberto-fundador.webp"
              alt="Norberto Lagger en el depósito de Lolo Distribuciones"
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-[#5a6270]">Norberto Lagger, fundador.</figcaption>
        </figure>
      </section>
    </main>
  );
}