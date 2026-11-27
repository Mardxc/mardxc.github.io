"use strict";

module.exports = {
  path: "sobre-mi/",
  title: "Angel Medina Ferretiz, desarrollador web | Mardxc Dev",
  description:
    "Conoce a Angel Medina Ferretiz (Mardxc, @mardxcx): desarrollador web y de software freelance en San Luis Potosí, también maker de impresión 3D y personalizados.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web desarrollado por Angel Medina Ferretiz",
  crumbs: [["Sobre mí", "sobre-mi/"]],
  servicio: "sobre-mi",
  waMsg: "Hola Angel, quiero platicar sobre un proyecto.",
  schema: (h) => [
    {
      "@type": "ProfilePage",
      url: h.abs(h.url("sobre-mi/")),
      mainEntity: { "@id": h.abs(h.url("")) + "#persona" },
      inLanguage: "es-MX",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Sobre mí",
  title: "Angel Medina Ferretiz, desarrollador web y de software freelance",
  lead: "Soy Mardxc (@mardxcx). Diseño y programo páginas web, aplicaciones móviles y sistemas a la medida para negocios de todo México, desde San Luis Potosí.",
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Platícame tu proyecto</a><a href="${h.url("proyectos/")}" class="btn btn-outline-light">Ver proyectos</a>`,
})}

${h.section({
  id: "que-hago",
  inner: `<div class="row g-5">
    <div class="col-lg-7">
      ${h.prose(`
        <h2>Qué hago</h2>
        <p>Construyo páginas web, aplicaciones móviles para iOS y Android y sistemas administrativos a la medida. En mi portafolio hay un <a href="${h.url("proyectos/sistema-de-logistica/")}">sistema de logística con rastreo GPS</a>, apps de <a href="${h.url("proyectos/gestion-de-personal/")}">gestión de personal</a> y <a href="${h.url("proyectos/gestion-de-nominas/")}">nómina</a>, y la tienda de moda <a href="${h.url("proyectos/akire-shop/")}">Akire Shop</a>.</p>
        <h2>Cómo trabajo</h2>
        <p>De forma remota, con propuesta por escrito antes de empezar y avances que revisas en un enlace de prueba. Cada página que entrego sale con lo técnico resuelto para Google (títulos, datos estructurados, velocidad en celular) y con medición para que sepas qué te trae clientes.</p>
        <h2>También hago cosas físicas</h2>
        <p>Además del código, tengo un taller de <a href="${h.url("", "taller")}">impresión 3D y personalizados en DTF, sublimación y bordado</a> en Río Verde, San Luis Potosí. En Instagram (<a href="${h.config.dev.instagram}" target="_blank" rel="noopener">@mardxcx</a>) comparto el proceso de ambos mundos.</p>
        ${h.pending("trayectoria: años de experiencia, formación y clientes que autoricen ser mencionados")}
      `)}
    </div>
    <div class="col-lg-5">
      <div class="${h.t.card} p-4">
        <h2 class="h5 mb-3">En resumen</h2>
        ${h.checklist([
          "Desarrollo web, móvil (iOS y Android) y sistemas a medida.",
          "Trabajo remoto para todo México.",
          "Base en San Luis Potosí.",
          "Maker de impresión 3D y personalizados.",
        ])}
        <hr class="border-secondary" />
        <div class="d-flex gap-2">
          <a href="${h.config.dev.linkedin}" class="social-btn" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          <a href="${h.config.dev.github}" class="social-btn" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github" aria-hidden="true"></i></a>
          <a href="${h.config.dev.instagram}" class="social-btn" target="_blank" rel="noopener" aria-label="Instagram @mardxcx"><i class="bi bi-instagram" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  </div>`,
})}

${h.ctaBand({
  title: "¿Trabajamos juntos?",
  text: "Cuéntame qué necesitas construir.",
  secondary: `<a href="${h.url("servicios/")}" class="btn btn-outline-light btn-lg">Ver servicios</a>`,
})}
`,
};
