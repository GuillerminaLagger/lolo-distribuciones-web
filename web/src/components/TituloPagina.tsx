type Props = {
  titulo: string;
  subtitulo?: string;
};

export default function TituloPagina({ titulo, subtitulo }: Props) {
  return (
    <section className="bg-marino text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-12">
        <h1 className="font-titulo text-5xl leading-none font-extrabold md:text-6xl">
          {titulo}
        </h1>
        {subtitulo && <p className="max-w-2xl text-lg text-[#c7d3ea]">{subtitulo}</p>}
      </div>
    </section>
  );
}