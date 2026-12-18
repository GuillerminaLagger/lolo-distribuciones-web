import type { Metadata } from "next";
import { Suspense } from "react";
import PestanasClientes from "@/components/PestanaClientes";

export const metadata: Metadata = {
  title: "Clientes | Lolo Distribuciones",
  description:
    "Cuenta de cliente para talleres, mecánicos, comercios y empresas: precios, stock y pedidos desde la web.",
};

const BENEFICIOS = [
  { titulo: "Precios actualizados", texto: "Ves el precio de cada artículo." },
  { titulo: "Stock disponible", texto: "Sabés qué hay antes de pedir." },
  { titulo: "Pedidos desde la web", texto: "Armás el pedido cuando quieras." },
  { titulo: "Historial de pedidos", texto: "Repetís un pedido en un clic." },
];

export default function Clientes() {
  return (
    <main className="bg-gris-claro">
      <div className="mx-auto flex max-w-7xl flex-wrap items-stretch gap-6 px-6 py-16">
        {/* Panel azul con beneficios */}
        <section className="flex flex-[1_1_380px] flex-col gap-7 rounded-3xl bg-marino p-10 text-white md:p-12">
          <h1 className="font-titulo text-5xl leading-none font-extrabold">
            Tu cuenta de cliente
          </h1>
          <p className="text-lg leading-relaxed text-[#c7d3ea]">
            Para talleres, mecánicos, comercios y empresas. Cada cuenta la
            revisamos y aprobamos nosotros.
          </p>
          <ul className="flex flex-col gap-5">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-whatsapp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span>
                  <strong className="block text-lg">{b.titulo}</strong>
                  <span className="text-[#c7d3ea]">{b.texto}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pestañas: ingresar / pedir cuenta */}
        <div className="flex-[1.3_1_480px]">
          <Suspense fallback={<div className="h-96 rounded-3xl bg-white" />}>
            <PestanasClientes />
          </Suspense>
        </div>
      </div>
    </main>
  );
}