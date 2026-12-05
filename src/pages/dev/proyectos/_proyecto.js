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
  ctas: `<a href="${h.url("contacto/")}?servicio=${encodeURIComponent(p.serviceOption)}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="${p.servicio}">Quiero algo similar</a><a href="${h.url(p.serviceHref)}" class="btn btn-outline-dark">Ver el servicio</a>`,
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
  ${
    p.stack
      ? `<div class="d-flex flex-wrap align-items-center gap-2 mt-4"><span class="eyebrow text-soft me-2">Stack</span>${p.stack.map((s) => `<span class="hero-badge">${s}</span>`).join("")}</div>`
      : h.pending(`stack tecnológico del proyecto "${p.name}"`)
  }${p.live ? "" : h.pending(`enlace al proyecto "${p.name}" en vivo o en tienda de apps`)}`,
})}
${p.product ? productBand(h, p) : ""}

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

/**
 * Banda de producto propio: usa el color de su marca (config.products) y
 * enlaza a la app en vivo. Opcionalmente muestra una captura en marco de celular.
 */
function productBand(h, p) {
  const prod = h.config.products.find((x) => x.key === p.product);
  return `
      <section class="py-5 py-lg-6">
        <div class="container">
          <div class="product-band p-4 p-lg-5" style="--product: ${prod.color};">
            <div class="row align-items-center g-4 g-lg-5">
              <div class="${p.screenshot ? "col-lg-7" : "col-lg-9"}">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span class="product-tile__logo" style="--product-soft: #fff;"><img src="${prod.logo}" alt="" width="40" height="40" /></span>
                  <span class="eyebrow">${prod.status} · ${prod.kind}</span>
                </div>
                <h2 class="display-6 mb-3">${p.bandTitle}</h2>
                <p class="lead mb-4">${p.bandText}</p>
                <div class="d-flex flex-wrap gap-2">
                  <a href="${prod.url}" class="btn btn-light btn-lg" target="_blank" rel="noopener" data-track="product_click" data-cta-location="caso" data-servicio="${prod.key}">Abrir ${prod.domain} <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i></a>
                  <a href="${h.url("contacto/")}" class="btn btn-outline-light btn-lg" data-track="cta_proyecto_click" data-cta-location="caso-producto">Quiero un producto así</a>
                </div>
              </div>
              ${p.screenshot ? `<div class="col-lg-5"><div class="phone-shot">${h.img(p.screenshot, p.screenshotAlt, { cls: "", sizes: "280px" })}</div></div>` : ""}
            </div>
          </div>
        </div>
      </section>`;
}

/** Tarjetas de los proyectos del portafolio, excluyendo el actual. */
module.exports.otros = (slug) => (h) =>
  [
    { slug: "zynia", img: "/assets/img/productos/zynia-salon.jpg", alt: "Salón de belleza que usa la agenda Zynia", eyebrow: "Producto propio · SaaS", title: "Zynia", text: "Agenda para barberías y salones con catálogo público de reservas." },
    { slug: "mard3dcalc", img: "/assets/img/productos/mard3dcalc-piezas.jpg", alt: "Piezas impresas en 3D costeadas con Mard3DCalc", eyebrow: "Producto propio · App", title: "Mard3DCalc", text: "Calculadora de costos y gestión de taller para impresión 3D." },
    { slug: "sistema-de-logistica", img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP y GPS", title: "Sistema de logística", text: "Operación y administración con rastreo GPS de unidades." },
    { slug: "gestion-de-personal", img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de personal", eyebrow: "Móvil · iOS y Android", title: "Gestión de personal", text: "Incidencias del personal desde el celular." },
    { slug: "gestion-de-nominas", img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina", eyebrow: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Nómina, referidos, quizzes y puntos." },
    { slug: "akire-shop", img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "Tienda de moda con favoritos y notificaciones." },
  ]
    .filter((c) => c.slug !== slug)
    .map((c) => ({ ...c, href: h.url(`proyectos/${c.slug}/`) }));
