"use strict";
const proyecto = require("./_proyecto");

module.exports = proyecto({
  slug: "akire-shop",
  name: "Akire Shop",
  tag: "Ecommerce · Móvil",
  title: "Akire Shop: app de comercio electrónico de moda | Mardxc Dev",
  description:
    "Caso de Akire Shop, app de comercio electrónico de moda con lista de favoritos, notificaciones de nuevas ofertas y mercancía, y atención personalizada a clientes.",
  h1: "Akire Shop: app de comercio electrónico de moda",
  summary:
    "App de ecommerce para encontrar lo último en moda, con lista de favoritos, notificaciones de nuevas ofertas y mercancía, y contacto personalizado con los clientes.",
  image: "/dev/img/home/app-tienda-ropa.PNG",
  imageAlt: "Pantallas de la app de comercio electrónico Akire Shop",
  badges: ["Ecommerce", "App móvil", "Notificaciones"],
  servicio: "tienda-en-linea",
  serviceOption: "Tienda en línea",
  serviceHref: "servicios/tiendas-en-linea/",
  serviceLabel: "Tiendas en línea",
  waMsg: "Hola, vi Akire Shop y quiero una tienda en línea para mi negocio.",
  problema:
    "Una tienda de moda necesita mostrar su mercancía nueva, avisar de ofertas a sus clientes y atenderlos de forma personal, sin depender solo de redes sociales.",
  solucion: "Una app de comercio electrónico pensada para la tienda y sus clientes:",
  funciones: [
    "Catálogo con lo último en moda.",
    "Lista de favoritos para organizar los deseos del cliente.",
    "Notificaciones de nuevas ofertas y mercancía.",
    "Contacto personalizado con cada cliente.",
  ],
  resultado:
    "La tienda cuenta con un canal propio para mostrar su catálogo, avisar de novedades y atender a sus clientes.",
  ctaTitle: "¿Quieres vender en línea?",
  otros: proyecto.otros("akire-shop"),
});
