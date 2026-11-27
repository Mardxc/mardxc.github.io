"use strict";

// Servicio: diseño y modelado 3D para quien no tiene archivo (Sitio A).
module.exports = {
  path: "impresion-3d/diseno-y-modelado-3d/",
  title: "Diseño y modelado 3D para imprimir en Río Verde | Mardxc 3D",
  description:
    "¿No tienes archivo 3D? Modelamos tu pieza a partir de una foto, un dibujo con medidas o la pieza rota, y la imprimimos en PLA, PETG o resina. Río Verde y SLP.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  imageAlt: "Accesorios de escritorio diseñados a medida e impresos en 3D",
  crumbs: [
    ["Impresión 3D", "impresion-3d/"],
    ["Diseño y modelado 3D", "impresion-3d/diseno-y-modelado-3d/"],
  ],
  servicio: "diseno-modelado-3d",
  waMsg: "Hola, no tengo archivo 3D. Quiero que me diseñen una pieza; te mando fotos, dibujo o medidas.",
  service: {
    name: "Diseño y modelado 3D para impresión",
    serviceType: "Modelado 3D",
    description:
      "Diseño y modelado 3D a medida a partir de fotos, dibujos con medidas o piezas originales, preparado para imprimirse en PLA, PETG o resina.",
    priceKey: "impresion3dDesde",
  },
  faq: [
    {
      q: "¿Qué necesito mandar si no tengo archivo?",
      a: 'Fotos desde varios ángulos con una regla al lado, las medidas que importan (alto, ancho, diámetros de orificios) y para qué se usará la pieza. Un dibujo a mano con cotas también sirve. Guía completa en <a href="/3d/ayuda/#no-tengo-archivo-3d">No tengo archivo 3D</a>.',
    },
    {
      q: "¿Cuánto cuesta el modelado?",
      a: "Depende de la complejidad: una tapa o un soporte con formas simples lleva poco tiempo; una pieza con curvas, encastres o texto lleva más. Se cotiza junto con la impresión para que conozcas el total antes de empezar.",
    },
    {
      q: "¿Pueden copiar una pieza rota?",
      a: 'Sí, a partir de la pieza original o sus restos y medidas tomadas con cinta o vernier. Es el caso más común en <a href="/3d/impresion-3d/refacciones-y-piezas-funcionales/">refacciones y piezas funcionales</a>.',
    },
    {
      q: "¿Puedo pedir cambios al diseño?",
      a: "Sí. Antes de imprimir te mostramos el modelo para que confirmes medidas y forma; así los cambios se hacen sobre el archivo y no sobre una pieza ya impresa.",
    },
    {
      q: "¿Diseñan figuras o personajes a partir de una foto?",
      a: 'Para personajes y figuras normalmente se parte de un modelo existente que se ajusta o personaliza. Cuéntanos tu idea en el <a href="/3d/impresion-3d/cotizar/">cotizador</a> y te decimos qué opción conviene.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Impresión 3D · Diseño a medida",
  title: "Diseño y modelado 3D: de tu foto o idea a una pieza impresa",
  lead:
    "Si no tienes archivo, lo hacemos. Modelamos tu pieza a partir de fotos, un dibujo con medidas o la pieza original, y la imprimimos en el material que necesita.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  alt: "Base para audífonos y organizadores de escritorio diseñados a medida e impresos en 3D",
  badges: ["Sin archivo 3D", "Diseño a medida", "Revisas antes de imprimir"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}?servicio=${encodeURIComponent("Necesito que me diseñen la pieza")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Describir mi idea</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿De qué depende el precio?",
        priceKey: "impresion3dDesde",
        factors: [
          "<strong>Complejidad</strong> de la forma: curvas, encastres, roscas o texto.",
          "<strong>Información</strong> disponible: pieza original, medidas exactas o solo una foto.",
          "<strong>Cambios</strong> que pidas al revisar el modelo.",
          "<strong>Impresión</strong>: tamaño, material y cantidad.",
        ],
        note: "El modelado y la impresión se cotizan juntos para que conozcas el total.",
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué podemos modelar</h2>
      ${h.checklist([
        "Refacciones y piezas de reemplazo a partir de la original.",
        "Soportes, bases y organizadores a la medida de tu espacio.",
        "Adaptadores entre dos piezas de distintas medidas.",
        "Placas y llaveros con tu nombre, texto o logo.",
        "Ajustes a modelos existentes: escala, base, nombre o partes.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "punto-de-partida",
  alt: true,
  eyebrow: "Punto de partida",
  title: "¿Con qué cuentas para empezar?",
  inner: h.compare({
    caption: "Qué mandar según la información que tienes de la pieza",
    head: ["Tienes…", "Qué mandar", "Resultado"],
    rows: [
      ["La pieza original o sus restos", "Fotos con regla, medidas clave y, si es posible, la pieza.", "Copia ajustada a medida, lista para imprimir."],
      ["Un dibujo o boceto", "Dibujo con cotas en centímetros o milímetros.", "Modelo fiel a tus medidas."],
      ["Solo una foto o referencia", "Fotos de referencia y el tamaño final que quieres.", "Propuesta de modelo que revisas antes de imprimir."],
      ["Un modelo que quieres modificar", "El archivo STL, OBJ o 3MF y qué cambiar.", "Modelo ajustado (escala, base, texto o partes)."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Del boceto a la pieza en 4 pasos",
  inner: h.steps([
    { title: "Nos cuentas la idea", text: "Fotos, medidas o dibujo, y para qué se usará la pieza." },
    { title: "Cotización", text: "Modelado más impresión, con material y precio confirmados." },
    { title: "Modelo para revisar", text: "Te mostramos el diseño para aprobar medidas y forma." },
    { title: "Impresión y entrega", text: "Se imprime y se entrega en persona o por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Piezas diseñadas a medida",
  inner: `${h.gallery([
    { src: "/3d/assets/images/hero-3d-2.jpg", alt: "Kit modular de escritorio con base para audífonos y charola acanalada diseñado a medida", caption: "Kit de escritorio a medida" },
    { src: "/3d/assets/images/workshop-banner.jpg", alt: "Clips para cables, adaptadores y base para laptop diseñados para un escritorio real", caption: "Accesorios para setup" },
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Placas y llaveros con nombre modelados e impresos en 3D junto a una litofanía", caption: "Placas y llaveros con nombre" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Para quien tiene la idea pero no el archivo",
  inner: h.cards(
    [
      { icon: "bi-gear", title: "Reparar algo en casa", text: "La pieza rota que ya no se vende, copiada a medida.", href: h.url("impresion-3d/refacciones-y-piezas-funcionales/") },
      { icon: "bi-mortarboard", title: "Estudiantes y proyectos", text: "Prototipos y maquetas a partir de tus bocetos." },
      { icon: "bi-shop", title: "Negocios", text: "Exhibidores, soportes o placas con tu logo." },
      { icon: "bi-gift", title: "Regalos", text: "Llaveros, placas y detalles con nombre o fecha.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Cuéntanos tu idea, aunque no tengas archivo",
  text: "Con fotos y medidas te decimos cómo modelarla, en qué material imprimirla y cuánto cuesta.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
