"use strict";

// Cotizador de impresión 3D (Sitio A): formulario estructurado con archivo/enlace, material, tamaño y cantidad.
module.exports = {
  path: "impresion-3d/cotizar/",
  title: "Cotizar impresión 3D: sube tu STL o una foto | Mardxc 3D",
  description:
    "Cotiza tu impresión 3D en línea: manda tu archivo STL, OBJ o 3MF, o una foto de la idea, elige material, tamaño y cantidad. Río Verde, SLP y envíos a México.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  imageAlt: "Kit de escritorio impreso en 3D listo para entregar",
  crumbs: [
    ["Impresión 3D", "impresion-3d/"],
    ["Cotizar", "impresion-3d/cotizar/"],
  ],
  servicio: "cotizador-3d",
  waMsg: "Hola, quiero cotizar una impresión 3D. Te mando el archivo (STL/OBJ/3MF) o una foto de la pieza.",
  faq: [
    {
      q: "¿Cuánto tardan en responder la cotización?",
      a: "Revisamos cada archivo a mano para confirmar medidas, material y si la pieza necesita soportes. Si falta algún dato te escribimos para aclararlo antes de darte el precio.",
    },
    {
      q: "¿Qué pasa si no tengo archivo 3D?",
      a: 'Elige "Necesito que me diseñen la pieza" y describe tu idea con medidas aproximadas, o manda fotos de la pieza que quieres reemplazar. Más información en <a href="/3d/impresion-3d/diseno-y-modelado-3d/">diseño y modelado 3D</a>.',
    },
    {
      q: "¿Cómo mando un archivo pesado?",
      a: "Súbelo a Google Drive, WeTransfer, Printables o Thingiverse y pega el enlace en el formulario. También puedes mandarlo por mensaje después de enviar tus datos.",
    },
    {
      q: "No sé qué material elegir, ¿qué pongo?",
      a: 'Elige "No sé, recomiéndame" y cuéntanos para qué es la pieza: decoración, uso diario, exterior o detalle fino. Te recomendamos PLA, PETG o resina según el uso. Puedes leer <a href="/3d/ayuda/#pla-petg-o-resina">PLA, PETG o resina: cuál conviene</a>.',
    },
    {
      q: "¿Cotizar tiene costo o me compromete a pedir?",
      a: "No. Enviar el formulario solo es una solicitud de precio; la impresión empieza cuando confirmas material, color, precio y forma de entrega.",
    },
  ],
  body: (h) => `
${h.hero({
  eyebrow: "Cotizador de impresión 3D",
  title: "Cotiza tu impresión 3D: manda tu archivo o una foto de la idea",
  lead:
    "Llena el formulario con tu archivo STL, OBJ o 3MF (o la descripción de lo que quieres), el material, el tamaño y la cantidad. Te respondemos con precio y opciones antes de imprimir.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  alt: "Base para audífonos, vaso organizador y charola impresos en 3D en tonos mate",
  badges: ["STL · OBJ · 3MF", "Foto o idea también", "Cotización sin compromiso"],
  ctas: `<a href="#cotizar" class="btn btn-primary" data-track="cta_cotizar_click" data-cta-location="hero-formulario">Ir al formulario</a>${h.wa({ where: "hero", cls: "btn btn-outline-dark" })}`,
})}

${h.section({
  id: "que-necesitamos",
  eyebrow: "Antes de llenar el formulario",
  title: "Qué necesitamos para cotizar tu pieza",
  inner: `<div class="row g-4">
    <div class="col-lg-6">
      <h3 class="h5 mb-3">Si ya tienes archivo</h3>
      ${h.checklist([
        "El archivo en STL, OBJ o 3MF, o el enlace de Printables o Thingiverse.",
        "El tamaño final que quieres (alto, ancho o largo en centímetros).",
        "Color y material, o para qué vas a usar la pieza.",
        "Cuántas piezas necesitas y en qué ciudad la recibes.",
      ])}
      <p class="small ${h.t.muted} mt-3 mb-0">¿Dudas con el formato? Lee <a href="/3d/ayuda/#que-es-un-archivo-stl">qué es un archivo STL</a>.</p>
    </div>
    <div class="col-lg-6">
      <h3 class="h5 mb-3">Si todavía no tienes archivo</h3>
      ${h.checklist([
        "Fotos de la pieza o de una referencia desde varios ángulos.",
        "Medidas aproximadas o un dibujo con cotas.",
        "Si es una refacción: dónde va montada y qué esfuerzo soporta.",
        "Si es un regalo: la foto, el nombre o el texto que llevará.",
      ])}
      <p class="small ${h.t.muted} mt-3 mb-0">Más en <a href="${h.url("impresion-3d/diseno-y-modelado-3d/")}">diseño y modelado 3D</a>.</p>
    </div>
  </div>`,
})}

${h.section({
  id: "cotizar",
  alt: true,
  eyebrow: "Formulario",
  title: "Solicita tu cotización de impresión 3D",
  intro: "Todos los campos ayudan a darte un precio más exacto; si no sabes alguno, déjalo en blanco y lo vemos juntos.",
  inner: `<div class="row"><div class="col-lg-9">
    ${h.quoteForm({
      id: "cotizador-3d",
      origen: "cotizador-impresion-3d",
      fileField: true,
      servicios: [
        "Impresión 3D (ya tengo archivo)",
        "Necesito que me diseñen la pieza",
        "Refacción o pieza funcional",
        "Figura o miniatura",
        "Regalo: litofanía, llavero o placa",
      ],
      extra: `
          <div class="col-md-4">
            <label for="cotizador-3d-material" class="form-label small fw-medium">Material</label>
            <select id="cotizador-3d-material" name="material" class="${h.t.formSelect}">
              <option value="No sé, recomiéndame">No sé, recomiéndame</option>
              <option value="PLA">PLA</option>
              <option value="PETG">PETG</option>
              <option value="Resina">Resina</option>
            </select>
          </div>
          <div class="col-md-4">
            <label for="cotizador-3d-tamano" class="form-label small fw-medium">Tamaño aproximado (cm)</label>
            <input id="cotizador-3d-tamano" type="text" name="tamano" class="${h.t.formControl}" placeholder="Ej. 15 cm de alto" />
          </div>
          <div class="col-md-4">
            <label for="cotizador-3d-cantidad" class="form-label small fw-medium">Cantidad</label>
            <input id="cotizador-3d-cantidad" type="number" name="cantidad" min="1" step="1" value="1" inputmode="numeric" class="${h.t.formControl}" />
          </div>`,
      submitLabel: "Enviar para cotizar",
    })}
  </div></div>`,
})}

${h.section({
  id: "proceso",
  eyebrow: "Después de enviar",
  title: "Qué pasa con tu solicitud",
  inner: h.steps([
    { title: "Revisamos tu archivo o idea", text: "Comprobamos medidas, orientación y si la pieza necesita soportes o modelado." },
    { title: "Te mandamos la cotización", text: "Material, color, precio y forma de entrega, por correo o WhatsApp." },
    { title: "Confirmas e imprimimos", text: "La pieza se fabrica bajo pedido y se revisa antes de entregarla." },
    { title: "Entrega o envío", text: "En persona en Río Verde y Ciudad Fernández, o por paquetería a todo México." },
  ]),
})}

${h.section({
  id: "precio",
  alt: true,
  inner: `<div class="row g-4">
    <div class="col-lg-5">
      ${h.priceBox({
        title: "¿De qué depende el precio?",
        priceKey: "impresion3dDesde",
        factors: [
          "<strong>Tamaño</strong> y cantidad de material de la pieza.",
          "<strong>Material</strong>: PLA, PETG o resina.",
          "<strong>Detalle</strong> y soportes necesarios.",
          "<strong>Modelado</strong>, si no tienes archivo.",
          "<strong>Cantidad</strong> de piezas iguales.",
        ],
        note: 'Más detalle en <a href="/3d/ayuda/#cuanto-cuesta-una-impresion-3d">¿Cuánto cuesta una impresión 3D?</a>',
      })}
    </div>
    <div class="col-lg-7">
      <h2 class="h3 mb-3">Elige el material por el uso</h2>
      ${h.compare({
        caption: "Material recomendado según el uso de la pieza",
        head: ["Material", "Úsalo para…"],
        rows: [
          ["PLA", "Figuras, decoración, regalos, prototipos y piezas que no estarán al sol."],
          ["PETG", "Piezas de uso diario, que reciben golpes o calor moderado."],
          ["Resina", "Miniaturas, bustos y piezas pequeñas con detalle fino."],
        ],
      })}
    </div>
  </div>`,
})}

${h.section({
  id: "servicios",
  eyebrow: "Servicios de impresión 3D",
  title: "¿Qué quieres imprimir?",
  inner: h.cards(
    [
      { icon: "bi-person-bounding-box", title: "Figuras personalizadas", text: "Coleccionables gamer y anime, bustos y articulados.", href: h.url("impresion-3d/figuras-personalizadas/") },
      { icon: "bi-droplet-half", title: "Impresión en resina", text: "Miniaturas y piezas pequeñas con detalle fino.", href: h.url("impresion-3d/resina/") },
      { icon: "bi-gear", title: "Refacciones y piezas funcionales", text: "Clips, soportes y adaptadores a medida.", href: h.url("impresion-3d/refacciones-y-piezas-funcionales/") },
      { icon: "bi-gift", title: "Regalos personalizados", text: "Litofanías con foto, llaveros y placas con nombre.", href: h.url("regalos-personalizados/") },
    ],
    { cols: 4 }
  ),
})}

${h.faq()}
${h.zone()}
${h.ctaBand({
  title: "¿Prefieres mandarlo por mensaje?",
  text: "Escríbenos con tu archivo o una foto y te cotizamos igual.",
})}
`,
};
