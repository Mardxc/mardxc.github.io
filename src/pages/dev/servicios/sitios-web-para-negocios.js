"use strict";

module.exports = {
  path: "servicios/sitios-web-para-negocios/",
  title: "Diseño de páginas web para negocios en México | Mardxc Dev",
  description:
    "Páginas web para negocios en México: servicios, ubicación, WhatsApp y SEO técnico para aparecer en Google. Ideal para clínicas, restaurantes y talleres. Cotiza.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Interfaz web desarrollada por Angel Medina Ferretiz",
  crumbs: [
    ["Servicios", "servicios/"],
    ["Sitios web para negocios", "servicios/sitios-web-para-negocios/"],
  ],
  servicio: "sitio-web-negocio",
  waMsg: "Hola, quiero cotizar una página web para mi negocio.",
  service: {
    name: "Diseño y desarrollo de sitios web para negocios",
    serviceType: "Diseño de páginas web",
    description:
      "Sitios web de varias páginas para negocios en México, con una página por servicio, botón de WhatsApp, SEO técnico y medición con Google Analytics 4.",
    priceKey: "sitioNegocioDesde",
  },
  faq: [
    {
      q: "¿Cuántas páginas debe tener el sitio de mi negocio?",
      a: "Lo mínimo útil suele ser: inicio, una página por cada servicio principal, quiénes somos y contacto. Una página por servicio ayuda a aparecer en búsquedas distintas, en lugar de meter todo en una sola.",
    },
    {
      q: "¿Necesito tener los textos y las fotos listos?",
      a: "Ayuda, pero no es obligatorio. Podemos armar la estructura y los textos a partir de una entrevista sobre tu negocio. Las fotos reales de tu local, equipo y trabajos siempre funcionan mejor que las de banco de imágenes.",
    },
    {
      q: "¿Puedo actualizar la página yo mismo?",
      a: "Depende de la solución que elijamos. Si vas a cambiar contenido seguido (menú, promociones, horarios), lo contemplamos desde la propuesta.",
    },
    {
      q: "¿Mi página aparecerá en Google Maps?",
      a: 'Google Maps funciona con el Perfil de Empresa de Google, que es independiente del sitio. Te explico cómo darlo de alta y lo enlazamos con tu página; hay una guía en el <a href="/dev/blog/#como-aparecer-en-google-maps">blog</a>.',
    },
    {
      q: "¿Qué pasa con el dominio y el hospedaje?",
      a: "Pueden estar a tu nombre desde el inicio. Si ya los tienes, publicamos ahí; si no, te ayudo a contratarlos.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Servicio · Sitios web para negocios",
  title: "Diseño de páginas web para negocios que quieren aparecer en Google",
  lead:
    "Un sitio con una página por cada servicio, tu zona de atención y un botón para escribirte. Para dejar de depender solo de redes sociales y recibir clientes que te buscan en Google.",
  image: "/dev/img/home/logistica-erp.PNG",
  alt: "Pantalla de un sistema web desarrollado por Angel Medina Ferretiz",
  badges: ["Una página por servicio", "SEO técnico incluido", "WhatsApp medible"],
  ctas: `<a href="${h.url("contacto/")}?servicio=Sitio%20web%20para%20negocio" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="sitio-web-negocio">Cotizar mi página web</a>${h.wa({ where: "hero", cls: "btn btn-outline-light", label: h.hasWa() ? "Escribir por WhatsApp" : "Mandar mensaje" })}`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una página web para negocio?",
        priceKey: "sitioNegocioDesde",
        factors: [
          "Número de páginas y de servicios a presentar.",
          "Si los textos y las fotos ya existen o hay que crearlos.",
          "Funciones extra: reservas, catálogo, varios idiomas, blog.",
          "Dominio, hospedaje y correos con tu dominio.",
        ],
        note: 'Ver <a href="/dev/precios/">precios</a> y la guía <a href="/dev/blog/#cuanto-cuesta-una-pagina-web">¿cuánto cuesta una página web?</a>',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué incluye</h2>
      ${h.checklist([
        "Inicio, una página por servicio principal, quiénes somos y contacto.",
        "Diseño adaptado primero a celular, que es donde llega la mayoría de visitas.",
        "Botón de WhatsApp con mensaje precargado por página y formulario de contacto.",
        "Title y meta description únicos, datos estructurados, sitemap y robots.txt.",
        "Google Analytics 4 con eventos de clic a WhatsApp y envío de formulario.",
        "Alta en Google Search Console y enlace con tu Perfil de Empresa de Google.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Qué te conviene?",
  title: "Página web, landing page o solo Instagram",
  inner: h.compare({
    caption: "Diferencias entre tener sitio web, landing page o solo redes sociales",
    head: ["Opción", "Lo bueno", "El límite"],
    rows: [
      ["Solo Instagram o Facebook", "Rápido de empezar y sin costo.", "No te encuentra quien busca tu servicio en Google y la cuenta no es tuya."],
      [`<a href="${h.url("servicios/landing-pages/")}">Landing page</a>`, "Ideal para un servicio o campaña concreta.", "Una sola página aparece en pocas búsquedas."],
      ["Sitio web para negocio", "Una página por servicio: más búsquedas y más confianza.", "Requiere más contenido y más tiempo de desarrollo."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Proceso",
  title: "Cómo se construye tu sitio",
  inner: h.steps([
    { title: "Entrevista del negocio", text: "Servicios, clientes, zona y cómo te buscan hoy." },
    { title: "Mapa del sitio y propuesta", text: "Qué páginas tendrá, alcance, precio y fechas por escrito." },
    { title: "Diseño y desarrollo", text: "Revisas cada página en un enlace de prueba." },
    { title: "Publicación y medición", text: "En tu dominio, con Search Console y Analytics conectados." },
  ]),
})}

${h.section({
  id: "proyectos",
  alt: true,
  eyebrow: "Proyectos",
  title: "Trabajo real en producción",
  inner: h.cards(
    [
      { img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP", title: "Sistema de logística", text: "Operación y administración con rastreo GPS de unidades.", href: h.url("proyectos/sistema-de-logistica/") },
      { img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina", eyebrow: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Nómina, referidos, quizzes y puntos.", href: h.url("proyectos/gestion-de-nominas/") },
      { img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "Tienda de moda con favoritos y notificaciones.", href: h.url("proyectos/akire-shop/") },
    ],
    { cols: 3 }
  ),
})}

${h.section({
  id: "para-quien",
  eyebrow: "Por giro",
  title: "Páginas web para clínicas, restaurantes y talleres",
  intro: "La estructura cambia según el giro: lo que busca el paciente de una clínica no es lo que busca quien quiere comer hoy.",
  inner: h.cards(
    [
      { icon: "bi-heart-pulse", title: "Página web para clínicas", text: "Una página por especialidad o tratamiento, ubicación y citas por WhatsApp." },
      { icon: "bi-cup-hot", title: "Página web para restaurantes", text: "Menú fácil de actualizar, horarios, ubicación y pedidos por mensaje." },
      { icon: "bi-wrench-adjustable", title: "Página web para talleres", text: "Servicios, marcas que atiendes, zona y botón para cotizar." },
      { icon: "bi-briefcase", title: "Despachos y servicios profesionales", text: "Áreas de práctica, perfil del equipo y formulario de primera consulta." },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.ctaBand({
  title: "Hagamos la página de tu negocio",
  text: "Cuéntame tu giro y tus servicios; te respondo con una propuesta de páginas, precio y fechas.",
  secondary: `<a href="${h.url("contacto/")}?servicio=Sitio%20web%20para%20negocio" class="btn btn-outline-light btn-lg" data-track="cta_proyecto_click" data-cta-location="cta-final">Formulario de proyecto</a>`,
})}
`,
};
