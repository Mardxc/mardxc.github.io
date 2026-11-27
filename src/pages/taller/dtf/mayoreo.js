"use strict";

// DTF por mayoreo: talleres, revendedores y marcas (Sitio A).
module.exports = {
  path: "dtf/mayoreo/",
  title: "DTF por mayoreo para talleres y marcas en SLP | Mardxc 3D",
  description:
    "DTF por mayoreo para talleres, revendedores y marcas de ropa: metros de transfers o prendas estampadas por lote. Pedidos desde Río Verde con envío a todo México.",
  image: "/3d/assets/images/custom-dtf.jpg",
  imageAlt: "Playera negra y tote bag estampadas con DTF",
  crumbs: [
    ["DTF textil", "dtf/"],
    ["DTF por mayoreo", "dtf/mayoreo/"],
  ],
  servicio: "dtf-mayoreo",
  waMsg: "Hola, quiero cotizar DTF por mayoreo. Te cuento cuántos metros o prendas necesito y cada cuándo.",
  service: {
    name: "DTF por mayoreo",
    serviceType: "Impresión DTF por mayoreo",
    description:
      "Metros de DTF y prendas estampadas por lote para talleres de estampado, revendedores y marcas de ropa.",
    priceKey: "dtfMetro",
  },
  faq: [
    {
      q: "¿Cuál es el pedido mínimo para precio de mayoreo?",
      a: "El mínimo y la escala de precios se confirman al cotizar según metros o piezas y la frecuencia de tus pedidos. Escríbenos con tu volumen aproximado.",
    },
    {
      q: "¿Puedo pedir solo los transfers y aplicarlos en mi taller?",
      a: 'Sí, esa es la idea del <a href="/3d/dtf/por-metro/">DTF por metro</a>: recibes el film impreso con tus diseños y lo planchas tú.',
    },
    {
      q: "¿Puedo mezclar varios diseños en el mismo metro?",
      a: "Sí. Puedes acomodar diseños de distintos clientes o tallas en el mismo metro; lo que se cobra es el largo de rollo que ocupan.",
    },
    {
      q: "¿Hacen envíos de mayoreo fuera de San Luis Potosí?",
      a: "Sí, enviamos por paquetería a todo México. En Río Verde y Ciudad Fernández también puedes recoger tu pedido en persona.",
    },
  ],
  body: (h) => {
    const m = h.config.minimos;
    const minimoTxt =
      m.dtfMayoreoMetros != null
        ? `Mayoreo desde ${m.dtfMayoreoMetros} metros.`
        : `El mínimo de mayoreo se confirma al cotizar.${h.pending("mínimo de mayoreo DTF (minimos.dtfMayoreoMetros)")}`;
    return `
${h.pending("confirmar que se ofrece DTF por mayoreo a talleres y revendedores")}
${h.hero({
  eyebrow: "Mayoreo",
  title: "DTF por mayoreo para talleres, revendedores y marcas",
  lead: `Metros de transfers DTF o prendas estampadas por lote para tu negocio. ${minimoTxt}`,
  image: "/3d/assets/images/custom-dtf.jpg",
  alt: "Playera negra y tote bag estampadas con DTF a todo color",
  badges: ["Metros o prendas por lote", "Tela clara u oscura", "Envíos a todo México"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "Precio de mayoreo",
        priceKey: "dtfMetro",
        factors: [
          "<strong>Volumen</strong>: metros o piezas por pedido.",
          "<strong>Frecuencia</strong>: pedidos recurrentes.",
          "<strong>Tipo de pedido</strong>: solo transfers o prenda estampada.",
          "<strong>Preparación de archivos</strong>: si ya vienen acomodados o hay que armarlos.",
        ],
        note: "El precio que aparece es el del metro individual; el de mayoreo se cotiza con tu volumen.",
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué incluye</h2>
      ${h.checklist([
        "Revisión de tus archivos antes de imprimir (resolución y fondos).",
        "Acomodo de varios diseños en el mismo metro para aprovechar el rollo.",
        "Opción de recibir solo transfers o la prenda ya estampada.",
        "Entrega en persona en Río Verde y Ciudad Fernández o envío por paquetería.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "Opciones",
  title: "Transfers por metro o prendas estampadas por lote",
  inner: h.compare({
    caption: "Opciones de pedido de DTF por mayoreo",
    head: ["Opción", "Te conviene si…", "Recibes"],
    rows: [
      [`<a href="${h.url("dtf/por-metro/")}">Transfers por metro</a>`, "Tienes plancha y personal para aplicar.", "Film DTF impreso listo para planchar"],
      [`<a href="${h.url("playeras-personalizadas/")}">Prendas por lote</a>`, "Quieres recibir el producto terminado.", "Playeras, sudaderas o tote bags estampadas"],
      [`<a href="${h.url("uniformes/")}">Uniformes</a>`, "Es para personal, escuela o equipo con tallas distintas.", "Prendas con logo, nombre o número"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Pedido de mayoreo en 4 pasos",
  inner: h.steps([
    { title: "Nos cuentas tu volumen", text: "Metros o piezas aproximadas, tipo de prenda y cada cuándo pides." },
    { title: "Cotización", text: "Te confirmamos precio, mínimo y tiempo para tu volumen." },
    { title: "Archivos y producción", text: "Revisamos tus diseños, los acomodamos e imprimimos." },
    { title: "Entrega o envío", text: "Recoges en la zona o te enviamos por paquetería." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Estampado DTF del taller",
  inner: h.gallery([
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", caption: "Playera y tote bag en DTF" },
  ]),
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Negocios que estampan o venden ropa",
  inner: h.cards(
    [
      { icon: "bi-scissors", title: "Talleres de estampado", text: "Ofrece DTF a tus clientes sin comprar impresora." },
      { icon: "bi-bag-check", title: "Revendedores", text: "Diseños propios o de tus clientes en el mismo metro." },
      { icon: "bi-tag", title: "Marcas de ropa", text: "Producción por lote de tus colecciones." },
    ],
    { cols: 3 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Cotiza tu volumen",
  text: "Dinos cuántos metros o piezas necesitas y cada cuándo.",
})}
`;
  },
};
