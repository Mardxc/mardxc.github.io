"use strict";
const proyecto = require("./_proyecto");

// Producto propio. Datos tomados del README del proyecto Mard3DCalc.
module.exports = proyecto({
  slug: "mard3dcalc",
  name: "Mard3DCalc",
  tag: "Producto propio · App",
  title: "Mard3DCalc: calculadora de costos de impresión 3D | Mardxc Dev",
  description:
    "Caso de Mard3DCalc, la app gratuita de Mardxc para calcular el costo real de impresiones 3D: material, luz, desgaste, fallos, margen, lotes y cotizaciones.",
  h1: "Mard3DCalc: calculadora de costos para impresión 3D",
  summary:
    "Producto propio para makers, emprendedores y pequeños talleres: calcula el costo real de cada impresión, guarda cotizaciones y organiza filamentos, equipo y perfiles de impresión. Gratis en mard3dcalc.web.app.",
  image: "/assets/img/productos/mard3dcalc-taller.jpg",
  imageAlt: "Impresora 3D con carretes de filamento y piezas impresas en tonos azul y verde azulado",
  badges: ["Web, Android e iOS", "Gratis", "Modo claro y oscuro"],
  servicio: "software-a-medida",
  serviceOption: "Software a medida",
  serviceHref: "servicios/software-a-medida/",
  serviceLabel: "Software a medida",
  waMsg: "Hola, vi Mard3DCalc y quiero una herramienta para mi negocio.",
  problema:
    "Quien imprime en 3D suele cobrar \"a ojo\": cuenta el filamento pero olvida la luz, el desgaste de la máquina, las piezas fallidas y su margen, y termina perdiendo dinero en cada pedido.",
  solucion: "Una calculadora pensada para el trabajo diario de un taller:",
  funciones: [
    "Costeo multi-pieza: gramos, precio por kg, horas, kWh, desgaste, fallos y márgenes.",
    "Cálculo por lotes para producción repetitiva.",
    "Historial de cotizaciones con desglose para compartir con el cliente.",
    "Inventario de filamentos y equipo, y perfiles de impresión reutilizables.",
    "Comunidad y blog técnico para makers.",
  ],
  resultado:
    "Mard3DCalc está en línea en mard3dcalc.web.app: se usa gratis y sin registro, con inicio de sesión con Google para guardar cotizaciones e inventario.",
  stack: ["Flutter", "GetX", "Firebase Auth", "Cloud Firestore", "Firebase Hosting"],
  live: true,
  product: "mard3dcalc",
  bandTitle: "Calcula tu próxima impresión",
  bandText: "Material, luz, desgaste, fallos y margen en un solo cálculo. Calcula. Imprime. Crece.",
  ctaTitle: "¿Tienes una idea de app para tu nicho?",
  otros: proyecto.otros("mard3dcalc"),
});
