// datos del negocio.. si algo cambia (horario, WhatsApp...), se edita SOLO aca
// y se actualiza en toda la web.

export const NEGOCIO = {
  nombre: "Lolo Distribuciones",
  whatsapp: "3492 580598",
  whatsappLink: "https://wa.me/5493492580598",
  instagram: "@lolodistribuciones",
  instagramLink: "https://www.instagram.com/lolodistribuciones",
  direccion: "Av. Roque Sáenz Peña 685",
  ciudad: "Rafaela, Santa Fe",
  horario: "Lunes a viernes de 8 a 12 y de 15 a 19",

};

export const MENU = [
  { texto: "Productos", href: "/productos" },
  { texto: "Marcas", href: "/#marcas" },
  { texto: "Empresa", href: "/empresa" },
  { texto: "Contacto", href: "/contacto" },
];

export const PREGUNTAS = [
 {
    pregunta: "¿Quiénes pueden pedir una cuenta de cliente?",
    respuesta:
      "Talleres, mecánicos, comercios y empresas. Cada solicitud la revisamos y aprobamos nosotros.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "Sí, enviamos a todo el país.",
  },
  {
    pregunta: "¿Cómo sé si tienen el repuesto que necesito?",
    respuesta:
      "Buscalo en Productos por código, marca o descripción. Si no lo encontrás, escribinos por WhatsApp.",
  },
];

// Rubros
export const RUBROS = [
  "Correas automotor",
  "Correas agrícolas",
  "Rodamientos",
  "Kits de distribución",
  "Bombas de agua",
  "Kits de embrague",
  "Tensores",
  "Poleas",
  "Crucetas",
  "Tricetas",
  "Crapodinas",
  "Retenes",
  "Filtros",
  "Aceite",
  "Mazas de rueda",
  "Soportes cardan",
  "Rótulas",
  "Grasas",
  "Líquidos refrigerantes",
];

// Historia del negocio
export const HISTORIA = [
  { anio: "2006", texto: "Empezamos a vender repuestos." },
  { anio: "2012", texto: "Abrimos el local en Av. Roque Sáenz Peña 685." },
  { anio: "Hoy", texto: "Más de 45.000 artículos y envíos a todo el país." },
];

export type Marca = {
  nombre: string;
  logo: string;
  escala?: number;
};

// Marcas con las que trabajamos (logos en public/marcas)
export const MARCAS: Marca[] = [
  { nombre: "SKF", logo: "/marcas/skf.png" },
  { nombre: "Dayco", logo: "/marcas/dayco.png" },
  { nombre: "ZKL", logo: "/marcas/zkl.png", escala: 1.4 },
  { nombre: "NTN", logo: "/marcas/ntn.png" },
  { nombre: "NSK", logo: "/marcas/nsk.png" },
  { nombre: "Timken", logo: "/marcas/timken.png" },
  { nombre: "Koyo", logo: "/marcas/koyo.png" },
  { nombre: "INA", logo: "/marcas/ina.png" },
  { nombre: "Fersa", logo: "/marcas/fersa.png" },
  { nombre: "Gates", logo: "/marcas/gates.png" },
  { nombre: "Continental", logo: "/marcas/continental.png" },
  { nombre: "Bosch", logo: "/marcas/bosch.png" },
  { nombre: "NGK", logo: "/marcas/ngk.png" },
  { nombre: "Wega", logo: "/marcas/wega.png" },
  { nombre: "Mann", logo: "/marcas/mann.png" },
  { nombre: "Shell", logo: "/marcas/shell.png" },
  { nombre: "Michelin", logo: "/marcas/michelin.png" },
  { nombre: "SABO", logo: "/marcas/sabo.png" },
  { nombre: "Nakata", logo: "/marcas/nakata.png" },
  { nombre: "ETMA", logo: "/marcas/etma.png" },
  { nombre: "Everwear", logo: "/marcas/everwear.png" },
  { nombre: "Peer", logo: "/marcas/peer.png" },
  { nombre: "Toprol", logo: "/marcas/toprol.png" },
  { nombre: "Vernet", logo: "/marcas/vernet.png" },
  { nombre: "Dolz", logo: "/marcas/dolz.png" },
  { nombre: "CTC", logo: "/marcas/ctc.png" },
  { nombre: "DBH", logo: "/marcas/dbh.png" },
  { nombre: "GKG", logo: "/marcas/gkg.png" },
  { nombre: "HZZN", logo: "/marcas/hzzn.png" },
  { nombre: "SAV", logo: "/marcas/sav.png" },
];