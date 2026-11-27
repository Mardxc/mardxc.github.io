"use strict";

// Sublimación: tazas, termos, mousepads y prendas de poliéster (Sitio A).
module.exports = {
  path: "sublimacion/",
  title: "Sublimación en Río Verde y San Luis Potosí | Mardxc 3D",
  description:
    "Tazas, termos, mousepads y playeras de poliéster sublimados con tu foto, logo o diseño, desde 1 pieza o por lote. Río Verde, Ciudad Fernández, SLP y envíos.",
  image: "/3d/assets/images/custom-sublimacion.jpg",
  imageAlt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación",
  crumbs: [["Sublimación", "sublimacion/"]],
  servicio: "sublimacion",
  waMsg: "Hola, quiero cotizar artículos sublimados. Te mando el diseño o la foto y qué artículo quiero.",
  service: {
    name: "Sublimación de tazas, termos y artículos personalizados",
    serviceType: "Sublimación",
    description:
      "Sublimación full color en tazas de cerámica, termos, mousepads y prendas de poliéster blanco o claro, desde 1 pieza o por lote.",
    priceKey: "sublimacionDesde",
  },
  faq: [
    {
      q: "¿Qué es la sublimación?",
      a: "Es una técnica en la que la tinta se convierte en gas con calor y se fusiona con el recubrimiento del artículo o con las fibras de poliéster. El diseño queda integrado: no se siente al tacto ni se despinta.",
    },
    {
      q: "¿Se puede sublimar en una playera de algodón o de color oscuro?",
      a: 'No. La sublimación solo funciona en poliéster blanco o claro. Para algodón o prendas oscuras usamos <a href="/3d/dtf/">DTF</a>. Lee <a href="/3d/ayuda/#dtf-o-sublimacion">DTF o sublimación: cuál conviene</a>.',
    },
    {
      q: "¿Puedo poner una foto en una taza?",
      a: "Sí. La sublimación imprime a todo color, así que una foto, un collage o un diseño con degradados se ve tal cual. Mándala con la mejor resolución que tengas.",
    },
    {
      q: "¿Cómo cuido una taza sublimada?",
      a: "Lávala a mano con esponja suave y evita fibras abrasivas. Así el diseño se conserva mucho más tiempo.",
    },
    {
      q: "¿Hacen pedidos para eventos o empresas?",
      a: "Sí, desde 1 pieza o por lote: tazas o termos con el logo de tu empresa, recuerdos de evento o regalos para tu equipo.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Taller en Río Verde, S.L.P.",
  title: "Sublimación de tazas, termos y mousepads en Río Verde y SLP",
  lead:
    "Tu foto, logo o diseño a todo color integrado al artículo: no se despinta ni se siente al tacto. Para regalos, escritorios, eventos y empresas.",
  image: "/3d/assets/images/custom-sublimacion.jpg",
  alt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación",
  badges: ["Desde 1 pieza", "Full color permanente", "Regalos y empresas"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta sublimar?",
        priceKey: "sublimacionDesde",
        factors: [
          "<strong>Artículo</strong>: taza, termo, mousepad o prenda.",
          "<strong>Diseño</strong>: si ya lo tienes o hay que prepararlo.",
          "<strong>Cantidad</strong>: por lote baja el costo por pieza.",
        ],
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué sublimamos</h2>
      ${h.cards(
        [
          { icon: "bi-cup-hot", title: "Tazas de cerámica", text: "Con foto, frase o logo, para regalo o para tu negocio." },
          { icon: "bi-cup-straw", title: "Termos", text: "Diseño a todo color para uso diario o regalo corporativo." },
          { icon: "bi-mouse", title: "Mousepads", text: "Para tu setup o como artículo promocional." },
          { icon: "bi-person-standing", title: "Playeras de poliéster", text: "Blancas o claras, con el color integrado a la tela.", href: h.url("playeras-personalizadas/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Sublimación o DTF?",
  title: "Cuándo conviene sublimar y cuándo no",
  inner: h.compare({
    caption: "Sublimación comparada con DTF y bordado",
    head: ["Técnica", "Te conviene si…", "No funciona en"],
    rows: [
      ["Sublimación", "Es taza, termo, mousepad o prenda de poliéster blanco y quieres el color integrado.", "Algodón y prendas oscuras"],
      [`<a href="${h.url("dtf/")}">DTF</a>`, "La prenda es de algodón u oscura y el diseño es a todo color.", "Tazas y artículos rígidos"],
      [`<a href="${h.url("bordado/")}">Bordado</a>`, "Es un logo en gorra, polo o uniforme.", "Fotos y degradados"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu artículo sublimado en 4 pasos",
  inner: h.steps([
    { title: "Mandas foto o diseño", text: "Con la mejor resolución que tengas; nos dices artículo y cantidad." },
    { title: "Prueba y cotización", text: "Te mostramos cómo queda acomodado y confirmamos precio y tiempo." },
    { title: "Sublimación", text: "Imprimimos y fijamos el diseño con calor y presión." },
    { title: "Entrega o envío", text: "En persona en la zona o empacado por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Artículos sublimados en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación", caption: "Taza, termo y mousepad" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Sublimación para regalos, oficinas y eventos",
  inner: h.cards(
    [
      { icon: "bi-gift", title: "Regalos", text: "Tazas y termos con foto para cumpleaños, aniversarios o Día de las Madres.", href: h.url("regalos-personalizados/") },
      { icon: "bi-building", title: "Empresas", text: "Artículos con tu logo para clientes o personal." },
      { icon: "bi-calendar-event", title: "Eventos", text: "Recuerdos de boda, XV años o graduación.", href: h.url("regalos-personalizados/") },
      { icon: "bi-controller", title: "Setup gamer", text: "Mousepads con tu diseño favorito.", href: h.url("impresion-3d/figuras-personalizadas/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tu foto o diseño",
  text: "Te confirmamos artículo, precio y tiempo de entrega.",
})}
`,
};
