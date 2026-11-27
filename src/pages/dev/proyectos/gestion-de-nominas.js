"use strict";
const proyecto = require("./_proyecto");

module.exports = proyecto({
  slug: "gestion-de-nominas",
  name: "Gestión de nóminas",
  tag: "Empresarial · RR. HH.",
  title: "App de nómina y cultura de empresa | Proyecto Mardxc Dev",
  description:
    "Caso de una app empresarial donde los empleados consultan su nómina, refieren a familiares y amigos y conocen la cultura de la empresa con quizzes y puntos.",
  h1: "App de gestión de nóminas y cultura de empresa",
  summary:
    "Aplicación para informar a los empleados sobre su nómina, que además permite referir a familiares y amigos y da a conocer la cultura de la empresa con quizzes y un sistema de puntos.",
  image: "/dev/img/home/app-gestion-nomina.PNG",
  imageAlt: "Pantallas de la app de consulta de nómina para empleados",
  badges: ["Recursos humanos", "Referidos", "Gamificación"],
  servicio: "software-a-medida",
  serviceOption: "Software a medida",
  serviceHref: "servicios/software-a-medida/",
  serviceLabel: "Software a medida",
  waMsg: "Hola, vi la app de nóminas y quiero algo similar para mi empresa.",
  problema:
    "Los empleados necesitan consultar su nómina con facilidad, y la empresa busca a la vez atraer candidatos por recomendación y comunicar su cultura interna.",
  solucion: "Una app que reúne información de nómina, referidos y cultura de empresa:",
  funciones: [
    "Consulta de nómina para cada empleado.",
    "Sistema de referidos para recomendar a familiares y amigos.",
    "Quizzes sobre la cultura de la empresa.",
    "Sistema de puntos.",
  ],
  resultado:
    "Los empleados tienen en un solo lugar su información de nómina, un canal para recomendar candidatos y contenido sobre la cultura de la empresa.",
  ctaTitle: "¿Quieres una app interna para tu empresa?",
  otros: proyecto.otros("gestion-de-nominas"),
});
