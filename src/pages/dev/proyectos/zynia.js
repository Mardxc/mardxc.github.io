"use strict";
const proyecto = require("./_proyecto");

// Producto propio. Datos tomados del README del proyecto (estado: diciembre 2026).
module.exports = proyecto({
  slug: "zynia",
  name: "Zynia",
  tag: "Producto propio · SaaS",
  title: "Zynia: agenda en línea para barberías y salones | Mardxc Dev",
  description:
    "Caso de Zynia, la app de agenda para barberías y salones creada por Mardxc: citas, clientes, equipo, inventario, reportes y catálogo público para reservar.",
  h1: "Zynia: agenda y gestión para barberías y salones",
  summary:
    "Producto propio en producción (beta) en getzynia.com: cada negocio gestiona citas, clientes, servicios, equipo, inventario y reportes, y comparte un catálogo donde sus clientes reservan sin crear cuenta.",
  image: "/assets/img/productos/zynia-salon.jpg",
  imageAlt: "Estilista atendiendo a una clienta en un salón que organiza sus citas con Zynia",
  badges: ["Multi-negocio", "Web y Android", "Catálogo público"],
  servicio: "software-a-medida",
  serviceOption: "Software a medida",
  serviceHref: "servicios/software-a-medida/",
  serviceLabel: "Software a medida",
  waMsg: "Hola, vi Zynia y quiero una app para mi negocio.",
  problema:
    "Barberías, salones, estudios de uñas y pestañas llevan sus citas en libretas o chats: se pierden reservas, nadie sabe qué hizo cada empleado y no hay forma sencilla de que el cliente aparte su lugar.",
  solucion: "Una sola app multi-negocio (cada negocio con sus datos separados) con:",
  funciones: [
    "Agenda por día y semana con estados de cita.",
    "Clientes, catálogo de servicios, equipo con invitaciones e inventario.",
    "Roles de dueño y empleado: cada quien ve solo lo que le toca.",
    "Catálogo público con fotos donde los clientes reservan con nombre y teléfono.",
    "Reportes con métricas, notificaciones push y prueba gratis de 14 días.",
  ],
  resultado:
    "Zynia está en producción en getzynia.com en etapa beta, con negocios trabajando con datos reales y reservas que llegan desde el catálogo público.",
  stack: ["Flutter", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "Firebase Storage", "FCM"],
  live: true,
  product: "zynia",
  bandTitle: "Pruébalo en getzynia.com",
  bandText: "Registra tu negocio, arma tu catálogo de servicios y comparte tu enlace de reservas. Incluye prueba gratis de 14 días.",
  screenshot: "/assets/img/productos/zynia-agenda.png",
  screenshotAlt: "Pantalla de agenda de Zynia con las citas del día, su estado y el monto cobrado",
  ctaTitle: "¿Tu negocio necesita su propia app?",
  otros: proyecto.otros("zynia"),
});
