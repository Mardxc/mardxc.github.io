"use strict";

// Regalos personalizados por ocasión: 3D + textiles + sublimación (Sitio A).
module.exports = {
  path: "regalos-personalizados/",
  title: "Regalos personalizados en Río Verde y SLP | Mardxc 3D",
  description:
    "Regalos personalizados para cumpleaños, XV años, graduación y equipos: litofanías 3D con foto, tazas, termos, playeras y llaveros. Río Verde, SLP y envíos.",
  image: "/3d/assets/images/hero-3d-3.jpg",
  imageAlt: "Lámpara litofanía con fotografía y llaveros personalizados impresos en 3D",
  crumbs: [["Regalos personalizados", "regalos-personalizados/"]],
  servicio: "regalos-personalizados",
  waMsg: "Hola, quiero cotizar un regalo personalizado. Te cuento la ocasión, la idea y para cuándo lo necesito.",
  service: {
    name: "Regalos personalizados",
    serviceType: "Regalos personalizados",
    description:
      "Regalos personalizados con impresión 3D, sublimación, DTF y bordado: litofanías con foto, llaveros, figuras, tazas, termos, playeras y gorras.",
  },
  faq: [
    {
      q: "¿Qué es una litofanía?",
      a: 'Es una pieza impresa en 3D que, al poner luz detrás, revela tu fotografía por los distintos grosores del material. La hacemos en forma de lámpara o placa. Ver <a href="/3d/impresion-3d/">impresión 3D</a>.',
    },
    {
      q: "¿Puedo pedir un solo regalo?",
      a: "Sí, todo se fabrica bajo pedido desde 1 pieza. También hacemos lotes para recuerdos de evento.",
    },
    {
      q: "¿Qué regalo conviene para un grupo o evento?",
      a: "Para muchos invitados funcionan bien llaveros impresos en 3D, tazas sublimadas o playeras con DTF. Para una persona especial, una litofanía con foto o una figura.",
    },
    {
      q: "¿Qué necesito mandar?",
      a: 'La foto, nombre, frase o diseño, la ocasión y la fecha en que lo necesitas. Si es una foto, mándala con la mejor resolución que tengas. Ver <a href="/3d/ayuda/#como-mandar-tu-diseno">cómo mandar tu diseño</a>.',
    },
    {
      q: "¿Envían regalos a otra ciudad?",
      a: "Sí, empacado por paquetería a todo México. En Río Verde y Ciudad Fernández también entregamos en persona.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Hecho bajo pedido",
  title: "Regalos personalizados en Río Verde y San Luis Potosí",
  lead:
    "Litofanías con tu foto, llaveros con nombre, figuras, tazas, termos, playeras y gorras. Todo bajo pedido, para una persona o para todo el evento.",
  image: "/3d/assets/images/hero-3d-3.jpg",
  alt: "Lámpara litofanía con fotografía y llaveros personalizados impresos en 3D",
  badges: ["Desde 1 pieza", "Con foto, nombre o logo", "Envíos a todo México"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta un regalo personalizado?",
        factors: [
          "<strong>Tipo de regalo</strong>: pieza 3D, artículo sublimado o prenda.",
          "<strong>Tamaño y detalle</strong> de la pieza o del diseño.",
          "<strong>Cantidad</strong>: los recuerdos por lote bajan el costo por pieza.",
        ],
        note: "Te damos el precio exacto con tu idea y la cantidad.",
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Ideas de regalo</h2>
      ${h.cards(
        [
          { icon: "bi-lamp", title: "Litofanías con foto", text: "Lámpara o placa impresa en 3D que muestra tu foto al encenderse.", href: h.url("impresion-3d/") },
          { icon: "bi-key", title: "Llaveros y placas", text: "Con nombre, iniciales o logo, impresos en 3D.", href: h.url("impresion-3d/") },
          { icon: "bi-cup-hot", title: "Tazas y termos", text: "Con foto o frase, sublimados a todo color.", href: h.url("sublimacion/") },
          { icon: "bi-person-standing", title: "Playeras y gorras", text: "Con DTF o bordado, para la persona o para todo el grupo.", href: h.url("playeras-personalizadas/") },
          { icon: "bi-controller", title: "Figuras y setup gamer", text: "Personajes, soportes para control y mousepads.", href: h.url("impresion-3d/figuras-personalizadas/") },
          { icon: "bi-hexagon", title: "Decoración", text: "Figuras articuladas y posavasos impresos en 3D.", href: h.url("impresion-3d/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "ocasiones",
  alt: true,
  eyebrow: "Por ocasión",
  title: "¿Qué regalar según la ocasión?",
  inner: h.compare({
    caption: "Ideas de regalo personalizado según la ocasión",
    head: ["Ocasión", "Para una persona", "Para el grupo o los invitados"],
    rows: [
      ["Cumpleaños", "Litofanía con foto o figura de su personaje favorito", "Playeras con el nombre y la fecha"],
      ["XV años", "Litofanía o taza con fotos de la quinceañera", "Llaveros o tazas como recuerdo"],
      ["Graduación", "Termo o taza con nombre y generación", "Playeras o sudaderas de generación"],
      ["Equipos", "Gorra bordada con iniciales", "Playeras con nombre y número"],
      ["Gamers", "Soporte para control o mousepad", "Llaveros impresos en 3D"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu regalo personalizado en 4 pasos",
  inner: h.steps([
    { title: "Idea y fecha", text: "Nos cuentas la ocasión, para quién es y cuándo lo necesitas." },
    { title: "Propuesta y cotización", text: "Te proponemos el regalo, precio y tiempo; mandas foto o diseño." },
    { title: "Producción", text: "Lo imprimimos, sublimamos, estampamos o bordamos y lo revisamos." },
    { title: "Entrega o envío", text: "En persona en la zona o empacado por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Regalos hechos en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Lámpara litofanía con fotografía y llaveros personalizados impresos en 3D", caption: "Litofanía y llaveros" },
    { src: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación", caption: "Taza, termo y mousepad" },
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera y tote bag" },
    { src: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado y posavasos hexagonales impresos en 3D", caption: "Articulados y posavasos" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Regalos para familia, amigos y empresas",
  inner: h.cards(
    [
      { icon: "bi-heart", title: "Familia y pareja", text: "Aniversarios, Día de las Madres o del Padre." },
      { icon: "bi-balloon", title: "Fiestas y eventos", text: "Recuerdos para invitados de cumpleaños, XV años o boda." },
      { icon: "bi-building", title: "Empresas", text: "Regalos con logo para clientes o personal.", href: h.url("sublimacion/") },
      { icon: "bi-trophy", title: "Equipos y escuelas", text: "Playeras y recuerdos para el grupo.", href: h.url("uniformes/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Cuéntanos tu idea de regalo",
  text: "Dinos la ocasión y la fecha; te proponemos opciones y precio.",
})}
`,
};
