# Mardxc — Marca Personal (`mardxc.github.io`)

Proyecto Node.js/Gulp unificado y listo para GitHub Pages de **Angel Medina Ferretiz** ([@mardxcx](https://www.instagram.com/mardxcx/)).

## Estructura del proyecto

- **Raíz (Proyecto Node.js principal):** `package.json`, `gulpfile.js`, `.browserslistrc`, `vendor/`, `.nojekyll`, `index.html`, `assets/`.
  - `index.html`: Hub de marca personal que conecta los pilares **Dev**, **Maker 3D & Personalizados** y **Gamer**.
- **Sección `/dev/`:** `dev/index.html`, `dev/scss/`, `dev/css/`, `dev/js/`, `dev/img/` (sin Node.js duplicado; utiliza `../vendor/` y es compilada desde el `gulpfile.js` raíz).
- **Sección `/3d/`:** `3d/index.html`, `3d/assets/` — Landing de **Impresión 3D y Personalizados** (PLA/resina, DTF textil, sublimación y bordado).

## Scripts disponibles (Node.js / Gulp)

- `npm start` — Ejecuta `gulp watch` con BrowserSync en `http://localhost:3000` observando raíz, `/dev` y `/3d`.
- `npm run build` — Ejecuta `gulp` (copia `vendor/`, compila `dev/scss` y minifica CSS/JS de todas las secciones).

> Los archivos compilados (`css/`, `js/`, `vendor/`) se mantienen versionados para que GitHub Pages sirva todo directamente sin requerir build remoto.
