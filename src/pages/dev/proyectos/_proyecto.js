"use strict";

/**
 * Plantilla de página de proyecto: problema → solución → resultado.
 * Solo usa hechos confirmados; lo que falta queda como h.pending().
 */
module.exports = function proyecto(p) {
  return {
    path: `proyectos/${p.slug}/`,
    title: p.title,
    description: p.description,
    image: p.image,
    imageAlt: p.imageAlt,
    crumbs: [
      ["Proyectos", "proyectos/"],
      [p.name, `proyectos/${p.slug}/`],
    ],
    servicio: p.servicio,
    waMsg: p.waMsg,
    schema: (h) => [
      {
        "@type": "CreativeWork",
        name: p.name,
        description: p.summary,
        image: h.abs(p.image),
        url: h.abs(h.url(`proyectos/${p.slug}/`)),
        creator: { "@id": h.abs(h.url("", "dev")) + "#persona" },
        inLanguage: "es-MX",
      },
    ],
    body: (h) => `
${h.hero({
  eyebrow: `Proyecto · ${p.tag}`,
  title: p.h1,
  lead: p.summary,
  image: p.image,
  alt: p.imageAlt,
  badges: p.badges,
  ctas: `<a href="${h.url("contacto/")}?servicio=${encodeURIComponent(p.serviceOption)}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="${p.servicio}">Quiero algo similar</a><a href="${h.url(p.serviceHref)}" class="btn btn-outline-light">Ver el servicio</a>`,
})}

${h.section({
  id: "caso",
  inner: `<div class="row g-4">
    <div class="col-lg-4">
      <div class="${h.t.card} p-4">
        <span class="step-num text-dev">01</span>
        <h2 class="h4 mb-2">Problema</h2>
        <p class="text-soft mb-0">${p.problema}</p>
      </div>
    </div>
    <div class="col-lg-4">
      <div class="${h.t.card} p-4">
        <span class="step-num text-dev">02</span>
        <h2 class="h4 mb-2">Solución</h2>
        <p class="text-soft mb-3">${p.solucion}</p>
        ${h.checklist(p.funciones)}
      </div>
    </div>
    <div class="col-lg-4">
      <div class="${h.t.card} p-4">
        <span class="step-num text-dev">03</span>
        <h2 class="h4 mb-2">Resultado</h2>
        <p class="text-soft mb-0">${p.resultado}${h.pending(`métrica de resultado del proyecto "${p.name}"`)}</p>
      </div>
    </div>
  </div>
  ${h.pending(`stack tecnológico del proyecto "${p.name}"`)}${h.pending(`enlace al proyecto "${p.name}" en vivo o en tienda de apps`)}`,
})}

${h.section({
  id: "relacionados",
  alt: true,
  eyebrow: "Más proyectos",
  title: "Otros trabajos del portafolio",
  inner: `${h.cards(p.otros(h), { cols: 3 })}
  ${h.related([
    { href: h.url(p.serviceHref), label: p.serviceLabel },
    { href: h.url("proyectos/"), label: "Todos los proyectos" },
    { href: h.url("precios/"), label: "Precios" },
  ])}`,
})}

${h.ctaBand({
  title: p.ctaTitle,
  text: "Cuéntame tu proceso y te propongo una primera etapa con alcance, precio y fechas.",
})}
`,
  };
};

/** Tarjetas de los cuatro proyectos, excluyendo el actual. */
module.exports.otros = (slug) => (h) =>
  [
    { slug: "sistema-de-logistica", img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP y GPS", title: "Sistema de logística", text: "Operación y administración con rastreo GPS de unidades." },
    { slug: "gestion-de-personal", img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de personal", eyebrow: "Móvil · iOS y Android", title: "Gestión de personal", text: "Incidencias del personal desde el celular." },
    { slug: "gestion-de-nominas", img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina", eyebrow: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Nómina, referidos, quizzes y puntos." },
    { slug: "akire-shop", img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "Tienda de moda con favoritos y notificaciones." },
  ]
    .filter((c) => c.slug !== slug)
    .map((c) => ({ ...c, href: h.url(`proyectos/${c.slug}/`) }));
