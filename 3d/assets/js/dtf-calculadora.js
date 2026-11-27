// Calculadora "arma tu metro" de DTF. Constantes en data- atributos del formulario
// (generadas desde scripts/site/config.js): data-ancho, data-largo, data-sep, data-precio.
(function () {
  "use strict";

  function fit(anchoRollo, largo, sep, w, h) {
    var cols = Math.floor((anchoRollo + sep) / (w + sep));
    var rows = Math.floor((largo + sep) / (h + sep));
    return { cols: cols, rows: rows, porMetro: cols > 0 && rows > 0 ? cols * rows : 0, w: w, h: h };
  }

  function fmtMoney(n) {
    return "$" + Math.ceil(n).toLocaleString("es-MX") + " MXN";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("dtfCalc");
    if (!form) return;

    var ancho = parseFloat(form.getAttribute("data-ancho"));
    var largo = parseFloat(form.getAttribute("data-largo"));
    var sep = parseFloat(form.getAttribute("data-sep")) || 0;
    var precio = parseFloat(form.getAttribute("data-precio"));

    var inW = form.querySelector("#dtf-ancho");
    var inH = form.querySelector("#dtf-alto");
    var inQ = form.querySelector("#dtf-cantidad");
    var outPorMetro = form.querySelector("#dtf-por-metro");
    var outMetros = form.querySelector("#dtf-metros");
    var outEstimado = form.querySelector("#dtf-estimado");
    var outNota = form.querySelector("#dtf-nota");

    function calc() {
      var w = parseFloat(inW.value);
      var h = parseFloat(inH.value);
      var q = parseInt(inQ.value, 10);
      if (!(w > 0) || !(h > 0) || !(q > 0)) {
        outPorMetro.textContent = "—";
        outMetros.textContent = "—";
        if (outEstimado) outEstimado.textContent = "—";
        outNota.textContent = "Escribe medidas y cantidad mayores a cero.";
        return;
      }

      // Probar ambas orientaciones y quedarse con la que acomoda más diseños por metro
      var a = fit(ancho, largo, sep, w, h);
      var b = fit(ancho, largo, sep, h, w);
      var best = b.porMetro > a.porMetro ? b : a;

      if (best.cols === 0) {
        outPorMetro.textContent = "0";
        outMetros.textContent = "—";
        if (outEstimado) outEstimado.textContent = "—";
        outNota.textContent =
          "El diseño es más ancho que el rollo (" + ancho + " cm) en ambas orientaciones. Escríbenos y vemos cómo dividirlo.";
        return;
      }

      // Filas necesarias para la cantidad pedida y largo total de rollo
      var filas = Math.ceil(q / best.cols);
      var largoCm = filas * (best.h + sep) - sep;
      var metros = Math.ceil((largoCm / largo) * 10) / 10;

      outPorMetro.textContent = best.porMetro > 0 ? String(best.porMetro) : "menos de 1";
      outMetros.textContent = metros.toLocaleString("es-MX") + " m";
      if (outEstimado && precio > 0) outEstimado.textContent = fmtMoney(metros * precio);

      var giro = best === b && b.porMetro !== a.porMetro ? " (girando el diseño 90°)" : "";
      outNota.textContent =
        best.cols + " diseño(s) por fila de " + best.w + " × " + best.h + " cm" + giro +
        ", con " + sep + " cm de separación. Es un cálculo orientativo: confirmamos el acomodo al revisar tu archivo.";
    }

    form.addEventListener("input", calc);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      calc();
    });
    calc();
  });
})();
