"use strict";

// Contacto del Sitio A. Todos los CTA sin WhatsApp aterrizan en #cotizar con ?msg= precargado.
const SERVICIOS = [
  "Impresión 3D",
  "Diseño y modelado 3D",
  "Playeras personalizadas",
  "DTF textil",
  "DTF por metro",
  "Sublimación",
  "Bordado",
  "Uniformes",
  "Regalos personalizados",
  "Varias técnicas / Kit personalizado",
];

module.exports = {
  path: "contacto/",
  title: "Contacto y cotizaciones en Río Verde, SLP | Mardxc 3D",
  description:
    "Cotiza impresión 3D, playeras, DTF, sublimación o bordado: escríbenos desde Río Verde, Ciudad Fernández, San Luis Potosí o cualquier parte de México.",
  image: "/3d/assets/images/workshop-banner.jpg",
  imageAlt: "Taller Mardxc 3D & Personalizados",
  crumbs: [["Contacto", "contacto/"]],
  servicio: "contacto",
  waMsg: "Hola, quiero cotizar un trabajo personalizado.",
  body: (h) => {
    const c = h.config.taller;
    const wa = h.config.whatsapp
      ? `<li class="mb-3"><i class="bi bi-whatsapp me-2 text-secondary" aria-hidden="true"></i><a href="https://wa.me/${h.config.whatsapp}" target="_blank" rel="noopener" data-track="whatsapp_click" data-cta-location="contacto-nap">WhatsApp</a></li>`
      : h.pending("WhatsApp en bloque NAP de contacto");
    const email = h.config.email
      ? `<li class="mb-3"><i class="bi bi-envelope me-2 text-secondary" aria-hidden="true"></i><a href="mailto:${h.config.email}">${h.esc(h.config.email)}</a></li>`
      : h.pending("correo de contacto");
    const horario = h.config.horario
      ? `<li class="mb-3"><i class="bi bi-clock me-2 text-secondary" aria-hidden="true"></i>${h.esc(h.config.horario)}</li>`
      : h.pending("horario de atención en contacto");
    return `
      <section class="page-hero page-hero--taller">
        <div class="container">
          ${h.eyebrow("Contacto")}
          <h1 class="display-5 mb-3">Contacto y cotizaciones</h1>
          <p class="lead text-muted mb-0" style="max-width: 46rem;">Cuéntanos qué quieres imprimir, estampar o bordar. Te respondemos con técnica, precio y tiempo de entrega antes de producir.</p>
        </div>
      </section>

      <section id="cotizar" class="py-lg-9 py-6 bg-white">
        <div class="container">
          <div class="row g-5">
            <div class="col-lg-7">
              <h2 class="h3 mb-3">Formulario de cotización</h2>
              ${h.quoteForm({ id: "contacto-taller", origen: "contacto-3d", servicios: SERVICIOS })}
              <p class="small text-muted mt-3 mb-0">¿Tienes un archivo STL, OBJ o 3MF? Usa el <a class="text-secondary fw-semibold" href="${h.url("impresion-3d/cotizar/")}">cotizador de impresión 3D</a>.</p>
            </div>
            <div class="col-lg-5">
              <h2 class="h3 mb-3">${h.esc(c.brand)}</h2>
              <ul class="list-unstyled">
                <li class="mb-3"><i class="bi bi-geo-alt me-2 text-secondary" aria-hidden="true"></i>${c.locality}, ${c.region}, México</li>
                <li class="mb-3"><i class="bi bi-truck me-2 text-secondary" aria-hidden="true"></i>Entrega en Río Verde, Ciudad Fernández y San Luis Potosí; envíos a todo México</li>
                ${wa}
                ${email}
                ${horario}
                <li class="mb-3"><i class="bi bi-instagram me-2 text-secondary" aria-hidden="true"></i><a href="${c.instagram}" target="_blank" rel="noopener">@mardxcx en Instagram</a></li>
                <li class="mb-3"><i class="bi bi-facebook me-2 text-secondary" aria-hidden="true"></i><a href="${c.facebook}" target="_blank" rel="noopener">Facebook</a></li>
              </ul>
              <div class="card border bg-stone p-4 mt-4">
                <h3 class="h5 mb-2">Para cotizar más rápido</h3>
                ${h.checklist([
                  "Qué artículo o pieza quieres y cuántas piezas.",
                  "Tu diseño, logo, foto o archivo 3D.",
                  "Tallas, medidas o colores.",
                  "Fecha en que lo necesitas y ciudad de entrega.",
                ])}
                <p class="small text-muted mt-3 mb-0"><a href="${h.url("ayuda/")}#como-mandar-tu-diseno">Cómo mandar tu diseño para que salga nítido</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>

${h.zone({ alt: true })}
`;
  },
};
