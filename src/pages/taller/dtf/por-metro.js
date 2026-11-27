"use strict";

// DTF por metro + calculadora "arma tu metro" (Sitio A).
module.exports = {
  path: "dtf/por-metro/",
  title: "DTF por metro en Río Verde y San Luis Potosí | Mardxc 3D",
  description:
    "Transfers DTF por metro lineal para planchar en playeras, sudaderas y totes. Calcula cuántos diseños caben en un metro y cotiza; envíos desde Río Verde a México.",
  image: "/3d/assets/images/custom-dtf.jpg",
  imageAlt: "Playera negra y tote bag estampadas con transfer DTF",
  crumbs: [
    ["DTF textil", "dtf/"],
    ["DTF por metro", "dtf/por-metro/"],
  ],
  servicio: "dtf-por-metro",
  waMsg: "Hola, quiero cotizar DTF por metro. Te mando mi archivo con los diseños acomodados.",
  scripts: ["/3d/assets/js/dtf-calculadora.min.js"],
  service: {
    name: "Impresión DTF por metro",
    serviceType: "Impresión DTF por metro lineal",
    description:
      "Impresión de transfers DTF por metro lineal para aplicar con plancha en prendas de algodón o poliéster, claras u oscuras.",
    priceKey: "dtfMetro",
  },
  product: {
    name: "Metro lineal de DTF textil",
    description: "Metro lineal de film DTF impreso a todo color con tus diseños, listo para planchar en prendas.",
    priceKey: "dtfMetro",
  },
  faq: [
    {
      q: "¿Qué es el DTF por metro?",
      a: "Es el film DTF impreso con tus diseños acomodados uno junto a otro a lo largo del rollo. Se cobra por metro lineal sin importar cuántos diseños caben, así que conviene llenar el metro lo mejor posible.",
    },
    {
      q: "¿Cuántos diseños caben en un metro de DTF?",
      a: 'Depende del tamaño de cada diseño y de la separación entre ellos. Usa la calculadora de esta página o lee <a href="/3d/ayuda/#cuantos-disenos-caben-en-un-metro-de-dtf">cuántos diseños caben en un metro</a>.',
    },
    {
      q: "¿Cuánto cuesta el metro de DTF?",
      a: 'El precio por metro está en la tabla de esta página; si aparece "te cotizamos el metro", escríbenos con tu archivo. Más detalle en <a href="/3d/ayuda/#cuanto-cuesta-el-metro-de-dtf">¿cuánto cuesta el metro de DTF?</a>',
    },
    {
      q: "¿En qué formato mando mis diseños?",
      a: 'PNG con fondo transparente, al tamaño real de impresión y con buena resolución. Si no sabes acomodarlos en el metro, mándalos sueltos con las medidas y los acomodamos. Ver <a href="/3d/ayuda/#como-mandar-tu-diseno">cómo mandar tu diseño</a>.',
    },
    {
      q: "¿Cómo se aplica el transfer DTF?",
      a: "Con plancha térmica: se coloca el film sobre la prenda, se prensa con calor y presión y se retira la película. Al entregar te confirmamos temperatura, tiempo y tipo de despegue para ese film.",
    },
  ],
  body: (h) => {
    const d = h.config.dtf;
    const precio = h.priceValue("dtfMetro");
    return `
${h.pending("confirmar que se venden transfers DTF por metro (sin aplicar) a clientes y talleres")}
${h.hero({
  eyebrow: "DTF por metro",
  title: "DTF por metro: arma tu metro y cotiza tus transfers",
  lead: `Imprimimos tus diseños en film DTF de ${d.anchoCm} cm de ancho, listos para planchar en playeras, sudaderas y tote bags. Calcula cuántos caben antes de mandar tu archivo.`,
  image: "/3d/assets/images/custom-dtf.jpg",
  alt: "Playera negra y tote bag estampadas con transfer DTF a todo color",
  badges: [`Ancho de ${d.anchoCm} cm`, "Tela clara u oscura", "Envíos a todo México"],
  ctas: `${h.wa({ where: "hero" })}<a href="#calculadora" class="btn btn-outline-dark">Calcular mi metro</a>`,
})}

${h.section({
  id: "precio",
  eyebrow: "Precio",
  title: "Precio del metro de DTF",
  inner: `<div class="row g-4">
    <div class="col-lg-6">
      ${h.compare({
        caption: `Precio por metro lineal de DTF (${d.anchoCm} cm de ancho)`,
        head: ["Concepto", "Precio"],
        rows: [["Metro lineal de DTF", h.price("dtfMetro", { prefix: "", fallback: "Te cotizamos el metro" })]],
      })}
    </div>
    <div class="col-lg-6">
      ${h.priceBox({
        title: "De qué depende el total",
        factors: [
          "<strong>Metros</strong>: cuánto largo de rollo ocupan tus diseños.",
          "<strong>Acomodo</strong>: diseños bien acomodados aprovechan mejor el metro.",
          "<strong>Revisión del archivo</strong>: si hay que limpiar fondos o ajustar tamaños.",
        ],
      })}
    </div>
  </div>`,
})}

${h.section({
  id: "calculadora",
  alt: true,
  eyebrow: "Arma tu metro",
  title: "¿Cuántos diseños caben en un metro de DTF?",
  intro: `Escribe el tamaño de tu diseño y cuántos necesitas. Calculamos sobre un metro de ${d.anchoCm} × ${d.largoMetroCm} cm con ${d.separacionCm} cm de separación, probando el diseño derecho y girado.`,
  inner: `<form id="dtfCalc" class="dtf-calc" data-ancho="${d.anchoCm}" data-largo="${d.largoMetroCm}" data-sep="${d.separacionCm}"${precio != null ? ` data-precio="${precio}"` : ""} novalidate>
    <div class="row g-3 mb-4">
      <div class="col-md-4">
        <label for="dtf-ancho" class="form-label small fw-medium">Ancho del diseño (cm)</label>
        <input id="dtf-ancho" type="number" inputmode="decimal" min="1" step="0.5" value="25" class="form-control bg-white" />
      </div>
      <div class="col-md-4">
        <label for="dtf-alto" class="form-label small fw-medium">Alto del diseño (cm)</label>
        <input id="dtf-alto" type="number" inputmode="decimal" min="1" step="0.5" value="30" class="form-control bg-white" />
      </div>
      <div class="col-md-4">
        <label for="dtf-cantidad" class="form-label small fw-medium">¿Cuántos necesitas?</label>
        <input id="dtf-cantidad" type="number" inputmode="numeric" min="1" step="1" value="10" class="form-control bg-white" />
      </div>
    </div>
    <div class="row g-3" aria-live="polite">
      <div class="col-md-4"><div class="calc-result"><span class="small text-muted">Diseños por metro</span><output id="dtf-por-metro" for="dtf-ancho dtf-alto">—</output></div></div>
      <div class="col-md-4"><div class="calc-result"><span class="small text-muted">Metros necesarios</span><output id="dtf-metros" for="dtf-ancho dtf-alto dtf-cantidad">—</output></div></div>
      <div class="col-md-4"><div class="calc-result"><span class="small text-muted">Estimado</span>${
        precio != null
          ? `<output id="dtf-estimado" for="dtf-ancho dtf-alto dtf-cantidad">—</output>`
          : `<span class="d-block fw-semibold fs-5">Te cotizamos el metro</span>`
      }</div></div>
    </div>
    <p id="dtf-nota" class="small text-muted mt-3 mb-0" aria-live="polite"></p>
  </form>
  <div class="mt-4">${h.wa({ where: "calculadora", label: h.hasWa() ? "Mandar mi archivo por WhatsApp" : "Cotizar con este cálculo" })}</div>`,
})}

${h.section({
  id: "comparativa",
  eyebrow: "¿Metro o prenda terminada?",
  title: "DTF por metro o prenda ya estampada",
  inner: h.compare({
    caption: "Cuándo pedir transfers por metro y cuándo la prenda terminada",
    head: ["Opción", "Te conviene si…"],
    rows: [
      ["DTF por metro", "Tienes plancha térmica y vas a aplicar los transfers tú mismo en tu taller o negocio."],
      [`<a href="${h.url("playeras-personalizadas/")}">Prenda estampada</a>`, "Quieres recibir la playera, sudadera o tote bag lista para usar o regalar."],
      [`<a href="${h.url("dtf/mayoreo/")}">Mayoreo</a>`, "Haces pedidos frecuentes o de varios metros para revender."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  alt: true,
  eyebrow: "Cómo funciona",
  title: "Pide tu metro de DTF en 4 pasos",
  inner: h.steps([
    { title: "Acomoda o manda tus diseños", text: "PNG con fondo transparente al tamaño real, sueltos o ya acomodados en el metro." },
    { title: "Revisión y cotización", text: "Revisamos resolución y acomodo y te confirmamos metros y precio." },
    { title: "Impresión", text: "Imprimimos el film DTF a todo color con tus diseños." },
    { title: "Entrega o envío", text: "Recoges en Río Verde o Ciudad Fernández, o te lo enviamos por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  eyebrow: "Trabajos",
  title: "Prendas estampadas con DTF",
  inner: h.gallery([
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera y tote bag en DTF" },
  ]),
})}

${h.section({
  id: "para-quien",
  alt: true,
  eyebrow: "Para quién es",
  title: "Para talleres, emprendedores y proyectos propios",
  inner: h.cards(
    [
      { icon: "bi-scissors", title: "Talleres de estampado", text: "Transfers listos para planchar sin invertir en impresora DTF.", href: h.url("dtf/mayoreo/") },
      { icon: "bi-shop", title: "Marcas de ropa", text: "Tus diseños en el metro para estampar tus prendas.", href: h.url("dtf/mayoreo/") },
      { icon: "bi-people", title: "Equipos y eventos", text: "Varios logos, nombres o números en un solo metro.", href: h.url("uniformes/") },
    ],
    { cols: 3 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tus diseños",
  text: "Revisamos el archivo y te confirmamos cuántos metros necesitas.",
})}
`;
  },
};
