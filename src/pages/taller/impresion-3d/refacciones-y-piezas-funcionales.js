"use strict";

// Servicio: refacciones y piezas funcionales impresas en 3D (Sitio A).
module.exports = {
  path: "impresion-3d/refacciones-y-piezas-funcionales/",
  title: "Refacciones impresas en 3D en Río Verde y SLP | Mardxc 3D",
  description:
    "Refacciones y piezas funcionales impresas en 3D: clips, soportes, adaptadores y piezas que ya no se consiguen, en PETG o PLA. Río Verde, SLP y envíos a México.",
  image: "/3d/assets/images/workshop-banner.jpg",
  imageAlt: "Estación de trabajo con accesorios funcionales impresos en 3D",
  crumbs: [
    ["Impresión 3D", "impresion-3d/"],
    ["Refacciones y piezas funcionales", "impresion-3d/refacciones-y-piezas-funcionales/"],
  ],
  servicio: "refacciones-3d",
  waMsg: "Hola, necesito una refacción o pieza funcional impresa en 3D. Te mando fotos y medidas de la pieza.",
  service: {
    name: "Refacciones y piezas funcionales impresas en 3D",
    serviceType: "Impresión 3D de refacciones",
    description:
      "Fabricación de refacciones, clips, soportes y adaptadores en impresión 3D a partir de la pieza original, fotos o medidas, en PETG o PLA, desde una pieza.",
    priceKey: "impresion3dDesde",
  },
  faq: [
    {
      q: "Se me rompió una pieza y no la venden, ¿la pueden hacer?",
      a: 'En muchos casos sí. Mándanos fotos de la pieza (o lo que quede de ella) desde varios ángulos con una regla o cinta métrica al lado, y dónde va montada. Si no hay archivo, se modela primero: revisa <a href="/3d/impresion-3d/diseno-y-modelado-3d/">diseño y modelado 3D</a>.',
    },
    {
      q: "¿Qué material usan para piezas de uso diario?",
      a: "Normalmente PETG, porque aguanta mejor los golpes, la flexión y el calor moderado que el PLA. El PLA funciona para piezas que no reciben esfuerzo, como tapas, organizadores o soportes ligeros.",
    },
    {
      q: "¿Qué piezas no conviene imprimir en 3D?",
      a: "Piezas que soportan mucho peso o presión, que están cerca de fuego o motores calientes, o de las que depende la seguridad de una persona (frenos, dirección, arneses). En esos casos recomendamos la refacción original.",
    },
    {
      q: "¿Y si la pieza no queda exacta a la primera?",
      a: "Las piezas que encajan con otras pueden necesitar un ajuste de medidas. Por eso pedimos medidas con la mayor precisión posible y, cuando se puede, la pieza original para comparar.",
    },
    {
      q: "¿Pueden hacer varias piezas iguales?",
      a: "Sí, se fabrican bajo pedido desde una pieza y también por lote; el costo por unidad baja cuando son varias iguales.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Impresión 3D · Piezas funcionales",
  title: "Refacciones y piezas funcionales impresas en 3D en Río Verde",
  lead:
    "Clips, soportes, adaptadores, tapas y piezas de reemplazo que ya no se consiguen. Las fabricamos a partir de la pieza original, fotos con medidas o tu archivo 3D.",
  image: "/3d/assets/images/workshop-banner.jpg",
  alt: "Escritorio con soportes, organizadores y adaptadores impresos en 3D",
  badges: ["PETG y PLA", "Diseño a medida", "Desde 1 pieza"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}?servicio=${encodeURIComponent("Refacción o pieza funcional")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Cotizar en línea</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una refacción impresa?",
        priceKey: "impresion3dDesde",
        factors: [
          "<strong>Modelado</strong>: si hay que diseñar la pieza desde fotos o medidas.",
          "<strong>Material</strong>: PETG para esfuerzo y uso diario, PLA para piezas ligeras.",
          "<strong>Tamaño</strong> y relleno necesario para la resistencia.",
          "<strong>Cantidad</strong> de piezas iguales.",
        ],
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Ejemplos de piezas funcionales</h2>
      ${h.checklist([
        "Clips, ganchos y sujetadores para cables.",
        "Soportes para laptop, controles, audífonos y herramientas.",
        "Adaptadores entre piezas de distintas medidas.",
        "Tapas, perillas y piezas de plástico de muebles y aparatos de casa.",
        "Organizadores modulares para taller, oficina o escritorio.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "materiales",
  alt: true,
  eyebrow: "Material",
  title: "PETG o PLA para tu refacción",
  intro: "Para una pieza que trabaja, el material importa más que el color.",
  inner: h.compare({
    caption: "Material recomendado para refacciones según el uso",
    head: ["Material", "Te conviene si…", "Ejemplos"],
    rows: [
      ["PETG", "La pieza recibe golpes, flexión, humedad o calor moderado.", "Clips, soportes de uso diario, piezas para auto que no están junto al motor"],
      ["PLA", "La pieza es ligera y no estará al sol ni bajo esfuerzo.", "Tapas, organizadores, adaptadores de escritorio"],
      ["Resina", "Solo para piezas pequeñas de exhibición; no para uso funcional.", "Prototipos visuales"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "De la pieza rota a la nueva en 4 pasos",
  inner: h.steps([
    { title: "Fotos y medidas", text: "Mándanos fotos con regla al lado, medidas y dónde va montada la pieza." },
    { title: "Modelado y cotización", text: "Si no hay archivo, se modela; te confirmamos material y precio." },
    { title: "Impresión", text: "Se imprime con la orientación y el relleno que necesita para resistir." },
    { title: "Prueba en su lugar", text: "La instalas; si algo no encaja, revisamos el ajuste de medidas." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Piezas funcionales hechas en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/workshop-banner.jpg", alt: "Adaptadores, clips para cables y bases para laptop en un escritorio de trabajo", caption: "Soportes y organizadores a medida" },
    { src: "/3d/assets/images/hero-3d-2.jpg", alt: "Base para audífonos, vaso para herramientas y charola acanalada impresos en 3D", caption: "Kit modular de escritorio" },
    { src: "/3d/assets/images/hero-3d-1.jpg", alt: "Soporte geométrico en PLA bicolor para control de videojuegos", caption: "Soporte para control" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Para casa, taller, oficina y negocio",
  inner: h.cards(
    [
      { icon: "bi-house", title: "Casa", text: "Tapas, perillas, ganchos y piezas de muebles o aparatos que ya no venden." },
      { icon: "bi-tools", title: "Talleres y oficios", text: "Soportes, organizadores y adaptadores para tus herramientas." },
      { icon: "bi-laptop", title: "Setup y oficina", text: "Bases, clips para cables y soportes a la medida de tu escritorio." },
      { icon: "bi-bezier2", title: "Sin archivo 3D", text: "Diseñamos la pieza a partir de fotos, medidas o la original.", href: h.url("impresion-3d/diseno-y-modelado-3d/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos fotos de la pieza que necesitas",
  text: "Con medidas aproximadas y dónde va montada te decimos si se puede imprimir y en qué material.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
