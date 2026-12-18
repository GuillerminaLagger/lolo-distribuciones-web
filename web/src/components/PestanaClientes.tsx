"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { NEGOCIO } from "@/lib/datos";
import { IconoWhatsapp } from "@/components/Iconos";

// Las dos pestañas posibles
type Pestana = "ingreso" | "nuevo";

// Estilo compartido por todos los campos
const claseCampo =
  "h-12 rounded-lg border-2 border-[#c9d1dc] bg-white px-4 font-normal focus:border-rey focus:outline-none";

export default function PestanasClientes() {
  // Si la dirección es /clientes?pestana=nuevo, abre directo "Quiero ser cliente"
  const parametros = useSearchParams();
  const [pestana, setPestana] = useState<Pestana>(
    parametros.get("pestana") === "nuevo" ? "nuevo" : "ingreso",
  );

  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-white p-8 shadow-xl md:p-10">
      {/* Botones de las pestañas */}
      <div role="tablist" className="flex rounded-xl bg-gris-claro p-1.5">
        <BotonPestana activa={pestana === "ingreso"} onClick={() => setPestana("ingreso")}>
          Ya soy cliente
        </BotonPestana>
        <BotonPestana activa={pestana === "nuevo"} onClick={() => setPestana("nuevo")}>
          Quiero ser cliente
        </BotonPestana>
      </div>

      {pestana === "ingreso" ? <FormularioIngreso /> : <FormularioSolicitud />}
    </div>
  );
}

function BotonPestana({
  activa,
  onClick,
  children,
}: {
  activa: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={activa}
      onClick={onClick}
      className={`h-12 flex-1 rounded-lg text-lg font-bold transition ${
        activa ? "bg-white text-marino shadow" : "text-[#5a6270] hover:text-marino"
      }`}
    >
      {children}
    </button>
  );
}

// ---------- Pestaña "Ya soy cliente" ----------
function FormularioIngreso() {
  const [aviso, setAviso] = useState(false);

  function ingresar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setAviso(true); // por ahora no hay backend: solo mostramos un aviso
  }

  return (
    <form onSubmit={ingresar} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 font-semibold">
        Email
        <input type="email" required className={claseCampo} />
      </label>
      <label className="flex flex-col gap-1.5 font-semibold">
        Contraseña
        <input type="password" required className={claseCampo} />
      </label>
      <button
        type="submit"
        className="h-13 rounded-lg bg-rey text-lg font-bold text-white transition hover:bg-marino"
      >
        Ingresar
      </button>
      {aviso && (
        <p role="status" className="rounded-lg bg-gris-claro p-4">
          El portal de clientes está en construcción. Mientras tanto, hacé tu
          pedido por WhatsApp al {NEGOCIO.whatsapp}.
        </p>
      )}
    </form>
  );
}

// ---------- Pestaña "Quiero ser cliente" ----------
function FormularioSolicitud() {
  const [datos, setDatos] = useState({
    nombre: "",
    negocio: "",
    tipo: "",
    cuit: "",
    localidad: "",
    telefono: "",
    email: "",
  });

  // Una sola función para todos los campos: usa el "name" para saber cuál cambiar
  function cambiar(
    evento: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  }

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const mensaje = [
      "Hola, quiero solicitar una cuenta de cliente.",
      `Nombre: ${datos.nombre}`,
      `Negocio: ${datos.negocio} (${datos.tipo})`,
      `CUIT: ${datos.cuit}`,
      `Localidad: ${datos.localidad}`,
      `Teléfono: ${datos.telefono}`,
      `Email: ${datos.email}`,
    ].join("\n");
    window.open(
      `${NEGOCIO.whatsappLink}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
    );
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo etiqueta="Nombre y apellido" name="nombre" valor={datos.nombre} onChange={cambiar} />
        <Campo etiqueta="Taller, comercio o empresa" name="negocio" valor={datos.negocio} onChange={cambiar} />
        <label className="flex flex-col gap-1.5 font-semibold">
          Tipo de cliente
          <select name="tipo" required value={datos.tipo} onChange={cambiar} className={claseCampo}>
            <option value="">Elegí una opción</option>
            <option>Taller</option>
            <option>Mecánico</option>
            <option>Comercio</option>
            <option>Empresa</option>
          </select>
        </label>
        <Campo etiqueta="CUIT" name="cuit" valor={datos.cuit} onChange={cambiar} />
        <Campo etiqueta="Localidad" name="localidad" valor={datos.localidad} onChange={cambiar} />
        <Campo etiqueta="WhatsApp" name="telefono" tipo="tel" valor={datos.telefono} onChange={cambiar} />
        <Campo etiqueta="Email" name="email" tipo="email" valor={datos.email} onChange={cambiar} />
      </div>
      <button
        type="submit"
        className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-whatsapp text-lg font-bold text-white transition hover:brightness-110"
      >
        <IconoWhatsapp />
        Enviar solicitud
      </button>
      <p className="text-[#5a6270]">
        Revisamos cada solicitud y te avisamos cuando tu cuenta esté aprobada.
      </p>
    </form>
  );
}

function Campo({
  etiqueta,
  name,
  valor,
  onChange,
  tipo = "text",
}: {
  etiqueta: string;
  name: string;
  valor: string;
  onChange: (evento: React.ChangeEvent<HTMLInputElement>) => void;
  tipo?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 font-semibold">
      {etiqueta}
      <input type={tipo} name={name} required value={valor} onChange={onChange} className={claseCampo} />
    </label>
  );
}