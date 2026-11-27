"use strict";
const proyecto = require("./_proyecto");

module.exports = proyecto({
  slug: "sistema-de-logistica",
  name: "Sistema de logística",
  tag: "Web · ERP y GPS",
  title: "Sistema de logística con rastreo GPS | Proyecto Mardxc Dev",
  description:
    "Caso de un sistema web de logística a medida: control operativo y administrativo en un solo lugar, con rastreo GPS de unidades en una interfaz web fácil de usar.",
  h1: "Sistema de logística con rastreo GPS de unidades",
  summary:
    "Sistema web integral que lleva la logística desde la parte operativa hasta la administrativa e incorpora el rastreo GPS de las unidades en una interfaz amigable.",
  image: "/dev/img/home/logistica-erp.PNG",
  imageAlt: "Pantalla del sistema web de logística con rastreo GPS de unidades",
  badges: ["Sistema web", "ERP", "Rastreo GPS"],
  servicio: "software-a-medida",
  serviceOption: "Software a medida",
  serviceHref: "servicios/software-a-medida/",
  serviceLabel: "Software a medida",
  waMsg: "Hola, vi el sistema de logística y quiero algo similar para mi empresa.",
  problema:
    "En una operación logística, la información operativa (unidades y viajes) y la administrativa suelen vivir en lugares distintos, y saber dónde está cada unidad requiere llamadas o herramientas separadas.",
  solucion: "Un sistema web que reúne la operación y la administración de la logística en un solo lugar:",
  funciones: [
    "Control de la parte operativa de la logística.",
    "Módulos administrativos en el mismo sistema.",
    "Rastreo GPS de unidades mostrado en una interfaz web.",
  ],
  resultado:
    "La operación y la administración se consultan desde un mismo sistema, y la ubicación de las unidades se ve en pantalla sin herramientas aparte.",
  ctaTitle: "¿Tu operación necesita un sistema así?",
  otros: proyecto.otros("sistema-de-logistica"),
});
