"use strict";

// Inicio del Sitio B (portafolio de desarrollo freelance). Reemplaza el antiguo dev/index.html.
module.exports = {
  path: "",
  title: "Desarrollador web freelance en México | Mardxc Dev",
  description:
    "Angel Medina Ferretiz, desarrollador web freelance: sitios para negocios, landing pages, tiendas en línea y software a medida para todo México. Cotiza tu proyecto.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web de logística desarrollado por Angel Medina Ferretiz",
  servicio: "desarrollo-web",
  waMsg: "Hola, quiero cotizar un proyecto web para mi negocio.",
  faq: [
    {
      q: "¿Qué tipo de proyectos desarrollas?",
      a: 'Sitios web para negocios, landing pages, tiendas en línea y software a medida (sistemas web y apps móviles). Revisa los <a href="/dev/servicios/">servicios</a> para ver cuál te conviene.',
    },
    {
      q: "¿Trabajas con negocios de cualquier ciudad?",
      a: "Sí. El trabajo es remoto para todo México: las reuniones son por videollamada y revisas los avances en un enlace de prueba desde tu celular o computadora.",
    },
    {
      q: "¿Cuánto cuesta una página web?",
      a: 'Depende del tipo de proyecto, del número de páginas, de si ya tienes textos y fotos y de las integraciones que necesites. En <a href="/dev/precios/">precios</a> se explica de qué depende cada caso.',
    },
    {
      q: "¿La página queda lista para aparecer en Google?",
      a: "Se entrega con el SEO técnico resuelto: títulos y descripciones, datos estructurados, sitemap, velocidad en celular y conexión a Google Search Console y Google Analytics 4.",
    },
    {
      q: "¿Puedo ver proyectos reales?",
      a: 'Sí. En <a href="/dev/proyectos/">proyectos</a> está cada trabajo con el problema que resolvía, la solución y el resultado.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Desarrollo web freelance · Todo México",
  title: "Desarrollador web freelance en México: sitios, landing pages y software para negocios",
  lead:
    "Soy Angel Medina Ferretiz (Mardxc). Construyo páginas web que traen clientes y sistemas que ordenan la operación de tu negocio, con trabajo remoto para todo México.",
  image: "/dev/img/home/logistica-erp.PNG",
  alt: "Pantalla del sistema web de logística con rastreo GPS desarrollado por Mardxc",
  badges: ["Web y móvil", "SEO técnico incluido", "Trabajo remoto"],
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Cotizar mi proyecto</a><a href="${h.url("proyectos/")}" class="btn btn-outline-dark">Ver proyectos</a>`,
})}

${h.section({
  id: "servicios",
  eyebrow: "Servicios",
  title: "Qué construyo para tu negocio",
  intro: "Cada servicio tiene su página con qué incluye, de qué depende el precio y preguntas frecuentes.",
  inner: h.cards(
    [
      { icon: "bi-shop-window", title: "Sitios web para negocios", text: "Varias páginas para tus servicios, pensadas para aparecer en Google y recibir mensajes.", href: h.url("servicios/sitios-web-para-negocios/") },
      { icon: "bi-bullseye", title: "Landing pages", text: "Una página enfocada en vender un servicio o una campaña, medible de punta a punta.", href: h.url("servicios/landing-pages/") },
      { icon: "bi-cart3", title: "Tiendas en línea", text: "Catálogo, carrito y pago en línea para vender tus productos.", href: h.url("servicios/tiendas-en-linea/") },
      { icon: "bi-cpu", title: "Software a medida", text: "Sistemas web y apps móviles para automatizar procesos internos.", href: h.url("servicios/software-a-medida/") },
    ],
    { cols: 4 }
  ),
})}

${h.section({
  id: "proyectos",
  alt: true,
  eyebrow: "Proyectos",
  title: "Sistemas y apps reales",
  intro: "Cada proyecto tiene su página con el problema, la solución y el resultado.",
  inner: `${h.cards(
    [
      { img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS de unidades", eyebrow: "Web · ERP y GPS", title: "Sistema de logística", text: "Control operativo y administrativo con rastreo GPS de unidades.", href: h.url("proyectos/sistema-de-logistica/") },
      { img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de personal para iOS y Android", eyebrow: "Móvil · iOS y Android", title: "Gestión de personal", text: "App para administrar las incidencias del personal.", href: h.url("proyectos/gestion-de-personal/") },
      { img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina para empleados", eyebrow: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Consulta de nómina, referidos, quizzes y puntos.", href: h.url("proyectos/gestion-de-nominas/") },
      { img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico de moda Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "App de moda con favoritos y notificaciones de ofertas.", href: h.url("proyectos/akire-shop/") },
    ],
    { cols: 4 }
  )}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("proyectos/")}">Ver todos los proyectos</a></p>`,
})}

${h.section({
  id: "productos",
  eyebrow: "Productos propios",
  title: "Apps que diseño, programo y opero",
  intro: "Además de proyectos para clientes, mantengo mis propios productos en producción. Son la mejor muestra de cómo trabajo de punta a punta.",
  inner: h.products({ where: "dev-inicio" }),
})}

${h.section({
  id: "para-quien",
  alt: true,
  eyebrow: "Para quién",
  title: "Páginas web por giro de negocio",
  intro: "Un sitio funciona mejor cuando habla el idioma de tus clientes. Estos son giros donde una página bien hecha cambia la forma de conseguir clientes:",
  inner: h.cards(
    [
      { icon: "bi-heart-pulse", title: "Clínicas y consultorios", text: "Una sección por especialidad o tratamiento y citas por WhatsApp.", href: h.url("servicios/sitios-web-para-negocios/") },
      { icon: "bi-cup-hot", title: "Restaurantes y cafeterías", text: "Menú siempre actualizado, ubicación, horarios y pedidos por mensaje.", href: h.url("servicios/sitios-web-para-negocios/") },
      { icon: "bi-wrench-adjustable", title: "Talleres y servicios técnicos", text: "Servicios, zona de atención y botón para cotizar.", href: h.url("servicios/sitios-web-para-negocios/") },
      { icon: "bi-bag", title: "Marcas y tiendas", text: "Catálogo y venta en línea para no depender solo de redes sociales.", href: h.url("servicios/tiendas-en-linea/") },
    ],
    { cols: 4 }
  ),
})}

${h.section({
  id: "proceso",
  eyebrow: "Proceso",
  title: "Cómo trabajamos un proyecto",
  inner: h.steps([
    { title: "Llamada inicial", text: "Me cuentas qué vendes, a quién y qué quieres lograr con el proyecto." },
    { title: "Propuesta por escrito", text: "Alcance, precio y fechas antes de empezar." },
    { title: "Desarrollo con avances", text: "Revisas el proyecto en un enlace de prueba durante el desarrollo." },
    { title: "Publicación y medición", text: "Se publica con Analytics y Search Console conectados." },
  ]),
})}

${h.faq()}
${h.ctaBand({
  title: "¿Tienes un proyecto en mente?",
  text: "Cuéntame qué necesitas y te respondo con una propuesta. También hago impresión 3D y personalizados en el taller.",
  secondary: `<a href="${h.url("", "taller")}" class="btn btn-outline-light btn-lg">Impresión 3D y personalizados</a>`,
})}
`,
};
