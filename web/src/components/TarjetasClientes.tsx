import Link from "next/link";
import { IconoCandado, IconoNuevoCliente } from "@/components/Iconos";

export default function TarjetasClientes() {
  return (
    <section className="mx-auto grid max-w-7xl gap-5 px-6 py-16 md:grid-cols-2">
      {/* Soy cliente */}
      <Link
        href="/clientes"
        className="flex items-center gap-6 rounded-2xl bg-gris-claro p-8 transition hover:-translate-y-1.5 hover:shadow-xl"
      >
        <span className="flex h-19 w-19 shrink-0 items-center justify-center rounded-full bg-rey text-white">
          <IconoCandado />
        </span>
        <div className="flex flex-col gap-1.5">
          <strong className="font-titulo text-3xl font-extrabold text-marino">
            Soy cliente
          </strong>
          <span className="text-lg">
            Ingresá para ver precios, stock y hacer tu pedido.
          </span>
          <span className="pt-1 font-bold text-rey">Ingresar →</span>
        </div>
      </Link>

      {/* Quiero ser cliente */}
      <Link
        href="/clientes?pestana=nuevo"
        className="flex items-center gap-6 rounded-2xl bg-marino p-8 text-white transition hover:-translate-y-1.5 hover:shadow-xl"
      >
        <span className="flex h-19 w-19 shrink-0 items-center justify-center rounded-full bg-white text-marino">
          <IconoNuevoCliente />
        </span>
        <div className="flex flex-col gap-1.5">
          <strong className="font-titulo text-3xl font-extrabold">
            Quiero ser cliente
          </strong>
          <span className="text-lg text-[#c7d3ea]">
            Para talleres, mecánicos, comercios y empresas.
          </span>
          <span className="pt-1 font-bold">Pedir mi cuenta →</span>
        </div>
      </Link>
    </section>
  );
}