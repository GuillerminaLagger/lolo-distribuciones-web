"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { NEGOCIO } from "@/lib/datos";

type Slide = {
  titulo: string;
  texto: string;
  boton: { texto: string; href: string };
  imagen: { escritorio: string; celular: string; alt: string };
};

const SLIDES: Slide[] = [
  {
    titulo: "REPUESTOS AUTOMOTOR Y AGRÍCOLA",
    texto: "Venta mayorista y minorista para talleres, casas de repuestos y el campo.",
    boton: { texto: "Ver productos", href: "/productos" },
    imagen: {
      escritorio: "/fotos/repuestos-escritorio.webp",
      celular: "/fotos/repuestos-celular.webp",
      alt: "Rodamiento, correa de distribución y filtro sobre fondo azul",
    },
  },
  {
    titulo: "LÍNEA AGRÍCOLA",
    texto: "Correas, rodamientos y repuestos para cosecha y siembra.",
    boton: {
      texto: "Consultar por WhatsApp",
      href: `${NEGOCIO.whatsappLink}?text=${encodeURIComponent("Hola, quería consultar por repuestos agrícolas.")}`,
    },
    imagen: {
      escritorio: "/fotos/campo-escritorio.webp",
      celular: "/fotos/campo-celular.webp",
      alt: "Cosechadora trabajando en un campo de trigo al atardecer",
    },
  },
  {
    titulo: "ENVÍOS A TODO EL PAÍS",
    texto: "Separamos tu pedido y lo despachamos en el día.",
    boton: {
      texto: "Consultar envío",
      href: `${NEGOCIO.whatsappLink}?text=${encodeURIComponent("Hola, quería consultar por un envío.")}`,
    },
    imagen: {
      escritorio: "/fotos/envios-v2-escritorio.webp",
      celular: "/fotos/envios-v2-celular.webp",
      alt: "Camioneta de Lolo Distribuciones en una ruta entre campos",
    },
  },
  {
    titulo: "HACÉ TU CONSULTA POR WHATSAPP",
    texto: "Estamos para asesorarte.",
    boton: {
      texto: "Hacer un pedido",
      href: `${NEGOCIO.whatsappLink}?text=${encodeURIComponent("Hola, quería cotizar un pedido.")}`,
    },
    imagen: {
      escritorio: "/fotos/caja-escritorio.webp",
      celular: "/fotos/caja-celular.webp",
      alt: "Caja de Lolo Distribuciones lista para enviar",
    },
  },
];

const INTERVALO = 6000; // milisegundos entre slide y slide

export default function Carrusel() {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => setActual((a) => (a + 1) % SLIDES.length), INTERVALO);
    return () => clearTimeout(id);
  }, [actual, pausado]);

  const irA = (i: number) => setActual((i + SLIDES.length) % SLIDES.length);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="relative h-[560px] overflow-hidden bg-marino text-white md:h-[600px]"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      {SLIDES.map((slide, i) => {
        const activo = i === actual;
        const externo = slide.boton.href.startsWith("http");
        const claseBoton =
          "inline-block rounded-lg bg-white px-6 py-3 font-semibold text-marino transition hover:bg-gris-claro";

        return (
          <div
            key={slide.titulo}
            inert={!activo}
            className={`absolute inset-0 transition-opacity duration-700 ${activo ? "opacity-100" : "opacity-0"
              }`}
          >
            {/* Celular: foto de fondo con degradé para que se lea el texto */}
            <Image
              src={slide.imagen.celular}
              alt={slide.imagen.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover lg:hidden"
            />
            <div className="absolute inset-0 bg-linear-to-b from-marino via-marino/75 to-marino/10 lg:hidden" />

            {/* Compu: foto a pantalla completa con degradé azul desde la izquierda */}
            <div className="absolute inset-0 hidden lg:block">
              <Image
                src={slide.imagen.escritorio}
                alt={slide.imagen.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-r from-marino via-marino/70 to-transparent" />
            </div>

            {/* Texto */}
            <div className="relative mx-auto flex h-full max-w-7xl items-start px-6 pt-14 lg:items-center lg:pt-0">
              <div
                className={`flex max-w-xl flex-col gap-5 lg:w-1/2 lg:pr-12 ${activo ? "motion-safe:animate-subir" : ""
                  }`}
              >
                <h2 className="font-titulo text-5xl leading-none font-extrabold md:text-6xl">
                  {slide.titulo}
                </h2>
                <p className="text-xl text-[#d5deee]">{slide.texto}</p>
                <div>
                  {externo ? (
                    <a href={slide.boton.href} target="_blank" rel="noopener noreferrer" className={claseBoton}>
                      {slide.boton.texto}
                    </a>
                  ) : (
                    <Link href={slide.boton.href} className={claseBoton}>
                      {slide.boton.texto}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controles: flechas + puntitos (alineados con el texto) */}
      <div className="absolute inset-x-0 bottom-6">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-6 lg:justify-start">
          <button
            onClick={() => irA(actual - 1)}
            aria-label="Anterior"
            className="hidden rounded-full bg-white/15 p-2.5 transition hover:bg-white/30 md:block"
          >
            <FaChevronLeft />
          </button>

          <div className="flex">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.titulo}
                onClick={() => irA(i)}
                aria-label={`Ir al destacado ${i + 1}`}
                aria-current={i === actual}
                className="group p-2"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${i === actual ? "w-8 bg-white" : "w-2.5 bg-white/50 group-hover:bg-white/80"
                    }`}
                />
              </button>
            ))}
          </div>

          <button
            onClick={() => irA(actual + 1)}
            aria-label="Siguiente"
            className="hidden rounded-full bg-white/15 p-2.5 transition hover:bg-white/30 md:block"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}