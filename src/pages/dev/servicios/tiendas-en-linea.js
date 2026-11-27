"use strict";

module.exports = {
  path: "servicios/tiendas-en-linea/",
  title: "Tienda en línea para tu negocio en México | Mardxc Dev",
  description:
    "Desarrollo de tiendas en línea para negocios en México: catálogo, carrito, pagos en línea y pedidos por WhatsApp, rápidas en celular y listas para Google. Cotiza.",
  image: "/dev/img/home/app-tienda-ropa.PNG",
  imageAlt: "App de comercio electrónico Akire Shop desarrollada por Angel Medina Ferretiz",
  crumbs: [
    ["Servicios", "servicios/"],
    ["Tiendas en línea", "servicios/tiendas-en-linea/"],
  ],
  servicio: "tienda-en-linea",
  waMsg: "Hola, quiero cotizar una tienda en línea para mi negocio.",
  service: {
    name: "Desarrollo de tiendas en línea",
    serviceType: "Comercio electrónico",
    description:
      "Tiendas en línea para negocios en México con catálogo, carrito, pago en línea, pedidos por WhatsApp y SEO técnico para que tus productos aparezcan en Google.",
    priceKey: "tiendaDesde",
  },
  faq: [
    {
      q: "¿Qué necesito para empezar una tienda en línea?",
      a: "Tu lista de productos con fotos, precios y variantes (tallas, colores), una forma de cobrar y una forma de enviar. Si todavía no tienes todo, empezamos por lo esencial y la tienda crece después.",
    },
    {
      q: "¿Qué formas de pago puede tener la tienda?",
      a: "Se integran pasarelas de pago en línea que operan en México, transferencia o pedido por WhatsApp. Elegimos según las comisiones y lo que prefieren tus clientes.",
    },
    {
      q: "¿Puedo administrar los productos yo mismo?",
      a: "Sí. La tienda incluye un panel para dar de alta productos, cambiar precios e inventario y revisar pedidos.",
    },
    {
      q: "¿Tienda propia o vender en marketplaces?",
      a: "Los marketplaces dan visibilidad pero cobran comisión y la relación con el cliente es de ellos. Una tienda propia te da tu base de clientes y tu marca; muchos negocios usan ambos.",
    },
    {
      q: "¿Has hecho proyectos de comercio electrónico?",
      a: 'Sí, por ejemplo <a href="/dev/proyectos/akire-shop/">Akire Shop</a>, una app de moda con favoritos, notificaciones de ofertas y atención personalizada.',
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Servicio · Tiendas en línea",
  title: "Tienda en línea para tu negocio: vende tus productos las 24 horas",
  lead:
    "Catálogo, carrito y pago en línea, o pedidos directos por WhatsApp. Para marcas y comercios que quieren vender más allá de su local y sus redes sociales.",
  image: "/dev/img/home/app-tienda-ropa.PNG",
  alt: "Pantallas de la app de comercio electrónico Akire Shop",
  badges: ["Catálogo y carrito", "Pagos en línea", "Panel de administración"],
  ctas: `<a href="${h.url("contacto/")}?servicio=Tienda%20en%20l%C3%ADnea" class="btn btn-dev" data-track="cta_proyecto_click" data-cta-location="hero" data-servicio="tienda-en-linea">Cotizar mi tienda</a>${h.wa({ where: "hero", cls: "btn btn-outline-light", label: h.hasWa() ? "Escribir por WhatsApp" : "Mandar mensaje" })}`,
})}

${h.section({
  id: "precio",
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿Cuánto cuesta una tienda en línea?",
        priceKey: "tiendaDesde",
        factors: [
          "Número de productos y variantes (tallas, colores, modelos).",
          "Pasarela de pago y opciones de envío.",
          "Integraciones: facturación, inventario o WhatsApp.",
          "Si las fotos y descripciones ya existen.",
        ],
        note: 'Ver <a href="/dev/precios/">precios y formas de trabajo</a>.',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Qué incluye</h2>
      ${h.checklist([
        "Catálogo con categorías, búsqueda y fichas de producto.",
        "Carrito, pago en línea y confirmación de pedido.",
        "Panel para administrar productos, precios, inventario y pedidos.",
        "Diseño adaptado primero a celular.",
        "Datos estructurados de producto para Google, sitemap y Search Console.",
        "Google Analytics 4 con eventos de compra y contacto.",
      ])}
    </div>
  </div>`,
})}

${h.section({
  id: "comparativa",
  alt: true,
  eyebrow: "¿Qué te conviene?",
  title: "Tienda propia, catálogo con WhatsApp o marketplace",
  inner: h.compare({
    caption: "Opciones para vender productos en línea",
    head: ["Opción", "Te conviene si…", "Ten en cuenta"],
    rows: [
      ["Catálogo con pedido por WhatsApp", "Tienes pocos productos y prefieres cerrar la venta platicando.", "El cobro y el envío se coordinan a mano."],
      ["Tienda en línea propia", "Quieres cobrar en línea y construir tu marca.", "Necesita fotos y descripciones de cada producto."],
      ["Marketplace", "Buscas visibilidad inmediata.", "Comisiones por venta y el cliente no es tuyo."],
    ],
  }),
})}

${h.section({
  id: "proceso",
  eyebrow: "Proceso",
  title: "Cómo se arma tu tienda",
  inner: h.steps([
    { title: "Catálogo y forma de cobro", text: "Revisamos productos, variantes, pagos y envíos." },
    { title: "Propuesta por escrito", text: "Alcance, precio y fechas antes de empezar." },
    { title: "Desarrollo y carga", text: "Pruebas compras reales en un enlace de prueba." },
    { title: "Lanzamiento y medición", text: "Publicación con Analytics y Search Console conectados." },
  ]),
})}

${h.section({
  id: "proyectos",
  alt: true,
  eyebrow: "Proyecto relacionado",
  title: "Akire Shop: comercio electrónico de moda",
  inner: h.cards(
    [
      { img: "/dev/img/home/app-tienda-ropa.PNG", alt: "App de comercio electrónico Akire Shop", eyebrow: "Ecommerce · Móvil", title: "Akire Shop", text: "Favoritos, notificaciones de ofertas y atención personalizada.", href: h.url("proyectos/akire-shop/") },
      { img: "/dev/img/home/logistica-erp.PNG", alt: "Sistema web de logística con rastreo GPS", eyebrow: "Web · ERP", title: "Sistema de logística", text: "Seguimiento de la operación y rastreo GPS de unidades.", href: h.url("proyectos/sistema-de-logistica/") },
    ],
    { cols: 2 }
  ),
})}

${h.section({
  id: "para-quien",
  eyebrow: "Para quién es",
  title: "Tiendas en línea por tipo de negocio",
  inner: h.cards(
    [
      { icon: "bi-handbag", title: "Ropa y accesorios", text: "Tallas, colores y temporadas con fotos de cada variante." },
      { icon: "bi-palette", title: "Productos personalizados", text: "Pedido con datos del cliente: nombre, foto o diseño." },
      { icon: "bi-basket", title: "Comercios locales", text: "Pedido en línea con entrega a domicilio o recolección." },
    ],
    { cols: 3 }
  ),
})}

${h.faq()}
${h.ctaBand({
  title: "Empieza a vender en línea",
  text: "Cuéntame qué productos vendes y cómo cobras hoy; te propongo la opción más simple para empezar.",
  secondary: `<a href="${h.url("contacto/")}?servicio=Tienda%20en%20l%C3%ADnea" class="btn btn-outline-light btn-lg" data-track="cta_proyecto_click" data-cta-location="cta-final">Formulario de proyecto</a>`,
})}
`,
};
