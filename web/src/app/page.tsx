import BandaEnvios from "@/components/BandaEnvios";
import Portada from "@/components/Portada";
import TarjetasClientes from "@/components/TarjetasClientes";

export default function Inicio() {
  return (
    <main>
      <Portada />
      <TarjetasClientes />
      <BandaEnvios />
    </main>
  );
}