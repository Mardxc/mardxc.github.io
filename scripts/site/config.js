"use strict";

/**
 * Datos del negocio usados por el generador de páginas (npm run pages).
 *
 * REGLA: no inventar datos. Todo lo que valga `null` o "" es un dato
 * [PENDIENTE]: el sitio funciona sin él (los CTA de WhatsApp caen al
 * formulario de cotización, los precios muestran "se cotiza") y el build
 * imprime la lista de pendientes en src/PENDIENTES.md.
 */
module.exports = {
  // Dominio de producción, sin "/" final. Se usa en canonical, Open Graph y sitemap.
  siteUrl: "https://mardxc.github.io",

  // Base de cada "sitio". Si algún día el taller o el portafolio pasan a
  // dominio propio, basta con cambiar la base (ej. "/") y el siteUrl.
  bases: {
    hub: "/",
    taller: "/3d/",
    dev: "/dev/",
  },

  ga4Id: "G-EGTPRFRJ6B",
  // Código de verificación de Google Search Console (meta tag). "" = no se imprime.
  searchConsoleVerification: "",

  formspreeEndpoint: "https://formspree.io/f/xvovnwwn",
  // Formspree solo acepta adjuntos en planes de pago. Con false, el cotizador
  // pide un enlace al archivo (Drive, WeTransfer, Printables…) en lugar de subirlo.
  formFileUploads: false,

  // [PENDIENTE] WhatsApp en formato internacional sin "+" ni espacios, ej. "524871234567".
  whatsapp: "",
  // [PENDIENTE]
  email: null,
  // [PENDIENTE] Ej. "Lunes a sábado de 10:00 a 19:00". Para schema: ["Mo-Sa 10:00-19:00"].
  horario: null,
  horarioSchema: null,

  person: {
    name: "Angel Medina Ferretiz",
    alternateName: "Mardxc",
  },

  taller: {
    // Nombre público que ya usa el sitio. [PENDIENTE] confirmar marca definitiva del Sitio A.
    brand: "Mardxc 3D & Personalizados",
    shortBrand: "Mardxc 3D",
    locality: "Río Verde",
    region: "San Luis Potosí",
    country: "MX",
    areaServed: ["Río Verde", "Ciudad Fernández", "San Luis Potosí", "México"],
    instagram: "https://www.instagram.com/mardxcx/",
    facebook: "https://www.facebook.com/mardxcCoding",
    defaultImage: "/3d/assets/images/workshop-banner.jpg",
  },

  dev: {
    brand: "Angel Medina Ferretiz · Desarrollo web freelance",
    shortBrand: "Mardxc Dev",
    instagram: "https://www.instagram.com/mardxcx/",
    facebook: "https://www.facebook.com/mardxcCoding",
    linkedin: "https://www.linkedin.com/in/mardxc/",
    github: "https://github.com/Mardxc",
    defaultImage: "/dev/img/home/logistica-erp.PNG",
  },

  // Precios propios en MXN. null = [PENDIENTE]; la página muestra "se cotiza".
  prices: {
    dtfMetro: null, // precio por metro lineal de DTF
    impresion3dDesde: null,
    resinaDesde: null,
    playeraDesde: null,
    sublimacionDesde: null,
    bordadoDesde: null,
    landingDesde: null,
    sitioNegocioDesde: null,
    tiendaDesde: null,
    softwareDesde: null,
  },

  // Mínimos de pedido. null = [PENDIENTE]; no se publica ningún mínimo.
  minimos: {
    dtfMayoreoMetros: null,
    uniformesPiezas: null,
    bordadoMayoreoPiezas: null,
  },

  dtf: {
    // [PENDIENTE] confirmar ancho útil de impresión del rollo DTF (cm).
    anchoCm: 58,
    largoMetroCm: 100,
    separacionCm: 1,
  },
};
