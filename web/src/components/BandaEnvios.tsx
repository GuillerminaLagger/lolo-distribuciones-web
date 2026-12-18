import { NEGOCIO } from "@/lib/datos";
import { IconoWhatsapp } from "@/components/Iconos";

export default function BandaEnvios() {
  return (
    <section className="relative mt-24 overflow-hidden bg-marino text-white">
      {/* camino con rayas que se mueven */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 bottom-9 h-2 w-full opacity-60"
        viewBox="0 0 1440 8"
        preserveAspectRatio="none"
      >
        <line
          x1="0" y1="4" x2="1440" y2="4"
          stroke="#4f6fa8"
          strokeWidth="4"
          strokeDasharray="30 30"
          className="motion-safe:animate-ruta"
        />
      </svg>

      {/* camión que cruza la pantalla */}
      <div
        aria-hidden="true"
        className="absolute bottom-11 left-0 motion-safe:animate-camion"
      >
        <svg width="70" height="40" viewBox="0 0 24 14" fill="white">
          <path d="M0 1h14v9H0zM15 4h4l3 3v3h-7z" />
          <circle cx="4.5" cy="11.5" r="2" fill="#001761" stroke="white" strokeWidth="1" />
          <circle cx="18.5" cy="11.5" r="2" fill="#001761" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 pt-20 pb-36">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="font-titulo text-4xl leading-none font-extrabold md:text-6xl">
            Te lo enviamos a donde estés
          </h2>
          <p className="text-lg text-[#c7d3ea] md:text-xl">
            Hacemos envíos a todo el país. 
          </p>
        </div>
        <a
          href={NEGOCIO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl bg-whatsapp px-8 py-5 text-xl font-extrabold text-white transition hover:brightness-110"
        >
          <IconoWhatsapp tamano={24} />
          {NEGOCIO.whatsapp}
        </a>
      </div>
    </section>
  );
}