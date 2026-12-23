import { MARCAS } from "@/lib/datos";
import LogoMarca from "@/components/LogoMarca";
import Link from "next/link";

export default function CintaMarcas() {
  return (
    <section id="marcas" className="scroll-mt-28 bg-white py-14">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-6">
        <h2 className="font-titulo text-3xl font-extrabold text-marino">
          Marcas con las que trabajamos
        </h2>
        <Link href="/marcas" className="shrink-0 font-bold text-rey hover:text-marino">
          Ver todas →
        </Link>
      </div>

      <div className="group mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max motion-safe:animate-marcas group-hover:[animation-play-state:paused]">
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 gap-6 pr-6">
              {MARCAS.map((marca) => (
                <li key={marca.nombre} className="w-48 shrink-0">
                  <LogoMarca {...marca} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}