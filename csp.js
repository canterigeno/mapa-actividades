// CanterMaps v2.20 (2026-12-05, E-114 seguridad, encargo de Rafael 17:01 con criterio 17:03: invisible para el usuario).
// Política de seguridad de contenidos (CSP): solo se ejecuta código de este sitio, sin código en línea, y la página solo puede
// hablar con el propio sitio, las teselas de OpenStreetMap, GoatCounter (estadísticas) y Google (formulario y servidor de propuestas).
// Va por <meta> creado aquí y no fijo en index.html para NO romper la traducción de Google (*.translate.goog mete sus scripts).
// Si algún día Cloudflare manda la cabecera Content-Security-Policy, esta copia sobra pero no estorba.
(function () {
  try {
    if (/\.translate\.goog$/.test(location.hostname) || location.protocol === 'file:') return;
    var m = document.createElement('meta');
    m.httpEquiv = 'Content-Security-Policy';
    m.content = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://tile.openstreetmap.org https://*.goatcounter.com https://docs.google.com https://script.google.com https://script.googleusercontent.com https://cantermaps.com https://www.cantermaps.com https://canterigeno.github.io; worker-src 'self'; manifest-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://docs.google.com; frame-src 'none'";
    document.head.appendChild(m);
  } catch (e) {}
})();
