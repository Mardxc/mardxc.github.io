"use strict";

// Servicio: impresión 3D en resina (Sitio A).
module.exports = {
  path: "impresion-3d/resina/",
  title: "Impresión 3D en resina en Río Verde y SLP | Mardxc 3D",
  description:
    "Impresión 3D en resina para miniaturas, bustos y figuras con detalle fino y superficie lisa, listas para exhibir o pintar. Río Verde, SLP y envíos a México.",
  image: "/3d/assets/images/hero-3d-1.jpg",
  imageAlt: "Busto coleccionable con detalle fino impreso en 3D",
  crumbs: [
    ["Impresión 3D", "impresion-3d/"],
    ["Resina", "impresion-3d/resina/"],
  ],
  servicio: "impresion-3d-resina",
  waMsg: "Hola, quiero cotizar una impresión en resina (miniatura, busto o figura). Te mando el archivo o la referencia.",
  service: {
    name: "Impresión 3D en resina",
    serviceType: "Impresión 3D en resina",
    description:
      "Impresión 3D en resina para miniaturas, bustos y figuras pequeñas con detalle fino, bajo pedido desde una pieza en Río Verde, San Luis Potosí, con envíos a todo México.",
    priceKey: "resinaDesde",
  },
  faq: [
    {
      q: "¿Cuándo conviene imprimir en resina y no en PLA?",
      a: 'Cuando la pieza es pequeña y lo importante es el detalle: rostros, texturas, cabello, armaduras o miniaturas de juego. Para piezas grandes, de uso diario o que recibirán golpes conviene PLA o PETG. Comparativa completa en <a href="/3d/ayuda/#fdm-o-resina">FDM o resina</a>.',
    },
    {
      q: "¿Las piezas en resina se entregan pintadas?",
      a: "Se entregan listas para exhibir o pintar: sin soportes y revisadas. Si buscas una pieza pintada, menciónalo al cotizar para revisar la opción.",
    },
    {
      q: "¿La resina es frágil?",
      a: "Tiene mucho detalle pero es más rígida que el PLA o el PETG, así que partes muy delgadas (espadas, antenas, dedos) pueden romperse con un golpe o una caída. Por eso no la recomendamos para piezas funcionales.",
    },
    {
      q: "¿Puedo mandar un modelo que descargué de internet?",
      a: "Sí, en STL, OBJ o 3MF o con el enlace de la página donde lo descargaste. Revisamos que el modelo esté preparado para imprimirse en resina antes de cotizar.",
    },
    {
      q: "¿Qué tamaño máximo puede tener una pieza en resina?",
      a: "Depende del modelo y de cómo se oriente. Las piezas grandes pueden dividirse en partes para armarse después; mándanos el archivo con el tamaño que buscas y te decimos la mejor opción.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Impresión 3D · Resina",
  title: "Impresión 3D en resina: miniaturas y figuras con detalle fino",
  lead:
    "Para bustos, miniaturas de juego y figuras pequeñas donde cada rasgo cuenta. Superficie lisa, listas para exhibir o pintar, desde una sola pieza.",
  image: "/3d/assets/images/hero-3d-1.jpg",
  alt: "Busto coleccionable con detalle fino junto a un soporte para control impreso en 3D",
  badges: ["Detalle fino", "Desde 1 pieza", "Lista para pintar"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}?servicio=${encodeURIComponent("Figura o miniatura")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Subir mi archivo</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta imprimir en resina?",
        priceKey: "resinaDesde",
        factors: [
          "<strong>Volumen</strong> de la pieza: una figura sólida usa más resina que una hueca.",
          "<strong>Altura</strong> de la pieza, que define el tiempo de impresión.",
          "<strong>Soportes</strong> y limpieza que necesita el modelo.",
          "<strong>Cantidad</strong>: varias miniaturas pueden imprimirse en la misma tanda.",
        ],
        note: 'Ver también <a href="/3d/ayuda/#cuanto-cuesta-una-impresion-3d">¿Cuánto cuesta una impresión 3D?</a>',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué imprimimos en resina</h2>
      ${h.checklist([
        "Bustos y figuras de personajes gamer y anime.",
        "Miniaturas para juegos de mesa y rol.",
        "Piezas pequeñas de exhibición con texturas finas.",
        "Partes detalladas que se combinan con piezas grandes en PLA.",
      ])}
      <p class="${h.t.muted} small mt-3 mb-0">¿Tu pieza es grande o de uso diario? Revisa <a href="${h.url("impresion-3d/")}">impresión 3D en PLA y PETG</a>.</p>
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "Resina o filamento",
  title: "¿Resina o PLA? Elige por el tamaño y el uso",
  inner: h.compare({
    caption: "Comparativa entre impresión en resina y en filamento PLA",
    head: ["", "Resina", "PLA (filamento)"],
    rows: [
      ["Detalle", "Muy fino: rostros, texturas y letras pequeñas.", "Bueno; se notan las capas en piezas pequeñas."],
      ["Superficie", "Lisa, casi sin capas visibles.", "Con líneas de capa; se puede lijar."],
      ["Tamaño ideal", "Piezas pequeñas y medianas.", "Piezas medianas y grandes."],
      ["Resistencia a golpes", "Rígida; partes delgadas pueden romperse.", "Mejor para manipular y uso ligero."],
      ["Te conviene para", "Miniaturas, bustos, figuras de vitrina.", "Figuras grandes, soportes, decoración."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu pieza en resina en 4 pasos",
  inner: h.steps([
    { title: "Mandas el modelo", text: "Archivo STL, OBJ o 3MF, o el enlace de donde lo descargaste." },
    { title: "Revisión y cotización", text: "Confirmamos tamaño, orientación, soportes y precio." },
    { title: "Impresión y limpieza", text: "Imprimimos, lavamos, curamos y retiramos los soportes." },
    { title: "Entrega o envío", text: "Empacada para que llegue completa, en persona o por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Figuras y piezas de detalle del taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/hero-3d-1.jpg", alt: "Busto de colección con rasgos detallados y soporte geométrico para control", caption: "Busto coleccionable" },
    { src: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado de escritorio impreso en 3D con acabado mate", caption: "Figura articulada" },
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Litofanía iluminada y llaveros con nombre impresos en 3D", caption: "Litofanía y llaveros" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Resina para coleccionistas, jugadores y regalos",
  inner: h.cards(
    [
      { icon: "bi-controller", title: "Coleccionistas gamer y anime", text: "Bustos y figuras de tus personajes para la vitrina o el escritorio.", href: h.url("impresion-3d/figuras-personalizadas/") },
      { icon: "bi-dice-5", title: "Juegos de mesa y rol", text: "Miniaturas para tus partidas, listas para pintar." },
      { icon: "bi-palette", title: "Quien pinta sus figuras", text: "Superficie lisa que necesita poco lijado antes de pintar." },
      { icon: "bi-gift", title: "Regalos", text: "Una figura única para alguien fan de una saga.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tu modelo para imprimir en resina",
  text: "Te confirmamos si conviene resina o PLA, el precio y la entrega.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
