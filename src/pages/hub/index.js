"use strict";

// Hub raíz (mardxc.github.io/): marca personal que enlaza al Sitio A (/3d/) y al Sitio B (/dev/).
// Cuerpo portado del index.html escrito a mano; el <head> SEO lo genera el layout "hub".
module.exports = {
  path: "",
  title: "Mardxc | Desarrollo web, impresión 3D y personalizados",
  description:
    "Angel Medina Ferretiz (@mardxcx): desarrollo web y software a la medida, e impresión 3D, DTF, sublimación y bordado desde Río Verde, San Luis Potosí.",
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
  ],
  body: (h) => `
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top brand-navbar py-3">
      <div class="container">
        <a class="navbar-brand d-flex flex-column lh-sm" href="#inicio">
          <span class="fw-bold text-uppercase" style="letter-spacing: 0.16em;">Mardxc</span>
          <span class="font-mono text-uppercase" style="font-size: 0.68rem; color: #b3aca3;"
            >Angel Medina Ferretiz</span
          >
        </a>

        <button
          class="navbar-toggler border-0"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#brandOffcanvas"
          aria-controls="brandOffcanvas"
          aria-label="Abrir menú"
        >
          <i class="bi bi-list fs-2 text-white"></i>
        </button>

        <div class="collapse navbar-collapse">
          <ul class="navbar-nav mx-auto gap-lg-2">
            <li class="nav-item"><a class="nav-link active" href="#inicio">Inicio</a></li>
            <li class="nav-item"><a class="nav-link" href="#sobre-mi">Marca Personal</a></li>
            <li class="nav-item"><a class="nav-link" href="#software">Software Dev</a></li>
            <li class="nav-item"><a class="nav-link" href="#tres-d">3D &amp; Personalizados</a></li>
            <li class="nav-item"><a class="nav-link" href="#contacto">Contacto</a></li>
          </ul>
          <div class="d-flex gap-2">
            <a href="/dev/" class="btn btn-sm btn-outline-light">
              <i class="bi bi-code-slash me-1"></i> Sitio Dev
            </a>
            <a href="/3d/" class="btn btn-sm btn-maker">
              <i class="bi bi-box-seam me-1"></i> 3D &amp; Custom
            </a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Mobile Offcanvas -->
    <div
      class="offcanvas offcanvas-end bg-dark text-white"
      tabindex="-1"
      id="brandOffcanvas"
      aria-labelledby="brandOffcanvasLabel"
    >
      <div class="offcanvas-header border-bottom border-secondary border-opacity-25">
        <h5 class="offcanvas-title text-uppercase" id="brandOffcanvasLabel" style="letter-spacing: 0.14em;">
          Mardxc
        </h5>
        <button
          type="button"
          class="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
          aria-label="Cerrar"
        ></button>
      </div>
      <div class="offcanvas-body d-flex flex-column justify-content-between">
        <ul class="navbar-nav gap-2 fs-5">
          <li class="nav-item"><a class="nav-link text-white" href="#inicio" data-bs-dismiss="offcanvas">Inicio</a></li>
          <li class="nav-item"><a class="nav-link text-white" href="#sobre-mi" data-bs-dismiss="offcanvas">Marca Personal</a></li>
          <li class="nav-item"><a class="nav-link text-white" href="#software" data-bs-dismiss="offcanvas">Software Dev</a></li>
          <li class="nav-item"><a class="nav-link text-white" href="#tres-d" data-bs-dismiss="offcanvas">3D &amp; Personalizados</a></li>
          <li class="nav-item"><a class="nav-link text-white" href="#contacto" data-bs-dismiss="offcanvas">Contacto</a></li>
        </ul>
        <div class="d-grid gap-2 pt-4 border-top border-secondary border-opacity-25">
          <a href="/dev/" class="btn btn-dev">Ir al Portafolio Dev</a>
          <a href="/3d/" class="btn btn-maker">Ir a 3D &amp; Personalizados</a>
        </div>
      </div>
    </div>

    <main>
      <!-- Hero -->
      <section id="inicio" class="hero-section">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-6">
              <div class="d-flex flex-wrap gap-2 mb-4">
                <span class="pillar-tag pillar-tag--dev font-mono">
                  <i class="bi bi-terminal"></i> Dev
                </span>
                <span class="pillar-tag pillar-tag--maker font-mono">
                  <i class="bi bi-printer"></i> Maker 3D &amp; Custom
                </span>
                <span class="pillar-tag font-mono text-white-50">
                  <i class="bi bi-controller"></i> Gamer
                </span>
              </div>

              <h1 class="display-4 fw-semibold lh-sm mb-3">
                Código a la medida y piezas físicas personalizadas.
              </h1>
              <p class="lead mb-4" style="color: #c5c0b9;">
                Soy <strong>Angel Medina Ferretiz</strong> (<a
                  href="https://www.instagram.com/mardxcx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-mono text-white text-decoration-underline"
                  >@mardxcx</a
                >), desarrollador de software freelance y maker desde San Luis Potosí, México.
                Conecto el desarrollo de apps y sistemas web con la creación de piezas en impresión
                3D y personalizados en DTF, sublimación y bordado.
              </p>

              <div class="d-flex flex-wrap gap-3 mb-5">
                <a href="/dev/" class="btn btn-dev">
                  <i class="bi bi-laptop me-2"></i>Portafolio Software Dev
                </a>
                <a href="/3d/" class="btn btn-maker">
                  <i class="bi bi-box me-2"></i>Landing 3D &amp; Personalizados
                </a>
              </div>

              <div class="row g-3 pt-3 border-top border-secondary border-opacity-25">
                <div class="col-sm-4 col-6">
                  <div class="font-mono small text-white-50">DIGITAL</div>
                  <div class="fw-medium">Web, iOS &amp; Android</div>
                </div>
                <div class="col-sm-4 col-6">
                  <div class="font-mono small text-white-50">FÍSICO</div>
                  <div class="fw-medium">3D, DTF, Sublimación &amp; Bordado</div>
                </div>
                <div class="col-sm-4 col-12">
                  <div class="font-mono small text-white-50">UBICACIÓN</div>
                  <div class="fw-medium">Río Verde · SLP · Qro</div>
                </div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="hero-frame">
                <img
                  src="/3d/assets/images/workshop-banner.jpg" width="1376" height="768" fetchpriority="high"
                  alt="Estación de trabajo híbrida de Angel Medina Ferretiz: desarrollo de software e impresión 3D"
                />
                <div class="p-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <div>
                    <div class="font-mono small" style="color: #d47f31;">ESTUDIO MARDXC</div>
                    <div class="small" style="color: #c5c0b9;">
                      Del editor de código al taller de personalización, todo bajo una misma marca personal.
                    </div>
                  </div>
                  <a href="#sobre-mi" class="btn btn-sm btn-outline-light flex-shrink-0">
                    Conoce más
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About Personal Brand -->
      <section id="sobre-mi" class="section-surface py-5 py-lg-6">
        <div class="container py-lg-4">
          <div class="row justify-content-between align-items-end mb-5 g-4">
            <div class="col-lg-7">
              <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                01 / Marca Personal
              </div>
              <h2 class="display-5 mb-0">Dos disciplinas, un mismo enfoque de construcción</h2>
            </div>
            <div class="col-lg-5">
              <p class="mb-0" style="color: #b3aca3;">
                En Instagram (<a
                  href="https://www.instagram.com/mardxcx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-white text-decoration-underline"
                  >@mardxcx</a
                >) comparto el proceso detrás de ambos mundos, mientras cada línea de trabajo tiene
                su espacio dedicado para clientes y encargos.
              </p>
            </div>
          </div>

          <div class="row g-4">
            <div class="col-md-6">
              <div class="card card-dark h-100 p-4 p-lg-5">
                <div class="d-flex align-items-center justify-content-between mb-4">
                  <span class="pillar-tag pillar-tag--dev font-mono">Pilar 01 · Software</span>
                  <i class="bi bi-code-square fs-3" style="color: #1d809f;"></i>
                </div>
                <h3 class="h3 mb-3">Desarrollo de Software Freelance</h3>
                <p style="color: #b3aca3;" class="mb-4">
                  Diseño y programación de páginas web, aplicaciones móviles (iOS y Android) y
                  sistemas administrativos a la medida: logística con rastreo GPS, gestión de
                  personal, nóminas y comercio electrónico.
                </p>
                <div class="mt-auto d-flex flex-wrap gap-2">
                  <a href="#software" class="btn btn-outline-light btn-sm">Ver proyectos</a>
                  <a href="/dev/" class="btn btn-dev btn-sm">Abrir sitio Dev completo</a>
                </div>
              </div>
            </div>

            <div class="col-md-6">
              <div class="card card-dark h-100 p-4 p-lg-5">
                <div class="d-flex align-items-center justify-content-between mb-4">
                  <span class="pillar-tag pillar-tag--maker font-mono">Pilar 02 · 3D &amp; Personalizados</span>
                  <i class="bi bi-boxes fs-3" style="color: #d47f31;"></i>
                </div>
                <h3 class="h3 mb-3">Impresión 3D, DTF, Sublimación &amp; Bordado</h3>
                <p style="color: #b3aca3;" class="mb-4">
                  Piezas en filamento PLA y resina (coleccionables gamer/anime, setup y litofanías),
                  además de textiles y artículos personalizados en DTF, sublimación y bordado a través
                  de <span class="text-white">@mardxcx</span>.
                </p>
                <div class="mt-auto d-flex flex-wrap gap-2">
                  <a href="#tres-d" class="btn btn-outline-light btn-sm">Ver catálogo</a>
                  <a href="/3d/" class="btn btn-maker btn-sm">Abrir landing 3D completa</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Software Work Reference -->
      <section id="software" class="py-5 py-lg-6">
        <div class="container py-lg-4">
          <div class="row align-items-end justify-content-between mb-5 g-4">
            <div class="col-lg-7">
              <div class="font-mono small text-uppercase mb-2" style="color: #6bc4e0;">
                02 / Trabajo como Desarrollador de Software
              </div>
              <h2 class="display-5 mb-2">Aplicaciones y sistemas reales en producción</h2>
              <p class="mb-0" style="color: #b3aca3;">
                Resumen del portafolio alojado en el sub-sitio <span class="font-mono">/dev</span>
                de <span class="font-mono">mardxc.github.io</span>.
              </p>
            </div>
            <div class="col-lg-auto">
              <a href="/dev/" class="btn btn-dev">
                Ir al sitio completo de Software <i class="bi bi-arrow-right ms-2"></i>
              </a>
            </div>
          </div>

          <div class="row g-4">
            <div class="col-md-6 col-lg-3">
              <div class="card card-dark h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="700" height="467" src="/dev/img/home/logistica-erp.PNG" alt="Pantalla del sistema web de logística con rastreo GPS de unidades" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small mb-2" style="color: #6bc4e0;">WEB · ERP &amp; GPS</div>
                  <h3 class="h5 mb-2"><a href="/dev/proyectos/sistema-de-logistica/" class="stretched-link text-white">Sistema de logística</a></h3>
                  <p class="small mb-0" style="color: #b3aca3;">
                    Control operativo y administrativo integral con rastreo GPS de unidades en interfaz web.
                  </p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-dark h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="700" height="467" src="/dev/img/home/app-gestion-personal.PNG" alt="App móvil de gestión de incidencias del personal" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small mb-2" style="color: #6bc4e0;">MÓVIL · iOS &amp; ANDROID</div>
                  <h3 class="h5 mb-2"><a href="/dev/proyectos/gestion-de-personal/" class="stretched-link text-white">Gestión de personal</a></h3>
                  <p class="small mb-0" style="color: #b3aca3;">
                    Aplicación móvil para administrar y dar seguimiento a incidencias del personal.
                  </p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-dark h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="700" height="467" src="/dev/img/home/app-gestion-nomina.PNG" alt="App de consulta de nómina para empleados" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small mb-2" style="color: #6bc4e0;">EMPRESARIAL · RRHH</div>
                  <h3 class="h5 mb-2"><a href="/dev/proyectos/gestion-de-nominas/" class="stretched-link text-white">Gestión de nóminas</a></h3>
                  <p class="small mb-0" style="color: #b3aca3;">
                    Consulta de nómina para empleados, sistema de referidos, quizzes y puntos.
                  </p>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-dark h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="700" height="467" src="/dev/img/home/app-tienda-ropa.PNG" alt="App de comercio electrónico Akire Shop" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small mb-2" style="color: #6bc4e0;">ECOMMERCE · MÓVIL</div>
                  <h3 class="h5 mb-2"><a href="/dev/proyectos/akire-shop/" class="stretched-link text-white">Akire Shop</a></h3>
                  <p class="small mb-0" style="color: #b3aca3;">
                    App de comercio electrónico con lista de favoritos, notificaciones y atención directa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3D & Personalized Work Reference -->
      <section id="tres-d" class="section-stone py-5 py-lg-6">
        <div class="container py-lg-4">
          <div class="row align-items-end justify-content-between mb-5 g-4">
            <div class="col-lg-7">
              <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                03 / Trabajo en 3D y Artículos Personalizados
              </div>
              <h2 class="display-5 mb-2">Del archivo digital al objeto y prenda en tus manos</h2>
              <p class="mb-0 text-muted">
                Explora la landing dedicada en <span class="font-mono">/3d</span> con piezas en
                impresión 3D, estampado DTF, sublimación y bordado personalizado vía
                <a
                  href="https://www.instagram.com/mardxcx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-mono text-dark text-decoration-underline"
                  >@mardxcx</a
                >.
              </p>
            </div>
            <div class="col-lg-auto">
              <a href="/3d/" class="btn btn-dark">
                Ir a la Landing de 3D &amp; Personalizados <i class="bi bi-arrow-right ms-2"></i>
              </a>
            </div>
          </div>

          <div class="row g-4">
            <div class="col-md-6 col-lg-3">
              <div class="card card-stone h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="1200" height="896" src="/3d/assets/images/hero-3d-1.jpg" alt="Figuras, soportes y litofanías en impresión 3D" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                    Impresión 3D
                  </div>
                  <h3 class="h5 mb-2">Figuras, Setup &amp; Litofanías</h3>
                  <p class="small text-muted mb-3">
                    Coleccionables gamer/anime, soportes de escritorio, llaveros y lámparas con foto en PLA y resina.
                  </p>
                  <a href="/3d/impresion-3d/" class="mt-auto fw-medium small text-dark">
                    Impresión 3D por encargo →
                  </a>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-stone h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="1200" height="896" src="/3d/assets/images/custom-dtf.jpg" alt="Playeras y tote bags estampadas con DTF" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                    DTF Textil
                  </div>
                  <h3 class="h5 mb-2">Playeras, Hoodies &amp; Totes</h3>
                  <p class="small text-muted mb-3">
                    Estampado full color de alta durabilidad sobre prendas claras u oscuras, desde una pieza o por lote.
                  </p>
                  <a href="/3d/dtf/" class="mt-auto fw-medium small text-dark">
                    DTF textil →
                  </a>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-stone h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="1200" height="896" src="/3d/assets/images/custom-sublimacion.jpg" alt="Tazas, termos y mousepads personalizados por sublimación" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                    Sublimación
                  </div>
                  <h3 class="h5 mb-2">Tazas, Termos &amp; Mousepads</h3>
                  <p class="small text-muted mb-3">
                    Impresión permanente integrada al material para regalos, escritorios y kits de marca.
                  </p>
                  <a href="/3d/sublimacion/" class="mt-auto fw-medium small text-dark">
                    Sublimación →
                  </a>
                </div>
              </div>
            </div>

            <div class="col-md-6 col-lg-3">
              <div class="card card-stone h-100">
                <div class="project-thumb">
                  <img loading="lazy" decoding="async" width="1200" height="896" src="/3d/assets/images/custom-bordado.jpg" alt="Gorras y prendas con bordado personalizado" />
                </div>
                <div class="card-body p-4 d-flex flex-column">
                  <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                    Bordado
                  </div>
                  <h3 class="h5 mb-2">Gorras, Polos &amp; Parches</h3>
                  <p class="small text-muted mb-3">
                    Bordado computarizado con hilo de alta resistencia y relieve profesional para logotipos y diseños.
                  </p>
                  <a href="/3d/bordado/" class="mt-auto fw-medium small text-dark">
                    Bordado personalizado →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact & Links -->
      <section id="contacto" class="py-5 py-lg-6">
        <div class="container py-lg-4">
          <div class="row g-5 align-items-start">
            <div class="col-lg-5">
              <div class="font-mono small text-uppercase mb-2" style="color: #d47f31;">
                04 / Contacto directo
              </div>
              <h2 class="display-5 mb-3">¿Proyecto de software o artículo personalizado?</h2>
              <p style="color: #b3aca3;" class="mb-4">
                Atiendo proyectos freelance de desarrollo web/móvil y encargos de impresión 3D, DTF,
                sublimación y bordado desde Río Verde y San Luis Potosí, México.
              </p>

              <div class="mb-4">
                <div class="font-mono small text-white-50 mb-2">CUENTAS Y REDES</div>
                <div class="d-flex flex-wrap gap-2">
                  <a
                    href="https://www.instagram.com/mardxcx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-btn"
                    title="Instagram @mardxcx"
                  >
                    <i class="bi bi-instagram"></i>
                  </a>
                  <a
                    href="https://www.facebook.com/mardxcCoding"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-btn"
                    title="Facebook mardxcCoding"
                  >
                    <i class="bi bi-facebook"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mardxc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-btn"
                    title="LinkedIn Mardxc"
                  >
                    <i class="bi bi-linkedin"></i>
                  </a>
                </div>
                <div class="small mt-3" style="color: #b3aca3;">
                  Instagram oficial (Dev + 3D + Personalizados):
                  <a
                    href="https://www.instagram.com/mardxcx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-white text-decoration-underline"
                    >@mardxcx</a
                  >
                </div>
              </div>
            </div>

            <div class="col-lg-7">
              <div class="card card-dark p-4 p-lg-5">
                <form action="https://formspree.io/f/xvovnwwn" method="POST" data-lead-form="hub-contacto">
                  <input type="hidden" name="origen" value="sitio-padre-mardxc" />
                  <div class="row g-3">
                    <div class="col-md-6">
                      <label for="hub-nombre" class="form-label small text-uppercase font-mono">Nombre</label>
                      <input
                        type="text"
                        id="hub-nombre"
                        name="name"
                        class="form-control form-control-dark"
                        placeholder="Tu nombre"
                        required
                      />
                    </div>
                    <div class="col-md-6">
                      <label for="hub-correo" class="form-label small text-uppercase font-mono">Correo</label>
                      <input
                        type="email"
                        id="hub-correo"
                        name="_replyto"
                        class="form-control form-control-dark"
                        placeholder="tu@correo.com"
                        required
                      />
                    </div>
                    <div class="col-12">
                      <label for="hub-area" class="form-label small text-uppercase font-mono">Área de interés</label>
                      <select id="hub-area" name="area" class="form-select form-select-dark">
                        <option value="Software / App / Web">Desarrollo de Software (Web / App / Sistema)</option>
                        <option value="Impresion 3D">Impresión 3D (Figuras / Setup / Litofanías)</option>
                        <option value="DTF / Sublimacion / Bordado">Personalizados (DTF / Sublimación / Bordado)</option>
                        <option value="Ambos / Colaboracion">Colaboración / Otro tema</option>
                      </select>
                    </div>
                    <div class="col-12">
                      <label for="hub-mensaje" class="form-label small text-uppercase font-mono">Mensaje</label>
                      <textarea
                        id="hub-mensaje"
                        name="message"
                        rows="4"
                        class="form-control form-control-dark"
                        placeholder="Cuéntame brevemente qué necesitas construir, imprimir o personalizar..."
                        required
                      ></textarea>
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

    <!-- Footer -->
    <footer class="py-4 border-top border-secondary border-opacity-25">
      <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small" style="color: #837a6d;">
        <div>&copy; ${new Date().getFullYear()} Mardxc — Angel Medina Ferretiz. San Luis Potosí, México.</div>
        <div class="d-flex gap-4">
          <a href="/dev/" class="text-white-50">Sitio Desarrollador</a>
          <a href="/3d/" class="text-white-50">Landing 3D &amp; Personalizados</a>
        </div>
      </div>
    </footer>

    `,
};
