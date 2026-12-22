"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MENU, NEGOCIO } from "@/lib/datos";

// Mensajes de la cinta superior
const MENSAJES_CINTA = [
  "Envíos a todo el país",
  "Repuestos automotor y agrícola",
  `WhatsApp ${NEGOCIO.whatsapp}`,
  NEGOCIO.horario,
];

export default function Encabezado() {
  // Estado del menú en celulares: abierto o cerrado
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Franja superior */}
            {/* Cinta superior en movimiento */}
      <div className="overflow-hidden bg-marino py-2.5 text-sm font-bold text-white uppercase">
        <div className="flex w-max motion-safe:animate-cinta hover:[animation-play-state:paused]">
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0">
              {[...MENSAJES_CINTA, ...MENSAJES_CINTA].map((mensaje, i) => (
                <li key={i} className="flex items-center gap-8 px-8 whitespace-nowrap">
                  {mensaje}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#5b8def]" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Barra principal */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3">
             <Link href="/" aria-label="Ir al inicio" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Lolo Distribuciones"
            width={1000}
            height={477}
            priority
            style={{ width: "170px", height: "auto" }}
          />
        </Link>

        {/* Menú de escritorio (se oculta en celulares) */}
        <nav className="hidden items-center gap-8 font-semibold md:flex">
          {MENU.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-grafito transition-colors hover:text-rey"
            >
              {item.texto}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Lupa: por ahora lleva a Productos */}
          <Link
            href="/productos"
            aria-label="Buscar productos"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gris-claro text-marino transition-colors hover:bg-rey hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
          </Link>

          <Link
            href="/clientes"
            className="hidden rounded-lg bg-rey px-5 py-3 font-bold text-white transition-colors hover:bg-marino sm:block"
          >
            Soy cliente
          </Link>

          {/* Botón hamburguesa (solo en celulares) */}
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-marino md:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {menuAbierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú desplegable en celulares */}
      {menuAbierto && (
        <nav className="flex flex-col border-t border-gris-claro px-6 pb-4 font-semibold md:hidden">
          {MENU.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuAbierto(false)}
              className="border-b border-gris-claro py-3 text-grafito"
            >
              {item.texto}
            </Link>
          ))}
          <Link
            href="/clientes"
            onClick={() => setMenuAbierto(false)}
            className="mt-4 rounded-lg bg-rey px-5 py-3 text-center font-bold text-white"
          >
            Soy cliente
          </Link>
        </nav>
      )}
    </header>
  );
}