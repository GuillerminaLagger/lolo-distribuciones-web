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

// Marcas con las que trabajamos
export const MARCAS = [
  "SKF", "Dayco", "ZKL", "NSK", "NTN", "Wega", "Mann", "Shell",
  "Continental", "Gates", "SABO", "Timken", "ETMA", "Everwear",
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

export const MARCAS_PRINCIPALES: Marca[] = [
  { nombre: "SKF", logo: "/marcas/skf.png" },
  { nombre: "Dayco", logo: "/marcas/dayco.png" },
  { nombre: "ZKL", logo: "/marcas/zkl.png", escala: 1.4 },
  { nombre: "NTN", logo: "/marcas/ntn.png" },
];