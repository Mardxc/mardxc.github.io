"use strict";

module.exports = {
  path: "contacto/",
  title: "Cotiza tu página web o sistema en México | Mardxc Dev",
  description:
    "Cuéntame tu proyecto: landing page, sitio web para negocio, tienda en línea o software a medida. Recibe una propuesta por escrito con alcance, precio y fechas.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web desarrollado por Angel Medina Ferretiz",
  crumbs: [["Contacto", "contacto/"]],
  servicio: "contacto",
  waMsg: "Hola, quiero cotizar un proyecto web.",
  body: (h) => {
    const fc = h.t.formControl;
    const fs = h.t.formSelect;
    const extra = `
          <div class="col-md-6">
            <label for="proyecto-presupuesto" class="form-label small fw-medium">Presupuesto aproximado</label>
            <select id="proyecto-presupuesto" name="presupuesto" class="${fs}">
              <option value="Prefiero no decir">Prefiero no decir</option>
              <option value="Todavía no lo sé">Todavía no lo sé</option>
              <option value="Tengo un presupuesto definido">Tengo un presupuesto definido (lo indico en detalles)</option>
            </select>
          </div>
          <div class="col-md-6">
            <label for="proyecto-fecha" class="form-label small fw-medium">¿Para cuándo lo necesitas?</label>
            <input id="proyecto-fecha" type="text" name="fecha_deseada" class="${fc}" placeholder="Ej. en un mes, antes de mi lanzamiento…" />
          </div>
          <div class="col-12">
            <label for="proyecto-sitio" class="form-label small fw-medium">Sitio web o red social actual (opcional)</label>
            <input id="proyecto-sitio" type="text" name="sitio_actual" class="${fc}" placeholder="https://… o @tunegocio" />
          </div>`;
    return `
${h.hero({
  eyebrow: "Contacto",
  title: "Cotiza tu página web, tienda en línea o sistema",
  lead: "Cuéntame qué necesitas y te respondo con una propuesta por escrito: alcance, precio y fechas.",
  ctas: `<a href="#cotizar" class="btn btn-dev">Ir al formulario</a>${h.wa({ where: "hero", cls: "btn btn-outline-light", label: h.hasWa() ? "Escribir por WhatsApp" : "Mandar mensaje" })}`,
})}

<section id="cotizar" class="${h.t.section}">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-5">
        ${h.eyebrow("Formulario de proyecto")}
        <h2 class="display-6 mb-3">Platícame tu proyecto</h2>
        <p class="text-soft mb-4">Entre más detalles me compartas (qué vendes, a quién y qué quieres lograr), más precisa será la propuesta.</p>
        ${h.checklist([
          "Trabajo remoto para todo México.",
          "Propuesta por escrito antes de empezar.",
          "Revisas avances en un enlace de prueba.",
        ])}
        <hr class="border-secondary my-4" />
        <p class="fw-semibold mb-2">También me encuentras en</p>
        <div class="d-flex gap-2 mb-4">
          <a href="${h.config.dev.linkedin}" class="social-btn" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
          <a href="${h.config.dev.github}" class="social-btn" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github" aria-hidden="true"></i></a>
          <a href="${h.config.dev.instagram}" class="social-btn" target="_blank" rel="noopener" aria-label="Instagram @mardxcx"><i class="bi bi-instagram" aria-hidden="true"></i></a>
        </div>
        ${h.config.email ? `<p class="small text-soft mb-0"><i class="bi bi-envelope me-2" aria-hidden="true"></i><a href="mailto:${h.config.email}">${h.config.email}</a></p>` : h.pending("correo de contacto")}
        <p class="small text-soft mt-3 mb-0">¿Buscas impresión 3D o personalizados? <a class="text-dev" href="${h.url("contacto/", "taller")}">Cotiza en el taller</a>.</p>
      </div>
      <div class="col-lg-7">
        ${h.quoteForm({
          id: "proyecto",
          origen: "dev-contacto",
          servicios: ["Landing page", "Sitio web para negocio", "Tienda en línea", "Software a medida", "Otro"],
          extra,
          submitLabel: "Enviar proyecto",
        })}
      </div>
    </div>
  </div>
</section>
`;
  },
};
