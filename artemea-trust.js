/* Artemea — barra de confianza + WhatsApp flotante (storewide).
   Defensivo: IIFE, idempotente, try/catch, no depende del theme.
   Configurable abajo. Hosteá este archivo y registralo en Scripts API. */
(function () {
  "use strict";
  if (window.__artemeaTrust) return;        // idempotente
  window.__artemeaTrust = true;

  var CFG = {
    whatsapp: "5491131585709",
    waMsg: "Hola Artemea! Tengo una consulta",
    // Monto para envío gratis. null = no muestra ese mensaje (hoy envío gratis total).
    freeShipFrom: null,                       // ej: 80000 si vuelve a ser por monto
    barMessages: [
      "🚚 ENVÍO GRATIS EN TODA LA TIENDA",
      "💳 3 CUOTAS SIN INTERÉS",
      "🔥 PROMO 3x2 · LLEVÁS 3, PAGÁS 2",
      "🔄 CAMBIOS FÁCILES EN TODO EL PAÍS",
      "💸 10% OFF PAGANDO POR TRANSFERENCIA"
    ],
    barBg: "#111",
    barColor: "#fff"
  };

  function fmt(n) {
    try { return "$" + Number(n).toLocaleString("es-AR"); } catch (e) { return "$" + n; }
  }

  function buildMessages() {
    var m = CFG.barMessages.slice();
    if (CFG.freeShipFrom) m.unshift("🚚 ENVÍO GRATIS EN COMPRAS DESDE " + fmt(CFG.freeShipFrom));
    return m;
  }

  function injectStyles() {
    if (document.getElementById("artemea-trust-css")) return;
    var s = document.createElement("style");
    s.id = "artemea-trust-css";
    s.textContent =
      "#artemea-bar{position:relative;z-index:9998;background:" + CFG.barBg + ";color:" + CFG.barColor +
      ";text-align:center;font:600 13px/1 -apple-system,Segoe UI,Roboto,sans-serif;letter-spacing:.5px;" +
      "padding:9px 12px;overflow:hidden}" +
      "#artemea-bar span{display:inline-block;transition:opacity .4s}" +
      "#artemea-wa{position:fixed;right:18px;bottom:18px;z-index:9999;width:56px;height:56px;border-radius:50%;" +
      "background:#25D366;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;" +
      "transition:transform .2s}" +
      "#artemea-wa:hover{transform:scale(1.08)}" +
      "#artemea-wa svg{width:30px;height:30px;fill:#fff}" +
      "@media(max-width:600px){#artemea-wa{width:52px;height:52px;right:14px;bottom:14px}}";
    document.head.appendChild(s);
  }

  function injectBar() {
    if (document.getElementById("artemea-bar")) return;
    var msgs = buildMessages();
    var bar = document.createElement("div");
    bar.id = "artemea-bar";
    var span = document.createElement("span");
    span.textContent = msgs[0];
    bar.appendChild(span);
    document.body.insertBefore(bar, document.body.firstChild);
    var i = 0;
    setInterval(function () {
      span.style.opacity = "0";
      setTimeout(function () {
        i = (i + 1) % msgs.length;
        span.textContent = msgs[i];
        span.style.opacity = "1";
      }, 400);
    }, 4000);
  }

  function injectWhatsApp() {
    if (document.getElementById("artemea-wa")) return;
    var a = document.createElement("a");
    a.id = "artemea-wa";
    a.href = "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent(CFG.waMsg);
    a.target = "_blank";
    a.rel = "noopener nofollow";
    a.setAttribute("aria-label", "Escribinos por WhatsApp");
    a.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.01c-.25.69-1.45 1.32-1.99 1.36-.53.05-1.03.24-3.47-.72-2.92-1.15-4.79-4.12-4.94-4.31-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.64-.15.26.1 1.66.78 1.94.93.29.15.48.22.55.34.07.13.07.72-.18 1.41z"/></svg>';
    document.body.appendChild(a);
  }

  function init() {
    try {
      injectStyles();
      injectBar();
      injectWhatsApp();
    } catch (e) { /* nunca romper la tienda */ }
  }

  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init);
})();
