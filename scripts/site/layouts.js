"use strict";

const { esc, stripTags } = require("./helpers");

// ---------- navegación ----------

const TALLER_NAV = [
  {
    label: "Impresión 3D",
    items: [
      ["Impresión 3D por encargo", "impresion-3d/"],
      ["Cotizar impresión 3D", "impresion-3d/cotizar/"],
      ["Figuras personalizadas", "impresion-3d/figuras-personalizadas/"],
      ["Impresión en resina", "impresion-3d/resina/"],
      ["Refacciones y piezas funcionales", "impresion-3d/refacciones-y-piezas-funcionales/"],
      ["Diseño y modelado 3D", "impresion-3d/diseno-y-modelado-3d/"],
    ],
  },
  {
    label: "Personalizados",
    items: [
      ["Playeras personalizadas", "playeras-personalizadas/"],
      ["DTF textil", "dtf/"],
      ["DTF por metro", "dtf/por-metro/"],
      ["DTF por mayoreo", "dtf/mayoreo/"],
      ["Sublimación", "sublimacion/"],
      ["Bordado", "bordado/"],
      ["Uniformes", "uniformes/"],
      ["Regalos personalizados", "regalos-personalizados/"],
    ],
  },
  { label: "Trabajos", href: "trabajos/" },
  { label: "Ayuda", href: "ayuda/" },
  {
    label: "Zonas",
    items: [
      ["Río Verde", "rio-verde/"],
      ["Ciudad Fernández", "ciudad-fernandez/"],
      ["San Luis Potosí", "san-luis-potosi/"],
    ],
  },
  { label: "Contacto", href: "contacto/" },
];

const DEV_NAV = [
  {
    label: "Servicios",
    items: [
      ["Todos los servicios", "servicios/"],
      ["Sitios web para negocios", "servicios/sitios-web-para-negocios/"],
      ["Landing pages", "servicios/landing-pages/"],
      ["Tiendas en línea", "servicios/tiendas-en-linea/"],
      ["Software a medida", "servicios/software-a-medida/"],
    ],
  },
  { label: "Proyectos", href: "proyectos/" },
  { label: "Precios", href: "precios/" },
  { label: "Sobre mí", href: "sobre-mi/" },
  { label: "Blog", href: "blog/" },
  { label: "Contacto", href: "contacto/" },
];

/** href de un item: anclas (#…) y URLs absolutas se usan tal cual. */
const itemHref = (h, p) => (/^(#|https?:)/.test(p) ? p : h.url(p));

function navHtml(nav, h, { dropCls }) {
  const current = h.url(h.page.path);
  return nav
    .map((n, idx) => {
      if (n.href) {
        const href = itemHref(h, n.href);
        const active = current === href;
        return `<li class="nav-item"><a class="nav-link${active ? " active" : ""}" href="${href}"${active ? ' aria-current="page"' : ""}>${n.label}</a></li>`;
      }
      const anyActive = n.items.some(([, p]) => h.url(p) === current);
      return `<li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle${anyActive ? " active" : ""}" href="#" id="nav-dd-${idx}" role="button" data-bs-toggle="dropdown" aria-expanded="false">${n.label}</a>
            <ul class="dropdown-menu ${dropCls}" aria-labelledby="nav-dd-${idx}">
              ${n.items
                .map(([label, p]) => {
                  const href = h.url(p);
                  const a = href === current;
                  return `<li><a class="dropdown-item${a ? " active" : ""}" href="${href}"${a ? ' aria-current="page"' : ""}>${label}</a></li>`;
                })
                .join("")}
            </ul>
          </li>`;
    })
    .join("");
}

function offcanvasLinks(nav, h, cls) {
  return nav
    .map((n) => {
      if (n.href) {
        const href = itemHref(h, n.href);
        return `<li><a class="${cls} fw-semibold" href="${href}">${n.label}</a></li>`;
      }
      return `<li class="mt-2"><span class="eyebrow text-soft">${n.label}</span>
          <ul class="list-unstyled ms-2 mb-2">${n.items
            .map(([l, p]) => `<li><a class="${cls}" href="${h.url(p)}">${l}</a></li>`)
            .join("")}</ul></li>`;
    })
    .join("");
}

// ---------- breadcrumbs ----------

function crumbList(h) {
  const home = h.site === "dev" ? "Desarrollo web" : "Inicio";
  const list = [[home, h.url("")]];
  (h.page.crumbs || []).forEach(([label, p]) => list.push([label, h.url(p)]));
  return list;
}

function breadcrumbHtml(h) {
  if (!h.page.path) return "";
  const list = crumbList(h);
  return `<nav aria-label="Ruta de navegación" class="${h.t.breadcrumb}">
      <div class="container">
        <ol class="breadcrumb mb-0">
          ${list
            .map(([label, href], i) =>
              i === list.length - 1
                ? `<li class="breadcrumb-item active" aria-current="page">${label}</li>`
                : `<li class="breadcrumb-item"><a href="${href}">${label}</a></li>`
            )
            .join("")}
        </ol>
      </div>
    </nav>`;
}

// ---------- JSON-LD ----------

function areaServed(config) {
  return [
    { "@type": "City", name: "Río Verde", containedInPlace: { "@type": "State", name: "San Luis Potosí" } },
    { "@type": "City", name: "Ciudad Fernández", containedInPlace: { "@type": "State", name: "San Luis Potosí" } },
    { "@type": "City", name: "San Luis Potosí", containedInPlace: { "@type": "State", name: "San Luis Potosí" } },
    { "@type": "Country", name: "México" },
  ];
}

function schemaGraph(h) {
  const { config, page, site } = h;
  const url = h.abs(h.url(page.path));
  const graph = [];
  const bizId = h.abs(h.url("", "taller")) + "#negocio";
  const personId = h.abs(h.url("", "dev")) + "#persona";
  const proId = h.abs(h.url("", "dev")) + "#servicio-profesional";

  if (site === "taller") {
    const biz = {
      "@type": "LocalBusiness",
      "@id": bizId,
      name: config.taller.brand,
      url: h.abs(h.url("", "taller")),
      image: h.abs(config.taller.defaultImage),
      description:
        "Taller de impresión 3D por encargo y personalizados en DTF, sublimación y bordado en Río Verde, San Luis Potosí. Envíos a todo México.",
      address: {
        "@type": "PostalAddress",
        addressLocality: config.taller.locality,
        addressRegion: config.taller.region,
        addressCountry: config.taller.country,
      },
      areaServed: areaServed(config),
      sameAs: [config.taller.instagram, config.taller.facebook],
      founder: { "@id": personId },
    };
    if (config.whatsapp) biz.telephone = "+" + config.whatsapp;
    if (config.email) biz.email = config.email;
    if (config.horarioSchema) biz.openingHours = config.horarioSchema;
    graph.push(biz);
  }

  if (site === "dev") {
    graph.push({
      "@type": "Person",
      "@id": personId,
      name: config.person.name,
      alternateName: config.person.alternateName,
      jobTitle: "Desarrollador web y de software freelance",
      url: h.abs(h.url("", "dev")),
      image: h.abs(config.dev.defaultImage),
      address: { "@type": "PostalAddress", addressRegion: "San Luis Potosí", addressCountry: "MX" },
      sameAs: [config.dev.linkedin, config.dev.github, config.dev.instagram, config.dev.facebook],
      knowsAbout: ["Desarrollo web", "Landing pages", "Tiendas en línea", "Aplicaciones móviles", "Software a medida"],
    });
    const pro = {
      "@type": "ProfessionalService",
      "@id": proId,
      name: config.dev.brand,
      url: h.abs(h.url("", "dev")),
      image: h.abs(config.dev.defaultImage),
      founder: { "@id": personId },
      areaServed: { "@type": "Country", name: "México" },
      address: { "@type": "PostalAddress", addressRegion: "San Luis Potosí", addressCountry: "MX" },
      sameAs: [config.dev.linkedin, config.dev.github],
    };
    if (config.whatsapp) pro.telephone = "+" + config.whatsapp;
    if (config.email) pro.email = config.email;
    graph.push(pro);
  }

  if (page.path) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbList(h).map(([name, p], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: stripTags(name),
        item: h.abs(p),
      })),
    });
  }

  if (page.service) {
    const s = page.service;
    const svc = {
      "@type": "Service",
      name: s.name,
      serviceType: s.serviceType || s.name,
      description: s.description || page.description,
      url,
      provider: { "@id": site === "dev" ? proId : bizId },
      areaServed: site === "dev" ? { "@type": "Country", name: "México" } : areaServed(config),
    };
    const v = s.priceKey ? config.prices[s.priceKey] : null;
    if (v != null) {
      svc.offers = {
        "@type": "Offer",
        priceCurrency: "MXN",
        priceSpecification: { "@type": "PriceSpecification", minPrice: v, priceCurrency: "MXN" },
      };
    }
    graph.push(svc);
  }

  // Product + Offer solo cuando existe precio público.
  if (page.product) {
    const p = page.product;
    const v = config.prices[p.priceKey];
    if (v != null) {
      graph.push({
        "@type": "Product",
        name: p.name,
        description: p.description,
        image: h.abs(p.image || page.image),
        brand: { "@type": "Brand", name: config.taller.brand },
        offers: {
          "@type": "Offer",
          price: v,
          priceCurrency: "MXN",
          availability: "https://schema.org/InStock",
          url,
          seller: { "@id": bizId },
        },
      });
    }
  }

  if (page.faq && page.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: stripTags(f.q),
        acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) },
      })),
    });
  }

  if (page.article) {
    graph.push({
      "@type": "Article",
      headline: page.article.headline || stripTags(page.h1 || page.title),
      description: page.description,
      inLanguage: "es-MX",
      mainEntityOfPage: url,
      image: h.abs(page.image || (site === "dev" ? config.dev.defaultImage : config.taller.defaultImage)),
      author: { "@id": personId, "@type": "Person", name: config.person.name },
      publisher: { "@id": site === "dev" ? proId : bizId },
      datePublished: page.article.date,
      dateModified: page.article.updated || page.article.date,
    });
  }

  if (typeof page.schema === "function") graph.push(...page.schema(h));

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 0).replace(/</g, "\\u003c");
}

// ---------- <head> ----------

function head(h, { css = [], preload = "" } = {}) {
  const { config, page, site } = h;
  const canonical = h.abs(h.url(page.path));
  const img = h.abs(page.image || (site === "dev" ? config.dev.defaultImage : site === "hub" ? config.taller.defaultImage : config.taller.defaultImage));
  const siteName = site === "dev" ? config.dev.brand : site === "hub" ? "Mardxc" : config.taller.brand;
  return `<!doctype html>
<html lang="es-MX">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />
    <link rel="canonical" href="${canonical}" />
    <meta name="author" content="${esc(config.person.name)}" />
    <meta name="theme-color" content="#f6f5f4" />
    ${config.searchConsoleVerification ? `<meta name="google-site-verification" content="${esc(config.searchConsoleVerification)}" />` : ""}
    <meta property="og:type" content="${page.article ? "article" : "website"}" />
    <meta property="og:locale" content="es_MX" />
    <meta property="og:site_name" content="${esc(siteName)}" />
    <meta property="og:title" content="${esc(page.ogTitle || page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:alt" content="${esc(page.imageAlt || page.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.ogTitle || page.title)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${img}" />
    <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    ${preload}
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
    ${css.map((c) => `<link rel="stylesheet" href="${c}" />`).join("\n    ")}
    <script type="application/ld+json">${schemaGraph(h)}</script>
    <!-- Google Analytics 4: eventos whatsapp_click, cta_cotizar_click, generate_lead y file_upload en /assets/js/site.min.js -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${config.ga4Id}');
    </script>
  </head>`;
}

function scripts(h, extra = []) {
  return [
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js",
    "/assets/js/site.min.js",
    ...extra,
  ]
    .map((s) => `<script src="${s}" defer></script>`)
    .join("\n    ");
}

function waFloat(h) {
  const label = h.hasWa() ? "Cotizar por WhatsApp" : "Pedir cotización";
  const icon = h.hasWa() ? "bi-whatsapp" : "bi-chat-dots-fill";
  const ext = h.hasWa() ? ' target="_blank" rel="noopener"' : "";
  return `<a href="${esc(h.waHref())}" class="wa-float d-lg-none" data-track="${h.hasWa() ? "whatsapp_click" : "cta_cotizar_click"}" data-cta-location="boton-flotante" data-servicio="${esc(h.page.servicio || "")}"${ext}><i class="bi ${icon}" aria-hidden="true"></i><span>${label}</span></a>`;
}

// ---------- shell compartido (los tres sitios usan el mismo diseño) ----------

const HUB_NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Desarrollo", href: "#software" },
  { label: "Productos", href: "#productos" },
  { label: "3D & Personalizados", href: "#tres-d" },
  { label: "Contacto", href: "#contacto" },
];

/** Enlaces del ecosistema Mardxc: los dos sitios propios y los productos. */
function ecosystem(h) {
  return [
    { key: "dev", label: "Desarrollo", href: h.url("", "dev"), color: "var(--dev)", note: "Sitios, apps y software a medida" },
    { key: "taller", label: "Taller 3D", href: h.url("", "taller"), color: "var(--maker)", note: "Impresión 3D, DTF, sublimación y bordado" },
    ...h.config.products.map((p) => ({ key: p.key, label: p.name, href: p.url, color: p.color, note: p.tagline, external: true })),
  ];
}

function ecoBar(h) {
  const items = ecosystem(h)
    .map((e) => {
      const current = e.key === h.site;
      const ext = e.external ? ' target="_blank" rel="noopener"' : "";
      return `<li><a href="${e.href}" class="eco-bar__link${current ? " is-current" : ""}" style="--dot: ${e.color};"${ext}${current ? ' aria-current="true"' : ""}>${esc(e.label)}${e.external ? '<i class="bi bi-arrow-up-right" aria-hidden="true"></i>' : ""}</a></li>`;
    })
    .join("");
  return `<div class="eco-bar">
      <div class="container d-flex align-items-center gap-3">
        <a href="/" class="eco-bar__home${h.site === "hub" ? " is-current" : ""}">Mardxc</a>
        <nav aria-label="Ecosistema Mardxc" class="eco-bar__nav"><ul>${items}</ul></nav>
        <span class="eco-bar__meta ms-auto d-none d-xl-inline">Río Verde · San Luis Potosí · México</span>
      </div>
    </div>`;
}

function lockup(h, sub, { href = h.url(""), light = false } = {}) {
  return `<a class="navbar-brand brand-lockup${light ? " brand-lockup--light" : ""}" href="${href}">
          <img src="/assets/img/favicon.svg" width="36" height="36" alt="" />
          <span class="d-flex flex-column">
            <span class="brand-lockup__name">Mardxc</span>
            <span class="brand-lockup__sub">${sub}</span>
          </span>
        </a>`;
}

function siteNavbar(h, { sub, nav, cta, menuId }) {
  return `<nav class="navbar navbar-expand-lg brand-navbar sticky-top" aria-label="Principal">
      <div class="container">
        ${lockup(h, sub)}
        <div class="collapse navbar-collapse">
          <ul class="navbar-nav mx-auto gap-lg-1">${navHtml(nav, h, { dropCls: "" })}</ul>
          <div class="d-flex gap-2">${cta("navbar")}</div>
        </div>
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="offcanvas" data-bs-target="#${menuId}" aria-controls="${menuId}" aria-label="Abrir menú">
          <i class="bi bi-list fs-2" aria-hidden="true"></i>
        </button>
      </div>
    </nav>

    <div class="offcanvas offcanvas-end brand-offcanvas" tabindex="-1" id="${menuId}" aria-labelledby="${menuId}Label">
      <div class="offcanvas-header">
        <p class="offcanvas-title fw-semibold mb-0" id="${menuId}Label">Mardxc · ${sub}</p>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Cerrar"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column">
        <ul class="list-unstyled offcanvas-nav">${offcanvasLinks(nav, h, "d-block py-1")}</ul>
        <div class="d-grid gap-2 my-3">${cta("menu-movil")}</div>
        <p class="eyebrow text-soft mt-auto mb-2">Ecosistema Mardxc</p>
        <ul class="list-unstyled eco-list mb-0">${ecosystem(h)
          .filter((e) => e.key !== h.site)
          .map((e) => `<li><a href="${e.href}" style="--dot: ${e.color};"${e.external ? ' target="_blank" rel="noopener"' : ""}>${esc(e.label)}<small>${esc(e.note)}</small></a></li>`)
          .join("")}</ul>
      </div>
    </div>`;
}

function siteFooter(h, { about, columns = [], extra = "" }) {
  const c = h.config.dev;
  return `<footer class="site-footer">
      <div class="container">
        <div class="row g-4 pb-4">
          <div class="col-lg-4">
            ${lockup(h, "Angel Medina Ferretiz", { href: "/", light: true })}
            <p class="small mt-3 mb-3">${about}</p>
            ${extra}
            <div class="d-flex gap-2">
              <a href="${c.instagram}" class="social-btn" target="_blank" rel="noopener" aria-label="Instagram @mardxcx"><i class="bi bi-instagram" aria-hidden="true"></i></a>
              <a href="${c.facebook}" class="social-btn" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook" aria-hidden="true"></i></a>
              <a href="${c.linkedin}" class="social-btn" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
              <a href="${c.github}" class="social-btn" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github" aria-hidden="true"></i></a>
            </div>
          </div>
          ${columns
            .map(
              (col) => `<div class="col-6 col-md-4 col-lg-2">
            <p class="site-footer__title">${col.title}</p>
            <ul class="list-unstyled small lh-lg mb-0">${col.links.map(([l, href]) => `<li><a href="${href}">${l}</a></li>`).join("")}</ul>
          </div>`
            )
            .join("")}
          <div class="col-md-8 col-lg-4 ms-lg-auto">
            <p class="site-footer__title">Ecosistema Mardxc</p>
            <ul class="list-unstyled eco-list eco-list--dark mb-0">
              <li><a href="/" style="--dot: var(--paper);">Mardxc<small>Marca personal</small></a></li>
              ${ecosystem(h)
                .map((e) => `<li><a href="${e.href}" style="--dot: ${e.color};"${e.external ? ' target="_blank" rel="noopener"' : ""}>${esc(e.label)}${e.external ? ' <i class="bi bi-arrow-up-right" aria-hidden="true"></i>' : ""}<small>${esc(e.note)}</small></a></li>`)
                .join("")}
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <span>&copy; ${new Date().getFullYear()} Mardxc · ${esc(h.config.person.name)}</span>
          <span>Hecho en San Luis Potosí, México</span>
        </div>
      </div>
    </footer>`;
}

// ---------- layout Sitio A: taller ----------

function tallerLayout(h, body) {
  const { config, page } = h;
  const c = config.taller;
  const cta = (where) => h.wa({ where, cls: "btn btn-maker btn-sm", label: h.hasWa() ? "WhatsApp" : "Cotizar" });
  return `${head(h, { css: ["/assets/css/brand.min.css", "/3d/assets/css/style.min.css", ...(page.css || [])] })}
  <body class="site-taller">
    <a class="visually-hidden-focusable skip-link" href="#contenido">Saltar al contenido</a>
    ${ecoBar(h)}
    ${siteNavbar(h, { sub: "3D &amp; Personalizados", nav: TALLER_NAV, cta, menuId: "menuTaller" })}

    ${breadcrumbHtml(h)}
    <main id="contenido">
${body}
    </main>

    ${siteFooter(h, {
      about: "Impresión 3D por encargo, DTF, sublimación y bordado. Taller en Río Verde, San Luis Potosí, con entregas en Ciudad Fernández y la capital, y envíos a todo México.",
      extra: `<ul class="list-unstyled small mb-3">
              <li><i class="bi bi-geo-alt me-2" aria-hidden="true"></i>${c.locality}, ${c.region}, México</li>
              ${config.whatsapp ? `<li><i class="bi bi-whatsapp me-2" aria-hidden="true"></i><a href="https://wa.me/${config.whatsapp}" data-track="whatsapp_click" data-cta-location="footer">WhatsApp</a></li>` : h.pending("WhatsApp en footer (NAP)")}
              ${config.email ? `<li><i class="bi bi-envelope me-2" aria-hidden="true"></i><a href="mailto:${config.email}">${config.email}</a></li>` : ""}
              ${config.horario ? `<li><i class="bi bi-clock me-2" aria-hidden="true"></i>${esc(config.horario)}</li>` : h.pending("horario de atención")}
            </ul>`,
      columns: [
        ...TALLER_NAV.filter((n) => n.items && n.label !== "Zonas").map((n) => ({ title: n.label, links: n.items.map(([l, p]) => [l, h.url(p)]) })),
      ],
    })}

    ${waFloat(h)}
    ${scripts(h, page.scripts || [])}
  </body>
</html>
`;
}

// ---------- layout Sitio B: desarrollo ----------

function devLayout(h, body) {
  const { page } = h;
  const cta = (where) =>
    `<a href="${h.url("contacto/")}" class="btn btn-dev btn-sm" data-track="cta_proyecto_click" data-cta-location="${where}">Cotizar proyecto</a>`;
  return `${head(h, { css: ["/assets/css/brand.min.css", ...(page.css || [])] })}
  <body class="site-dev">
    <a class="visually-hidden-focusable skip-link" href="#contenido">Saltar al contenido</a>
    ${ecoBar(h)}
    ${siteNavbar(h, { sub: "Desarrollo web", nav: DEV_NAV, cta, menuId: "menuDev" })}

    ${breadcrumbHtml(h)}
    <main id="contenido">
${body}
    </main>

    ${siteFooter(h, {
      about: "Desarrollador web freelance: sitios para negocios, landing pages, tiendas en línea y software a medida. Trabajo remoto para todo México desde San Luis Potosí.",
      columns: [
        { title: "Servicios", links: DEV_NAV[0].items.map(([l, p]) => [l, h.url(p)]) },
        { title: "Más", links: DEV_NAV.filter((n) => n.href).map((n) => [n.label, h.url(n.href)]) },
      ],
    })}

    ${scripts(h, page.scripts || [])}
  </body>
</html>
`;
}

// ---------- layout hub (raíz) ----------

function hubLayout(h, body) {
  const cta = (where) =>
    `<a href="/dev/" class="btn btn-sm btn-outline-dark" data-cta-location="${where}"><i class="bi bi-code-slash me-1" aria-hidden="true"></i>Desarrollo</a><a href="/3d/" class="btn btn-sm btn-maker" data-cta-location="${where}"><i class="bi bi-box-seam me-1" aria-hidden="true"></i>Taller 3D</a>`;
  return `${head(h, { css: ["/assets/css/brand.min.css", ...(h.page.css || [])] })}
  <body class="site-hub">
    <a class="visually-hidden-focusable skip-link" href="#contenido">Saltar al contenido</a>
    ${ecoBar(h)}
    ${siteNavbar(h, { sub: "Angel Medina Ferretiz", nav: HUB_NAV, cta, menuId: "menuHub" })}
${body}
    ${siteFooter(h, {
      about: "Desarrollo de software, productos digitales propios y piezas físicas personalizadas, todo bajo una misma marca personal desde San Luis Potosí, México.",
      columns: [
        { title: "En esta página", links: HUB_NAV.slice(1).map((n) => [n.label, n.href]) },
      ],
    })}
    ${scripts(h, h.page.scripts || [])}
  </body>
</html>
`;
}

module.exports = { tallerLayout, devLayout, hubLayout, TALLER_NAV, DEV_NAV, HUB_NAV };
