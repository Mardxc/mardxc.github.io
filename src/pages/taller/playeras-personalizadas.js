"use strict";

// Página pilar de prendas personalizadas (Sitio A).
module.exports = {
  path: "playeras-personalizadas/",
  title: "Playeras personalizadas en Río Verde y SLP | Mardxc 3D",
  description:
    "Playeras, sudaderas y gorras personalizadas desde 1 pieza en Río Verde y San Luis Potosí: DTF, sublimación o bordado según tu diseño y tu tela. Pide tu cotización.",
  image: "/3d/assets/images/custom-dtf.jpg",
  imageAlt: "Playera negra personalizada con estampado DTF y tote bag",
  crumbs: [["Playeras personalizadas", "playeras-personalizadas/"]],
  servicio: "playeras-personalizadas",
  waMsg: "Hola, quiero cotizar playeras personalizadas. Te mando el diseño, tallas y cantidad.",
  service: {
    name: "Playeras personalizadas",
    serviceType: "Personalización de prendas",
    description:
      "Playeras, sudaderas, polos y gorras personalizadas con DTF, sublimación o bordado, desde 1 pieza o por lote, en Río Verde y San Luis Potosí.",
    priceKey: "playeraDesde",
  },
  faq: [
    {
      q: "¿Puedo pedir una sola playera personalizada?",
      a: "Sí, trabajamos desde 1 pieza o por lote. Una playera para regalo se cotiza igual que el pedido de todo el equipo.",
    },
    {
      q: "¿Qué técnica conviene para mi playera?",
      a: 'Para un diseño a todo color en playera oscura o de algodón, DTF. Para poliéster blanco con el color integrado a la tela, sublimación. Para un logo con acabado formal, bordado. Lee <a href="/3d/ayuda/#dtf-o-sublimacion">DTF o sublimación</a> y <a href="/3d/ayuda/#dtf-o-bordado">DTF o bordado</a>.',
    },
    {
      q: "¿Cómo pido playeras para un grupo sin equivocarme de tallas?",
      a: 'Junta las tallas en una lista con nombre por persona y, si puedes, compara con una playera que ya les quede bien. Tenemos una guía: <a href="/3d/ayuda/#uniformes-sin-equivocarte-de-tallas">cómo pedir playeras para tu equipo</a>.',
    },
    {
      q: "¿Mi diseño tiene que estar listo?",
      a: 'No. Puedes mandar un logo, una foto o la idea y te ayudamos a prepararlo. Si ya lo tienes, mándalo en PNG con fondo transparente. Ver <a href="/3d/ayuda/#como-mandar-tu-diseno">cómo mandar tu diseño</a>.',
    },
    {
      q: "¿Envían playeras a otras ciudades?",
      a: "Sí. Entregamos en persona en Río Verde y Ciudad Fernández, coordinamos entregas en San Luis Potosí capital y enviamos por paquetería a todo México.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Taller en Río Verde, S.L.P.",
  title: "Playeras personalizadas en Río Verde y San Luis Potosí, desde 1 pieza",
  lead:
    "Playeras, sudaderas, polos y gorras con tu diseño, logo o foto. Elegimos entre DTF, sublimación o bordado según tu tela y tu diseño.",
  image: "/3d/assets/images/custom-dtf.jpg",
  alt: "Playera negra personalizada con estampado DTF a todo color junto a una tote bag",
  badges: ["Desde 1 pieza", "DTF · Sublimación · Bordado", "Entrega local y envíos"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una playera personalizada?",
        priceKey: "playeraDesde",
        factors: [
          "<strong>Técnica</strong>: DTF, sublimación o bordado.",
          "<strong>Tamaño y número de estampados</strong>: frente, espalda, manga.",
          "<strong>Prenda</strong>: playera, sudadera, polo o gorra.",
          "<strong>Cantidad</strong>: por lote baja el costo por pieza.",
        ],
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Elige la técnica</h2>
      ${h.cards(
        [
          { icon: "bi-layers", title: "DTF textil", text: "Todo color sobre tela clara u oscura, algodón o poliéster.", href: h.url("dtf/") },
          { icon: "bi-droplet", title: "Sublimación", text: "Color integrado en poliéster blanco o claro, sin relieve.", href: h.url("sublimacion/") },
          { icon: "bi-patch-check", title: "Bordado", text: "Logos e iniciales en gorras, polos y parches.", href: h.url("bordado/") },
          { icon: "bi-people", title: "Uniformes", text: "Empresas, escuelas y equipos deportivos.", href: h.url("uniformes/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "tecnicas",
  alt: true,
  eyebrow: "Comparativa",
  title: "DTF, sublimación o bordado: ¿cuál te conviene?",
  intro: "La técnica correcta depende del color de la prenda, la tela y el tipo de diseño.",
  inner: h.compare({
    caption: "Comparativa de técnicas para playeras personalizadas",
    head: ["Técnica", "Te conviene si…", "Tela y color", "Acabado"],
    rows: [
      [`<a href="${h.url("dtf/")}">DTF</a>`, "Tu diseño tiene muchos colores, fotos o degradados.", "Algodón o poliéster, claro u oscuro", "Estampado flexible, resistente a lavadas"],
      [`<a href="${h.url("sublimacion/")}">Sublimación</a>`, "Quieres que no se sienta el estampado.", "Poliéster blanco o claro", "Color integrado a la tela, sin relieve"],
      [`<a href="${h.url("bordado/")}">Bordado</a>`, "Es un logo, nombre o iniciales para uso formal o diario.", "Gorras, polos, uniformes", "Hilo con relieve, muy duradero"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu playera personalizada en 4 pasos",
  inner: h.steps([
    { title: "Diseño, tallas y cantidad", text: "Mandas tu logo, foto o idea con la lista de tallas." },
    { title: "Técnica y cotización", text: "Te proponemos la técnica, precio y tiempo antes de producir." },
    { title: "Producción", text: "Estampamos, sublimamos o bordamos y revisamos cada pieza." },
    { title: "Entrega o envío", text: "En persona en la zona o por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Prendas personalizadas del taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera y tote bag en DTF" },
    { src: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra negra y playera tipo polo con bordado personalizado", caption: "Gorra y polo bordados" },
    { src: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza cerámica, termo metálico y mousepad personalizados por sublimación", caption: "Artículos sublimados" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Playeras para cada ocasión",
  inner: h.cards(
    [
      { icon: "bi-balloon", title: "Cumpleaños y XV años", text: "Playeras para la familia o los invitados con el nombre y la fecha.", href: h.url("regalos-personalizados/") },
      { icon: "bi-mortarboard", title: "Graduaciones", text: "Playeras y sudaderas de generación con los nombres del grupo.", href: h.url("uniformes/") },
      { icon: "bi-trophy", title: "Equipos de futbol", text: "Nombre y número por jugador.", href: h.url("uniformes/") },
      { icon: "bi-briefcase", title: "Negocios", text: "Prendas con logo para tu personal o para vender.", href: h.url("dtf/mayoreo/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Manda tu diseño y tus tallas",
  text: "Te recomendamos la técnica y te confirmamos precio y tiempo.",
})}
`,
};
