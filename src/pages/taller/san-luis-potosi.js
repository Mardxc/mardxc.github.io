"use strict";

// Página local: San Luis Potosí capital (pedidos a distancia, piezas únicas para consumidor final).
module.exports = {
  path: "san-luis-potosi/",
  title: "Impresión 3D personalizada en San Luis Potosí | Mardxc",
  description:
    "Impresión 3D de figuras y regalos desde 1 pieza, playeras y artículos personalizados para San Luis Potosí capital: cotiza en línea y recibe por envío.",
  image: "/3d/assets/images/hero-3d-3.jpg",
  imageAlt: "Litofanía con fotografía y llaveros personalizados impresos en 3D",
  crumbs: [["San Luis Potosí", "san-luis-potosi/"]],
  servicio: "san-luis-potosi",
  waMsg: "Hola, estoy en San Luis Potosí y quiero cotizar una pieza personalizada.",
  service: {
    name: "Impresión 3D personalizada y personalizados en San Luis Potosí",
    serviceType: "Impresión 3D por encargo y artículos personalizados",
    description: "Impresión 3D de una sola pieza, figuras, regalos y playeras personalizadas con cotización en línea y entrega en San Luis Potosí capital.",
  },
  faq: [
    { q: "¿Imprimen en 3D una sola pieza en San Luis Potosí?", a: "Sí. El taller trabaja bajo pedido, así que una figura, una litofanía o una refacción se cotizan igual que un lote." },
    { q: "¿Cómo cotizo si estoy en la capital?", a: 'Todo es a distancia: mandas tu archivo, foto o idea por mensaje o en el <a href="/3d/impresion-3d/cotizar/">cotizador 3D</a> y te respondemos con precio y tiempo.' },
    { q: "¿Cómo recibo mi pedido en la capital?", a: "Por paquetería a tu domicilio o con una entrega directa coordinada; lo definimos al confirmar el pedido." },
    { q: "¿Hacen producción industrial por volumen?", a: "El taller se enfoca en piezas personalizadas y pedidos de una a pocas piezas: figuras, regalos, refacciones puntuales y prototipos. Si tu proyecto es de volumen, escríbenos y te decimos con honestidad si podemos cumplirlo." },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "San Luis Potosí capital",
  title: "Impresión 3D personalizada en San Luis Potosí, desde una pieza",
  lead: "Figuras, litofanías, regalos y refacciones puntuales para personas, no solo para la industria. Cotizas en línea desde la capital y recibes tu pedido por envío o entrega coordinada.",
  image: "/3d/assets/images/hero-3d-3.jpg",
  alt: "Lámpara litofanía con fotografía y llaveros con nombre impresos en 3D",
  badges: ["1 sola pieza", "Cotización en línea", "Envío o entrega coordinada"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Subir mi archivo</a>`,
})}
${h.pending("fotos y trabajos reales de San Luis Potosí")}

${h.section({
  id: "enfoque",
  eyebrow: "Para quién es",
  title: "Para quien necesita una pieza, no mil",
  intro: "Si buscas una figura de tu personaje favorito, un regalo con foto o reemplazar una pieza rota, el pedido mínimo no debería ser un obstáculo.",
  inner: h.cards(
    [
      { icon: "bi-controller", title: "Figuras y coleccionables", text: "Personajes de anime y videojuegos, bustos y miniaturas en PLA o resina.", href: h.url("impresion-3d/figuras-personalizadas/") },
      { icon: "bi-gift", title: "Regalos con foto o nombre", text: "Litofanías, llaveros y placas para fechas especiales.", href: h.url("regalos-personalizados/") },
      { icon: "bi-gear", title: "Refacciones puntuales", text: "Clips, soportes y piezas de reemplazo para casa u oficina.", href: h.url("impresion-3d/refacciones-y-piezas-funcionales/") },
      { icon: "bi-person-badge", title: "Playeras desde 1 pieza", text: "Diseño a todo color con DTF para regalo o evento.", href: h.url("playeras-personalizadas/") },
    ],
    { cols: 4 }
  ),
})}

${h.section({
  id: "a-distancia",
  alt: true,
  eyebrow: "Pedido a distancia",
  title: "Cómo pedir desde la capital",
  inner: h.steps([
    { title: "Sube tu archivo o foto", text: "STL, OBJ o 3MF en el cotizador, o una foto y medidas si no tienes modelo." },
    { title: "Cotización por mensaje", text: "Material, color, precio y tiempo antes de producir." },
    { title: "Producción y revisión", text: "Imprimimos en el taller y revisamos el acabado antes de enviar." },
    { title: "Envío o entrega", text: "Paquetería a tu domicilio o entrega directa coordinada." },
  ]),
})}

${h.section({
  id: "materiales",
  eyebrow: "Materiales",
  title: "¿PLA, PETG o resina?",
  inner: `${h.compare({
    caption: "Material recomendado según el tipo de pieza",
    head: ["Pieza", "Material", "Por qué"],
    rows: [
      ["Figura para exhibir o pintar", "PLA o resina", "Resina si buscas detalle fino; PLA para piezas más grandes."],
      ["Refacción de uso diario", "PETG", "Más resistente a golpes y a calor moderado."],
      ["Litofanía o llavero", "PLA", "Buen detalle y acabado para regalo."],
    ],
  })}
  <p class="mt-3 mb-0"><a href="${h.url("ayuda/")}#pla-petg-o-resina">Guía completa: PLA, PETG o resina</a></p>`,
})}

${h.faq()}
${h.section({
  inner: h.related([
    { href: h.url("impresion-3d/"), label: "Impresión 3D" },
    { href: h.url("impresion-3d/diseno-y-modelado-3d/"), label: "No tengo archivo 3D" },
    { href: h.url("rio-verde/"), label: "Taller en Río Verde" },
  ]),
})}
${h.ctaBand({
  title: "Cotiza tu pieza desde San Luis Potosí",
  text: "Mándanos tu archivo o tu idea y te decimos precio y tiempo de envío.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
