import type { Metadata } from "next";
import TituloPagina from "@/components/TituloPagina";
import FormularioConsulta from "@/components/FormularioConsulta";
import { IconoWhatsapp } from "@/components/Iconos";
import { NEGOCIO, PREGUNTAS } from "@/lib/datos";

export const metadata: Metadata = {
  title: "Contacto | Lolo Distribuciones",
  description: `Escribinos por WhatsApp al ${NEGOCIO.whatsapp} o visitanos en ${NEGOCIO.direccion}.`,
};

export default function Contacto() {
  const direccionMapa = encodeURIComponent(
    `${NEGOCIO.direccion}, ${NEGOCIO.ciudad}`,
  );

  return (
    <main>
      <TituloPagina
        titulo="Contacto"
        subtitulo="La forma más rápida de consultarnos es por WhatsApp."
      />

      {/* Datos + mapa */}
      <section className="mx-auto flex max-w-7xl flex-wrap gap-6 px-6 py-16">
        <div className="flex flex-[1_1_340px] flex-col gap-5">
          <a
            href={NEGOCIO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl bg-whatsapp p-7 text-white transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="flex h-15 w-15 items-center justify-center rounded-full bg-white/20">
              <IconoWhatsapp tamano={30} />
            </span>
            <span>
              <span className="block text-[#d9f2e3]">Escribinos por WhatsApp</span>
              <strong className="font-titulo text-4xl font-extrabold">
                {NEGOCIO.whatsapp}
              </strong>
            </span>
          </a>

          <div className="flex flex-col gap-4 rounded-2xl bg-gris-claro p-7">
            <Dato titulo="Local" valor={NEGOCIO.direccion} />
            <Dato titulo="Horario" valor={NEGOCIO.horario} extra="Sábados cerrado" />
            <Dato titulo="Instagram" valor={NEGOCIO.instagram} />
          </div>
        </div>

        <iframe
          title="Ubicación del local en el mapa"
          src={`https://maps.google.com/maps?q=${direccionMapa}&output=embed`}
          loading="lazy"
          className="min-h-[420px] flex-[2_1_520px] rounded-2xl border-0"
        />
      </section>

      {/* Formulario + preguntas frecuentes */}
      <section className="bg-gris-claro">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
          <FormularioConsulta />

          <div className="flex flex-col gap-3">
            <h2 className="mb-2 font-titulo text-3xl font-extrabold text-marino">
              Preguntas frecuentes
            </h2>
            {PREGUNTAS.map((item) => (
              <details key={item.pregunta} className="group rounded-xl bg-white px-6">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {item.pregunta}
                  <span className="text-2xl text-rey transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 leading-relaxed">{item.respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// Componente chico que se usa solo en esta página
function Dato({ titulo, valor, extra }: { titulo: string; valor: string; extra?: string }) {
  return (
    <div>
      <span className="block text-sm font-semibold text-[#5a6270]">{titulo}</span>
      <strong className="text-lg">{valor}</strong>
      {extra && <span className="block">{extra}</span>}
    </div>
  );
}