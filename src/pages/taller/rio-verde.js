"use strict";

// Página local principal: Río Verde (base del taller).
module.exports = {
  path: "rio-verde/",
  title: "Impresión 3D y playeras personalizadas en Río Verde | Mardxc",
  description:
    "Taller en Río Verde, S.L.P.: impresión 3D, playeras DTF, tazas sublimadas y gorras bordadas desde 1 pieza, con entrega en persona. Pide tu cotización hoy.",
  image: "/3d/assets/images/workshop-banner.jpg",
  imageAlt: "Taller de impresión 3D y personalizados en Río Verde",
  crumbs: [["Río Verde", "rio-verde/"]],
  servicio: "rio-verde",
  waMsg: "Hola, estoy en Río Verde y quiero cotizar un trabajo personalizado.",
  service: {
    name: "Impresión 3D y personalizados en Río Verde",
    serviceType: "Impresión 3D, DTF, sublimación y bordado",
    description: "Impresión 3D y artículos personalizados en DTF, sublimación y bordado con entrega en persona en Río Verde, San Luis Potosí.",
  },
  faq: [
    { q: "¿El taller está en Río Verde?", a: "Sí, Río Verde es la base del taller. Aquí se diseña, imprime, estampa y borda cada pedido." },
    { q: "¿Puedo recoger mi pedido en persona?", a: "Sí. En Río Verde la entrega es en persona; al confirmar tu pedido acordamos el punto y la hora." },
    { q: "¿Puedo revisar el diseño antes de que se produzca?", a: "Sí. Antes de producir confirmamos contigo el diseño, la técnica, los colores y las tallas o medidas." },
    { q: "¿Hacen trabajos para escuelas y equipos de Río Verde?", a: 'Sí: playeras de generación, uniformes deportivos y gorras bordadas. Revisa <a href="/3d/uniformes/">uniformes</a> y <a href="/3d/playeras-personalizadas/">playeras personalizadas</a>.' },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Taller local · Río Verde, S.L.P.",
  title: "Impresión 3D y personalizados en Río Verde",
  lead: "Río Verde es la base del taller: aquí se fabrica cada figura, playera, taza y gorra. Puedes cotizar por mensaje, resolver dudas en persona y recoger tu pedido sin paquetería.",
  image: "/3d/assets/images/workshop-banner.jpg",
  alt: "Estación de trabajo del taller con impresora 3D y accesorios personalizados",
  badges: ["Entrega en persona", "Desde 1 pieza", "3D · DTF · Sublimación · Bordado"],
})}
${h.pending("fotos y trabajos reales de Río Verde")}

${h.section({
  id: "ventajas",
  eyebrow: "Por qué un taller local",
  title: "Ventajas de pedir en Río Verde",
  inner: h.cards(
    [
      { icon: "bi-person-check", title: "Trato directo", text: "Hablas con quien diseña y fabrica tu pedido; los cambios se resuelven sin intermediarios." },
      { icon: "bi-box2", title: "Sin paquetería", text: "Recoges en persona: sin costo de envío ni riesgo de que tu pieza se dañe en el camino." },
      { icon: "bi-palette", title: "Revisar colores y tallas", text: "Para pedidos de playeras o uniformes, resolvemos tallas y colores contigo antes de producir." },
    ],
    { cols: 3 }
  ),
})}

${h.section({
  id: "servicios",
  alt: true,
  eyebrow: "Servicios en Río Verde",
  title: "Lo que puedes pedir en el taller",
  inner: h.cards(
    [
      { icon: "bi-box-seam", title: "Impresión 3D", text: "Figuras, litofanías, llaveros, refacciones y proyectos escolares.", href: h.url("impresion-3d/") },
      { icon: "bi-person-badge", title: "Playeras personalizadas", text: "Para cumpleaños, generaciones, eventos o tu negocio.", href: h.url("playeras-personalizadas/") },
      { icon: "bi-cup-hot", title: "Sublimación", text: "Tazas, termos y mousepads para regalo o para tu marca.", href: h.url("sublimacion/") },
      { icon: "bi-patch-check", title: "Bordado", text: "Gorras y polos con el logo de tu negocio o equipo.", href: h.url("bordado/") },
      { icon: "bi-people", title: "Uniformes", text: "Equipos deportivos, escuelas y empresas de la región.", href: h.url("uniformes/") },
      { icon: "bi-gift", title: "Regalos personalizados", text: "Cumpleaños, XV años, graduaciones y fechas especiales.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 3 }
  ),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo pedir",
  title: "Pedir en Río Verde, paso a paso",
  inner: h.steps([
    { title: "Escríbenos", text: "Manda tu idea, foto, logo o archivo 3D por mensaje o formulario." },
    { title: "Cotización", text: "Te confirmamos técnica, precio y fecha de entrega." },
    { title: "Producción", text: "Fabricamos en el taller y revisamos el acabado." },
    { title: "Entrega en persona", text: "Acordamos punto y hora en Río Verde para que recojas tu pedido." },
  ]),
})}

${h.faq()}

${h.section({
  inner: h.related([
    { href: h.url("ciudad-fernandez/"), label: "Entregas en Ciudad Fernández" },
    { href: h.url("san-luis-potosi/"), label: "Pedidos desde San Luis Potosí" },
    { href: h.url("trabajos/"), label: "Ver trabajos" },
    { href: h.url("impresion-3d/cotizar/"), label: "Cotizador 3D" },
  ], "Más del taller"),
})}
${h.ctaBand({ title: "¿Estás en Río Verde? Cotiza hoy", text: "Te respondemos con precio y fecha de entrega en persona." })}
`,
};
