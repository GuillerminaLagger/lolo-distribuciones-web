import type { Metadata } from "next";
import Proximamente from "@/components/Proximamente";

export const metadata: Metadata = {
  title: "Empresa | Lolo Distribuciones",
};

export default function Empresa() {
  return (
    <Proximamente
      titulo="Empresa"
      texto="Desde 2006 en Rafaela, Santa Fe. Muy pronto vas a encontrar acá la historia del negocio y los rubros con los que trabajamos."
      mensajeWhatsapp="Hola, quería hacer una consulta."
    />
  );
}