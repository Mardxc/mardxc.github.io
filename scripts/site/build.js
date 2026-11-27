"use strict";

/**
 * Generador estático de páginas SEO.
 *   node scripts/site/build.js
 *
 * Lee src/pages/{hub,taller,dev}/**.js, aplica el layout de cada sitio y escribe
 * <base>/<path>/index.html. Después genera sitemap.xml, robots.txt y
 * src/PENDIENTES.md, y valida: un H1 por página, title/description únicos y con
 * longitud razonable, y que todo enlace interno exista.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const config = require("./config");
const { createHelpers, ROOT } = require("./helpers");
const { tallerLayout, devLayout, hubLayout } = require("./layouts");

const SRC = path.join(ROOT, "src", "pages");
const LAYOUTS = { taller: tallerLayout, dev: devLayout, hub: hubLayout };

const warnings = [];
const errors = [];
const pending = new Set();
// --lenient: enlaces rotos como aviso (útil mientras se escriben páginas nuevas)
const LENIENT = process.argv.includes("--lenient");

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return walk(p);
    return d.name.endsWith(".js") && !d.name.startsWith("_") ? [p] : [];
  });
}

function loadPages() {
  const pages = [];
  for (const site of Object.keys(LAYOUTS)) {
    for (const file of walk(path.join(SRC, site))) {
      delete require.cache[require.resolve(file)];
      let mod;
      try {
        mod = require(file);
      } catch (e) {
        if (!LENIENT) throw e;
        warnings.push(`${path.relative(ROOT, file)}: no se pudo cargar (${e.message.split("\n")[0]})`);
        continue;
      }
      for (const page of [].concat(mod)) pages.push({ ...page, site, srcFile: path.relative(ROOT, file) });
    }
  }
  return pages;
}

function outPathOf(page) {
  if (page.outFile) return "/" + page.outFile.replace(/^\//, "");
  return config.bases[page.site] + (page.path || "") + "index.html";
}

function render(page) {
  const outPath = outPathOf(page);
  const h = createHelpers({ config, site: page.site, page, pending, outPath });
  let body = page.body(h);
  if (page.faq && page.faq.length && !h.state.faqRendered) body += h.faq();
  const html = LAYOUTS[page.site](h, body);
  return { outPath, html, url: h.abs(h.url(page.path || "", page.site)), page };
}

function validate(results) {
  const titles = new Map();
  const descs = new Map();
  for (const r of results) {
    const { page, html, outPath } = r;
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) errors.push(`${outPath}: ${h1} etiquetas <h1> (debe haber exactamente 1)`);
    if (!page.title || !page.description) errors.push(`${outPath}: falta title o description`);
    if (page.title && (page.title.length > 65 || page.title.length < 25))
      warnings.push(`${outPath}: title de ${page.title.length} caracteres (objetivo 55–60)`);
    if (page.description && (page.description.length > 165 || page.description.length < 110))
      warnings.push(`${outPath}: description de ${page.description.length} caracteres (objetivo 150–160)`);
    if (titles.has(page.title)) errors.push(`${outPath}: title duplicado con ${titles.get(page.title)}`);
    if (descs.has(page.description)) errors.push(`${outPath}: description duplicada con ${descs.get(page.description)}`);
    titles.set(page.title, outPath);
    descs.set(page.description, outPath);
    const imgsNoAlt = html.match(/<img(?![^>]*\balt=)[^>]*>/g);
    if (imgsNoAlt) errors.push(`${outPath}: ${imgsNoAlt.length} imagen(es) sin alt`);
  }

  // Enlaces internos
  const generated = new Map(results.map((r) => [r.outPath, r.html]));
  for (const r of results) {
    // Anclas dentro de la misma página
    for (const m of r.html.matchAll(/href="#([^"]+)"/g)) {
      if (!r.html.includes(`id="${m[1]}"`)) (LENIENT ? warnings : errors).push(`${r.outPath}: ancla inexistente → #${m[1]}`);
    }
    const refs = [...r.html.matchAll(/(?:href|src|srcset)="(\/[^"/][^"]*|\/)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      const clean = decodeURI(ref.split(/[?#]/)[0]);
      const asIndex = clean.endsWith("/") ? clean + "index.html" : clean;
      if (generated.has(asIndex)) {
        const frag = ref.split("#")[1];
        if (frag && !generated.get(asIndex).includes(`id="${frag}"`))
          (LENIENT ? warnings : errors).push(`${r.outPath}: ancla inexistente → ${ref}`);
        continue;
      }
      if (fs.existsSync(path.join(ROOT, asIndex.replace(/^\//, "")))) continue;
      // assets minificados que genera gulp en el mismo build
      if (/\.min\.(css|js)$/.test(clean) && fs.existsSync(path.join(ROOT, clean.replace(/^\//, "").replace(".min.", ".")))) continue;
      (LENIENT ? warnings : errors).push(`${r.outPath}: enlace interno roto → ${ref}`);
    }
  }
}

function writeSitemap(results) {
  const lastmodFile = path.join(ROOT, "src", "lastmod.json");
  const prev = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, "utf8")) : {};
  const today = new Date().toISOString().slice(0, 10);
  const next = {};
  const urls = results
    .filter((r) => !r.page.noindex && !r.page.outFile)
    .sort((a, b) => a.url.localeCompare(b.url))
    .map((r) => {
      // El hash ignora el año del footer para no cambiar lastmod en cada build.
      const hash = crypto.createHash("sha1").update(r.html.replace(/&copy; \d{4}/g, "")).digest("hex").slice(0, 12);
      const old = prev[r.url];
      const lastmod = old && old.hash === hash ? old.lastmod : today;
      next[r.url] = { hash, lastmod };
      return `  <url><loc>${r.url}</loc><lastmod>${lastmod}</lastmod></url>`;
    });
  fs.writeFileSync(lastmodFile, JSON.stringify(next, null, 2) + "\n");
  fs.writeFileSync(
    path.join(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
  );
  fs.writeFileSync(
    path.join(ROOT, "robots.txt"),
    `User-agent: *\nAllow: /\nDisallow: /src/\nDisallow: /scripts/\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`
  );
  return urls.length;
}

function writePending() {
  const extra = [
    "scripts/site/config.js: confirmar marca definitiva del Sitio A (hoy \"" + config.taller.brand + "\")",
    `scripts/site/config.js: confirmar ancho útil del rollo DTF (hoy ${config.dtf.anchoCm} cm, valor de referencia de mercado)`,
    "Fotos reales por ciudad (Río Verde, Ciudad Fernández, San Luis Potosí) para las páginas locales",
    "Google Search Console: pegar el código en config.searchConsoleVerification y enviar /sitemap.xml",
    "GA4: marcar generate_lead y whatsapp_click como eventos clave (conversiones)",
    "Perfil de Empresa de Google (área de servicio Río Verde / Ciudad Fernández) con los mismos datos NAP",
    "Imágenes WebP: npm i -D sharp && npm run images (el sitio ya sirve .webp automáticamente si existe)",
  ];
  const byKey = new Map();
  for (const p of pending) {
    const [file, ...rest] = p.split(": ");
    const note = rest.join(": ");
    if (!byKey.has(note)) byKey.set(note, []);
    byKey.get(note).push(file);
  }
  const md = [
    "# Datos pendientes del sitio",
    "",
    "Generado por `npm run pages`. No se inventó ninguno de estos datos: mientras falten, el sitio",
    "funciona con un comportamiento seguro (CTA → formulario, precios → \"se cotiza\").",
    "",
    "## En config.js / contenido",
    "",
    ...[...byKey.entries()].map(([note, files]) => `- **${note}** — ${files.length} página(s): ${files.slice(0, 4).join(", ")}${files.length > 4 ? ", …" : ""}`),
    "",
    "## Tareas fuera del código",
    "",
    ...extra.map((e) => `- ${e}`),
    "",
  ].join("\n");
  fs.writeFileSync(path.join(ROOT, "src", "PENDIENTES.md"), md);
  return byKey.size;
}

function main() {
  const pages = loadPages();
  const results = pages.map(render);
  validate(results);

  if (errors.length) {
    console.error("\n✖ Errores:\n  " + errors.join("\n  "));
    process.exitCode = 1;
    return;
  }

  for (const r of results) {
    const file = path.join(ROOT, r.outPath.replace(/^\//, ""));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, r.html);
  }
  const n = writeSitemap(results);
  const p = writePending();

  if (warnings.length) console.warn("⚠ Avisos:\n  " + warnings.join("\n  "));
  console.log(`✔ ${results.length} páginas generadas, ${n} URLs en sitemap.xml, ${p} tipos de dato pendiente (src/PENDIENTES.md)`);
}

main();
