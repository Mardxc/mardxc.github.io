"use strict";

/**
 * Componentes HTML compartidos por las páginas generadas.
 * Cada página recibe `h` (createHelpers) en su función body(h).
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", "..");

// ---------- utilidades ----------

const esc = (s) =>
  String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const stripTags = (s) =>
  String(s || "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const money = (n) =>
  "$" + Number(n).toLocaleString("es-MX", { maximumFractionDigits: 0 }) + " MXN";

// Dimensiones de JPG/PNG sin dependencias (para width/height y evitar CLS).
const dimCache = new Map();
function imageDims(webPath) {
  if (dimCache.has(webPath)) return dimCache.get(webPath);
  const file = path.join(ROOT, webPath.replace(/^\//, ""));
  let dims = null;
  try {
    const b = fs.readFileSync(file);
    if (b[0] === 0x89 && b[1] === 0x50) {
      dims = [b.readUInt32BE(16), b.readUInt32BE(20)];
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) {
          i++;
          continue;
        }
        const m = b[i + 1];
        const len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
          dims = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
          break;
        }
        i += 2 + len;
      }
    }
  } catch (e) {
    dims = null;
  }
  dimCache.set(webPath, dims);
  return dims;
}

const fileExists = (webPath) =>
  fs.existsSync(path.join(ROOT, webPath.replace(/^\//, "").split(/[?#]/)[0]));

// ---------- temas por sitio ----------

const THEMES = {
  taller: {
    section: "py-lg-9 py-6 bg-white",
    sectionAlt: "py-lg-9 py-6 bg-stone border-top border-bottom",
    card: "card border h-100 bg-white",
    btn: "btn btn-maker",
    btnAlt: "btn btn-outline-dark",
    muted: "text-muted",
    eyebrow: "eyebrow d-block mb-2 text-secondary",
    table: "table table-bordered bg-white align-middle mb-0",
    accent: "text-secondary",
    heading: "display-6",
    formControl: "form-control bg-white",
    formSelect: "form-select bg-white",
    formCard: "card border bg-stone p-4 p-lg-5",
    breadcrumb: "breadcrumb-taller",
  },
  dev: {
    section: "py-5 py-lg-6",
    sectionAlt: "py-5 py-lg-6 section-surface",
    card: "card card-dark h-100",
    btn: "btn btn-dev",
    btnAlt: "btn btn-outline-dark",
    muted: "text-soft",
    eyebrow: "eyebrow d-block mb-2 text-dev",
    table: "table table-bordered bg-white align-middle mb-0",
    accent: "text-dev",
    heading: "display-6",
    formControl: "form-control form-control-dark",
    formSelect: "form-select form-select-dark",
    formCard: "card card-dark p-4 p-lg-5",
    breadcrumb: "breadcrumb-dev",
  },
};

// ---------- fábrica de helpers ----------

function createHelpers(ctx) {
  const { config, site, page, pending } = ctx;
  const t = THEMES[site] || THEMES.taller;
  const state = { faqRendered: false, zoneRendered: false, h1: 0 };

  const h = { esc, stripTags, money, t, state, config, site, page };

  /** Ruta absoluta dentro de un sitio: h.url('dtf/') -> '/3d/dtf/' */
  h.url = (p = "", s = site) => config.bases[s] + String(p).replace(/^\//, "");
  /** URL absoluta con dominio */
  h.abs = (p) => (/^https?:/.test(p) ? p : config.siteUrl + p);

  /** Registra un dato pendiente y deja un comentario HTML (no texto visible). */
  h.pending = (note) => {
    pending.add(`${ctx.outPath}: ${note}`);
    return `<!-- [PENDIENTE] ${esc(note)} -->`;
  };

  // ---- precios ----
  h.priceValue = (key) => config.prices[key];
  h.price = (key, opts = {}) => {
    const { prefix = "Desde", fallback = "Se cotiza según tu pedido" } = opts;
    const v = config.prices[key];
    if (v == null) return `${fallback}${h.pending(`precio "${key}"`)}`;
    return `${prefix} ${money(v)}`;
  };

  // ---- WhatsApp / CTA ----
  const contactPath = () => h.url("contacto/");
  h.waHref = (msg) => {
    const m = msg || page.waMsg || "Hola, quiero cotizar.";
    if (config.whatsapp) return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(m)}`;
    return `${contactPath()}?msg=${encodeURIComponent(m)}#cotizar`;
  };
  h.hasWa = () => Boolean(config.whatsapp);
  h.wa = (opts = {}) => {
    const {
      label,
      msg,
      cls = t.btn,
      where = "contenido",
      servicio = page.servicio || "",
    } = opts;
    if (!config.whatsapp) h.pending("número de WhatsApp (los CTA llevan al formulario)");
    const text = label || (config.whatsapp ? "Cotizar por WhatsApp" : "Pedir cotización");
    const icon = config.whatsapp ? "bi-whatsapp" : "bi-chat-dots";
    const ext = config.whatsapp ? ' target="_blank" rel="noopener"' : "";
    const ev = config.whatsapp ? "whatsapp_click" : "cta_cotizar_click";
    return `<a href="${esc(h.waHref(msg))}" class="${cls}" data-track="${ev}" data-cta-location="${esc(where)}" data-servicio="${esc(servicio)}"${ext}><i class="bi ${icon} me-2" aria-hidden="true"></i>${esc(text)}</a>`;
  };

  // ---- imágenes ----
  h.img = (src, alt, opts = {}) => {
    const { cls = "img-fluid", eager = false, sizes = "(min-width: 992px) 50vw, 100vw" } = opts;
    if (!alt) throw new Error(`Imagen sin alt: ${src} en ${ctx.outPath}`);
    const d = imageDims(src);
    const wh = d ? ` width="${d[0]}" height="${d[1]}"` : "";
    const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
    const tag = `<img src="${esc(src)}" alt="${esc(alt)}" class="${cls}"${wh}${load} decoding="async" />`;
    const webp = src.replace(/\.(jpe?g|png)$/i, ".webp");
    if (webp !== src && fileExists(webp)) {
      return `<picture><source srcset="${esc(webp)}" type="image/webp" sizes="${sizes}" />${tag}</picture>`;
    }
    return tag;
  };

  // ---- bloques de maquetación ----

  h.eyebrow = (text) => `<span class="${t.eyebrow}">${text}</span>`;

  h.section = ({ id = "", eyebrow = "", title = "", intro = "", alt = false, cls = "", inner = "", center = false }) => `
      <section${id ? ` id="${id}"` : ""} class="${alt ? t.sectionAlt : t.section} ${cls}">
        <div class="container">
          ${
            title || eyebrow || intro
              ? `<div class="row mb-4 mb-lg-5${center ? " justify-content-center text-center" : ""}">
            <div class="col-lg-8">
              ${eyebrow ? h.eyebrow(eyebrow) : ""}
              ${title ? `<h2 class="${t.heading} mb-3">${title}</h2>` : ""}
              ${intro ? `<p class="lead ${t.muted} mb-0">${intro}</p>` : ""}
            </div>
          </div>`
              : ""
          }
          ${inner}
        </div>
      </section>`;

  /** Hero con el único H1 de la página. */
  h.hero = ({ eyebrow = "", title, lead = "", image, alt, ctas = "", badges = [] }) => {
    state.h1++;
    const badgeHtml = badges.length
      ? `<ul class="list-unstyled d-flex flex-wrap gap-2 mb-4">${badges
          .map((b) => `<li class="hero-badge">${b}</li>`)
          .join("")}</ul>`
      : "";
    return `
      <section class="page-hero ${site === "dev" ? "page-hero--dev" : "page-hero--taller"}">
        <div class="container">
          <div class="row align-items-center g-4 g-lg-5">
            <div class="col-lg-6">
              ${eyebrow ? h.eyebrow(eyebrow) : ""}
              <h1 class="display-5 mb-3">${title}</h1>
              ${lead ? `<p class="lead ${t.muted} mb-4">${lead}</p>` : ""}
              ${badgeHtml}
              <div class="d-flex flex-wrap gap-2">${ctas || h.wa({ where: "hero" })}</div>
            </div>
            <div class="col-lg-6">
              ${image ? `<div class="page-hero__media">${h.img(image, alt, { eager: true, cls: "w-100 h-100" })}</div>` : ""}
            </div>
          </div>
        </div>
      </section>`;
  };

  /** Bloque "precio desde / de qué depende el precio". */
  h.priceBox = ({ title = "¿Cuánto cuesta?", priceKey, factors = [], note = "" }) => `
      <div class="${t.card} p-4 p-lg-5">
        <h2 class="h3 mb-3">${title}</h2>
        ${priceKey ? `<p class="fs-4 fw-semibold mb-3 ${t.accent}">${h.price(priceKey)}</p>` : ""}
        ${
          factors.length
            ? `<p class="${t.muted} mb-2">El precio depende de:</p>
        <ul class="mb-3">${factors.map((f) => `<li>${f}</li>`).join("")}</ul>`
            : ""
        }
        ${note ? `<p class="${t.muted} small mb-0">${note}</p>` : ""}
      </div>`;

  /** Tabla comparativa con caption accesible. */
  h.compare = ({ caption, head, rows }) => `
      <div class="table-responsive">
        <table class="${t.table} compare-table">
          <caption class="${t.muted} small">${caption}</caption>
          <thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
          <tbody>${rows
            .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`)
            .join("")}</tbody>
        </table>
      </div>`;

  /** Proceso en pasos. */
  h.steps = (steps) => `
      <ol class="row g-4 list-unstyled steps mb-0">
        ${steps
          .map(
            (s, i) => `<li class="col-md-6 col-lg-${12 / Math.min(steps.length, 4)}">
          <div class="${t.card} p-4">
            <span class="step-num ${t.accent}">${i + 1}</span>
            <h3 class="h5 mb-2">${s.title}</h3>
            <p class="${t.muted} small mb-0">${s.text}</p>
          </div>
        </li>`
          )
          .join("")}
      </ol>`;

  /** Tarjetas de enlace (para quién es, servicios relacionados…). */
  h.cards = (items, { cols = 3 } = {}) => `
      <div class="row g-4">
        ${items
          .map(
            (c) => `<div class="col-md-6 col-lg-${12 / cols}">
          <div class="${t.card}${c.href ? " card-link" : ""}">
            ${c.img ? `<div class="${site === "dev" ? "project-thumb" : "product-thumb-wrap"}">${h.img(c.img, c.alt || stripTags(c.title), { cls: "w-100 h-100", sizes: "(min-width: 992px) 33vw, 100vw" })}</div>` : ""}
            <div class="card-body p-4 d-flex flex-column">
              ${c.icon ? `<i class="bi ${c.icon} fs-2 ${t.accent} mb-3" aria-hidden="true"></i>` : ""}
              ${c.eyebrow ? `<p class="text-uppercase text-xs fw-bold ${t.accent} mb-2">${c.eyebrow}</p>` : ""}
              <h3 class="h5 mb-2">${c.href ? `<a href="${esc(c.href)}" class="stretched-link">${c.title}</a>` : c.title}</h3>
              <p class="${t.muted} small mb-0">${c.text}</p>
            </div>
          </div>
        </div>`
          )
          .join("")}
      </div>`;

  /** Galería de trabajos reales (alt obligatorio). */
  h.gallery = (items) => `
      <div class="row g-3">
        ${items
          .map(
            (g) => `<figure class="col-6 col-lg-${items.length >= 4 ? 3 : 4} mb-0">
          <div class="product-thumb-wrap">${h.img(g.src, g.alt, { cls: "w-100 h-100", sizes: "(min-width: 992px) 25vw, 50vw" })}</div>
          ${g.caption ? `<figcaption class="small ${t.muted} mt-2">${g.caption}</figcaption>` : ""}
        </figure>`
          )
          .join("")}
      </div>`;

  /** Lista con viñetas de check. */
  h.checklist = (items) =>
    `<ul class="checklist list-unstyled mb-0">${items
      .map((i) => `<li><i class="bi bi-check2 ${t.accent} me-2" aria-hidden="true"></i>${i}</li>`)
      .join("")}</ul>`;

  /** Preguntas frecuentes (datos en page.faq; el schema FAQPage lo agrega el layout). */
  h.faq = ({ title = "Preguntas frecuentes", alt = true } = {}) => {
    if (!page.faq || !page.faq.length) return "";
    state.faqRendered = true;
    const id = "faq-" + (page.path || "inicio").replace(/[^a-z0-9]+/gi, "-");
    const items = page.faq
      .map(
        (f, i) => `
          <div class="accordion-item">
            <h3 class="accordion-header" id="${id}-h${i}">
              <button class="accordion-button${i ? " collapsed" : ""}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-c${i}" aria-expanded="${i ? "false" : "true"}" aria-controls="${id}-c${i}">${f.q}</button>
            </h3>
            <div id="${id}-c${i}" class="accordion-collapse collapse${i ? "" : " show"}" aria-labelledby="${id}-h${i}">
              <div class="accordion-body">${f.a}</div>
            </div>
          </div>`
      )
      .join("");
    return h.section({
      id: "preguntas",
      alt,
      eyebrow: "Dudas comunes",
      title,
      inner: `<div class="row"><div class="col-lg-9"><div class="accordion faq-accordion" id="${id}">${items}</div></div></div>`,
    });
  };

  /** Zona y entrega (Sitio A). */
  h.zone = ({ alt = false } = {}) => {
    state.zoneRendered = true;
    return h.section({
      id: "zona",
      alt,
      eyebrow: "Zona y entrega",
      title: "Entrega en Río Verde, Ciudad Fernández y San Luis Potosí",
      intro:
        "Taller en Río Verde, S.L.P. Entregamos en persona en la zona Media y coordinamos envío a la capital potosina y a todo México.",
      inner: h.cards(
        [
          {
            icon: "bi-geo-alt",
            title: "Río Verde",
            text: "Base del taller: entrega directa en persona y atención para dudas antes de producir.",
            href: h.url("rio-verde/", "taller"),
          },
          {
            icon: "bi-signpost-split",
            title: "Ciudad Fernández",
            text: "Municipio vecino de Río Verde: entrega directa en un punto que acordamos.",
            href: h.url("ciudad-fernandez/", "taller"),
          },
          {
            icon: "bi-buildings",
            title: "San Luis Potosí capital",
            text: "Entrega directa coordinada o envío por paquetería; la cotización y el diseño se resuelven a distancia.",
            href: h.url("san-luis-potosi/", "taller"),
          },
          {
            icon: "bi-truck",
            title: "Envíos a todo México",
            text: "Mandas tu archivo o diseño por mensaje y recibes la pieza en tu domicilio por paquetería.",
            href: h.url("contacto/", "taller"),
          },
        ],
        { cols: 4 }
      ),
    });
  };

  /** Franja final de CTA (sin callejones). */
  h.ctaBand = ({ title = "¿Listo para cotizar?", text = "", msg, secondary = "" } = {}) => `
      <section class="cta-band ${site === "dev" ? "cta-band--dev" : "cta-band--taller"} py-5 py-lg-6">
        <div class="container">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <h2 class="h1 mb-2">${title}</h2>
              ${text ? `<p class="mb-0 opacity-75">${text}</p>` : ""}
            </div>
            <div class="col-lg-5 d-flex flex-wrap gap-2 justify-content-lg-end">
              ${h.wa({ msg, where: "cta-final", cls: site === "dev" ? "btn btn-dev btn-lg" : "btn btn-light btn-lg" })}
              ${secondary}
            </div>
          </div>
        </div>
      </section>`;

  /**
   * Tarjetas de los productos propios (config.products). Cada una conserva el
   * color y el logo de su marca dentro del sistema de diseño de Mardxc.
   */
  h.products = ({ where = "productos", headingTag = "h3" } = {}) => `
      <div class="row g-4">
        ${config.products
          .map(
            (p) => `<div class="col-lg-6">
          <article class="product-tile h-100" style="--product: ${p.color}; --product-soft: ${p.colorSoft};">
            <div class="product-tile__media">${h.img(p.image, p.imageAlt, { cls: "w-100 h-100", sizes: "(min-width: 992px) 50vw, 100vw" })}</div>
            <div class="product-tile__body">
              <div class="d-flex align-items-center gap-3 mb-3">
                <span class="product-tile__logo"><img src="${p.logo}" alt="" width="40" height="40" /></span>
                <div class="me-auto">
                  <${headingTag} class="h4 mb-0">${esc(p.name)}</${headingTag}>
                  <p class="product-tile__tagline mb-0">${esc(p.tagline)}</p>
                </div>
                <span class="product-tile__status d-none d-sm-inline-flex">${esc(p.status)}</span>
              </div>
              <p class="text-soft mb-3">${esc(p.summary)}</p>
              <p class="font-mono small text-soft mb-4">${esc(p.kind)} · ${esc(p.domain)}</p>
              <div class="d-flex flex-wrap gap-2 mt-auto">
                <a href="${p.url}" class="btn btn-product" target="_blank" rel="noopener" data-track="product_click" data-cta-location="${esc(where)}" data-servicio="${p.key}">Abrir ${esc(p.name)} <i class="bi bi-box-arrow-up-right ms-1" aria-hidden="true"></i></a>
                <a href="${h.url(p.caseStudy, "dev")}" class="btn btn-outline-dark">Caso de estudio</a>
              </div>
            </div>
          </article>
        </div>`
          )
          .join("")}
      </div>`;

  /** Enlaces relacionados. */
  h.related = (links, title = "También te puede interesar") => `
      <nav aria-label="${esc(title)}" class="related-links">
        <p class="fw-semibold mb-2">${title}</p>
        <ul class="list-inline mb-0">${links
          .map((l) => `<li class="list-inline-item mb-2"><a class="${t.btnAlt} btn-sm" href="${esc(l.href)}">${l.label}</a></li>`)
          .join("")}</ul>
      </nav>`;

  /** Contenido largo (artículos de ayuda/blog). */
  h.prose = (html) => `<div class="prose">${html}</div>`;

  /** Formulario de cotización / contacto (Formspree) con eventos GA4. */
  h.quoteForm = ({ id = "cotizacion", origen, servicios = [], fileField = false, extra = "", submitLabel = "Enviar solicitud" }) => {
    const fc = t.formControl;
    const fs_ = t.formSelect;
    const fileHtml = fileField
      ? config.formFileUploads
        ? `<div class="col-12">
              <label for="${id}-archivo" class="form-label small fw-medium">Archivo 3D o foto de referencia (STL, OBJ, 3MF, JPG, PNG)</label>
              <input id="${id}-archivo" type="file" name="archivo" class="${fc}" accept=".stl,.obj,.3mf,image/*" data-track-file="${id}" />
            </div>`
        : `<div class="col-12">
              <label for="${id}-archivo" class="form-label small fw-medium">Enlace a tu archivo 3D o foto (STL, OBJ, 3MF, JPG o PNG)</label>
              <input id="${id}-archivo" type="url" name="enlace_archivo" class="${fc}" placeholder="https://drive.google.com/… o https://www.printables.com/…" data-track-file-link="${id}" />
              <div class="form-text ${t.muted}">Súbelo a Google Drive, WeTransfer, Printables o Thingiverse y pega aquí el enlace. Si no tienes archivo, describe tu idea o manda una foto por mensaje.</div>
            </div>`
      : "";
    return `
      <form action="${config.formspreeEndpoint}" method="POST" data-lead-form="${id}" class="${t.formCard}"${config.formFileUploads && fileField ? ' enctype="multipart/form-data"' : ""}>
        <input type="hidden" name="origen" value="${esc(origen || ctx.outPath)}" />
        <input type="hidden" name="_subject" value="Cotización desde ${esc(page.title)}" />
        <div class="row g-3">
          <div class="col-md-6">
            <label for="${id}-nombre" class="form-label small fw-medium">Nombre</label>
            <input id="${id}-nombre" type="text" name="name" class="${fc}" autocomplete="name" required />
          </div>
          <div class="col-md-6">
            <label for="${id}-contacto" class="form-label small fw-medium">Correo o WhatsApp</label>
            <input id="${id}-contacto" type="text" name="_replyto" class="${fc}" autocomplete="email" required />
          </div>
          ${
            servicios.length
              ? `<div class="col-12">
            <label for="${id}-servicio" class="form-label small fw-medium">¿Qué necesitas?</label>
            <select id="${id}-servicio" name="servicio" class="${fs_}" data-prefill="servicio">
              ${servicios.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}
            </select>
          </div>`
              : ""
          }
          ${extra}
          ${fileHtml}
          <div class="col-12">
            <label for="${id}-mensaje" class="form-label small fw-medium">Detalles</label>
            <textarea id="${id}-mensaje" name="message" rows="4" class="${fc}" data-prefill="msg" required placeholder="Cantidad, medidas o tallas, colores, fecha en que lo necesitas y ciudad de entrega."></textarea>
          </div>
          <div class="col-12 text-end">
            <button type="submit" class="${t.btn} px-5">${submitLabel}</button>
          </div>
        </div>
      </form>`;
  };

  return h;
}

module.exports = { createHelpers, esc, stripTags, money, imageDims, fileExists, THEMES, ROOT };
