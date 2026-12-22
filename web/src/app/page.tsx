import Carrusel from "@/components/Carrusel";
import CintaMarcas from "@/components/CintaMarcas";
import TarjetasClientes from "@/components/TarjetasClientes";
import Ubicacion from "@/components/Ubicacion";


export default function Inicio() {
  return (
    <main>
      <h1 className="sr-only">Lolo Distribuciones: repuestos automotor y agrícola en Rafaela</h1>
      <Carrusel />
      <CintaMarcas/>
      <TarjetasClientes />
      <Ubicacion />
    </main>
  );
}