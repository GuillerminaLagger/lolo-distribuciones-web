"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MENU, NEGOCIO } from "@/lib/datos";

export default function Encabezado() {
  // Estado del menú en celulares: abierto o cerrado
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Franja superior */}
      <div className="bg-marino text-sm text-[#c7d3ea]">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-8 gap-y-1 px-6 py-2">
          <span>Envíos a todo el país · {NEGOCIO.horario}</span>
          <a
            href={NEGOCIO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            WhatsApp {NEGOCIO.whatsapp}
          </a>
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