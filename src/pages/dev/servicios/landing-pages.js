"use strict";

// Servicio: landing pages (Sitio B). Plantilla de 10 puntos adaptada a servicios profesionales.
module.exports = {
  path: "servicios/landing-pages/",
  title: "Landing page para tu negocio en México | Mardxc Dev",
  description:
    "Landing pages para negocios y emprendedores de todo México: una página enfocada en vender un servicio, rápida en celular, medible y lista para Google. Cotiza.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Interfaz web desarrollada por Angel Medina Ferretiz",
  crumbs: [
    ["Servicios", "servicios/"],
    ["Landing pages", "servicios/landing-pages/"],
  ],
  servicio: "landing-page",
  waMsg: "Hola, quiero cotizar una landing page para mi negocio.",
  service: {
    name: "Desarrollo de landing pages",
    serviceType: "Diseño y desarrollo de landing pages",
    description:
      "Landing pages para negocios en México: una sola página enfocada en convertir visitas en mensajes, llamadas o ventas, optimizada para celular y SEO.",
    priceKey: "landingDesde",
  },
  faq: [
    {
      q: "¿Qué diferencia hay entre una landing page y un sitio web completo?",
      a: 'Una landing page es una sola página con un objetivo: que el visitante te escriba, te llame o compre un servicio concreto. Un sitio completo tiene varias páginas (servicios, nosotros, blog). Si vendes varios servicios o quieres aparecer en muchas búsquedas, conviene un <a href="/dev/servicios/sitios-web-para-negocios/">sitio web para negocio</a>.',
    },
    {
      q: "¿Cuánto cuesta una landing page?",
      a: 'Depende del número de secciones, de si el texto y las fotos ya existen y de las integraciones (formularios, WhatsApp, pagos o analítica). Consulta la página de <a href="/dev/precios/">precios</a> o pide una cotización con lo que tienes.',
    },
    {
      q: "¿La landing page aparece en Google?",
      a: "Se entrega con lo técnico listo: títulos y descripciones, datos estructurados, sitemap, velocidad en celular y conexión a Google Search Console. El posicionamiento también depende de la competencia de tu giro y del contenido que publiques después.",
    },
    {
      q: "¿Puedo medir cuántas personas me escriben desde la página?",
      a: "Sí. Se conecta Google Analytics 4 con eventos para clics a WhatsApp y envíos de formulario, para que sepas qué campañas o búsquedas traen clientes.",
    },
    {
      q: "¿Trabajas con negocios fuera de San Luis Potosí?",
      a: "Sí, el trabajo es remoto para todo México: las reuniones son por videollamada y las revisiones se hacen sobre un enlace de prueba.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Servicio · Landing pages",
  title: "Landing page para tu negocio: una página que convierte visitas en clientes",
  lead:
    "Para negocios y emprendedores que quieren vender un servicio concreto con anuncios, Instagram o Google. Rápida en celular, con WhatsApp y formulario medibles.",
  image: "/dev/img/home/logistica-erp.PNG",
  alt: "Pantalla de un sistema web desarrollado por Angel Medina Ferretiz",
  badges: ["Mobile-first", "SEO técnico incluido", "GA4 y eventos"],
  ctas: `<a href="${h.url("contacto/")}?servicio=Landing%20page" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="landing-page">Cotizar mi landing page</a>${h.wa({ where: "hero", cls: "btn btn-outline-light", label: h.hasWa() ? "Escribir por WhatsApp" : "Mandar mensaje" })}`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta?",
        priceKey: "landingDesde",
        factors: [
          "Número de secciones y si el texto ya está escrito.",
          "Fotos propias o selección de imágenes.",
          "Integraciones: formulario, WhatsApp, pagos, agenda o CRM.",
          "Dominio y hospedaje (propios o los contratamos juntos).",
        ],
        note: 'Ver <a href="/dev/precios/">precios y formas de trabajo</a>.',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué incluye</h2>
      ${h.checklist([
        "Estructura pensada para un solo objetivo: mensaje, llamada o venta.",
        "Diseño adaptado primero a celular.",
        "Botón de WhatsApp con mensaje precargado y formulario de contacto.",
        "Title, meta description, Open Graph y datos estructurados.",
        "Google Analytics 4 con eventos de clic a WhatsApp y envío de formulario.",
        "Publicación en tu dominio y conexión a Google Search Console.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Qué te conviene?",
  title: "Landing page, sitio web o tienda en línea",
  inner: h.compare({
    caption: "Cuándo conviene cada tipo de proyecto web",
    head: ["Proyecto", "Te conviene si…", "Ejemplo"],
    rows: [
      ["Landing page", "Vendes un servicio principal o lanzas una campaña.", "Promoción de un servicio, evento o lanzamiento"],
      [`<a href="${h.url("servicios/sitios-web-para-negocios/")}">Sitio web para negocio</a>`, "Ofreces varios servicios y quieres aparecer en distintas búsquedas.", "Clínica, taller, despacho, restaurante"],
      [`<a href="${h.url("servicios/tiendas-en-linea/")}">Tienda en línea</a>`, "Quieres vender productos con carrito y pago en línea.", "Ropa, accesorios, productos personalizados"],
      [`<a href="${h.url("servicios/software-a-medida/")}">Software a medida</a>`, "Necesitas automatizar un proceso interno.", "Logística, nómina, gestión de personal"],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Proceso",
  title: "Cómo trabajamos tu landing page",
  inner: h.steps([
    { title: "Llamada inicial", text: "Me cuentas qué vendes, a quién y de dónde llegarán las visitas." },
    { title: "Propuesta y cotización", text: "Estructura de secciones, alcance, precio y fechas por escrito." },
    { title: "Diseño y desarrollo", text: "Revisas avances en un enlace de prueba desde tu celular." },
    { title: "Publicación y medición", text: "Se publica en tu dominio con Analytics y Search Console conectados." },
  ]),
})}

${h.section({
  id: "proyectos",
  alt: true,
  eyebrow: "Proyectos",
  title: "Trabajo real en producción",
  intro: "Sistemas y apps desarrollados para empresas, con su problema, solución y resultado.",
  inner: h.cards(
    [
      { img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP", title: "Sistema de logística", text: "Operación y administración con rastreo GPS de unidades.", href: h.url("proyectos/sistema-de-logistica/") },
      { img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "Tienda de moda con favoritos y notificaciones.", href: h.url("proyectos/akire-shop/") },
      { img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de personal", eyebrow: "Móvil · iOS y Android", title: "Gestión de personal", text: "Seguimiento de incidencias del personal.", href: h.url("proyectos/gestion-de-personal/") },
    ],
    { cols: 3 }
  ),
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Negocios que ya venden y quieren más mensajes",
  inner: h.cards(
    [
      { icon: "bi-heart-pulse", title: "Clínicas y consultorios", text: "Una página por especialidad o tratamiento con agenda por WhatsApp." },
      { icon: "bi-shop", title: "Comercios y servicios locales", text: "Para dejar de depender solo de Instagram o Facebook." },
      { icon: "bi-megaphone", title: "Campañas y lanzamientos", text: "Destino para anuncios en Meta o Google con medición de resultados." },
    ],
    { cols: 3 }
  ),
})}

${h.faq()}
${h.ctaBand({
  title: "Cuéntame qué quieres vender",
  text: "Te respondo con una propuesta de estructura, precio y fechas.",
  secondary: `<a href="${h.url("contacto/")}?servicio=Landing%20page" class="btn btn-outline-light btn-lg" data-track="cta_proyecto_click" data-cta-location="cta-final">Formulario de proyecto</a>`,
})}
`,
};
