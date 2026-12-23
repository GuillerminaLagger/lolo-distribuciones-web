import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { NEGOCIO } from "@/lib/datos";

const direccionCompleta = `${NEGOCIO.direccion}, ${NEGOCIO.ciudad}`;
const linkMaps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${NEGOCIO.nombre}, ${direccionCompleta}`,
)}`;
const mapaEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(direccionCompleta)}&z=16&output=embed`;

export default function Ubicacion() {
  return (
    <section className="bg-gris-claro py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-2">
        {/* Tarjeta con la foto del local de fondo */}
        <div className="relative overflow-hidden rounded-2xl p-8 text-white md:p-10">
          <Image
            src="/fotos/local-fondo.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-marino/85" />

          <div className="relative flex flex-col gap-5">
            <h2 className="font-titulo text-4xl font-extrabold">Visitanos en el local</h2>

            <div className="text-lg">
              <p className="font-semibold">{NEGOCIO.direccion}</p>
              <p className="text-[#d5deee]">{NEGOCIO.ciudad}</p>
            </div>

            <div className="text-lg text-[#d5deee]">
              <p>{NEGOCIO.horario}</p>
              <p>Sábados cerrado</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={linkMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-marino transition hover:bg-gris-claro"
              >
                Cómo llegar
              </a>
              <a
                href={NEGOCIO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                <FaWhatsapp className="size-5" />
                Escribinos
              </a>
            </div>
          </div>
        </div>

        {/* Mapa del mismo alto que la tarjeta */}
        <iframe
          title="Mapa del local de Lolo Distribuciones"
          src={mapaEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-80 w-full rounded-2xl border-0"
        />
      </div>
    </section>
  );
}