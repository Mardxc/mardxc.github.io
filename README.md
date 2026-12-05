# Mardxc — Marca Personal (`mardxc.github.io`)

Proyecto Node.js/Gulp unificado y listo para GitHub Pages de **Angel Medina Ferretiz** ([@mardxcx](https://www.instagram.com/mardxcx/)).
La estrategia SEO completa está en [`estrategia-seo-sitios-web.md`](estrategia-seo-sitios-web.md).

## Estructura: un dominio, dos sitios

| Ruta | Sitio | Objetivo |
|---|---|---|
| `/` | Hub de marca personal | Enlaza a los dos sitios |
| `/3d/…` | **Sitio A — Taller**: impresión 3D, DTF, sublimación, bordado, uniformes, regalos, páginas por ciudad, trabajos y ayuda | Cotizaciones (WhatsApp / formulario) |
| `/dev/…` | **Sitio B — Portafolio**: servicios de desarrollo, proyectos, precios, sobre mí y blog | Solicitudes de proyecto |

Cada sitio vive en su carpeta con su propia base (`scripts/site/config.js → bases`). Si alguno pasa a dominio propio,
se cambia la base y el dominio, y todos los enlaces, canonical y el sitemap se regeneran solos.

**Productos propios** (`config.products`): [Zynia](https://getzynia.com/) (agenda para barberías y salones) y
[Mard3DCalc](https://mard3dcalc.web.app/) (calculadora de costos de impresión 3D). Aparecen en el hub, en la portada de `/dev`,
con caso de estudio en `/dev/proyectos/zynia/` y `/dev/proyectos/mard3dcalc/`, y en la barra de ecosistema y el footer de todos los sitios.

## Sistema de diseño único

Los tres sitios comparten `assets/css/brand.css`: paleta cálida clara, Poppins + JetBrains Mono, y el mismo shell
(barra de ecosistema, navbar y footer, en `scripts/site/layouts.js`). Cada sitio solo cambia su acento
(`--accent`: naranja maker en `/` y `/3d`, teal en `/dev`); los productos conservan su color de marca en
`.product-tile`. `3d/assets/css/style.css` solo guarda componentes propios del taller (slider, calculadora DTF).

## Páginas generadas (SEO)

Las páginas HTML **no se editan a mano**: se generan desde `src/pages/` con `npm run pages`.

- `src/pages/{hub,taller,dev}/**.js` — una página por archivo (title, description, FAQ, servicio y cuerpo).
- `scripts/site/config.js` — **datos del negocio**: WhatsApp, horario, correo, precios "desde", mínimos, ancho DTF, GA4 y Search Console.
- `scripts/site/helpers.js` — componentes (hero con H1, precio, tabla comparativa, pasos, galería, FAQ, zona, CTA, formulario).
- `scripts/site/layouts.js` — `<head>` (canonical, Open Graph, `es-MX`, JSON-LD), navegación, migas y footer de cada sitio.
- `scripts/site/build.js` — escribe `<ruta>/index.html`, `sitemap.xml`, `robots.txt` y `src/PENDIENTES.md`, y **valida**: un solo H1, title/description únicos y con longitud correcta, imágenes con `alt` y enlaces internos existentes.

JSON-LD incluido: `LocalBusiness` (Sitio A), `Person` + `ProfessionalService` (Sitio B), `Service`, `FAQPage`,
`BreadcrumbList`, y `Product`/`Offer` solo donde hay precio público.

GA4 (`assets/js/site.js`): `whatsapp_click`, `cta_cotizar_click`, `cta_proyecto_click`, `generate_lead` y `file_upload`.

### Datos pendientes

Nada se inventa. Lo que falta (WhatsApp, precios, horario…) está en `null` en `config.js` y listado en
[`src/PENDIENTES.md`](src/PENDIENTES.md). Mientras falte, el sitio sigue funcionando: los botones de WhatsApp
llevan al formulario de cotización con el mensaje precargado y los precios dicen "se cotiza". Al completar un
dato en `config.js` y correr `npm run pages`, se activa en todas las páginas y en el schema.

## Scripts

- `npm start` — `gulp watch` con BrowserSync en `http://localhost:3000`; regenera las páginas al editar `src/pages` o `scripts/site`.
- `npm run build` — copia `vendor/`, compila `dev/scss`, minifica CSS/JS y genera las páginas (falla si hay enlaces rotos o H1 duplicados).
- `npm run pages` — solo genera páginas, sitemap y robots.
- `npm run images` — crea versiones `.webp` de las imágenes (requiere `npm i -D sharp`); las páginas las sirven solas en `<picture>`.

> Los archivos compilados y generados se mantienen versionados para que GitHub Pages sirva todo sin build remoto.
