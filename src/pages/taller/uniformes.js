"use strict";

// Uniformes personalizados: empresas, escuelas y equipos deportivos (Sitio A).
module.exports = {
  path: "uniformes/",
  title: "Uniformes personalizados en Río Verde y SLP | Mardxc 3D",
  description:
    "Uniformes para empresas, escuelas y equipos deportivos con logo bordado, DTF o sublimación, con nombre y número por persona. Río Verde, Ciudad Fernández y SLP.",
  image: "/3d/assets/images/custom-bordado.jpg",
  imageAlt: "Playera tipo polo y gorra con logo bordado para uniforme",
  crumbs: [["Uniformes", "uniformes/"]],
  servicio: "uniformes",
  waMsg: "Hola, quiero cotizar uniformes. Te mando el logo, la lista de tallas y la cantidad.",
  service: {
    name: "Uniformes personalizados",
    serviceType: "Personalización de uniformes",
    description:
      "Uniformes para empresas, escuelas y equipos deportivos con logo bordado, estampado DTF o sublimación, con nombre y número por persona.",
    priceKey: "playeraDesde",
  },
  faq: [
    {
      q: "¿Qué técnica conviene para uniformes?",
      a: "Para polos y gorras de empresa, bordado: es formal y aguanta el uso diario. Para playeras de equipo con nombre y número a color, DTF. Para prendas de poliéster blanco o claro con el diseño integrado a la tela, sublimación.",
    },
    {
      q: "¿Cómo organizo las tallas de todo el grupo?",
      a: 'Arma una lista con nombre, talla y, si aplica, número de cada persona. Pide que comparen con una prenda que ya les quede bien. Guía completa: <a href="/3d/ayuda/#uniformes-sin-equivocarte-de-tallas">cómo pedir uniformes sin equivocarte de tallas</a>.',
    },
    {
      q: "¿Pueden poner un nombre o número distinto en cada prenda?",
      a: "Sí. Con DTF cada prenda puede llevar su propio nombre y número; mándanos la lista completa junto con las tallas.",
    },
    {
      q: "¿Cuál es el pedido mínimo de uniformes?",
      a: "Trabajamos desde 1 pieza o por lote; con más piezas baja el costo por prenda. Te confirmamos precio según la cantidad al cotizar.",
    },
    {
      q: "¿Atienden escuelas y equipos fuera de Río Verde?",
      a: "Sí. Entregamos en persona en Río Verde y Ciudad Fernández, coordinamos entregas en San Luis Potosí capital y enviamos por paquetería a todo México.",
    },
  ],
  body: (h) => {
    const m = h.config.minimos;
    const minimo =
      m.uniformesPiezas != null
        ? `Precio por volumen desde ${m.uniformesPiezas} piezas.`
        : `Con más piezas baja el costo por prenda.${h.pending("mínimo de piezas para precio de uniformes (minimos.uniformesPiezas)")}`;
    return `
${h.hero({
  eyebrow: "Empresas · Escuelas · Equipos",
  title: "Uniformes personalizados en Río Verde y San Luis Potosí",
  lead:
    "Polos y gorras con logo bordado, playeras de equipo con nombre y número, y prendas de generación. Te ayudamos a elegir la técnica y a organizar las tallas.",
  image: "/3d/assets/images/custom-bordado.jpg",
  alt: "Playera tipo polo y gorra negra con logo bordado para uniforme",
  badges: ["Logo bordado o estampado", "Nombre y número por persona", "Entrega local y envíos"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuestan los uniformes?",
        priceKey: "playeraDesde",
        factors: [
          "<strong>Técnica</strong>: bordado, DTF o sublimación.",
          "<strong>Prenda</strong>: playera, polo, sudadera o gorra.",
          "<strong>Personalización por persona</strong>: nombre, número o área.",
          "<strong>Cantidad</strong> total del pedido.",
        ],
        note: minimo,
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Uniformes que hacemos</h2>
      ${h.cards(
        [
          { icon: "bi-briefcase", title: "Empresas y negocios", text: "Polos y gorras con logo bordado para tu personal.", href: h.url("bordado/") },
          { icon: "bi-mortarboard", title: "Escuelas y generaciones", text: "Playeras y sudaderas de generación con nombres.", href: h.url("playeras-personalizadas/") },
          { icon: "bi-trophy", title: "Equipos deportivos", text: "Playeras con escudo, nombre y número por jugador.", href: h.url("dtf/") },
          { icon: "bi-calendar-event", title: "Eventos", text: "Playeras para staff, carreras o convenciones.", href: h.url("dtf/") },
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
  title: "¿Bordado, DTF o sublimación para tus uniformes?",
  inner: h.compare({
    caption: "Técnica recomendada según el tipo de uniforme",
    head: ["Uso", "Técnica recomendada", "Por qué"],
    rows: [
      ["Personal de empresa", `<a href="${h.url("bordado/")}">Bordado</a>`, "Acabado formal con relieve que aguanta el uso y lavado diario."],
      ["Equipo deportivo con nombre y número", `<a href="${h.url("dtf/")}">DTF</a>`, "Cada prenda lleva su propio nombre y número a todo color."],
      ["Prendas de poliéster blanco o claro", `<a href="${h.url("sublimacion/")}">Sublimación</a>`, "El diseño queda integrado a la tela, sin relieve."],
      ["Generación escolar", `<a href="${h.url("playeras-personalizadas/")}">DTF o bordado</a>`, "Lista de nombres en la espalda y escudo al frente."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Pedido de uniformes en 4 pasos",
  inner: h.steps([
    { title: "Logo y lista", text: "Mandas logo, prenda y una lista con nombre, talla y número por persona." },
    { title: "Propuesta y cotización", text: "Técnica, colores, precio y tiempo confirmados antes de producir." },
    { title: "Producción", text: "Bordamos o estampamos y revisamos cada prenda contra la lista." },
    { title: "Entrega o envío", text: "Entregamos por persona o por paquete, en la zona o por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Prendas bordadas y estampadas en el taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra negra y playera tipo polo con bordado personalizado", caption: "Gorra y polo bordados" },
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera en DTF" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Un solo proveedor para todo el uniforme",
  intro: "Bordado, DTF, sublimación e impresión 3D en el mismo taller: playeras, gorras, tazas del evento y llaveros impresos en 3D.",
  inner: h.cards(
    [
      { icon: "bi-shop", title: "Negocios locales", text: "Imagen uniforme para tu personal de mostrador o reparto." },
      { icon: "bi-book", title: "Escuelas", text: "Playeras de generación, de evento o de taller escolar." },
      { icon: "bi-dribbble", title: "Ligas y equipos", text: "Futbol, básquet o carreras: nombre y número por jugador." },
      { icon: "bi-gift", title: "Recuerdos", text: "Tazas, termos y llaveros para el mismo evento.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos el logo y la lista de tallas",
  text: "Te proponemos técnica, precio y tiempo para todo el grupo.",
})}
`;
  },
};
