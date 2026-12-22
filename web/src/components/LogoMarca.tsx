import Image from "next/image";

type Props = {
  nombre: string;
  logo: string;
  escala?: number;
  grande?: boolean;
};

export default function LogoMarca({ nombre, logo, escala = 1, grande = false }: Props) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 ${
        grande ? "h-32" : "h-24"
      }`}
    >
      <div className="relative h-1/2 w-full" style={{ transform: `scale(${escala})` }}>
        <Image src={logo} alt={nombre} fill sizes="240px" className="object-contain" />
      </div>
    </div>
  );
}