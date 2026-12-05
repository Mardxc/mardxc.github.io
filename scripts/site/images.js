"use strict";

/**
 * Genera versiones .webp junto a cada JPG/PNG de las carpetas de imágenes.
 * Requiere sharp (opcional, no viene instalado):  npm i -D sharp
 * Después:  npm run images && npm run pages
 * h.img() detecta el .webp y sirve <picture> automáticamente.
 */

const fs = require("fs");
const path = require("path");

let sharp;
try {
  sharp = require("sharp");
} catch (e) {
  console.error("Falta sharp. Instálalo con: npm i -D sharp");
  process.exit(1);
}

const ROOT = path.resolve(__dirname, "..", "..");
const DIRS = ["3d/assets/images", "dev/img/home", "assets/img/productos"];

(async () => {
  for (const dir of DIRS) {
    const abs = path.join(ROOT, dir);
    for (const f of fs.readdirSync(abs)) {
      if (!/\.(jpe?g|png)$/i.test(f)) continue;
      const out = path.join(abs, f.replace(/\.(jpe?g|png)$/i, ".webp"));
      await sharp(path.join(abs, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
      const before = fs.statSync(path.join(abs, f)).size;
      const after = fs.statSync(out).size;
      console.log(`${dir}/${f} → .webp  ${Math.round(before / 1024)} KB → ${Math.round(after / 1024)} KB`);
    }
  }
})();
