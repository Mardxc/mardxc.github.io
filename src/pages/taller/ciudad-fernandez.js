"use strict";

// Página local: Ciudad Fernández (municipio vecino, entrega coordinada).
module.exports = {
  path: "ciudad-fernandez/",
  title: "Playeras personalizadas e impresión 3D en Ciudad Fernández",
  description:
    "Pedidos personalizados para Ciudad Fernández, S.L.P.: playeras, uniformes, tazas, gorras bordadas e impresión 3D con entrega directa coordinada. Cotiza.",
  image: "/3d/assets/images/custom-dtf.jpg",
  imageAlt: "Playera y tote bag personalizadas con DTF",
  crumbs: [["Ciudad Fernández", "ciudad-fernandez/"]],
  servicio: "ciudad-fernandez",
  waMsg: "Hola, estoy en Ciudad Fernández y quiero cotizar un pedido personalizado.",
  service: {
    name: "Personalizados e impresión 3D en Ciudad Fernández",
    serviceType: "Playeras personalizadas, sublimación, bordado e impresión 3D",
    description: "Playeras, uniformes, sublimación, bordado e impresión 3D con entrega directa coordinada en Ciudad Fernández, San Luis Potosí.",
  },
  faq: [
    { q: "¿Entregan en Ciudad Fernández?", a: "Sí. Al confirmar el pedido acordamos contigo un punto de entrega en Ciudad Fernández." },
    { q: "¿Tengo que ir al taller para cotizar?", a: "No. Mandas tu diseño, foto o archivo por mensaje o formulario y te cotizamos a distancia; solo nos vemos para entregar." },
    { q: "¿Pueden hacer las playeras de un evento o de una generación?", a: 'Sí, desde una pieza o por lote. Revisa <a href="/3d/playeras-personalizadas/">playeras personalizadas</a> y la guía para <a href="/3d/ayuda/#uniformes-sin-equivocarte-de-tallas">pedir tallas sin equivocarte</a>.' },
    { q: "¿Qué pasa si no tengo el diseño listo?", a: "Cuéntanos la idea (texto, colores, una imagen de referencia) y te ayudamos a prepararlo antes de producir." },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Ciudad Fernández, S.L.P.",
  title: "Personalizados e impresión 3D con entrega en Ciudad Fernández",
  lead: "Ciudad Fernández está junto a Río Verde, donde está el taller. Cotizas por mensaje y recibes tu pedido en un punto que acordamos, sin depender de paquetería.",
  image: "/3d/assets/images/custom-dtf.jpg",
  alt: "Playera negra y tote bag con estampado DTF a todo color",
  badges: ["Entrega directa coordinada", "Cotización a distancia", "Desde 1 pieza"],
})}
${h.pending("fotos y trabajos reales de Ciudad Fernández")}

${h.section({
  id: "pedidos",
  eyebrow: "Lo más pedido",
  title: "Pedidos para eventos, equipos y regalos",
  intro: "Para fiestas, generaciones, equipos y negocios de Ciudad Fernández combinamos varias técnicas en un solo pedido.",
  inner: h.cards(
    [
      { icon: "bi-balloon", title: "Eventos y fiestas", text: "Playeras de cumpleaños, XV años y reuniones familiares.", href: h.url("regalos-personalizados/") },
      { icon: "bi-trophy", title: "Equipos deportivos", text: "Uniformes sublimados o con DTF, con nombre y número.", href: h.url("uniformes/") },
      { icon: "bi-briefcase", title: "Negocios", text: "Gorras y polos bordados con tu logo, tazas para clientes.", href: h.url("bordado/") },
      { icon: "bi-box-seam", title: "Piezas 3D", text: "Figuras, llaveros, litofanías y refacciones bajo pedido.", href: h.url("impresion-3d/") },
    ],
    { cols: 4 }
  ),
})}

${h.section({
  id: "como-funciona",
  alt: true,
  eyebrow: "Cómo funciona",
  title: "Cotizas a distancia, recibes cerca de ti",
  inner: h.steps([
    { title: "Manda tu idea", text: "Por mensaje o formulario: diseño, foto, logo, tallas y cantidad." },
    { title: "Confirma la cotización", text: "Precio, técnica y fecha por escrito antes de producir." },
    { title: "Producción en el taller", text: "Se fabrica en Río Verde y se revisa el acabado." },
    { title: "Entrega coordinada", text: "Acordamos punto y hora de entrega en Ciudad Fernández." },
  ]),
})}

${h.section({
  id: "tecnica",
  eyebrow: "Técnica",
  title: "¿Qué técnica elegir para tu pedido?",
  inner: h.compare({
    caption: "Técnica recomendada según el artículo",
    head: ["Artículo", "Técnica recomendada", "Más información"],
    rows: [
      ["Playera de algodón con diseño a color", "DTF", `<a href="${h.url("dtf/")}">DTF textil</a>`],
      ["Playera deportiva de poliéster blanco", "Sublimación", `<a href="${h.url("sublimacion/")}">Sublimación</a>`],
      ["Gorra o polo con logo", "Bordado", `<a href="${h.url("bordado/")}">Bordado</a>`],
      ["Figura, llavero o refacción", "Impresión 3D", `<a href="${h.url("impresion-3d/")}">Impresión 3D</a>`],
    ],
  }),
})}

${h.faq()}
${h.section({
  inner: h.related([
    { href: h.url("rio-verde/"), label: "Taller en Río Verde" },
    { href: h.url("san-luis-potosi/"), label: "San Luis Potosí capital" },
    { href: h.url("contacto/"), label: "Contacto" },
  ], "Zonas cercanas"),
})}
${h.ctaBand({ title: "Cotiza tu pedido para Ciudad Fernández", text: "Te respondemos con precio, técnica y punto de entrega." })}
`,
};
