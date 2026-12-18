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