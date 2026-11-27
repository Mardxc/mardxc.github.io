"use strict";

module.exports = {
  path: "servicios/software-a-medida/",
  title: "Software a medida para empresas en México | Mardxc Dev",
  description:
    "Software a medida para empresas en México: sistemas web y apps móviles iOS y Android para logística, gestión de personal y nómina. Automatiza tus procesos. Cotiza.",
  image: "/dev/img/home/app-gestion-personal.PNG",
  imageAlt: "App móvil de gestión de personal desarrollada por Angel Medina Ferretiz",
  crumbs: [
    ["Servicios", "servicios/"],
    ["Software a medida", "servicios/software-a-medida/"],
  ],
  servicio: "software-a-medida",
  waMsg: "Hola, quiero cotizar un sistema o app a la medida para mi empresa.",
  service: {
    name: "Desarrollo de software a medida",
    serviceType: "Desarrollo de software",
    description:
      "Sistemas web y aplicaciones móviles a la medida para empresas en México: logística con rastreo GPS, gestión de personal, nómina y comercio electrónico.",
    priceKey: "softwareDesde",
  },
  faq: [
    {
      q: "¿Cuándo conviene un software a medida en lugar de uno comercial?",
      a: "Cuando tu proceso no cabe en un sistema genérico, cuando pagas varias herramientas que no se hablan entre sí o cuando el trabajo depende de hojas de cálculo y mensajes sueltos.",
    },
    {
      q: "¿Desarrollas apps para iOS y Android?",
      a: 'Sí. Por ejemplo, la app de <a href="/dev/proyectos/gestion-de-personal/">gestión de personal</a> está disponible en iOS y Android.',
    },
    {
      q: "¿Cómo se define el precio de un sistema a medida?",
      a: "Por el alcance: número de módulos, tipos de usuario, integraciones y plataformas (web, iOS, Android). Proponemos empezar por la parte que más tiempo te ahorra y crecer por etapas.",
    },
    {
      q: "¿El sistema puede conectarse con lo que ya uso?",
      a: "Se revisa en la propuesta: si tus herramientas actuales permiten exportar o conectarse por API, el sistema nuevo puede leer o enviar esa información.",
    },
    {
      q: "¿Quién es dueño del código?",
      a: "Se define por escrito en la propuesta antes de empezar, junto con el alcance, las entregas y el soporte posterior.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Servicio · Software a medida",
  title: "Software a medida para empresas: sistemas web y apps móviles",
  lead:
    "Sistemas que ordenan la operación de tu empresa: logística, personal, nómina o ventas. Web, iOS y Android, diseñados alrededor de tu proceso y no al revés.",
  image: "/dev/img/home/app-gestion-personal.PNG",
  alt: "Pantallas de la app móvil de gestión de personal para iOS y Android",
  badges: ["Web, iOS y Android", "Por etapas", "Hecho a tu proceso"],
  ctas: `<a href="${h.url("contacto/")}?servicio=Software%20a%20medida" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="software-a-medida">Cotizar mi sistema</a>${h.wa({ where: "hero", cls: "btn btn-outline-light", label: h.hasWa() ? "Escribir por WhatsApp" : "Mandar mensaje" })}`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta un software a medida?",
        priceKey: "softwareDesde",
        factors: [
          "Número de módulos y tipos de usuario.",
          "Plataformas: web, iOS, Android o todas.",
          "Integraciones con otros sistemas, GPS o pagos.",
          "Migración de información existente y capacitación.",
        ],
        note: 'Ver <a href="/dev/precios/">precios y formas de trabajo</a>.',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué incluye</h2>
      ${h.checklist([
        "Levantamiento del proceso actual y de quién usará el sistema.",
        "Propuesta por etapas: primero el módulo que más tiempo ahorra.",
        "Sistema web con usuarios y permisos, o app móvil para iOS y Android.",
        "Pruebas con usuarios reales antes de cada entrega.",
        "Publicación y acompañamiento en el arranque.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Qué te conviene?",
  title: "Sistema web, app móvil o ambos",
  inner: h.compare({
    caption: "Cuándo conviene cada plataforma",
    head: ["Plataforma", "Te conviene si…", "Ejemplo del portafolio"],
    rows: [
      ["Sistema web", "El trabajo se hace en oficina o desde computadora.", `<a href="${h.url("proyectos/sistema-de-logistica/")}">Sistema de logística</a>`],
      ["App móvil", "Tu equipo trabaja en campo o tus usuarios viven en el celular.", `<a href="${h.url("proyectos/gestion-de-personal/")}">Gestión de personal</a>`],
      ["Web + app", "Administración en oficina y operación en campo.", `<a href="${h.url("proyectos/gestion-de-nominas/")}">Gestión de nóminas</a>`],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Proceso",
  title: "Cómo se desarrolla tu sistema",
  inner: h.steps([
    { title: "Levantamiento", text: "Entendemos el proceso, los usuarios y lo que hoy se hace a mano." },
    { title: "Propuesta por etapas", text: "Módulos, precio y fechas por escrito." },
    { title: "Desarrollo con entregas", text: "Pruebas cada avance con usuarios reales." },
    { title: "Arranque y soporte", text: "Publicación, capacitación y ajustes del arranque." },
  ]),
})}

${h.section({
  id: "proyectos",
  alt: true,
  eyebrow: "Proyectos",
  title: "Sistemas y apps en producción",
  inner: h.cards(
    [
      { img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP y GPS", title: "Sistema de logística", text: "Operación y administración con rastreo GPS.", href: h.url("proyectos/sistema-de-logistica/") },
      { img: "/dev/img/home/app-gestion-personal.PNG", alt: "App móvil de gestión de personal", eyebrow: "Móvil · iOS y Android", title: "Gestión de personal", text: "Incidencias del personal desde el celular.", href: h.url("proyectos/gestion-de-personal/") },
      { img: "/dev/img/home/app-gestion-nomina.PNG", alt: "App de consulta de nómina", eyebrow: "Empresarial · RR. HH.", title: "Gestión de nóminas", text: "Nómina, referidos, quizzes y puntos.", href: h.url("proyectos/gestion-de-nominas/") },
    ],
    { cols: 3 }
  ),
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Empresas con procesos que ya no caben en Excel",
  inner: h.cards(
    [
      { icon: "bi-truck", title: "Logística y transporte", text: "Unidades, rutas, rastreo GPS y control administrativo." },
      { icon: "bi-people", title: "Recursos humanos", text: "Incidencias, nómina, comunicación interna y cultura de empresa." },
      { icon: "bi-bag-check", title: "Comercio", text: "Ventas, catálogo y atención a clientes desde una app." },
    ],
    { cols: 3 }
  ),
})}

${h.faq()}
${h.ctaBand({
  title: "Cuéntame qué proceso quieres automatizar",
  text: "Te propongo una primera etapa con alcance, precio y fechas.",
  secondary: `<a href="${h.url("contacto/")}?servicio=Software%20a%20medida" class="btn btn-outline-light btn-lg" data-track="cta_proyecto_click" data-cta-location="cta-final">Formulario de proyecto</a>`,
})}
`,
};
