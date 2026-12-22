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
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h2 className="font-titulo text-4xl font-extrabold text-marino">Visitanos en el local</h2>

          <div className="text-lg">
            <p className="font-semibold text-marino">{NEGOCIO.direccion}</p>
            <p>{NEGOCIO.ciudad}</p>
          </div>

          <div className="text-lg">
            <p>{NEGOCIO.horario}</p>
            <p>Sábados cerrado</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={linkMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-marino px-6 py-3 font-semibold text-white transition hover:bg-rey"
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

        <iframe
          title="Mapa del local de Lolo Distribuciones"
          src={mapaEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-xl border-0 lg:h-96"
        />
      </div>
    </section>
  );
}