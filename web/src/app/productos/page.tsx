import type { Metadata } from "next";
import Proximamente from "@/components/Proximamente";

export const metadata: Metadata = {
  title: "Productos | Lolo Distribuciones",
};

export default function Productos() {
  return (
    <Proximamente
      titulo="Productos"
      texto="Pronto vas a poder buscar repuestos por código, marca o descripción. Mientras tanto, consultanos por WhatsApp."
      mensajeWhatsapp="Hola, quería consultar por un repuesto."
    />
  );
}