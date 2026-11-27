"use strict";

const { otros } = require("./_proyecto");

module.exports = {
  path: "proyectos/",
  title: "Proyectos de desarrollo web y apps en México | Mardxc Dev",
  description:
    "Portafolio de Angel Medina Ferretiz: sistema de logística con GPS, apps de personal y nómina y la tienda Akire Shop. Problema, solución y resultado de cada uno.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web de logística desarrollado por Angel Medina Ferretiz",
  crumbs: [["Proyectos", "proyectos/"]],
  servicio: "proyectos",
  waMsg: "Hola, vi tus proyectos y quiero cotizar algo similar.",
  body: (h) => `
${h.hero({
  eyebrow: "Portafolio",
  title: "Proyectos de desarrollo web y apps móviles",
  lead: "Cada proyecto tiene su página con el problema que resolvía, la solución que se construyó y el resultado.",
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Cotizar un proyecto similar</a>`,
})}

${h.section({
  id: "lista",
  inner: `${h.cards(otros("")(h), { cols: 2 })}
  ${h.related([
    { href: h.url("servicios/software-a-medida/"), label: "Software a medida" },
    { href: h.url("servicios/tiendas-en-linea/"), label: "Tiendas en línea" },
    { href: h.url("servicios/sitios-web-para-negocios/"), label: "Sitios web para negocios" },
    { href: h.url("servicios/landing-pages/"), label: "Landing pages" },
  ], "Servicios relacionados")}`,
})}

${h.ctaBand({
  title: "Tu proyecto puede ser el siguiente",
  text: "Cuéntame qué necesitas y te respondo con alcance, precio y fechas.",
})}
`,
};
