import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { NEGOCIO } from "@/lib/datos";
import TituloPagina from "@/components/TituloPagina";

type Props = {
  titulo: string;
  texto: string;
  mensajeWhatsapp: string;
};

export default function Proximamente({ titulo, texto, mensajeWhatsapp }: Props) {
  return (
    <main>
      <TituloPagina titulo={titulo} subtitulo="Estamos preparando esta sección." />

      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-20 text-center">
        <p className="text-xl">{texto}</p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`${NEGOCIO.whatsappLink}?text=${encodeURIComponent(mensajeWhatsapp)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            <FaWhatsapp className="size-5" />
            Consultar por WhatsApp
          </a>
          <Link
            href="/"
            className="rounded-lg border-2 border-marino px-6 py-3 font-semibold text-marino transition hover:bg-marino hover:text-white"
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}