import Image from "next/image";
import Link from "next/link";
import { NEGOCIO, MENU } from "@/lib/datos";

async function anioActual() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Pie() {
  const anio = await anioActual();

  return (
    <footer className="bg-[#00114a] text-[#c7d3ea]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <Link href="/" aria-label="Ir al inicio" className="self-start justify-self-start rounded-xl bg-white px-4 py-3">
          <Image
            src="/logo.png"
            alt="Lolo Distribuciones"
            width={1000}
            height={477}
            style={{ width: "130px", height: "auto" }}
          />
        </Link>

        <nav aria-label="Secciones" className="flex flex-col gap-0.5">
          <strong className="text-white">Secciones</strong>
          {MENU.map((item) => (
            <Link key={item.href} href={item.href} className="py-1 hover:text-white">
              {item.texto}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-0.5">
          <strong className="text-white">Clientes</strong>
          <Link href="/clientes" className="py-1 hover:text-white">Soy cliente</Link>
          <Link href="/clientes?pestana=nuevo" className="py-1 hover:text-white">Quiero ser cliente</Link>
        </div>

        <div className="flex flex-col gap-0.5">
          <strong className="text-white">Contacto</strong>
          <a href={NEGOCIO.whatsappLink} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-white">
            WhatsApp {NEGOCIO.whatsapp}
          </a>
          <a href={NEGOCIO.instagramLink} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-white">
            {NEGOCIO.instagram}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5 text-sm">
          <p>
            © {anio} {NEGOCIO.nombre} · {NEGOCIO.direccion}, {NEGOCIO.ciudad}
          </p>
          <p className="text-[#8fa0c2]">
            Las imágenes son ilustrativas. Todo pedido está sujeto a disponibilidad de stock.
          </p>
        </div>
      </div>
    </footer>
  );
}