import Carrusel from "@/components/Carrusel";
import TarjetasClientes from "@/components/TarjetasClientes";

export default function Inicio() {
  return (
    <main>
      <h1 className="sr-only">Lolo Distribuciones: repuestos automotor y agrícola en Rafaela</h1>
      <Carrusel />
      <TarjetasClientes />
    </main>
  );
}