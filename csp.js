// v2.48j (Rafael 23:12): la dirección antigua canterigeno.github.io/mapa-actividades manda a cantermaps.com (misma ruta, consulta y #).
// v2.62 (Rafael 2026-12-08 10:04): WEB DE PRUEBAS. canterigeno.github.io/mapa-actividades/?pruebas abre la versión en pruebas y lo recuerda
// en ese navegador (no redirige más); cantermaps.com es la ESTABLE y solo se actualiza cuando Rafael da una versión por buena. ?estable lo quita.
try { if (/[?&]pruebas\b/.test(location.search)) localStorage.setItem('e114-pruebas', '1'); if (/[?&]estable\b/.test(location.search)) localStorage.removeItem('e114-pruebas'); } catch (e) {}
try { if (location.hostname === 'canterigeno.github.io' && location.pathname.indexOf('/mapa-actividades') === 0 && !/[?&](noredir|pruebas)\b/.test(location.search) && !localStorage.getItem('e114-pruebas'))
  location.replace('https://cantermaps.com' + (location.pathname.slice('/mapa-actividades'.length) || '/') + location.search + location.hash); } catch (e) {}
try { if (location.hostname === 'canterigeno.github.io') document.addEventListener('DOMContentLoaded', () => { const b = document.createElement('div');
  b.textContent = '🧪 WEB DE PRUEBAS — no es la publicada (cantermaps.com)'; b.setAttribute('role', 'status');
  addEventListener('load', () => { try { if (typeof APP_V !== 'undefined') b.textContent = '🧪 WEB DE PRUEBAS ' + APP_V + ' — no es la publicada (cantermaps.com)'; } catch (e) {} });   // v2.95 (Rafael 12:48): con el número de versión
  Object.assign(b.style, {position: 'fixed', left: '0', right: '0', bottom: '0', zIndex: '3000', background: '#6a1b9a', color: '#fff', font: '700 12px system-ui,sans-serif', textAlign: 'center', padding: '3px', pointerEvents: 'none', opacity: '.92'});
  document.body.appendChild(b); }); } catch (e) {}
// CanterMaps v2.21 (2026-12-05): con Cloudflare delante, su detección de bots llega como script EN LÍNEA al final del HTML y la CSP lo
// bloquea; aquí se repite lo mismo que hace ese script (iframe oculto + /cdn-cgi/challenge-platform/scripts/jsd/main.js del propio sitio)
// leyendo sus datos (r, t, ray) del script bloqueado. Si Cloudflare cambia el formato, simplemente no se carga (nada visible).
// Antes: CanterMaps v2.20 (2026-12-05, E-114 seguridad, encargo de Rafael 17:01 con criterio 17:03: invisible para el usuario).
// Política de seguridad de contenidos (CSP): solo se ejecuta código de este sitio, sin código en línea, y la página solo puede
// hablar con el propio sitio, las teselas de OpenStreetMap, GoatCounter (estadísticas) y Google (formulario y servidor de propuestas).
// Va por <meta> creado aquí y no fijo en index.html para NO romper la traducción de Google (*.translate.goog mete sus scripts).
// Si algún día Cloudflare manda la cabecera Content-Security-Policy, esta copia sobra pero no estorba.
(function () {
  try {
    if (/\.translate\.goog$/.test(location.hostname) || location.protocol === 'file:') return;
    var m = document.createElement('meta');
    m.httpEquiv = 'Content-Security-Policy';
    m.content = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://tile.openstreetmap.org https://mapa-actividades.goatcounter.com https://docs.google.com https://script.google.com https://script.googleusercontent.com https://cantermaps.com https://www.cantermaps.com https://canterigeno.github.io; worker-src 'self'; manifest-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' https://docs.google.com; frame-src 'none'";
    document.head.appendChild(m);
    // Seguridad 2026-12-10: (1) las estadísticas solo pueden ir a NUESTRO sitio de GoatCounter (antes valía cualquier *.goatcounter.com);
    // (2) al salir a otra web solo se manda el origen (https://cantermaps.com/), nunca la ruta ni lo buscado;
    // (3) la web no se deja meter dentro de un marco de OTRA web (clickjacking): la cabecera buena (frame-ancestors) no se puede poner
    //     por <meta>, así que hasta que Cloudflare la mande, aquí se tapa la página y se ofrece abrirla fuera del marco.
    if (!document.querySelector('meta[name="referrer"]')) { var rf = document.createElement('meta'); rf.name = 'referrer'; rf.content = 'strict-origin-when-cross-origin'; document.head.appendChild(rf); }
    antiMarco();
    document.addEventListener('DOMContentLoaded', cfDeteccion);
  } catch (e) {}
  function antiMarco() {
    try {
      if (window.top === window.self) return;
      var mismo = false; try { mismo = window.top.location.origin === location.origin; } catch (e) {}   // otra web: leer su dirección da error
      if (mismo) return;
      document.documentElement.style.display = 'none';
      document.addEventListener('DOMContentLoaded', function () {
        try {
          document.body.textContent = '';
          var a = document.createElement('a'); a.href = location.href; a.target = '_top'; a.rel = 'noopener'; a.textContent = 'Abrir CanterMaps en su propia pestaña';
          a.style.cssText = 'display:block;margin:20px;font:16px system-ui,sans-serif';
          document.body.appendChild(a); document.documentElement.style.display = '';
        } catch (e) {}
      });
    } catch (e) {}
  }
  function cfDeteccion() {
    try {
      var ss = document.querySelectorAll('script:not([src])'), t = '';
      for (var i = ss.length - 1; i >= 0; i--) if (ss[i].textContent.indexOf('__CF$cv$params') >= 0) { t = ss[i].textContent; break; }
      var r = /r:'([0-9a-f]{8,40})'/.exec(t), k = /t:'([A-Za-z0-9+\/=]{4,200})'/.exec(t), ray = /main\.js\?ray=([0-9a-f]{8,40})/.exec(t);
      if (!r || !k || !ray || !document.body) return;
      var f = document.createElement('iframe'); f.height = 1; f.width = 1; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
      f.style.cssText = 'position:absolute;top:0;left:0;border:none;visibility:hidden';
      document.body.appendChild(f);
      var w = f.contentWindow, d = f.contentDocument || (w && w.document); if (!w || !d) return;
      w.__CF$cv$params = {r: r[1], t: k[1]};
      var s = d.createElement('script'); s.src = location.origin + '/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=' + ray[1];
      (d.head || d.documentElement).appendChild(s);
    } catch (e) {}
  }
})();
