"use strict";

// Página pilar DTF textil (Sitio A).
module.exports = {
  path: "dtf/",
  title: "DTF textil en Río Verde y San Luis Potosí | Mardxc 3D",
  description:
    "Estampado DTF a todo color en playeras, sudaderas y tote bags claras u oscuras, desde 1 pieza o por lote. Río Verde, Ciudad Fernández, SLP y envíos a México.",
  image: "/3d/assets/images/custom-dtf.jpg",
  imageAlt: "Playera negra y tote bag personalizadas con estampado DTF",
  crumbs: [["DTF textil", "dtf/"]],
  servicio: "dtf",
  waMsg: "Hola, quiero cotizar estampado DTF. Te mando mi diseño, la prenda y la cantidad.",
  service: {
    name: "Estampado DTF textil",
    serviceType: "Impresión DTF (Direct to Film)",
    description:
      "Estampado DTF a todo color sobre playeras, sudaderas y tote bags de algodón o poliéster, claras u oscuras, desde 1 pieza o por lote.",
    priceKey: "playeraDesde",
  },
  faq: [
    {
      q: "¿Qué es el DTF?",
      a: "DTF (Direct to Film) es una técnica en la que el diseño se imprime sobre una película especial con tinta textil y adhesivo, y después se transfiere a la prenda con calor. Permite estampar a todo color, con degradados y detalle fino, en telas claras y oscuras.",
    },
    {
      q: "¿En qué telas se puede estampar DTF?",
      a: "Funciona en algodón, poliéster y mezclas, en prendas claras u oscuras. Por eso es la opción más flexible para playeras, sudaderas y tote bags.",
    },
    {
      q: "¿Puedo pedir una sola playera con DTF?",
      a: "Sí. El DTF se trabaja desde 1 pieza o por lote, así que sirve igual para un regalo que para el equipo completo.",
    },
    {
      q: "¿El estampado DTF se cae con las lavadas?",
      a: "Es resistente a lavadas y elástico, así que no se cuartea al estirar la prenda. Para que dure más, lava la prenda al revés, en agua fría, y no planches directo sobre el estampado.",
    },
    {
      q: "¿DTF o sublimación?",
      a: 'La sublimación solo funciona en poliéster blanco o claro y deja el color integrado a la tela; el DTF funciona en cualquier color y en algodón. Lee <a href="/3d/ayuda/#dtf-o-sublimacion">DTF o sublimación: cuál conviene</a>.',
    },
    {
      q: "¿Cómo mando mi diseño?",
      a: 'De preferencia en PNG con fondo transparente y al tamaño real en que se va a estampar. Si solo tienes una foto o una idea, también te ayudamos. Más detalles en <a href="/3d/ayuda/#como-mandar-tu-diseno">cómo mandar tu diseño</a>.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Taller en Río Verde, S.L.P.",
  title: "Estampado DTF textil en Río Verde y San Luis Potosí",
  lead:
    "Playeras, sudaderas y tote bags estampadas a todo color, en tela clara u oscura, de algodón o poliéster. Desde 1 pieza o por lote.",
  image: "/3d/assets/images/custom-dtf.jpg",
  alt: "Playera negra y tote bag personalizadas con estampado DTF a todo color",
  badges: ["Desde 1 pieza", "Tela clara u oscura", "Algodón y poliéster"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("dtf/por-metro/")}" class="btn btn-outline-dark">DTF por metro</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta estampar con DTF?",
        priceKey: "playeraDesde",
        factors: [
          "<strong>Tamaño del estampado</strong>: logo pequeño, frente completo o espalda.",
          "<strong>Número de estampados</strong> por prenda (frente, espalda, manga).",
          "<strong>La prenda</strong>: playera, sudadera o tote bag, y su talla.",
          "<strong>Cantidad</strong>: por lote baja el costo por pieza.",
        ],
        note: `Si solo necesitas el transfer, revisa <a href="${h.url("dtf/por-metro/")}">DTF por metro</a>.`,
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué estampamos con DTF</h2>
      ${h.cards(
        [
          { icon: "bi-person-standing", title: "Playeras personalizadas", text: "Diseños a todo color para regalo, evento, marca o equipo.", href: h.url("playeras-personalizadas/") },
          { icon: "bi-cloud-snow", title: "Sudaderas y hoodies", text: "Estampado al frente, espalda o manga en prendas oscuras.", href: h.url("playeras-personalizadas/") },
          { icon: "bi-bag", title: "Tote bags", text: "Bolsas de tela con tu logo o ilustración.", href: h.url("regalos-personalizados/") },
          { icon: "bi-people", title: "Uniformes", text: "Logo, nombre y número para equipos, escuelas y empresas.", href: h.url("uniformes/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "tecnicas",
  alt: true,
  eyebrow: "Técnicas",
  title: "DTF, sublimación o bordado: ¿cuál conviene para tu prenda?",
  intro: "Elegimos la técnica según la tela, el color de la prenda y el diseño.",
  inner: `${h.compare({
    caption: "Comparativa de técnicas de personalización textil",
    head: ["Técnica", "Te conviene si…", "Funciona en"],
    rows: [
      ["DTF", "Tu diseño tiene muchos colores o degradados y la prenda es oscura o de algodón.", "Algodón y poliéster, claro u oscuro"],
      [`<a href="${h.url("sublimacion/")}">Sublimación</a>`, "Quieres que el color quede integrado a la tela, sin relieve.", "Poliéster blanco o claro, tazas, termos"],
      [`<a href="${h.url("bordado/")}">Bordado</a>`, "Es un logo o iniciales y buscas un acabado formal y duradero.", "Gorras, polos, parches, uniformes"],
    ],
  })}
  <p class="mt-3 mb-0 small"><a href="${h.url("ayuda/")}#dtf-o-bordado">¿DTF o bordado para el logo de tu negocio?</a></p>`,
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu prenda con DTF en 4 pasos",
  inner: h.steps([
    { title: "Mandas tu diseño", text: "PNG con fondo transparente, logo o una idea; nos dices prenda, talla y cantidad." },
    { title: "Cotización y prueba", text: "Confirmamos tamaño del estampado, colores, precio y tiempo antes de imprimir." },
    { title: "Impresión y planchado", text: "Imprimimos el film y lo transferimos a la prenda con calor y presión." },
    { title: "Entrega o envío", text: "En persona en Río Verde y Ciudad Fernández, o por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Personalizados hechos en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera y tote bag en DTF" },
    { src: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra negra y playera tipo polo con bordado personalizado", caption: "Gorra y polo bordados" },
    { src: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación", caption: "Taza, termo y mousepad sublimados" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "DTF para regalos, equipos, eventos y marcas",
  inner: h.cards(
    [
      { icon: "bi-gift", title: "Regalos", text: "Una playera única para cumpleaños, aniversario o graduación.", href: h.url("regalos-personalizados/") },
      { icon: "bi-trophy", title: "Equipos y escuelas", text: "Playeras con nombre y número para el torneo o la generación.", href: h.url("uniformes/") },
      { icon: "bi-shop", title: "Marcas y emprendedores", text: "Prendas con tu logo para vender o para tu personal.", href: h.url("dtf/mayoreo/") },
      { icon: "bi-scissors", title: "Talleres", text: "Transfers DTF por metro para planchar en tu propio taller.", href: h.url("dtf/por-metro/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tu diseño",
  text: "Te respondemos con tamaño de estampado, precio y tiempo de entrega.",
  secondary: `<a href="${h.url("dtf/por-metro/")}" class="btn btn-outline-light btn-lg">Calcular DTF por metro</a>`,
})}
`,
};
