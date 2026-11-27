"use strict";

// Hub de artículos para dueños de negocio (no para programadores).
// Cada H2 tiene un id fijo para enlazarlo desde las páginas de servicio.
module.exports = {
  path: "blog/",
  title: "Blog para dueños de negocio: páginas web y Google | Mardxc",
  description:
    "Respuestas claras para dueños de negocio en México: cuánto cuesta una página web, si basta con Instagram y cómo aparecer en Google Maps gratis paso a paso.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Sistema web desarrollado por Angel Medina Ferretiz",
  crumbs: [["Blog", "blog/"]],
  servicio: "blog",
  waMsg: "Hola, leí tu blog y quiero cotizar una página web.",
  faq: [
    {
      q: "¿Cuánto cuesta una página web para un negocio en México?",
      a: "Depende del tipo de proyecto (landing page, sitio de varias páginas, tienda en línea o sistema a medida), de si los textos y fotos ya existen, de las integraciones y del dominio y hospedaje. Lo recomendable es pedir una cotización por escrito con el alcance detallado.",
    },
    {
      q: "¿Basta con Instagram o necesito página web?",
      a: "Instagram sirve para que te sigan quienes ya te conocen; una página web sirve para que te encuentre en Google quien todavía no te conoce y busca tu servicio. Lo ideal es usar ambas y enlazarlas.",
    },
    {
      q: "¿Cómo aparecer en Google Maps gratis?",
      a: "Creando y verificando un Perfil de Empresa de Google con la categoría correcta, tus datos completos e idénticos a los de tu sitio y redes, fotos reales y reseñas de clientes respondidas.",
    },
  ],
  body: (h) => {
    h.state.faqRendered = true;
    return `
${h.hero({
  eyebrow: "Blog",
  title: "Páginas web y Google explicados para dueños de negocio",
  lead: "Respuestas directas a las preguntas que más me hacen antes de empezar un proyecto. Sin tecnicismos.",
  ctas: `<a href="${h.url("contacto/")}" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero">Cotizar mi página</a>`,
})}

${h.section({
  id: "articulos",
  inner: `<div class="row g-5">
    <div class="col-lg-4">
      <nav aria-label="Artículos" class="${h.t.card} p-4">
        <p class="fw-semibold mb-2">En esta página</p>
        <ol class="small mb-0">
          <li><a href="#cuanto-cuesta-una-pagina-web">¿Cuánto cuesta una página web?</a></li>
          <li><a href="#pagina-web-o-solo-instagram">¿Página web o solo Instagram?</a></li>
          <li><a href="#como-aparecer-en-google-maps">Cómo aparecer en Google Maps gratis</a></li>
        </ol>
      </nav>
    </div>
    <div class="col-lg-8">
      ${h.prose(`
        <h2 id="cuanto-cuesta-una-pagina-web">¿Cuánto cuesta una página web para un negocio en México?</h2>
        <p>No hay un precio único porque “página web” puede significar cosas muy distintas. Lo que más mueve el precio es:</p>
        <ul>
          <li><strong>El tipo de proyecto:</strong> una landing page de una sola página, un sitio con una página por servicio, una tienda con carrito y pagos, o un sistema a medida.</li>
          <li><strong>El contenido:</strong> si ya tienes textos y fotos, o hay que escribirlos y conseguirlos.</li>
          <li><strong>Las integraciones:</strong> WhatsApp, formularios, pagos en línea, agenda o conexión con otros sistemas.</li>
          <li><strong>Dominio y hospedaje:</strong> son pagos periódicos aparte del desarrollo.</li>
        </ul>
        <p>Antes de comparar precios, compara <em>qué incluye</em> cada cotización: si la página queda lista para Google (títulos, datos estructurados, velocidad en celular), si viene con medición de contactos y si el dominio queda a tu nombre.</p>
        <p>Consulta los <a href="${h.url("precios/")}">precios por tipo de proyecto</a> o revisa si te conviene una <a href="${h.url("servicios/landing-pages/")}">landing page</a> para empezar.</p>

        <h2 id="pagina-web-o-solo-instagram">¿Página web o solo Instagram? Lo que pierde un negocio sin sitio</h2>
        <p>Instagram y Facebook son buenos para que te siga quien ya te conoce. Pero cuando alguien que <strong>no te conoce</strong> busca en Google “tu servicio + tu ciudad”, los resultados son páginas web y fichas de Google Maps, no perfiles de Instagram.</p>
        <p>Sin sitio propio:</p>
        <ul>
          <li>Dependes del alcance que el algoritmo de la red social decida darte.</li>
          <li>No apareces en búsquedas de servicios concretos, porque tus publicaciones no se organizan por servicio.</li>
          <li>La cuenta no es tuya: si se bloquea o cambia la plataforma, pierdes el canal.</li>
        </ul>
        <p>La respuesta no es dejar Instagram: es tener un sitio con una página por servicio y enlazarlo desde tus redes. Así funciona un <a href="${h.url("servicios/sitios-web-para-negocios/")}">sitio web para negocio</a>.</p>

        <h2 id="como-aparecer-en-google-maps">Cómo aparecer en Google Maps gratis, paso a paso</h2>
        <ol>
          <li><strong>Crea tu Perfil de Empresa de Google</strong> desde la página de Google Business Profile con la cuenta de Google del negocio.</li>
          <li><strong>Elige la categoría principal</strong> que usaría tu cliente para describirte, y agrega solo categorías secundarias de servicios que sí das.</li>
          <li><strong>Configura tu dirección o tu zona de servicio.</strong> Si no atiendes en un local abierto al público, usa área de servicio.</li>
          <li><strong>Verifica el perfil</strong> con el método que Google te ofrezca.</li>
          <li><strong>Usa los mismos datos en todas partes:</strong> nombre, teléfono y zona idénticos en tu sitio, tu perfil y tus redes.</li>
          <li><strong>Sube fotos reales seguido</strong> y carga tus servicios, cada uno enlazado a su página del sitio.</li>
          <li><strong>Pide reseña a cada cliente</strong> y respóndelas todas.</li>
        </ol>
        <p>El perfil de Google y tu página web se refuerzan entre sí. Si quieres que tu sitio quede enlazado y listo para Google, revisa el servicio de <a href="${h.url("servicios/sitios-web-para-negocios/")}">páginas web para negocios</a>.</p>
      `)}
    </div>
  </div>`,
})}

${h.ctaBand({
  title: "¿Te quedó alguna duda?",
  text: "Escríbeme y te respondo con lo que aplica a tu negocio.",
})}
`;
  },
};
