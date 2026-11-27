"use strict";
const proyecto = require("./_proyecto");

module.exports = proyecto({
  slug: "gestion-de-personal",
  name: "Gestión de personal",
  tag: "Móvil · iOS y Android",
  title: "App de gestión de personal iOS y Android | Mardxc Dev",
  description:
    "Caso de una app móvil a medida para administrar y dar seguimiento a las incidencias del personal, disponible en iOS y Android. Problema, solución y resultado.",
  h1: "App móvil de gestión de personal para iOS y Android",
  summary:
    "Aplicación móvil para administrar las incidencias del personal y darles seguimiento desde el celular, disponible en iOS y Android.",
  image: "/dev/img/home/app-gestion-personal.PNG",
  imageAlt: "Pantallas de la app móvil de gestión de personal",
  badges: ["App móvil", "iOS", "Android"],
  servicio: "software-a-medida",
  serviceOption: "Software a medida",
  serviceHref: "servicios/software-a-medida/",
  serviceLabel: "Software a medida",
  waMsg: "Hola, vi la app de gestión de personal y quiero algo similar para mi empresa.",
  problema:
    "Las incidencias del personal (faltas, retardos, permisos) se registran con frecuencia en papel, hojas de cálculo o mensajes, lo que dificulta darles seguimiento.",
  solucion: "Una app móvil para administrar las incidencias del personal desde el celular:",
  funciones: [
    "Registro y administración de incidencias del personal.",
    "Seguimiento de cada incidencia.",
    "Disponible en iOS y Android.",
  ],
  resultado:
    "Las incidencias se administran y se les da seguimiento desde una sola app, en los dos sistemas operativos móviles.",
  ctaTitle: "¿Quieres una app para tu equipo?",
  otros: proyecto.otros("gestion-de-personal"),
});
