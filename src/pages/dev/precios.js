"use strict";

module.exports = {
  path: "precios/",
  title: "Cuánto cuesta una página web en México | Mardxc Dev",
  description:
    "Precios de desarrollo web en México: landing page, sitio web para negocio, tienda en línea y software a medida. Qué cambia el precio y cómo pedir tu cotización.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web desarrollado por Angel Medina Ferretiz",
  crumbs: [["Precios", "precios/"]],
  servicio: "precios",
  waMsg: "Hola, quiero saber el precio de una página web para mi negocio.",
  faq: [
    {
      q: "¿Por qué no hay un precio único para una página web?",
      a: "Porque dos proyectos con el mismo nombre pueden ser muy distintos: una landing de tres secciones con textos listos no cuesta lo mismo que un sitio de diez servicios con textos por escribir. Por eso se cotiza con base en el alcance.",
    },
    {
      q: "¿Cómo se paga el proyecto?",
      a: "Las condiciones de pago (anticipo, pagos por avance y forma de pago) quedan por escrito en la propuesta antes de empezar.",
    },
    {
      q: "¿El precio incluye dominio y hospedaje?",
      a: "Se indica en cada propuesta. El dominio y el hospedaje son servicios de terceros con pago periódico; pueden estar a tu nombre desde el inicio.",
    },
    {
      q: "¿Hay costos después de publicar?",
      a: "Los periódicos del dominio y el hospedaje, y en su caso el mantenimiento o los cambios que pidas después. Todo se aclara en la propuesta.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Precios",
  title: "¿Cuánto cuesta una página web en México?",
  lead: "Precio desde por tipo de proyecto y lo que hace que suba o baje. La cotización exacta te la mando por escrito.",
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Pedir mi cotización</a>`,
})}

${h.section({
  id: "tabla",
  eyebrow: "Precio por tipo de proyecto",
  title: "Precios de referencia",
  inner: h.compare({
    caption: "Precio desde por servicio de desarrollo web (MXN)",
    head: ["Servicio", "Precio", "Lo que más cambia el precio"],
    rows: [
      [`<a href="${h.url("servicios/landing-pages/")}">Landing page</a>`, h.price("landingDesde"), "Secciones, textos e integraciones"],
      [`<a href="${h.url("servicios/sitios-web-para-negocios/")}">Sitio web para negocio</a>`, h.price("sitioNegocioDesde"), "Número de páginas y contenido"],
      [`<a href="${h.url("servicios/tiendas-en-linea/")}">Tienda en línea</a>`, h.price("tiendaDesde"), "Productos, pagos y envíos"],
      [`<a href="${h.url("servicios/software-a-medida/")}">Software a medida</a>`, h.price("softwareDesde"), "Módulos, usuarios y plataformas"],
    ],
  }),
})}

${h.section({
  id: "factores",
  alt: true,
  eyebrow: "De qué depende",
  title: "Qué sube o baja el precio de tu proyecto",
  inner: h.cards(
    [
      { icon: "bi-files", title: "Alcance", text: "Número de páginas, secciones, módulos o productos." },
      { icon: "bi-pencil-square", title: "Contenido", text: "Si los textos y las fotos ya existen o hay que crearlos." },
      { icon: "bi-plug", title: "Integraciones", text: "Pagos, WhatsApp, agenda, facturación, GPS u otros sistemas." },
      { icon: "bi-phone", title: "Plataformas", text: "Solo web, o también apps para iOS y Android." },
    ],
    { cols: 4 }
  ),
})}

${h.faq({ alt: false })}
${h.ctaBand({
  title: "Pide tu cotización por escrito",
  text: "Alcance, precio y fechas antes de decidir.",
})}
`,
};
