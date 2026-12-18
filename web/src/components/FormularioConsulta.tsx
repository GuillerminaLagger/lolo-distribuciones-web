"use client";

import { useState } from "react";
import { NEGOCIO } from "@/lib/datos";
import { IconoWhatsapp } from "@/components/Iconos";

export default function FormularioConsulta() {
  const [nombre, setNombre] = useState("");
  const [consulta, setConsulta] = useState("");

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault(); // evita que la página se recargue

    const mensaje = `Hola, soy ${nombre}. ${consulta}`;
    const link = `${NEGOCIO.whatsappLink}?text=${encodeURIComponent(mensaje)}`;
    window.open(link, "_blank");
  }

  return (
    <form
      onSubmit={enviar}
      className="flex flex-col gap-4 rounded-2xl bg-white p-8"
    >
      <h2 className="font-titulo text-3xl font-extrabold text-marino">
        Dejanos tu consulta
      </h2>

      <label className="flex flex-col gap-1.5 font-semibold">
        Nombre
        <input
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="h-12 rounded-lg border-2 border-[#c9d1dc] px-4 font-normal focus:border-rey focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1.5 font-semibold">
        ¿Qué estás buscando?
        <textarea
          required
          rows={4}
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Ej: rodamiento 6204, kit de distribución para..."
          className="rounded-lg border-2 border-[#c9d1dc] px-4 py-3 font-normal focus:border-rey focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-whatsapp px-6 py-3.5 font-bold text-white transition hover:brightness-110"
      >
        <IconoWhatsapp />
        Enviar por WhatsApp
      </button>
    </form>
  );
}