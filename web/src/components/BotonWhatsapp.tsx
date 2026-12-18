import { NEGOCIO } from "@/lib/datos";
import { IconoWhatsapp } from "@/components/Iconos";

export default function BotonWhatsapp() {
  return (
    <a
      href={NEGOCIO.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed right-7 bottom-7 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg motion-safe:animate-pulso"
    >
      <IconoWhatsapp tamano={30} />
    </a>
  );
}