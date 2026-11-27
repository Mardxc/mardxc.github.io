"use strict";

module.exports = {
  path: "servicios/",
  title: "Servicios de desarrollo web en México | Mardxc Dev",
  description:
    "Servicios de desarrollo web para negocios en todo México: sitios web, landing pages, tiendas en línea y software a medida. Compara opciones y elige el tuyo.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web desarrollado por Angel Medina Ferretiz",
  crumbs: [["Servicios", "servicios/"]],
  servicio: "servicios",
  waMsg: "Hola, quiero cotizar un proyecto web. ¿Qué servicio me conviene?",
  faq: [
    {
      q: "No sé qué tipo de proyecto necesito, ¿me ayudas a elegir?",
      a: "Sí. En la llamada inicial revisamos qué vendes, cómo te encuentran hoy tus clientes y qué quieres lograr; con eso te recomiendo el proyecto más sencillo que cumpla el objetivo.",
    },
    {
      q: "¿Puedo empezar con una landing page y crecer después?",
      a: "Sí. Es una forma común de empezar: una página enfocada en tu servicio principal que después se amplía a un sitio con más páginas o una tienda.",
    },
    {
      q: "¿También haces apps móviles?",
      a: 'Sí, dentro de <a href="/dev/servicios/software-a-medida/">software a medida</a>: por ejemplo, las apps de gestión de personal y Akire Shop del portafolio.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Servicios",
  title: "Servicios de desarrollo web para negocios en México",
  lead: "Cuatro formas de llevar tu negocio a internet o automatizarlo. Compara y elige según lo que quieres lograr.",
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Cotizar mi proyecto</a>`,
})}

${h.section({
  id: "lista",
  inner: h.cards(
    [
      { icon: "bi-shop-window", title: "Sitios web para negocios", text: "Varias páginas para tus servicios, ubicación y contacto, pensadas para aparecer en Google.", href: h.url("servicios/sitios-web-para-negocios/") },
      { icon: "bi-bullseye", title: "Landing pages", text: "Una sola página con un objetivo: mensajes, llamadas o ventas de un servicio.", href: h.url("servicios/landing-pages/") },
      { icon: "bi-cart3", title: "Tiendas en línea", text: "Catálogo de productos, carrito y pago en línea.", href: h.url("servicios/tiendas-en-linea/") },
      { icon: "bi-cpu", title: "Software a medida", text: "Sistemas web y apps móviles para procesos internos: logística, personal, nómina.", href: h.url("servicios/software-a-medida/") },
    ],
    { cols: 2 }
  ),
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Cuál te conviene?",
  title: "Compara los servicios",
  inner: h.compare({
    caption: "Comparativa de servicios de desarrollo web según el objetivo",
    head: ["Servicio", "Te conviene si…", "Precio"],
    rows: [
      [`<a href="${h.url("servicios/landing-pages/")}">Landing page</a>`, "Vendes un servicio principal o lanzas una campaña.", h.price("landingDesde")],
      [`<a href="${h.url("servicios/sitios-web-para-negocios/")}">Sitio web para negocio</a>`, "Ofreces varios servicios y quieres aparecer en distintas búsquedas.", h.price("sitioNegocioDesde")],
      [`<a href="${h.url("servicios/tiendas-en-linea/")}">Tienda en línea</a>`, "Vendes productos y quieres cobrar en línea.", h.price("tiendaDesde")],
      [`<a href="${h.url("servicios/software-a-medida/")}">Software a medida</a>`, "Necesitas automatizar un proceso de tu empresa.", h.price("softwareDesde")],
    ],
  }),
})}

${h.faq({ alt: false })}
${h.ctaBand({
  title: "Platícame tu proyecto",
  text: "Te recomiendo la opción más sencilla que cumpla tu objetivo.",
  secondary: `<a href="${h.url("precios/")}" class="btn btn-outline-light btn-lg">Ver precios</a>`,
})}
`,
};
