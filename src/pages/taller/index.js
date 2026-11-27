"use strict";

// Inicio del Sitio A (taller). Reemplaza al 3d/index.html escrito a mano.
const slides = [
  {
    img: "/3d/assets/images/hero-3d-1.jpg",
    alt: "Soporte geométrico para control y busto coleccionable impresos en 3D",
    kicker: "Coleccionables y setup gamer",
    title: "Figuras y soportes impresos en 3D",
    text: "Piezas en PLA y resina para tu escritorio o vitrina, inspiradas en tus sagas favoritas.",
    href: "impresion-3d/figuras-personalizadas/",
    cta: "Ver figuras personalizadas",
  },
  {
    img: "/3d/assets/images/custom-dtf.jpg",
    alt: "Playera negra y tote bag personalizadas con estampado DTF",
    kicker: "DTF, sublimación y bordado",
    title: "Prendas y artículos personalizados",
    text: "Playeras, gorras, tote bags, tazas, termos y mousepads desde 1 pieza o por lote.",
    href: "playeras-personalizadas/",
    cta: "Ver playeras personalizadas",
  },
  {
    img: "/3d/assets/images/hero-3d-2.jpg",
    alt: "Kit de escritorio impreso en 3D: base para audífonos y organizador",
    kicker: "Organización de escritorio",
    title: "Accesorios funcionales para tu setup",
    text: "Bases para audífonos, organizadores modulares y charolas para mantener limpio tu espacio.",
    href: "impresion-3d/refacciones-y-piezas-funcionales/",
    cta: "Ver piezas funcionales",
  },
  {
    img: "/3d/assets/images/custom-bordado.jpg",
    alt: "Gorra negra y playera tipo polo con bordado personalizado",
    kicker: "Hecho bajo pedido",
    title: "Regalos, marcas y bordado a medida",
    text: "Bordado computarizado en gorras y polos, litofanías con tus fotos y kits personalizados.",
    href: "bordado/",
    cta: "Ver bordado",
  },
];

const products = [
  { cat: "3d", img: "/3d/assets/images/hero-3d-1.jpg", alt: "Soporte geométrico para control y busto de colección impresos en 3D", tag: "Impresión 3D · Gamer y anime", title: "Soporte para control y busto", text: "Base geométrica en PLA bicolor y figuras detalladas en resina o PLA fino, listas para exhibir o pintar.", note: "Bajo pedido · PLA / Resina", item: "Soporte para control / Busto coleccionable", tech: "Impresión 3D", href: "impresion-3d/figuras-personalizadas/" },
  { cat: "3d", img: "/3d/assets/images/hero-3d-2.jpg", alt: "Kit organizador de escritorio impreso en 3D", tag: "Impresión 3D · Setup", title: "Kit modular de escritorio", text: "Soporte para audífonos, vaso geométrico para herramientas y charola acanalada en tonos mate.", note: "Colores a elegir", item: "Kit modular de escritorio 3D", tech: "Impresión 3D", href: "impresion-3d/" },
  { cat: "3d", img: "/3d/assets/images/hero-3d-3.jpg", alt: "Lámpara litofanía con fotografía y llaveros personalizados en 3D", tag: "Impresión 3D · Regalos", title: "Litofanía con foto y placas", text: "Lámpara que revela tu fotografía al encenderse, placas de escritorio y llaveros con nombre o logo.", note: "100% personalizable", item: "Litofanía / Placa / Llaveros personalizados 3D", tech: "Impresión 3D", href: "regalos-personalizados/" },
  { cat: "dtf", img: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag estampadas con técnica DTF", tag: "DTF textil · Prendas", title: "Playeras, sudaderas y tote bags", text: "Estampado DTF a todo color con detalle fino sobre algodón o poliéster, claro u oscuro.", note: "Desde 1 pieza o por lote", item: "Playera / Sudadera / Tote bag en DTF", tech: "DTF textil", href: "dtf/" },
  { cat: "sublimacion", img: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza de cerámica, termo y mousepad personalizados por sublimación", tag: "Sublimación · Regalos", title: "Tazas, termos y mousepads", text: "Impresión a todo color integrada al recubrimiento, sin relieve. Para regalos, eventos y empresas.", note: "Color permanente", item: "Taza / Termo / Mousepad en sublimación", tech: "Sublimación", href: "sublimacion/" },
  { cat: "bordado", img: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra estructurada y playera polo con bordado personalizado", tag: "Bordado", title: "Gorras, polos y parches", text: "Bordado computarizado para logotipos, iniciales o emblemas con relieve y gran durabilidad.", note: "Ponchado a la medida", item: "Gorra / Polo / Parche bordado", tech: "Bordado", href: "bordado/" },
  { cat: "3d", img: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado y set de posavasos hexagonales impresos en 3D", tag: "Impresión 3D · Decoración", title: "Articulados y posavasos", text: "Figuras articuladas de escritorio y sets de posavasos hexagonales con acabado mate o bicolor.", note: "Varios acabados", item: "Figura articulada / Set de posavasos 3D", tech: "Impresión 3D", href: "impresion-3d/figuras-personalizadas/" },
  { cat: "3d", img: "/3d/assets/images/workshop-banner.jpg", alt: "Accesorios impresos en 3D para un escritorio de programación y gaming", tag: "Impresión 3D · Setup a medida", title: "Soportes y organizadores a medida", text: "Adaptadores, clips para cables, bases para laptop o controles pensados para tu escritorio.", note: "Diseño a medida", item: "Accesorio para setup a medida 3D", tech: "Impresión 3D", href: "impresion-3d/diseno-y-modelado-3d/" },
];

const SERVICIOS = ["Impresión 3D", "DTF textil", "Sublimación", "Bordado", "Uniformes", "Varias técnicas / Kit personalizado"];

module.exports = {
  path: "",
  title: "Impresión 3D y personalizados en Río Verde, SLP | Mardxc",
  description:
    "Taller de impresión 3D, DTF, sublimación y bordado en Río Verde, S.L.P.: figuras, playeras, gorras, tazas y regalos desde 1 pieza. Envíos a todo México.",
  image: "/3d/assets/images/workshop-banner.jpg",
  imageAlt: "Taller de impresión 3D y personalizados Mardxc",
  servicio: "inicio",
  waMsg: "Hola, quiero cotizar un trabajo personalizado.",
  css: ["https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.css"],
  scripts: ["https://cdn.jsdelivr.net/npm/swiper@11.1.14/swiper-bundle.min.js", "/3d/assets/js/main.min.js"],
  faq: [
    { q: "¿Hacen pedidos de una sola pieza?", a: "Sí. Todo se fabrica bajo pedido: una figura, una playera o una taza; también se cotiza por lote." },
    { q: "¿Qué técnicas manejan?", a: 'Impresión 3D en PLA, PETG y resina, estampado <a href="/3d/dtf/">DTF</a>, <a href="/3d/sublimacion/">sublimación</a> y <a href="/3d/bordado/">bordado</a> computarizado.' },
    { q: "¿Dónde están y a dónde entregan?", a: 'El taller está en Río Verde, S.L.P. Entregamos en persona en Río Verde y Ciudad Fernández, coordinamos entregas en San Luis Potosí capital y enviamos a todo México. Revisa la <a href="#zona">zona de entrega</a>.' },
    { q: "¿Cómo pido una cotización?", a: 'Escríbenos con tu idea, foto, logo o archivo 3D, o usa el <a href="#cotizar">formulario de esta página</a>. Para impresión 3D con archivo, usa el <a href="/3d/impresion-3d/cotizar/">cotizador 3D</a>.' },
    { q: "No tengo diseño, ¿me ayudan?", a: 'Sí. Puedes mandar una foto o describir la idea; para piezas 3D sin archivo existe el servicio de <a href="/3d/impresion-3d/diseno-y-modelado-3d/">diseño y modelado 3D</a>.' },
  ],
  body: (h) => `
      <section class="pt-5 pb-4 bg-white">
        <div class="container text-center">
          ${h.eyebrow("Taller en Río Verde, San Luis Potosí")}
          <h1 class="display-5 mb-3">Impresión 3D y personalizados en Río Verde: DTF, sublimación y bordado</h1>
          <p class="lead text-muted mx-auto mb-4" style="max-width: 46rem;">Figuras, refacciones, playeras, gorras, tazas y regalos hechos bajo pedido desde una pieza. Entrega en Río Verde, Ciudad Fernández y San Luis Potosí, y envíos a todo México.</p>
          <div class="d-flex flex-wrap gap-2 justify-content-center">
            ${h.wa({ where: "hero" })}
            <a href="${h.url("impresion-3d/cotizar/")}" class="btn btn-outline-dark" data-track="cta_cotizar_click" data-cta-location="hero-cotizador">Cotizar impresión 3D</a>
          </div>
        </div>
      </section>

      <section class="pb-lg-8 pb-6 bg-white">
        <div class="container">
          <div class="row justify-content-center">
            <div class="col-xxl-10 col-12">
              <div class="swiper-container swiper" id="heroSwiper" data-speed="800" data-space-between="40" data-pagination="true" data-navigation="true" data-autoplay="true" data-autoplay-delay="4500" data-effect="slide">
                <div class="swiper-wrapper">
                  ${slides
                    .map(
                      (s, i) => `<div class="swiper-slide">
                    <div class="position-relative hero-slide-card">
                      ${h.img(s.img, s.alt, { cls: "hero-slide-img", eager: i === 0, sizes: "100vw" })}
                      <div class="position-absolute top-0 start-0 w-100 text-center hero-overlay-top">
                        <span class="fs-5 fst-italic text-secondary d-block mb-1">${s.kicker}</span>
                        <h2 class="display-5 lh-1 mb-0">${s.title}</h2>
                      </div>
                      <div class="position-absolute bottom-0 start-0 w-100 text-center hero-overlay-bottom">
                        <p class="d-none d-md-block mb-3 mx-auto" style="max-width: 560px;">${s.text}</p>
                        <a href="${h.url(s.href)}" class="btn btn-primary">${s.cta}</a>
                      </div>
                    </div>
                  </div>`
                    )
                    .join("")}
                </div>
                <div class="swiper-pagination mt-4 position-static"></div>
                <div class="swiper-navigation d-none d-md-block">
                  <div class="swiper-button-prev"></div>
                  <div class="swiper-button-next"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

${h.section({
  id: "servicios",
  alt: true,
  eyebrow: "Servicios",
  title: "¿Qué necesitas hacer?",
  intro: "Cinco técnicas en un solo taller: para un regalo único, el uniforme de tu equipo o la refacción que ya no se consigue.",
  inner: h.cards(
    [
      { icon: "bi-box-seam", title: "Impresión 3D", text: "Figuras, litofanías, llaveros, refacciones y prototipos en PLA, PETG o resina.", href: h.url("impresion-3d/") },
      { icon: "bi-person-badge", title: "Playeras personalizadas", text: "Playeras, sudaderas y tote bags con tu diseño desde 1 pieza.", href: h.url("playeras-personalizadas/") },
      { icon: "bi-layers", title: "DTF textil", text: "Estampado a todo color sobre tela clara u oscura; también por metro.", href: h.url("dtf/") },
      { icon: "bi-cup-hot", title: "Sublimación", text: "Tazas, termos y mousepads con impresión permanente.", href: h.url("sublimacion/") },
      { icon: "bi-patch-check", title: "Bordado", text: "Gorras, polos y parches con tu logo bordado.", href: h.url("bordado/") },
      { icon: "bi-people", title: "Uniformes", text: "Para equipos, escuelas y negocios: combinamos DTF, sublimación y bordado.", href: h.url("uniformes/") },
    ],
    { cols: 3 }
  ),
})}

      <section id="coleccion" class="py-lg-9 py-6 bg-white">
        <div class="container">
          <div class="row mb-4 mb-lg-5 align-items-end justify-content-between g-4">
            <div class="col-lg-6">
              ${h.eyebrow("Colección")}
              <h2 class="display-6 mb-3">Piezas y artículos que hacemos bajo pedido</h2>
              <p class="lead text-muted mb-0">Cada encargo se fabrica en el diseño, talla o color que elijas.</p>
            </div>
            <div class="col-lg-auto">
              <div class="d-flex flex-wrap gap-2" role="group" aria-label="Filtrar por técnica">
                <button type="button" class="btn btn-sm btn-primary active" data-filter="all">Todos</button>
                <button type="button" class="btn btn-sm btn-outline-dark" data-filter="3d">Impresión 3D</button>
                <button type="button" class="btn btn-sm btn-outline-dark" data-filter="dtf">DTF</button>
                <button type="button" class="btn btn-sm btn-outline-dark" data-filter="sublimacion">Sublimación</button>
                <button type="button" class="btn btn-sm btn-outline-dark" data-filter="bordado">Bordado</button>
              </div>
            </div>
          </div>
          <div class="row g-4">
            ${products
              .map(
                (p) => `<div class="col-sm-6 col-lg-3" data-category="${p.cat}">
              <div class="card product-card h-100">
                <div class="product-thumb-wrap">${h.img(p.img, p.alt, { cls: "w-100 h-100", sizes: "(min-width: 992px) 25vw, 50vw" })}</div>
                <div class="card-body p-4 d-flex flex-column">
                  <p class="text-muted text-uppercase text-xs mb-2">${p.tag}</p>
                  <h3 class="h5 mb-2"><a href="${h.url(p.href)}">${p.title}</a></h3>
                  <p class="text-muted small mb-3">${p.text}</p>
                  <div class="mt-auto d-flex justify-content-between align-items-center gap-2">
                    <span class="small fw-semibold text-secondary">${p.note}</span>
                    <a href="#cotizar" class="btn btn-primary btn-sm" data-quote-item="${h.esc(p.item)}" data-quote-tech="${h.esc(p.tech)}">Cotizar</a>
                  </div>
                </div>
              </div>
            </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

${h.section({
  id: "tecnicas",
  alt: true,
  eyebrow: "Técnicas",
  title: "¿Qué técnica conviene para tu idea?",
  inner: h.compare({
    caption: "Comparativa rápida de las técnicas del taller",
    head: ["Técnica", "Te conviene si…", "Ejemplos"],
    rows: [
      [`<a href="${h.url("impresion-3d/")}">Impresión 3D</a>`, "Necesitas un objeto sólido: figura, pieza funcional o regalo con relieve.", "Figuras, litofanías, llaveros, refacciones"],
      [`<a href="${h.url("dtf/")}">DTF</a>`, "Quieres un diseño a todo color sobre tela de cualquier color.", "Playeras, sudaderas, tote bags"],
      [`<a href="${h.url("sublimacion/")}">Sublimación</a>`, "El artículo es blanco o de poliéster y quieres que el diseño no se sienta.", "Tazas, termos, mousepads, playeras deportivas"],
      [`<a href="${h.url("bordado/")}">Bordado</a>`, "Buscas un acabado duradero y con relieve para un logo o iniciales.", "Gorras, polos, parches, uniformes"],
    ],
  }),
})}

      <section id="taller" style="background: linear-gradient(rgba(17, 16, 14, 0.55), rgba(17, 16, 14, 0.55)), url('/3d/assets/images/workshop-banner.jpg') no-repeat center center; background-size: cover;" class="py-lg-11 py-6">
        <div class="container">
          <div class="row justify-content-center">
            <div class="col-lg-8">
              <figure class="card border-0 shadow-lg rounded-0 mb-0">
                <div class="card-body p-5 text-center">
                  <blockquote class="fst-italic fs-5 mb-4">
                    “Cada pieza pasa por calibración, revisión de color y control de acabado antes de salir del taller: ya sea una impresión 3D, un estampado DTF, sublimación o bordado, si el detalle importa, no lo sacamos a las prisas.”
                  </blockquote>
                  <figcaption class="lh-1">
                    <span class="d-block fs-5 mb-1">Angel Medina — Mardxc</span>
                    <small class="text-muted">Proceso y encargos en <a href="${h.config.taller.instagram}" target="_blank" rel="noopener" class="text-secondary fw-semibold">@mardxcx</a></small>
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

${h.section({
  id: "proceso",
  eyebrow: "Cómo funciona",
  title: "Tu pedido personalizado en 4 pasos",
  inner: h.steps([
    { title: "Idea, foto o archivo", text: "Compartes tu archivo 3D, la foto para litofanía o sublimación, o tu logo para DTF y bordado." },
    { title: "Técnica y cotización", text: "Definimos material o técnica, tallas o medidas, color, precio y tiempo." },
    { title: "Producción", text: "Fabricamos y revisamos el acabado antes de entregar." },
    { title: "Entrega o envío", text: "En persona en Río Verde y Ciudad Fernández, coordinada en SLP o por paquetería a todo México." },
  ]),
})}

${h.faq()}
${h.zone({ alt: true })}

${h.section({
  id: "cotizar",
  eyebrow: "Cotización",
  title: "Cotiza tu pieza o personalizado",
  intro: "Cuéntanos qué quieres imprimir, estampar o bordar y te respondemos con opciones de material, tallas, colores, precio y tiempo de entrega.",
  inner: `<div class="row"><div class="col-lg-9">${h.quoteForm({ id: "cotizacion-inicio", origen: "inicio-3d", servicios: SERVICIOS })}</div></div>`,
})}
`,
};
