"use strict";

// Página pilar de impresión 3D (Sitio A). Plantilla de 10 puntos de la estrategia SEO.
module.exports = {
  path: "impresion-3d/",
  title: "Impresión 3D en Río Verde y San Luis Potosí | Mardxc 3D",
  description:
    "Impresión 3D por encargo desde una pieza en Río Verde, Ciudad Fernández y SLP: figuras, refacciones, litofanías y prototipos en PLA, PETG o resina. Cotiza hoy.",
  image: "/3d/assets/images/hero-3d-1.jpg",
  imageAlt: "Soporte para control y busto coleccionable impresos en 3D",
  crumbs: [["Impresión 3D", "impresion-3d/"]],
  servicio: "impresion-3d",
  waMsg: "Hola, quiero cotizar una impresión 3D. Te mando mi archivo o la idea de la pieza.",
  service: {
    name: "Impresión 3D por encargo",
    serviceType: "Impresión 3D",
    description:
      "Impresión 3D por encargo desde una pieza en PLA, PETG y resina: figuras, refacciones, litofanías, accesorios y prototipos. Río Verde, San Luis Potosí y envíos a todo México.",
    priceKey: "impresion3dDesde",
  },
  faq: [
    {
      q: "¿Imprimen una sola pieza?",
      a: "Sí. Cada encargo se fabrica bajo pedido, así que puedes pedir una sola figura, una refacción o un regalo único. Si necesitas varias piezas iguales, también se cotiza por lote.",
    },
    {
      q: "¿Por qué no hay un precio fijo por impresión 3D?",
      a: "Porque cada pieza usa distinta cantidad de material y de horas de máquina. El precio depende del tamaño, el material, el nivel de detalle, el acabado y la cantidad. Mándanos tu archivo o una foto y te damos el precio exacto.",
    },
    {
      q: "No tengo archivo 3D, ¿pueden ayudarme?",
      a: 'Sí. Puedes mandar una foto, un dibujo con medidas o la pieza rota que quieres reemplazar. Revisa el servicio de <a href="/3d/impresion-3d/diseno-y-modelado-3d/">diseño y modelado 3D</a>.',
    },
    {
      q: "¿Qué archivos aceptan?",
      a: "STL, OBJ y 3MF. Si tienes otro formato o solo un enlace de Printables o Thingiverse, mándalo y lo revisamos.",
    },
    {
      q: "¿Qué material me conviene: PLA, PETG o resina?",
      a: "PLA para figuras, decoración y prototipos; PETG cuando la pieza necesita aguantar golpes, calor moderado o uso diario; resina cuando lo importante es el detalle fino, como miniaturas o bustos. La tabla de esta página resume cuándo usar cada uno.",
    },
    {
      q: "¿Hacen envíos fuera de Río Verde?",
      a: 'Sí. Entregamos en persona en Río Verde y Ciudad Fernández, coordinamos entregas en San Luis Potosí capital y enviamos por paquetería a todo México. Revisa la <a href="#zona">zona de entrega</a>.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Taller en Río Verde, S.L.P.",
  title: "Impresión 3D en Río Verde y San Luis Potosí, desde una sola pieza",
  lead:
    "Figuras, refacciones, litofanías, accesorios para tu setup y prototipos impresos bajo pedido. Mándanos tu archivo STL o una foto de la idea y te cotizamos.",
  image: "/3d/assets/images/hero-3d-1.jpg",
  alt: "Soporte geométrico para control y busto coleccionable impresos en 3D en el taller",
  badges: ["Desde 1 pieza", "PLA · PETG · Resina", "Entrega local y envíos"],
  ctas: `${h.wa({ where: "hero" })}<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Subir mi archivo</a>`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una impresión 3D?",
        priceKey: "impresion3dDesde",
        factors: [
          "<strong>Tamaño</strong> de la pieza y cantidad de material.",
          "<strong>Material</strong>: PLA, PETG o resina.",
          "<strong>Detalle</strong>: altura de capa y soportes necesarios.",
          "<strong>Acabado</strong>: tal cual sale, lijado o listo para pintar.",
          "<strong>Cantidad</strong>: varias piezas iguales bajan el costo por unidad.",
        ],
        note: 'Más detalle en <a href="/3d/ayuda/#cuanto-cuesta-una-impresion-3d">¿Cuánto cuesta una impresión 3D?</a>',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué imprimimos</h2>
      ${h.cards(
        [
          { icon: "bi-person-bounding-box", title: "Figuras personalizadas", text: "Coleccionables gamer y anime, bustos y figuras para regalo o para pintar.", href: h.url("impresion-3d/figuras-personalizadas/") },
          { icon: "bi-droplet-half", title: "Impresión en resina", text: "Miniaturas y piezas pequeñas con detalle fino y superficie lisa.", href: h.url("impresion-3d/resina/") },
          { icon: "bi-gear", title: "Refacciones y piezas funcionales", text: "Clips, soportes, adaptadores y piezas de reemplazo a medida.", href: h.url("impresion-3d/refacciones-y-piezas-funcionales/") },
          { icon: "bi-bezier2", title: "Diseño y modelado 3D", text: "Si no tienes archivo, lo modelamos a partir de una foto, un dibujo o la pieza rota.", href: h.url("impresion-3d/diseno-y-modelado-3d/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "materiales",
  alt: true,
  eyebrow: "Materiales",
  title: "PLA, PETG o resina: ¿cuál le conviene a tu pieza?",
  intro: "Elegimos el material por el uso que le vas a dar a la pieza, no por el nombre técnico.",
  inner: h.compare({
    caption: "Comparativa de materiales de impresión 3D según el uso de la pieza",
    head: ["Material", "Te conviene si…", "Ejemplos"],
    rows: [
      ["PLA", "La pieza es decorativa, un prototipo o un regalo, y no estará al sol ni bajo esfuerzo.", "Figuras, litofanías, llaveros, organizadores"],
      ["PETG", "La pieza se usa a diario, recibe golpes o está cerca de calor moderado.", "Soportes, clips, refacciones, piezas para auto"],
      ["Resina", "Importa el detalle fino y la superficie lisa en piezas pequeñas.", "Miniaturas, bustos, joyería de prueba"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "De tu archivo a la pieza en 4 pasos",
  inner: h.steps([
    { title: "Mandas tu archivo o idea", text: "STL, OBJ, 3MF, enlace de Printables o una foto con medidas aproximadas." },
    { title: "Cotización", text: "Te confirmamos material, color, tamaño, precio y tiempo antes de imprimir." },
    { title: "Impresión y acabado", text: "Imprimimos, retiramos soportes y revisamos la pieza." },
    { title: "Entrega o envío", text: "En persona en Río Verde y Ciudad Fernández, o por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Piezas impresas en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/hero-3d-1.jpg", alt: "Soporte geométrico para control y busto coleccionable impresos en PLA", caption: "Soporte para control y busto" },
    { src: "/3d/assets/images/hero-3d-2.jpg", alt: "Kit de escritorio impreso en 3D: base para audífonos, vaso organizador y charola", caption: "Kit modular de escritorio" },
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Lámpara litofanía con fotografía y llaveros personalizados impresos en 3D", caption: "Litofanía y llaveros" },
    { src: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado y posavasos hexagonales impresos en 3D", caption: "Articulados y posavasos" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Impresión 3D para regalos, proyectos y reparaciones",
  inner: h.cards(
    [
      { icon: "bi-gift", title: "Regalos", text: "Litofanías con tu foto, llaveros con nombre y figuras de personajes.", href: h.url("regalos-personalizados/") },
      { icon: "bi-controller", title: "Gamers y coleccionistas", text: "Soportes para control, figuras y accesorios para tu setup.", href: h.url("impresion-3d/figuras-personalizadas/") },
      { icon: "bi-mortarboard", title: "Estudiantes y proyectos escolares", text: "Maquetas, prototipos y piezas para proyectos de clase.", href: h.url("impresion-3d/cotizar/") },
      { icon: "bi-tools", title: "Casa, taller y negocio", text: "Refacciones, adaptadores y piezas que ya no se consiguen.", href: h.url("impresion-3d/refacciones-y-piezas-funcionales/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tu archivo o tu idea",
  text: "Te respondemos con material, precio y tiempo de entrega antes de imprimir.",
  secondary: `<a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-light btn-lg" data-track="cta_cotizar_click" data-cta-location="cta-final">Ir al cotizador</a>`,
})}
`,
};
