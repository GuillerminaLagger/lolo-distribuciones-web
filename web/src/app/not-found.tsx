import Link from "next/link";

export default function NoEncontrada() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-28 text-center">
      <p className="font-titulo text-7xl font-extrabold text-marino">404</p>
      <h1 className="font-titulo text-3xl font-extrabold text-marino">No encontramos esta página</h1>
      <p className="text-lg">Puede que la dirección esté mal escrita o que la página ya no exista.</p>
      <Link
        href="/"
        className="rounded-lg bg-marino px-6 py-3 font-semibold text-white transition hover:bg-rey"
      >
        Volver al inicio
      </Link>
    </main>
  );
}