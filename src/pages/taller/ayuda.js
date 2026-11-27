"use strict";

// Hub de ayuda (Sitio A): una sección por pregunta exacta, cada una enlaza al servicio que vende la respuesta.
// Los ids de sección se usan desde otras páginas (/3d/ayuda/#id): no cambiarlos.

const config = require("../../../scripts/site/config");

// Diseños que caben en un metro de DTF (misma lógica que la calculadora de /3d/dtf/por-metro/).
function perMeter(w, hgt) {
  const { anchoCm, largoMetroCm, separacionCm: s } = config.dtf;
  const fit = (a, b) => Math.floor((anchoCm + s) / (a + s)) * Math.floor((largoMetroCm + s) / (b + s));
  return Math.max(fit(w, hgt), fit(hgt, w));
}

const QA = [
  {
    id: "cuanto-cuesta-una-impresion-3d",
    q: "¿Cuánto cuesta una impresión 3D?",
    short: "Depende del tamaño, el material, el nivel de detalle, el acabado y la cantidad. Cada pieza se cotiza con tu archivo o una foto.",
    long: (h) => `
      <p>No existe un precio fijo por impresión 3D porque cada pieza consume distinta cantidad de material y de horas de máquina. Lo que mueve el precio:</p>
      <ul>
        <li><strong>Tamaño y relleno:</strong> una pieza más grande o más sólida usa más material y más tiempo.</li>
        <li><strong>Material:</strong> PLA, PETG y resina tienen costos y procesos distintos.</li>
        <li><strong>Detalle:</strong> capas más finas y piezas con muchos soportes tardan más.</li>
        <li><strong>Acabado:</strong> tal cual sale de la impresora, lijado o preparado para pintar.</li>
        <li><strong>Cantidad:</strong> al imprimir varias piezas iguales, el costo por unidad suele bajar.</li>
        <li><strong>Diseño:</strong> si no tienes archivo, el modelado 3D se cotiza aparte.</li>
      </ul>
      <p>La forma más rápida de saber el precio exacto es mandar tu archivo STL, OBJ o 3MF en el <a href="${h.url("impresion-3d/cotizar/")}">cotizador de impresión 3D</a>.</p>`,
    link: ["impresion-3d/", "Impresión 3D por encargo"],
  },
  {
    id: "pla-petg-o-resina",
    q: "PLA, PETG o resina: ¿qué material le conviene a tu pieza?",
    short: "PLA para figuras, decoración y prototipos; PETG para piezas de uso diario que reciben golpes o calor moderado; resina para detalle fino en piezas pequeñas.",
    long: (h) => `
      <p>Conviene elegir por el uso de la pieza:</p>
      <ul>
        <li><strong>PLA:</strong> fácil de imprimir, buen acabado y muchos colores. Ideal para figuras, litofanías, llaveros, maquetas y prototipos. Se deforma con calor, por ejemplo dentro de un auto al sol.</li>
        <li><strong>PETG:</strong> más tenaz y resistente a golpes, humedad y calor moderado. Para soportes, clips, refacciones y piezas que se usan todos los días.</li>
        <li><strong>Resina:</strong> superficie lisa y detalle muy fino. Para miniaturas, bustos y piezas pequeñas donde importa cada rasgo; es más frágil ante golpes que el PETG.</li>
      </ul>`,
    link: ["impresion-3d/", "Comparativa de materiales en impresión 3D"],
  },
  {
    id: "fdm-o-resina",
    q: "FDM o resina: ¿cuál conviene?",
    short: "FDM (filamento) es mejor para piezas medianas, funcionales o grandes; la resina gana en detalle fino y superficie lisa en piezas pequeñas.",
    long: (h) => `
      <p><strong>FDM</strong> construye la pieza depositando filamento derretido capa por capa (PLA, PETG). Permite piezas más grandes y resistentes, y las capas pueden notarse en la superficie.</p>
      <p><strong>Resina</strong> endurece resina líquida con luz, capa por capa muy delgada. El resultado es mucho más liso y detallado, ideal para miniaturas y figuras pequeñas, pero las piezas necesitan lavado y curado y son más frágiles ante impactos.</p>
      <p>Regla práctica: si la pieza se va a usar, FDM; si se va a exhibir y es pequeña, resina.</p>`,
    link: ["impresion-3d/resina/", "Impresión 3D en resina"],
  },
  {
    id: "no-tengo-archivo-3d",
    q: "No tengo archivo 3D: ¿cómo paso de una foto o idea a una pieza?",
    short: "Manda fotos, un dibujo con medidas o la pieza original; se modela en 3D y después se imprime.",
    long: (h) => `
      <p>No necesitas saber modelar. Para convertir una idea en un archivo imprimible sirve:</p>
      <ul>
        <li><strong>Fotos</strong> de varios ángulos, con una regla o un objeto de referencia para la escala.</li>
        <li><strong>Medidas</strong> principales: largo, ancho, alto, diámetros de orificios.</li>
        <li><strong>La pieza rota</strong> u original, si se trata de una refacción.</li>
        <li><strong>Un dibujo o imagen de referencia</strong> si es una figura o un diseño nuevo.</li>
      </ul>
      <p>Con eso se crea el modelo 3D, lo revisas y después se imprime.</p>`,
    link: ["impresion-3d/diseno-y-modelado-3d/", "Diseño y modelado 3D"],
  },
  {
    id: "que-es-un-archivo-stl",
    q: "¿Qué es un archivo STL y dónde consigo modelos para imprimir?",
    short: "STL es el formato más común de modelo 3D para imprimir; describe la superficie de la pieza. Hay modelos gratuitos y de pago en Printables, Thingiverse y MakerWorld.",
    long: (h) => `
      <p>Un <strong>STL</strong> describe la forma de una pieza como una malla de triángulos. No guarda color ni material: solo la geometría. Otros formatos comunes son <strong>OBJ</strong> y <strong>3MF</strong> (este último puede incluir colores y configuraciones).</p>
      <p>Puedes descargar modelos en sitios como Printables, Thingiverse o MakerWorld. Revisa la licencia: muchos modelos son solo para uso personal.</p>
      <p>Si ya tienes el archivo o el enlace al modelo, mándalo y te cotizamos la impresión.</p>`,
    link: ["impresion-3d/cotizar/", "Cotizar mi archivo STL"],
  },
  {
    id: "cuanto-cuesta-el-metro-de-dtf",
    q: "¿Cuánto cuesta el metro de DTF?",
    short: "El DTF por metro se cobra por largo de película impresa, sin importar cuántos diseños quepan. Consulta el precio vigente y calcula tu metro en la página de DTF por metro.",
    long: (h) => `
      <p>En el DTF por metro pagas el largo de película impresa con el ancho completo del rollo, y dentro de ese metro acomodas todos los diseños que quepan (lo que se conoce como <em>gang sheet</em>). Por eso, entre mejor acomodes tus diseños, menor es el costo por pieza.</p>
      <p>Lo que puede cambiar el costo: los metros totales del pedido y si necesitas que se prepare o acomode el archivo.</p>
      <p>En la página de <a href="${h.url("dtf/por-metro/")}">DTF por metro</a> está la calculadora para estimar cuántos diseños te caben y el precio vigente.</p>`,
    link: ["dtf/por-metro/", "DTF por metro y calculadora"],
  },
  {
    id: "cuantos-disenos-caben-en-un-metro-de-dtf",
    q: "¿Cuántos diseños caben en un metro de DTF?",
    short: "Depende del tamaño de cada diseño y del ancho del rollo. Divide el ancho y el largo entre la medida del diseño más una separación; la calculadora lo hace por ti.",
    long: (h) => {
      const { anchoCm, largoMetroCm, separacionCm } = config.dtf;
      return `
      <p>Con un rollo de <strong>${anchoCm} cm de ancho</strong> y un metro de <strong>${largoMetroCm} cm de largo</strong>, dejando ${separacionCm} cm de separación entre diseños, quedan aproximadamente:</p>
      <ul>
        <li>Diseño de pecho grande (25 × 30 cm): <strong>${perMeter(25, 30)}</strong> diseños por metro.</li>
        <li>Diseño mediano (20 × 20 cm): <strong>${perMeter(20, 20)}</strong> diseños por metro.</li>
        <li>Logo de pecho (8 × 8 cm): <strong>${perMeter(8, 8)}</strong> diseños por metro.</li>
      </ul>
      <p>Son cálculos en cuadrícula; mezclando tamaños distintos se puede aprovechar más el espacio. Prueba con tus medidas en la <a href="${h.url("dtf/por-metro/")}">calculadora de DTF por metro</a>.</p>`;
    },
    link: ["dtf/por-metro/", "Calculadora de DTF por metro"],
  },
  {
    id: "dtf-o-sublimacion",
    q: "DTF o sublimación: ¿cuál conviene para tu diseño y tu tela?",
    short: "Sublimación para poliéster blanco o claro y artículos con recubrimiento (tazas, termos); DTF para algodón y telas oscuras.",
    long: (h) => `
      <ul>
        <li><strong>Sublimación:</strong> la tinta se integra a las fibras de poliéster o al recubrimiento del artículo, así que no se siente al tacto y no se cuartea. Solo funciona en poliéster o artículos preparados y en fondos blancos o claros. Ideal para playeras deportivas, tazas, termos y mousepads.</li>
        <li><strong>DTF:</strong> el diseño se imprime en una película y se transfiere con calor sobre la prenda. Funciona en algodón, poliéster y mezclas, claras u oscuras, con colores vivos y detalle fino.</li>
      </ul>
      <p>Si tu playera es de algodón negro, DTF. Si es un uniforme deportivo blanco de poliéster con diseño en toda la prenda, sublimación.</p>`,
    link: ["sublimacion/", "Sublimación"],
  },
  {
    id: "dtf-o-bordado",
    q: "DTF o bordado para el logo de tu negocio",
    short: "Bordado para un acabado formal y muy duradero en gorras, polos y uniformes; DTF para logos con muchos colores, degradados o detalle fino.",
    long: (h) => `
      <ul>
        <li><strong>Bordado:</strong> se cose con hilo, tiene relieve y aguanta muchas lavadas. Se ve profesional en gorras, polos y uniformes. Los detalles muy pequeños y los degradados se simplifican.</li>
        <li><strong>DTF:</strong> reproduce cualquier diseño a todo color, incluidos degradados y textos pequeños, sobre casi cualquier tela.</li>
      </ul>
      <p>Para uniformes de empresa muchas veces se combinan: logo bordado al frente y diseño grande en DTF en la espalda.</p>`,
    link: ["bordado/", "Bordado"],
  },
  {
    id: "uniformes-sin-equivocarte-de-tallas",
    q: "Playeras para tu equipo: ¿cómo pedir uniformes sin equivocarte de tallas?",
    short: "Haz una lista con nombre, talla, número y corte de cada persona, revisa la tabla de medidas del modelo de prenda y confirma antes de producir.",
    long: (h) => `
      <ol>
        <li><strong>Junta la lista completa</strong> en una hoja: nombre, talla, número y si es corte de hombre, de dama o infantil.</li>
        <li><strong>Mide en lugar de adivinar:</strong> compara una prenda que te quede bien con la tabla de medidas del modelo (ancho de pecho y largo).</li>
        <li><strong>Revisa nombres y números</strong> letra por letra antes de mandarlos.</li>
        <li><strong>Considera piezas extra</strong> si se suma gente al equipo.</li>
        <li><strong>Confirma la lista final</strong> antes de que empiece la producción: después ya no se puede cambiar.</li>
      </ol>`,
    link: ["uniformes/", "Uniformes personalizados"],
  },
  {
    id: "como-mandar-tu-diseno",
    q: "¿Cómo mandar tu diseño para que salga nítido?",
    short: "Mándalo en el tamaño real de impresión, con fondo transparente (PNG) o en vector (PDF, SVG, AI) y en buena resolución; evita capturas de pantalla.",
    long: (h) => `
      <ul>
        <li><strong>Tamaño real:</strong> prepara el diseño a la medida en que se va a imprimir (por ejemplo, 25 cm de ancho para el frente de una playera).</li>
        <li><strong>Resolución:</strong> alrededor de 300 ppp al tamaño final para imágenes.</li>
        <li><strong>Fondo transparente:</strong> PNG sin fondo para DTF; si el fondo es blanco, se imprimirá como un recuadro blanco.</li>
        <li><strong>Vector si se puede:</strong> PDF, SVG o AI para logos; se escalan sin perder nitidez y son la mejor base para bordado.</li>
        <li><strong>Evita</strong> capturas de pantalla e imágenes descargadas de redes sociales: pierden calidad.</li>
      </ul>
      <p>Si tu archivo no cumple, mándalo de todos modos: te decimos si sirve o qué hay que corregir.</p>`,
    link: ["contacto/", "Enviar mi diseño"],
  },
];

module.exports = {
  path: "ayuda/",
  title: "Ayuda: impresión 3D, DTF y sublimación explicados | Mardxc",
  description:
    "Respuestas claras: cuánto cuesta una impresión 3D, PLA o resina, qué es un STL, cuántos diseños caben en un metro de DTF y DTF o sublimación para tu tela.",
  image: "/3d/assets/images/hero-3d-2.jpg",
  imageAlt: "Piezas impresas en 3D en el taller",
  crumbs: [["Ayuda", "ayuda/"]],
  servicio: "ayuda",
  waMsg: "Hola, tengo una duda sobre un trabajo personalizado.",
  faq: QA.map((x) => ({ q: x.q, a: x.short })),
  body: (h) => {
    h.state.faqRendered = true; // el contenido largo se renderiza aquí; el schema FAQPage usa page.faq
    return `
      <section class="page-hero page-hero--taller">
        <div class="container">
          ${h.eyebrow("Centro de ayuda")}
          <h1 class="display-5 mb-3">Preguntas frecuentes sobre impresión 3D, DTF, sublimación y bordado</h1>
          <p class="lead text-muted mb-0" style="max-width: 46rem;">Respuestas cortas a las dudas que más llegan por mensaje antes de pedir. Cada respuesta te lleva al servicio para cotizar.</p>
        </div>
      </section>

      <section class="py-lg-9 py-6 bg-white">
        <div class="container">
          <div class="row g-5">
            <aside class="col-lg-4">
              <nav aria-label="Índice de preguntas" class="card border bg-stone p-4 sticky-lg-top" style="top: 6rem;">
                <p class="fw-semibold mb-2">Índice</p>
                <p class="text-uppercase text-xs fw-bold text-secondary mb-1 mt-2">Impresión 3D</p>
                <ol class="small ps-3 mb-2">${QA.slice(0, 5).map((x) => `<li class="mb-1"><a href="#${x.id}">${x.q}</a></li>`).join("")}</ol>
                <p class="text-uppercase text-xs fw-bold text-secondary mb-1 mt-2">DTF, sublimación y bordado</p>
                <ol class="small ps-3 mb-0" start="6">${QA.slice(5).map((x) => `<li class="mb-1"><a href="#${x.id}">${x.q}</a></li>`).join("")}</ol>
              </nav>
            </aside>
            <div class="col-lg-8">
              <div class="prose">
                ${QA.map(
                  (x) => `<section id="${x.id}" class="mb-5">
                  <h2>${x.q}</h2>
                  <p><strong>${x.short}</strong></p>
                  ${x.long(h)}
                  <p class="mb-0"><a class="btn btn-outline-dark btn-sm" href="${h.url(x.link[0])}">${x.link[1]} →</a></p>
                </section>`
                ).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

${h.ctaBand({ title: "¿Tu duda no está aquí?", text: "Escríbenos y te respondemos; si se repite, se convierte en una nueva respuesta de esta página." })}
`;
  },
};
