"use strict";

// Hub raíz (mardxc.github.io/): marca personal que reúne todo el ecosistema Mardxc:
// Desarrollo (/dev/), Taller 3D (/3d/) y los productos propios Zynia y Mard3DCalc.
// La barra de ecosistema, el navbar y el footer los pone el layout "hub" (mismo shell que /dev y /3d).

const SOFTWARE = [
  { img: "/dev/img/home/logistica-erp.PNG", alt: "Pantalla del sistema web de logística con rastreo GPS de unidades", tag: "Web · ERP y GPS", title: "Sistema de logística", text: "Control operativo y administrativo con rastreo GPS de unidades en interfaz web.", href: "/dev/proyectos/sistema-de-logistica/" },
  { img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de incidencias del personal", tag: "Móvil · iOS y Android", title: "Gestión de personal", text: "App móvil para administrar y dar seguimiento a incidencias del personal.", href: "/dev/proyectos/gestion-de-personal/" },
  { img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina para empleados", tag: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Consulta de nómina para empleados, sistema de referidos, quizzes y puntos.", href: "/dev/proyectos/gestion-de-nominas/" },
  { img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", tag: "Ecommerce · Móvil", title: "Akire Shop", text: "App de comercio electrónico con favoritos, notificaciones y atención directa.", href: "/dev/proyectos/akire-shop/" },
];

const TALLER = [
  { img: "/3d/assets/images/hero-3d-1.jpg", alt: "Figuras, soportes y litofanías en impresión 3D", tag: "Impresión 3D", title: "Figuras, setup y litofanías", text: "Coleccionables gamer/anime, soportes de escritorio, llaveros y lámparas con foto en PLA y resina.", href: "/3d/impresion-3d/", link: "Impresión 3D por encargo" },
  { img: "/3d/assets/images/custom-dtf.jpg", alt: "Playeras y tote bags estampadas con DTF", tag: "DTF textil", title: "Playeras, hoodies y totes", text: "Estampado full color de alta durabilidad sobre prendas claras u oscuras, desde una pieza o por lote.", href: "/3d/dtf/", link: "DTF textil" },
  { img: "/3d/assets/images/custom-sublimacion.jpg", alt: "Tazas, termos y mousepads personalizados por sublimación", tag: "Sublimación", title: "Tazas, termos y mousepads", text: "Impresión permanente integrada al material para regalos, escritorios y kits de marca.", href: "/3d/sublimacion/", link: "Sublimación" },
  { img: "/3d/assets/images/custom-bordado.jpg", alt: "Gorras y prendas con bordado personalizado", tag: "Bordado", title: "Gorras, polos y parches", text: "Bordado computarizado con hilo de alta resistencia y relieve profesional para logotipos y diseños.", href: "/3d/bordado/", link: "Bordado personalizado" },
];

const sectionHead = (h, { num, eyebrow, title, intro, cta = "", accent = "text-accent" }) => `
          <div class="row align-items-end justify-content-between mb-5 g-4">
            <div class="col-lg-7">
              <span class="eyebrow d-block mb-2 ${accent}">${num} / ${eyebrow}</span>
              <h2 class="display-6 mb-${intro ? "3" : "0"}">${title}</h2>
              ${intro ? `<p class="text-soft mb-0">${intro}</p>` : ""}
            </div>
            ${cta ? `<div class="col-lg-auto">${cta}</div>` : ""}
          </div>`;

module.exports = {
  path: "",
  title: "Mardxc | Desarrollo, apps propias, impresión 3D y personalizados",
  description:
    "Angel Medina Ferretiz (@mardxcx): software a la medida, las apps Zynia y Mard3DCalc, e impresión 3D, DTF, sublimación y bordado desde Río Verde, S.L.P.",
  image: "/3d/assets/images/workshop-banner.jpg",
  imageAlt: "Estación de trabajo de Mardxc: desarrollo de software e impresión 3D",
  scripts: ["/assets/js/brand.min.js"],
  schema: (h) => [
    {
      "@type": "WebSite",
      "@id": h.abs("/") + "#sitio",
      url: h.abs("/"),
      name: "Mardxc",
      inLanguage: "es-MX",
      publisher: { "@id": h.abs(h.url("", "dev")) + "#persona" },
    },
    {
      "@type": "Person",
      "@id": h.abs(h.url("", "dev")) + "#persona",
      name: h.config.person.name,
      alternateName: h.config.person.alternateName,
      url: h.abs("/"),
      sameAs: [h.config.dev.instagram, h.config.dev.linkedin, h.config.dev.github, h.config.dev.facebook],
      owns: { "@id": h.abs(h.url("", "taller")) + "#negocio" },
    },
    ...h.config.products.map((p) => ({
      "@type": "SoftwareApplication",
      name: p.name,
      description: p.summary,
      url: p.url,
      image: h.abs(p.og),
      applicationCategory: "BusinessApplication",
      operatingSystem: p.kind.split("·")[1].trim(),
      inLanguage: "es-MX",
      author: { "@id": h.abs(h.url("", "dev")) + "#persona" },
    })),
  ],
  body: (h) => `
    <main id="contenido">
      <!-- Hero -->
      <section id="inicio" class="hero-section">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-6">
              <div class="d-flex flex-wrap gap-2 mb-4">
                <span class="pillar-tag pillar-tag--dev"><i class="bi bi-terminal" aria-hidden="true"></i> Dev</span>
                <span class="pillar-tag pillar-tag--product"><i class="bi bi-grid-1x2" aria-hidden="true"></i> Productos</span>
                <span class="pillar-tag pillar-tag--maker"><i class="bi bi-printer" aria-hidden="true"></i> Maker 3D &amp; Custom</span>
                <span class="pillar-tag"><i class="bi bi-controller" aria-hidden="true"></i> Gamer</span>
              </div>

              <h1 class="display-4 lh-sm mb-3">Código a la medida, apps propias y piezas físicas personalizadas.</h1>
              <p class="lead text-soft mb-4">
                Soy <strong class="text-body">Angel Medina Ferretiz</strong>
                (<a href="${h.config.dev.instagram}" target="_blank" rel="noopener noreferrer" class="font-mono">@mardxcx</a>),
                desarrollador de software freelance y maker desde San Luis Potosí, México. Construyo sistemas para
                clientes, opero mis propios productos (<strong class="text-body">Zynia</strong> y
                <strong class="text-body">Mard3DCalc</strong>) y produzco piezas en impresión 3D, DTF, sublimación y bordado.
              </p>

              <div class="d-flex flex-wrap gap-2 mb-5">
                <a href="/dev/" class="btn btn-dev"><i class="bi bi-laptop me-2" aria-hidden="true"></i>Desarrollo de software</a>
                <a href="#productos" class="btn btn-outline-dark"><i class="bi bi-grid-1x2 me-2" aria-hidden="true"></i>Mis productos</a>
                <a href="/3d/" class="btn btn-maker"><i class="bi bi-box me-2" aria-hidden="true"></i>Taller 3D</a>
              </div>

              <div class="row g-3 pt-3 stat-row">
                <div class="col-sm-4 col-6">
                  <div class="eyebrow">Digital</div>
                  <div class="fw-medium text-body">Web, iOS y Android</div>
                </div>
                <div class="col-sm-4 col-6">
                  <div class="eyebrow">Productos</div>
                  <div class="fw-medium text-body">Zynia · Mard3DCalc</div>
                </div>
                <div class="col-sm-4 col-12">
                  <div class="eyebrow">Físico</div>
                  <div class="fw-medium text-body">3D, DTF, sublimación y bordado</div>
                </div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="hero-frame">
                ${h.img("/3d/assets/images/workshop-banner.jpg", "Estación de trabajo híbrida de Angel Medina Ferretiz: desarrollo de software e impresión 3D", { eager: true, cls: "" })}
                <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 pt-4">
                  <div>
                    <div class="eyebrow text-maker">Estudio Mardxc</div>
                    <div class="small text-soft">Del editor de código al taller, todo bajo una misma marca personal.</div>
                  </div>
                  <a href="#ecosistema" class="btn btn-sm btn-outline-dark flex-shrink-0">Conoce el ecosistema</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Ecosistema -->
      <section id="ecosistema" class="section-surface py-5 py-lg-6">
        <div class="container py-lg-4">
          ${sectionHead(h, {
            num: "01",
            eyebrow: "Ecosistema Mardxc",
            title: "Cuatro frentes, una misma forma de construir",
            intro: `Cada línea de trabajo tiene su propio espacio para clientes y usuarios. En Instagram (<a href="${h.config.dev.instagram}" target="_blank" rel="noopener noreferrer">@mardxcx</a>) comparto el proceso detrás de todos.`,
          })}
          <div class="row g-4">
            <div class="col-md-6 col-xl-3">
              <a href="/dev/" class="eco-tile" style="--tile: var(--dev);">
                <span class="eco-tile__icon"><i class="bi bi-code-square" aria-hidden="true"></i></span>
                <span class="eyebrow text-soft mb-2">Servicio · /dev</span>
                <h3>Desarrollo de software</h3>
                <p>Páginas web, apps móviles y sistemas administrativos a la medida para negocios de todo México.</p>
                <span class="eco-tile__go">Ver portafolio y servicios →</span>
              </a>
            </div>
            <div class="col-md-6 col-xl-3">
              <a href="/3d/" class="eco-tile" style="--tile: var(--maker);">
                <span class="eco-tile__icon"><i class="bi bi-boxes" aria-hidden="true"></i></span>
                <span class="eyebrow text-soft mb-2">Taller · /3d</span>
                <h3>3D y personalizados</h3>
                <p>Impresión 3D en PLA y resina, DTF, sublimación y bordado desde Río Verde, con envíos a todo México.</p>
                <span class="eco-tile__go">Cotizar en el taller →</span>
              </a>
            </div>
            ${h.config.products
              .map(
                (p) => `<div class="col-md-6 col-xl-3">
              <a href="${p.url}" class="eco-tile" style="--tile: ${p.color};" target="_blank" rel="noopener" data-track="product_click" data-cta-location="hub-ecosistema" data-servicio="${p.key}">
                <span class="eco-tile__icon"><img src="${p.logo}" alt="" width="32" height="32" /></span>
                <span class="eyebrow text-soft mb-2">Producto · ${p.domain}</span>
                <h3>${p.name}</h3>
                <p>${p.tagline}. ${p.status}.</p>
                <span class="eco-tile__go">Abrir ${p.name} ↗</span>
              </a>
            </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Software -->
      <section id="software" class="py-5 py-lg-6">
        <div class="container py-lg-4">
          ${sectionHead(h, {
            num: "02",
            eyebrow: "Desarrollo de software",
            accent: "text-dev",
            title: "Aplicaciones y sistemas reales para clientes",
            intro: "Resumen del portafolio; cada proyecto tiene su caso con problema, solución y resultado.",
            cta: `<a href="/dev/proyectos/" class="btn btn-dev">Ver todos los proyectos <i class="bi bi-arrow-right ms-2" aria-hidden="true"></i></a>`,
          })}
          <div class="row g-4">
            ${SOFTWARE.map(
              (c) => `<div class="col-md-6 col-lg-3">
              <div class="card card-dark h-100">
                <div class="project-thumb">${h.img(c.img, c.alt, { cls: "", sizes: "(min-width: 992px) 25vw, (min-width: 768px) 50vw, 100vw" })}</div>
                <div class="card-body p-4">
                  <div class="eyebrow text-dev mb-2">${c.tag}</div>
                  <h3 class="h5 mb-2"><a href="${c.href}" class="stretched-link">${c.title}</a></h3>
                  <p class="small text-soft mb-0">${c.text}</p>
                </div>
              </div>
            </div>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Productos propios -->
      <section id="productos" class="section-surface py-5 py-lg-6">
        <div class="container py-lg-4">
          ${sectionHead(h, {
            num: "03",
            eyebrow: "Productos propios",
            accent: "text-soft",
            title: "Apps que diseño, programo y opero",
            intro: "Software propio en producción, cada uno con su marca. Nacen de problemas reales de negocios de servicios y de talleres de impresión 3D.",
          })}
          ${h.products({ where: "hub" })}
        </div>
      </section>

      <!-- Taller 3D -->
      <section id="tres-d" class="py-5 py-lg-6">
        <div class="container py-lg-4">
          ${sectionHead(h, {
            num: "04",
            eyebrow: "3D y artículos personalizados",
            accent: "text-maker",
            title: "Del archivo digital al objeto y la prenda en tus manos",
            intro: "Piezas en impresión 3D, estampado DTF, sublimación y bordado personalizado desde el taller en Río Verde, S.L.P.",
            cta: `<a href="/3d/" class="btn btn-maker">Ir al taller 3D <i class="bi bi-arrow-right ms-2" aria-hidden="true"></i></a>`,
          })}
          <div class="row g-4">
            ${TALLER.map(
              (c) => `<div class="col-md-6 col-lg-3">
              <div class="card card-stone h-100" style="--accent: var(--maker);">
                <div class="project-thumb">${h.img(c.img, c.alt, { cls: "", sizes: "(min-width: 992px) 25vw, (min-width: 768px) 50vw, 100vw" })}</div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="eyebrow text-maker mb-2">${c.tag}</div>
                  <h3 class="h5 mb-2">${c.title}</h3>
                  <p class="small text-soft mb-3">${c.text}</p>
                  <a href="${c.href}" class="mt-auto fw-medium small text-maker">${c.link} →</a>
                </div>
              </div>
            </div>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Contacto -->
      <section id="contacto" class="section-paper-2 py-5 py-lg-6">
        <div class="container py-lg-4">
          <div class="row g-5 align-items-start">
            <div class="col-lg-5">
              <span class="eyebrow d-block mb-2 text-accent">05 / Contacto directo</span>
              <h2 class="display-6 mb-3">¿Proyecto de software, producto o artículo personalizado?</h2>
              <p class="text-soft mb-4">
                Atiendo proyectos freelance de desarrollo web y móvil, dudas o alianzas sobre Zynia y Mard3DCalc,
                y encargos de impresión 3D, DTF, sublimación y bordado desde Río Verde y San Luis Potosí, México.
              </p>
              <p class="eyebrow text-soft mb-2">Cuentas y redes</p>
              <div class="d-flex flex-wrap gap-2">
                <a href="${h.config.dev.instagram}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram @mardxcx"><i class="bi bi-instagram" aria-hidden="true"></i></a>
                <a href="${h.config.dev.facebook}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook mardxcCoding"><i class="bi bi-facebook" aria-hidden="true"></i></a>
                <a href="${h.config.dev.linkedin}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="LinkedIn Mardxc"><i class="bi bi-linkedin" aria-hidden="true"></i></a>
                <a href="${h.config.dev.github}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="GitHub Mardxc"><i class="bi bi-github" aria-hidden="true"></i></a>
              </div>
            </div>

            <div class="col-lg-7">
              <div class="card p-4 p-lg-5">
                <form action="${h.config.formspreeEndpoint}" method="POST" data-lead-form="hub-contacto">
                  <input type="hidden" name="origen" value="sitio-padre-mardxc" />
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label for="hub-nombre" class="form-label small fw-medium">Nombre</label>
                      <input type="text" id="hub-nombre" name="name" class="form-control" placeholder="Tu nombre" autocomplete="name" required />
                    </div>
                    <div class="col-md-6">
                      <label for="hub-correo" class="form-label small fw-medium">Correo</label>
                      <input type="email" id="hub-correo" name="_replyto" class="form-control" placeholder="tu@correo.com" autocomplete="email" required />
                    </div>
                    <div class="col-12">
                      <label for="hub-area" class="form-label small fw-medium">Área de interés</label>
                      <select id="hub-area" name="area" class="form-select">
                        <option value="Software / App / Web">Desarrollo de software (web, app o sistema)</option>
                        <option value="Zynia">Zynia (agenda para barberías y salones)</option>
                        <option value="Mard3DCalc">Mard3DCalc (calculadora de impresión 3D)</option>
                        <option value="Impresion 3D">Impresión 3D (figuras, setup, litofanías)</option>
                        <option value="DTF / Sublimacion / Bordado">Personalizados (DTF, sublimación, bordado)</option>
                        <option value="Ambos / Colaboracion">Colaboración u otro tema</option>
                      </select>
                    </div>
                    <div class="col-12">
                      <label for="hub-mensaje" class="form-label small fw-medium">Mensaje</label>
                      <textarea id="hub-mensaje" name="message" rows="4" class="form-control" placeholder="Cuéntame brevemente qué necesitas construir, imprimir o personalizar…" required></textarea>
                    </div>
                    <div class="col-12 d-flex justify-content-end">
                      <button type="submit" class="btn btn-maker px-5">Enviar mensaje</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
`,
};
