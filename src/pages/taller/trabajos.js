"use strict";

// Galería / portafolio de trabajos del taller. Cada trabajo futuro: 3 fotos + 5 líneas
// (qué se pidió, técnica/material, ciudad, tiempo de entrega, resultado).
module.exports = {
  path: "trabajos/",
  title: "Trabajos de impresión 3D, DTF y bordado en Río Verde | Mardxc",
  description:
    "Galería de trabajos del taller en Río Verde: figuras y litofanías impresas en 3D, playeras DTF, tazas sublimadas y gorras bordadas. Cotiza algo parecido.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  imageAlt: "Kit de escritorio impreso en 3D",
  crumbs: [["Trabajos", "trabajos/"]],
  servicio: "trabajos",
  waMsg: "Hola, vi sus trabajos y quiero cotizar algo parecido.",
  body: (h) => `
      <section class="page-hero page-hero--taller">
        <div class="container">
          ${h.eyebrow("Portafolio del taller")}
          <h1 class="display-5 mb-3">Trabajos de impresión 3D y personalizados</h1>
          <p class="lead text-muted mb-4" style="max-width: 46rem;">Piezas impresas en 3D y artículos en DTF, sublimación y bordado hechos en el taller de Río Verde. Si ves algo que te gusta, pide uno parecido con tu diseño, color o medidas.</p>
          ${h.wa({ where: "hero" })}
        </div>
      </section>
${h.pending("agregar trabajos reales: 3 fotos + qué se pidió, técnica/material, ciudad y tiempo de entrega por trabajo")}

${h.section({
  id: "impresion-3d",
  eyebrow: "Impresión 3D",
  title: "Figuras, setup y regalos impresos en 3D",
  inner: `${h.gallery([
    { src: "/3d/assets/images/hero-3d-1.jpg", alt: "Soporte geométrico para control en PLA bicolor y busto coleccionable", caption: "Soporte para control y busto · PLA bicolor y resina o PLA fino" },
    { src: "/3d/assets/images/hero-3d-2.jpg", alt: "Base para audífonos, vaso organizador y charola acanalada impresos en 3D en tonos mate", caption: "Kit modular de escritorio · PLA, colores a elegir" },
    { src: "/3d/assets/images/hero-3d-3.jpg", alt: "Lámpara litofanía cilíndrica con fotografía y llaveros con nombre impresos en 3D", caption: "Litofanía con foto, placas y llaveros · PLA" },
    { src: "/3d/assets/images/prod-3d-4.jpg", alt: "Dragón articulado y set de posavasos hexagonales impresos en 3D", caption: "Figura articulada y posavasos · acabado mate o bicolor" },
  ])}
  <p class="mt-4 mb-0"><a class="btn btn-outline-dark" href="${h.url("impresion-3d/")}">Impresión 3D por encargo</a></p>`,
})}

${h.section({
  id: "textiles",
  alt: true,
  eyebrow: "DTF, sublimación y bordado",
  title: "Prendas y artículos personalizados",
  inner: `${h.gallery([
    { src: "/3d/assets/images/custom-dtf.jpg", alt: "Playera negra y tote bag con estampado DTF a todo color", caption: "Playera y tote bag · DTF textil" },
    { src: "/3d/assets/images/custom-sublimacion.jpg", alt: "Taza de cerámica, termo metálico y mousepad personalizados por sublimación", caption: "Taza, termo y mousepad · Sublimación" },
    { src: "/3d/assets/images/custom-bordado.jpg", alt: "Gorra estructurada y playera polo con bordado computarizado", caption: "Gorra y polo · Bordado computarizado" },
  ])}
  <div class="d-flex flex-wrap gap-2 mt-4">
    <a class="btn btn-outline-dark" href="${h.url("dtf/")}">DTF</a>
    <a class="btn btn-outline-dark" href="${h.url("sublimacion/")}">Sublimación</a>
    <a class="btn btn-outline-dark" href="${h.url("bordado/")}">Bordado</a>
  </div>`,
})}

${h.section({
  id: "taller",
  eyebrow: "El taller",
  title: "Donde se hace cada pedido",
  inner: `<div class="row g-4 align-items-center">
    <div class="col-lg-7">${h.img("/3d/assets/images/workshop-banner.jpg", "Estación de trabajo del taller con impresora 3D, computadora y accesorios personalizados", { cls: "img-fluid w-100" })}</div>
    <div class="col-lg-5">
      <p class="text-muted">Cada pieza pasa por revisión de color y control de acabado antes de entregarse, ya sea una impresión 3D, un estampado DTF, una sublimación o un bordado.</p>
      <p class="text-muted mb-0">Sigue el proceso de cada encargo en Instagram: <a class="text-secondary fw-semibold" href="${h.config.taller.instagram}" target="_blank" rel="noopener">@mardxcx</a>.</p>
    </div>
  </div>`,
})}

${h.ctaBand({ title: "¿Quieres algo parecido?", text: "Mándanos la foto del trabajo que te gustó y lo adaptamos a tu diseño." })}
`,
};
