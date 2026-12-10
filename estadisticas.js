// CanterMaps v3.29 (2026-12-10, lote de comentarios de los probadores): idioma y dispositivo cuentan UNA VEZ POR PERSONA Y DÍA (antes, cada
// evento): se guarda en localStorage («gc_dia_<tipo>») la fecha del último envío de cada tipo —solo la fecha, nada que identifique— y ese día
// ya no se vuelve a mandar. Tipos: «idioma-nav» (idioma del navegador), «idioma» (idioma elegido) y «dispositivo» (guardar/abre-…).
// Si localStorage falla (modo privado, Safari que borra datos) se manda igual (try/catch). total() cuenta solo VISITAS A PÁGINAS, no eventos.
// CanterMaps v2.19 (2026-12-05, E-114 encargos de Rafael 16:20/16:30: evento genérico GC.evento(ruta, título, unaVez) para tipo de ficha,
// filtros, café, «¿fuiste?», propuestas y zona del mapa en celdas de 5°; «idioma-nav/xx» = idioma del navegador al abrir).
// Sin datos personales: nada de IP, cuentas ni coordenadas exactas. Antes: CanterMaps v2.01 (2026-12-04, E-056: cuenta también en cantermaps.com y su traducción).
// Mapa de actividades v1.82 (2026-12-03, E-114: guarda el ÚLTIMO número de visitas leído —solo ese número y la fecha, en este navegador; no sirve para contar ni identifica a nadie— para enseñarlo si goatcounter.com está bloqueado o sin cobertura). Antes v1.56 (2026-11-29, E-113: el número público usa también el contador de la página, porque TOTAL.json de GoatCounter daba 0). Antes v1.55 (2026-11-29, E-112: eventos «guardar/…» —qué dispositivo abre la hoja, instalar, copiar, mandar, ya lo tengo—). Antes v1.54 (2026-11-29, E-110: también cuenta en la versión traducida por Google —canterigeno-github-io.translate.goog— y el evento «idioma/xx» al elegir idioma). Antes v1.53 (2026-11-29, E-109: código de GoatCounter puesto → cuenta de verdad). Antes v1.52 (2026-11-29, E-102): ESTADÍSTICAS DE VISITAS con GoatCounter (goatcounter.com).
// Sin cookies, sin localStorage para contar, sin datos personales: GoatCounter no guarda la IP (solo un resumen temporal
// para no contar dos veces) y saca país/región y móvil/PC del navegador. Así no hace falta aviso de cookies (RGPD).
// Cuenta: visitas de la página, fichas abiertas (evento «ficha/ID»), búsquedas elegidas (evento «busca/…»: el NOMBRE del
// resultado elegido, nunca el texto escrito) y «Compartir» (evento «compartir/mapa» o «compartir/ficha»).
// Contador público discreto en «ⓘ»: total de visitas (necesita «Allow adding visitor counts on your website» en GoatCounter).
// Sin cobertura: no cuenta y no da error (no se intenta si navigator.onLine es falso; todo va en try/catch).
// Solo cuenta en https://canterigeno.github.io (no en pruebas locales) salvo con ?gc=prueba.
// ACTIVAR: poner aquí el código del sitio de GoatCounter (el «xxx» de https://xxx.goatcounter.com). Vacío = no hace nada.
const GC_CODIGO = 'mapa-actividades';
const GC = (() => {
  const q = new URLSearchParams(location.search);
  const activo = !!GC_CODIGO && (['canterigeno.github.io', 'canterigeno-github-io.translate.goog', 'cantermaps.com', 'www.cantermaps.com', 'cantermaps-com.translate.goog'].includes(location.hostname) || q.get('gc') === 'prueba');
  const base = 'https://' + GC_CODIGO + '.goatcounter.com';
  const corta = (s, n) => String(s || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  function envia(p, t, ev) {
    try {
      if (!activo || navigator.onLine === false) return false;
      const u = new URLSearchParams({p, t: corta(t, 120), e: ev ? 'true' : 'false', s: String(screen.width || ''), rnd: Math.random().toString(36).slice(2)});
      if (!ev && document.referrer && !document.referrer.startsWith(location.origin)) u.set('r', corta(document.referrer, 300));
      const url = base + '/count?' + u.toString();
      if (navigator.sendBeacon && navigator.sendBeacon(url)) return true;
      const i = new Image(); i.onerror = i.onload = () => {}; i.src = url; return true;
    } catch (e) { return false; }
  }
  const limpia = s => corta(s, 80).replace(/[/?#]+/g, '-');
  const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function diario(tipo, manda) {   // v3.29: una vez por persona (navegador) y día y tipo
    let k = 'gc_dia_' + tipo, ya = null; try { ya = localStorage.getItem(k); } catch (e) {}
    if (ya === hoy()) return false;
    const ok = manda(); if (ok) { try { localStorage.setItem(k, hoy()); } catch (e) {} } return ok;
  }
  const api = {
    activo,
    visita() { return envia(location.pathname || '/', document.title, false); },
    ficha(id, nombre) { return envia('ficha/' + limpia(id), nombre, true); },
    busca(tipo, nombre) { return envia('busca/' + limpia(tipo) + '/' + limpia(nombre), nombre, true); },
    guardar(q) { const f = () => envia('guardar/' + limpia(q), 'Guardar el mapa: ' + q, true);
      return /^abre-/.test(String(q)) ? diario('dispositivo', f) : f(); },   // v3.29: «abre-…» (qué dispositivo) una vez al día
    idioma(tl) { return diario('idioma', () => envia('idioma/' + limpia(tl), tl, true)); },
    diario,
    compartir(que, nombre) { return envia('compartir/' + limpia(que), nombre || que, true); },
    evento(ruta, titulo, unaVez) {   // v2.19: ruta «grupo/valor»; unaVez = solo la primera vez en esta visita
      try { const r = String(ruta || '').split('/').map(limpia).filter(Boolean).slice(0, 3).join('/'); if (!r) return false;
        if (unaVez) { const k = 'gc1_' + r; if (sessionStorage.getItem(k)) return false; sessionStorage.setItem(k, '1'); }
        return envia(r, titulo || r, true); } catch (e) { return false; }
    },
    ultimo() { try { const u = JSON.parse(localStorage.getItem('gc_paginas') || 'null'); return u && u.n ? u : null; } catch (e) { return null; } },   // v3.29: clave nueva (la vieja «gc_visitas» guardaba TOTAL con eventos)
    // v3.29: VISITAS A PÁGINAS desde el inicio = suma de los contadores públicos de las rutas de la web («/» en cantermaps.com y
    // «/mapa-actividades/» en github.io; la versión traducida usa las mismas rutas). Antes se usaba TOTAL.json, que cuenta TODOS los
    // registros, también los eventos (fichas, filtros, idioma…), y salía 5 veces más alto. «/mapa-actividades» sin barra es la misma ruta.
    async total() {   // número de visitas a páginas (contador público); null si no hay o sin cobertura
      try {
        if (!activo || navigator.onLine === false) return null;
        const lee = async u => { try { const r = await fetch(base + '/counter/' + u + '.json', {cache: 'no-store'}); if (!r.ok) return 0;
          const j = await r.json(); return parseInt(String((j && j.count) || '0').replace(/\D/g, ''), 10) || 0; } catch (e) { return 0; } };
        const n = (await Promise.all(['/', '/mapa-actividades/'].map(p => lee(encodeURIComponent(p))))).reduce((a, b) => a + b, 0);
        if (n > 0) { const s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');   // es-ES no agrupa 4 cifras: 4.819 a mano
          try { const d = new Date(); localStorage.setItem('gc_paginas', JSON.stringify({n: s, f: d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear()})); } catch (e) {}
          return s; }
        return null;
      } catch (e) { return null; }
    }
  };
  return api;
})();
window.GC = GC;   // app.js lo usa como window.GC (un const de nivel superior no es propiedad de window)
try { if (document.visibilityState === 'prerender') document.addEventListener('visibilitychange', () => GC.visita(), {once: true}); else GC.visita(); } catch (e) {}
try { const l = String(navigator.language || '').toLowerCase().slice(0, 5); if (l) GC.diario('idioma-nav', () => GC.evento('idioma-nav/' + l, 'Idioma del navegador: ' + l, true)); } catch (e) {}   // v2.19; v3.29 una vez al día
