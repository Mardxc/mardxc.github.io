"use strict";

// Servicio: figuras personalizadas impresas en 3D (Sitio A).
module.exports = {
  path: "impresion-3d/figuras-personalizadas/",
  title: "Figuras 3D personalizadas en Río Verde y SLP | Mardxc 3D",
  description:
    "Figuras personalizadas impresas en 3D: coleccionables gamer y anime, bustos, articulados y figuras para regalo en PLA o resina, desde 1 pieza. Envíos a México.",
  image: "/3d/assets/images/prod-3d-4.jpg",
  imageAlt: "Dragón articulado impreso en 3D",
  crumbs: [
    ["Impresión 3D", "impresion-3d/"],
    ["Figuras personalizadas", "impresion-3d/figuras-personalizadas/"],
  ],
  servicio: "figuras-3d",
  waMsg: "Hola, quiero cotizar una figura impresa en 3D. Te mando el personaje o el modelo que quiero.",
  service: {
    name: "Figuras personalizadas impresas en 3D",
    serviceType: "Impresión 3D de figuras",
    description:
      "Figuras coleccionables gamer y anime, bustos, figuras articuladas y figuras para regalo impresas en 3D en PLA o resina, bajo pedido desde una pieza.",
    priceKey: "impresion3dDesde",
  },
  faq: [
    {
      q: "¿Pueden imprimir la figura de un personaje que me gusta?",
      a: "Sí, a partir de un modelo 3D del personaje: puedes mandarnos el archivo o el enlace de donde lo encontraste. Si no lo tienes, cuéntanos el personaje y el tamaño, y revisamos qué opciones hay.",
    },
    {
      q: "¿PLA o resina para mi figura?",
      a: 'Resina para figuras pequeñas y bustos donde importa el detalle del rostro y las texturas; PLA para figuras más grandes, articuladas o que se van a manipular. Ve la <a href="#comparativa">comparativa</a> o el servicio de <a href="/3d/impresion-3d/resina/">impresión en resina</a>.',
    },
    {
      q: "¿Las figuras vienen pintadas?",
      a: "Se entregan listas para exhibir o pintar. En PLA se puede elegir el color del filamento o combinar dos colores. Si quieres una figura pintada, menciónalo al cotizar para revisar la opción.",
    },
    {
      q: "¿Qué tamaño puede tener una figura?",
      a: "Desde llaveros y miniaturas hasta figuras de escritorio. Las figuras grandes pueden imprimirse en partes y armarse. Dinos el tamaño que buscas y te confirmamos cómo se haría.",
    },
    {
      q: "¿Puedo regalar una figura con nombre o dedicatoria?",
      a: 'Sí, se puede agregar una base con nombre, fecha o texto. Más ideas en <a href="/3d/regalos-personalizados/">regalos personalizados</a>.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Impresión 3D · Figuras",
  title: "Figuras personalizadas impresas en 3D: gamer, anime y regalos",
  lead:
    "Coleccionables de tus sagas favoritas, bustos, figuras articuladas y figuras para regalo. En PLA o resina, listas para exhibir o pintar, desde una sola pieza.",
  image: "/3d/assets/images/prod-3d-4.jpg",
  alt: "Dragón articulado de escritorio y posavasos hexagonales impresos en 3D",
  badges: ["Gamer y anime", "PLA o resina", "Desde 1 pieza"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}?servicio=${encodeURIComponent("Figura o miniatura")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Cotizar en línea</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una figura en 3D?",
        priceKey: "impresion3dDesde",
        factors: [
          "<strong>Tamaño</strong> de la figura.",
          "<strong>Material</strong>: resina para detalle fino, PLA para tamaño y resistencia.",
          "<strong>Detalle</strong> y soportes que requiere el modelo.",
          "<strong>Personalización</strong>: base con nombre, escala o ajustes al modelo.",
          "<strong>Cantidad</strong> de figuras.",
        ],
        note: 'Más en <a href="/3d/ayuda/#cuanto-cuesta-una-impresion-3d">¿Cuánto cuesta una impresión 3D?</a>',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Tipos de figuras que imprimimos</h2>
      ${h.cards(
        [
          { icon: "bi-controller", title: "Coleccionables gamer y anime", text: "Personajes de videojuegos y anime para tu vitrina o escritorio." },
          { icon: "bi-person-square", title: "Bustos", text: "Bustos con rostro detallado, ideales en resina.", href: h.url("impresion-3d/resina/") },
          { icon: "bi-bezier", title: "Figuras articuladas", text: "Dragones y figuras con partes móviles impresas en una pieza." },
          { icon: "bi-gift", title: "Figuras para regalo", text: "Con base, nombre o dedicatoria.", href: h.url("regalos-personalizados/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "Material",
  title: "¿Tu figura en PLA o en resina?",
  inner: h.compare({
    caption: "Comparativa de PLA y resina para figuras impresas en 3D",
    head: ["", "PLA", "Resina"],
    rows: [
      ["Detalle", "Bueno, con líneas de capa visibles de cerca.", "Muy fino: rostros, cabello y texturas."],
      ["Tamaño", "Figuras medianas y grandes.", "Figuras pequeñas, bustos y miniaturas."],
      ["Manipulación", "Aguanta mejor el uso y las piezas móviles.", "Para exhibir; partes delgadas son delicadas."],
      ["Color", "Color del filamento, uno o dos colores.", "Color base, ideal para pintar."],
      ["Te conviene para", "Articulados, figuras grandes, setup gamer.", "Coleccionables de vitrina y miniaturas."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu figura en 4 pasos",
  inner: h.steps([
    { title: "Eliges el personaje", text: "Manda el modelo 3D, el enlace o la referencia y el tamaño que quieres." },
    { title: "Cotización", text: "Te recomendamos PLA o resina y confirmamos precio y color." },
    { title: "Impresión y acabado", text: "Se imprime, se retiran soportes y se revisa el detalle." },
    { title: "Entrega o envío", text: "Bien empacada, en persona en la zona o por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Figuras y coleccionables del taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado con escamas móviles impreso en 3D en acabado mate", caption: "Dragón articulado" },
    { src: "/3d/assets/images/hero-3d-1.jpg", alt: "Busto coleccionable de personaje junto a soporte geométrico bicolor para control", caption: "Busto y soporte gamer" },
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Llaveros personalizados con nombre y lámpara litofanía impresos en 3D", caption: "Llaveros y litofanía" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Para fans, coleccionistas y quien busca un regalo único",
  inner: h.cards(
    [
      { icon: "bi-joystick", title: "Gamers", text: "Figuras de tus juegos y soportes para control a juego.", href: h.url("impresion-3d/") },
      { icon: "bi-stars", title: "Fans del anime", text: "Personajes para completar tu colección." },
      { icon: "bi-palette", title: "Quien pinta figuras", text: "Piezas en resina listas para imprimación y pintura.", href: h.url("impresion-3d/resina/") },
      { icon: "bi-balloon-heart", title: "Cumpleaños y regalos", text: "Una figura con nombre para alguien fan de una saga.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "¿Qué personaje quieres en tu escritorio?",
  text: "Mándanos el modelo o la referencia y te cotizamos en PLA o resina.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
