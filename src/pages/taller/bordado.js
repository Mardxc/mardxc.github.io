"use strict";

// Bordado computarizado: gorras, polos, parches y uniformes (Sitio A).
module.exports = {
  path: "bordado/",
  title: "Bordado personalizado en Río Verde y SLP | Mardxc 3D",
  description:
    "Bordado computarizado de logos, nombres e iniciales en gorras, polos, parches y uniformes, desde 1 pieza o por lote. Río Verde, Ciudad Fernández y San Luis Potosí.",
  image: "/3d/assets/images/custom-bordado.jpg",
  imageAlt: "Gorra negra y playera tipo polo con bordado personalizado",
  crumbs: [["Bordado", "bordado/"]],
  servicio: "bordado",
  waMsg: "Hola, quiero cotizar bordado. Te mando el logo, la prenda y la cantidad.",
  service: {
    name: "Bordado computarizado personalizado",
    serviceType: "Bordado computarizado",
    description:
      "Bordado computarizado de logos, nombres e iniciales en gorras, polos, parches y uniformes con ponchado a la medida.",
    priceKey: "bordadoDesde",
  },
  faq: [
    {
      q: "¿Qué es el ponchado?",
      a: "Es convertir tu logo en un archivo de puntadas que entiende la máquina de bordar: define tipo de puntada, dirección y densidad. Se hace a la medida de tu diseño y se reutiliza en pedidos posteriores.",
    },
    {
      q: "¿Qué diseños se pueden bordar?",
      a: "Logos, nombres, iniciales y emblemas con colores sólidos. Las fotos, degradados o letras muy pequeñas no se bordan bien; para eso conviene DTF.",
    },
    {
      q: "¿DTF o bordado para el logo de mi negocio?",
      a: 'El bordado se ve más formal y dura muchísimo en uniformes de uso diario; el DTF permite más colores y detalle. Lee <a href="/3d/ayuda/#dtf-o-bordado">DTF o bordado para tu logo</a>.',
    },
    {
      q: "¿Puedo pedir una sola gorra bordada?",
      a: "Sí, trabajamos desde 1 pieza o por lote. El ponchado de tu diseño se prepara una vez y sirve para pedidos posteriores.",
    },
    {
      q: "¿En qué prendas bordan?",
      a: "Gorras, playeras tipo polo, parches y uniformes. Si tienes otra prenda en mente, mándanos una foto y lo revisamos.",
    },
  ],
  body: (h) => {
    const m = h.config.minimos;
    const mayoreo =
      m.bordadoMayoreoPiezas != null
        ? `Precio de mayoreo desde ${m.bordadoMayoreoPiezas} piezas.`
        : `Por lote, el precio por pieza se ajusta a la cantidad.${h.pending("mínimo de mayoreo de bordado (minimos.bordadoMayoreoPiezas)")}`;
    return `
${h.hero({
  eyebrow: "Taller en Río Verde, S.L.P.",
  title: "Bordado personalizado de gorras, polos y uniformes en Río Verde y SLP",
  lead:
    "Bordado computarizado con hilo de alta resistencia para logos, nombres e iniciales. Ponchado a la medida de tu diseño.",
  image: "/3d/assets/images/custom-bordado.jpg",
  alt: "Gorra negra y playera tipo polo con bordado personalizado",
  badges: ["Desde 1 pieza", "Ponchado a la medida", "Gorras · Polos · Parches"],
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4 align-items-stretch">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta bordar?",
        priceKey: "bordadoDesde",
        factors: [
          "<strong>Tamaño y número de puntadas</strong> del diseño.",
          "<strong>Colores de hilo</strong> que lleva el logo.",
          "<strong>Ponchado</strong>: se prepara una vez por diseño.",
          "<strong>Prenda y cantidad</strong>.",
        ],
        note: mayoreo,
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué bordamos</h2>
      ${h.cards(
        [
          { icon: "bi-person-badge", title: "Gorras", text: "Logo al frente o iniciales al costado." },
          { icon: "bi-person-standing", title: "Playeras tipo polo", text: "Logo en el pecho para personal o eventos.", href: h.url("uniformes/") },
          { icon: "bi-patch-check", title: "Parches", text: "Emblemas bordados para coser o pegar." },
          { icon: "bi-people", title: "Uniformes", text: "Empresas, escuelas y equipos con logo bordado.", href: h.url("uniformes/") },
        ],
        { cols: 2 }
      )}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Bordado o estampado?",
  title: "Bordado, DTF o sublimación para tu logo",
  inner: h.compare({
    caption: "Comparativa de técnicas para poner un logo en una prenda",
    head: ["Técnica", "Te conviene si…", "Limitación"],
    rows: [
      ["Bordado", "Buscas acabado formal con relieve para uso diario.", "No reproduce fotos ni degradados"],
      [`<a href="${h.url("dtf/")}">DTF</a>`, "El logo tiene muchos colores o detalle fino.", "Sin relieve de hilo"],
      [`<a href="${h.url("sublimacion/")}">Sublimación</a>`, "La prenda es de poliéster blanco o claro.", "No funciona en algodón ni oscuros"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu bordado en 4 pasos",
  inner: h.steps([
    { title: "Mandas tu logo", text: "Imagen o vector del logo, prenda, color y cantidad." },
    { title: "Ponchado y cotización", text: "Preparamos el archivo de puntadas y confirmamos precio y tiempo." },
    { title: "Bordado", text: "Bordamos con máquina computarizada y revisamos cada pieza." },
    { title: "Entrega o envío", text: "En persona en la zona o por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "trabajos",
  alt: true,
  eyebrow: "Trabajos",
  title: "Bordados del taller",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra estructurada negra y playera polo con bordado personalizado", caption: "Gorra y polo bordados" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("trabajos/")}">Ver todos los trabajos</a></p>`,
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Bordado para negocios, escuelas y equipos",
  inner: h.cards(
    [
      { icon: "bi-briefcase", title: "Empresas", text: "Polos y gorras con logo para tu personal.", href: h.url("uniformes/") },
      { icon: "bi-mortarboard", title: "Escuelas", text: "Escudos y nombres en prendas escolares.", href: h.url("uniformes/") },
      { icon: "bi-trophy", title: "Equipos", text: "Escudo bordado en gorras y prendas del equipo.", href: h.url("uniformes/") },
      { icon: "bi-gift", title: "Regalos", text: "Gorras con iniciales o nombre.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "Mándanos tu logo",
  text: "Te confirmamos ponchado, precio y tiempo de entrega.",
})}
`;
  },
};
