// Mardxc — runtime compartido por las páginas generadas (Sitio A taller y Sitio B dev).
// Eventos GA4: whatsapp_click, cta_cotizar_click, cta_proyecto_click, generate_lead, file_upload.
(function () {
  "use strict";

  function track(name, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, Object.assign({ page_path: location.pathname }, params || {}));
    }
  }

  // Clics en CTA (WhatsApp, cotizar, proyecto)
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-track]") : null;
    if (!el) return;
    track(el.getAttribute("data-track"), {
      cta_location: el.getAttribute("data-cta-location") || "",
      servicio: el.getAttribute("data-servicio") || "",
      link_url: el.href || "",
    });
  });

  document.addEventListener("DOMContentLoaded", function () {
    // Envío de formularios = lead
    document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
      form.addEventListener("submit", function () {
        var sel = form.querySelector("[name=servicio]");
        track("generate_lead", {
          form_id: form.getAttribute("data-lead-form"),
          servicio: sel ? sel.value : "",
        });
      });
    });

    // Subida de archivo (input file) o enlace a archivo (plan gratuito de Formspree)
    document.querySelectorAll("input[data-track-file]").forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.files || !input.files.length) return;
        var name = input.files[0].name || "";
        track("file_upload", {
          form_id: input.getAttribute("data-track-file"),
          method: "archivo",
          file_extension: name.split(".").pop().toLowerCase(),
        });
      });
    });
    document.querySelectorAll("input[data-track-file-link]").forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.value) return;
        track("file_upload", { form_id: input.getAttribute("data-track-file-link"), method: "enlace" });
      });
    });

    // Prefill desde ?msg= y ?servicio= (CTA sin número de WhatsApp caen aquí)
    var params = new URLSearchParams(location.search);
    var msg = params.get("msg");
    var servicio = params.get("servicio");
    if (msg) {
      var ta = document.querySelector("[data-prefill=msg]");
      if (ta && !ta.value) ta.value = msg;
    }
    if (servicio) {
      var sel = document.querySelector("[data-prefill=servicio]");
      if (sel) {
        Array.prototype.forEach.call(sel.options, function (o) {
          if (o.value === servicio) sel.value = servicio;
        });
      }
    }

    // Botones "Cotizar" de tarjetas que precargan el formulario de la misma página
    document.querySelectorAll("[data-quote-item]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var ta = document.querySelector("[data-prefill=msg]");
        if (ta && !ta.value) ta.value = "Me interesa: " + btn.getAttribute("data-quote-item") + ". ";
        var sel = document.querySelector("[data-prefill=servicio]");
        var tech = btn.getAttribute("data-quote-tech");
        if (sel && tech) {
          Array.prototype.forEach.call(sel.options, function (o) {
            if (o.value === tech) sel.value = tech;
          });
        }
      });
    });
  });
})();
