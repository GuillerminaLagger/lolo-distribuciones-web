// import Image from "next/image";
import Link from "next/link";
import { NEGOCIO } from "@/lib/datos";
import { IconoWhatsapp } from "@/components/Iconos";

export default function Portada() {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-marino text-white">
        {/* Foto de fondo: la activamos cuando tengamos la foto
      <Image
        src="/fotos/local.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_50%] motion-safe:animate-acercar"
      />
      */}

      

      {/* degrade azul: tapa la foto detrás del texto y la deja ver a la derecha */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-marino from-0% via-marino/85 via-40% to-transparent to-100%"
      />

      {/* Contenido */}
      <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
        <div className="flex max-w-xl flex-col gap-6 motion-safe:animate-subir">
          <h1 className="font-titulo text-5xl leading-none font-extrabold md:text-7xl">
            Repuestos automotor y agrícola
          </h1>
          <p className="text-lg leading-relaxed text-[#d5deee] md:text-xl">
            Rodamientos, correas, filtros, kits y mucho más para talleres,
            comercios y el campo. Atendemos en el local y enviamos a todo el
            país.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/productos"
              className="rounded-lg bg-white px-7 py-4 text-lg font-bold text-marino transition-colors hover:bg-gris-claro"
            >
              Ver productos
            </Link>
            <a
              href={NEGOCIO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-4 text-lg font-bold text-white transition hover:brightness-110"
            >
              <IconoWhatsapp />
              Escribinos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}