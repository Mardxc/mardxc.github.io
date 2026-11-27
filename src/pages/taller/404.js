"use strict";

// 404 de todo el dominio (GitHub Pages sirve /404.html). No se indexa.
module.exports = {
  path: "404/",
  outFile: "404.html",
  noindex: true,
  title: "Página no encontrada | Mardxc 3D & Personalizados",
  description:
    "La página que buscas no existe o cambió de dirección. Visita la impresión 3D y los personalizados del taller, el desarrollo web o la página principal de Mardxc.",
  servicio: "404",
  body: (h) => `
      <section class="py-lg-10 py-6 bg-white">
        <div class="container text-center">
          ${h.eyebrow("Error 404")}
          <h1 class="display-5 mb-3">No encontramos esta página</h1>
          <p class="lead text-muted mx-auto mb-4" style="max-width: 40rem;">Puede que la dirección haya cambiado. Elige a dónde quieres ir:</p>
          <div class="d-flex flex-wrap gap-2 justify-content-center">
            <a class="btn btn-primary" href="${h.url("")}">Impresión 3D y personalizados</a>
            <a class="btn btn-outline-dark" href="${h.url("", "dev")}">Desarrollo web</a>
            <a class="btn btn-outline-dark" href="/">Inicio de Mardxc</a>
          </div>
        </div>
      </section>
`,
};
