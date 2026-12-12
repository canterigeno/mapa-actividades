// CanterMaps v3.84 (2026-12-13 00:45, tarea descarga mapa — Rafael por voz 00:26): eliges el PUNTO (📍 Alrededor de mí con GPS, o tocar el mapa / arrastrar el marcador),
//   el radio 10/25/50 km, y ANTES de descargar ves el círculo en el mapa, MB estimados y teselas, y cuántas actividades quedan dentro por tipo.
//   Panel abajo en el móvil (a la derecha en escritorio) con el mapa visible; «Descargar» confirma y «Cancelar» sale sin bajar nada.
// CanterMaps v3.66 (2026-12-11, chat mapa sin cobertura; encargo de Rafael 12:16): «🗺️ Guardar mapa de esta zona».
// Descarga el FONDO NORMAL (no satélite) alrededor de tu ubicación (o del centro del mapa) para verlo sin cobertura.
// - NO se descarga de tile.openstreetmap.org: su política de uso prohíbe la descarga masiva / para usar sin conexión.
// - España (y Canarias): mapa base del IGN (WMTS ign-base, capa IGNBaseTodo). Licencia del IGN compatible con CC BY 4.0
//   (Orden FOM/2807/2015, https://www.ign.es/web/politica-datos): uso libre y gratuito citando el origen; no limita guardar copias.
// - Francia: Plan IGN v2 de la Géoplateforme (data.geopf.fr), Licence Ouverte Etalab 2.0; límite publicado de 50 peticiones/s por IP.
// - Se piden de 3 en 3 (muy por debajo de cualquier límite), sin cookies, con el Referer normal del navegador.
// - Radio 10 km hasta zoom 15; 25 y 50 km hasta zoom 14. Desde zoom 6. Medido el 2026-12-11 (Ramales, Cantabria, IGN):
//   10 km z6–15 = 618 teselas, 27,7 MB; 25 km z6–14 = 950 teselas, 54,8 MB.
// - Se guarda en la caché propia 'fondo-offline-v1' (la sirve sw.js, primero la copia). Lista de zonas en localStorage 'cm-fondo-zonas-v1'.
// - Sin conexión (o si las teselas del mapa no cargan) se pinta el mapa guardado encima del normal; en satélite se ofrece cambiar.
// Textos en español: la web se traduce entera con el selector de idioma (Google Translate).
(() => {
  'use strict';
  if (typeof map === 'undefined' || !window.L) return;
  const CACHE = 'fondo-offline-v1', KZ = 'cm-fondo-zonas-v1', ZMIN = 6, PARALELO = 3;
  const FUENTES = {
    es: {n: 'IGN España (mapa base)', t: 'https://www.ign.es/wmts/ign-base?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=IGNBaseTodo&Style=default&Format=image/png&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}',
      at: 'Mapa guardado: © <a href="https://www.ign.es" target="_blank" rel="noopener">Instituto Geográfico Nacional</a> (CC BY 4.0)'},
    fr: {n: 'Plan IGN (Francia)', t: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/png',
      at: 'Mapa guardado: Plan IGN © <a href="https://geoservices.ign.fr" target="_blank" rel="noopener">IGN France</a> (Licence Ouverte Etalab 2.0)'}};
  const ZMAX = r => r <= 10 ? 15 : 14;
  const BYTES = z => z >= 15 ? 38000 : 58000;   // media medida por tesela (IGN, Cantabria) para la estimación previa
  const url = (f, z, x, y) => FUENTES[f].t.replace('{z}', z).replace('{x}', x).replace('{y}', y);
  const esNuestra = s => /ign\.es\/wmts\/ign-base|LAYER=GEOGRAPHICALGRIDSYSTEMS\.PLANIGNV2/.test(s || '');
  const mb = b => (b / 1e6).toLocaleString('es-ES', {maximumFractionDigits: b < 1e7 ? 1 : 0}) + ' MB';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  // ---------- zonas guardadas ----------
  function zonas() { try { return JSON.parse(localStorage.getItem(KZ) || '[]') || []; } catch (e) { return []; } }
  function guardaZonas(l) { try { localStorage.setItem(KZ, JSON.stringify(l)); } catch (e) {} }

  // ---------- teselas de un círculo ----------
  const tx = (lo, n) => (lo + 180) / 360 * n, ty = (la, n) => { const r = la * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n; };
  const lonx = (x, n) => x / n * 360 - 180, laty = (y, n) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI;
  function km(a, b, c, d) { const R = 6371, p1 = a * Math.PI / 180, p2 = c * Math.PI / 180, dp = p2 - p1, dl = (d - b) * Math.PI / 180;
    const h = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
  function teselas(la, lo, r, zmax) {
    const out = [], dla = r / 111.32, dlo = r / (111.32 * Math.cos(la * Math.PI / 180));
    for (let z = ZMIN; z <= zmax; z++) { const n = 2 ** z;
      for (let x = Math.floor(tx(lo - dlo, n)); x <= Math.floor(tx(lo + dlo, n)); x++)
        for (let y = Math.floor(ty(la + dla, n)); y <= Math.floor(ty(la - dla, n)); y++) {
          const w = lonx(x, n), e = lonx(x + 1, n), s = laty(y + 1, n), nn = laty(y, n);
          if (km(la, lo, Math.min(Math.max(la, s), nn), Math.min(Math.max(lo, w), e)) <= r) out.push([z, x, y]); } }
    return out; }
  const caja = zn => { const dla = zn.r / 111.32, dlo = zn.r / (111.32 * Math.cos(zn.la * Math.PI / 180)); return L.latLngBounds([zn.la - dla, zn.lo - dlo], [zn.la + dla, zn.lo + dlo]); };

  // ---------- qué fuente según el sitio (contornos de geo/contornos-sat.json, los mismos del satélite) ----------
  let CONT = null;
  function contornos() { return CONT ? Promise.resolve(CONT) : fetch('geo/contornos-sat.json').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(j => (CONT = j || {})); }
  function dentro(anillos, la, lo) { let d = false; for (const r of anillos || []) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const A = r[i], B = r[j]; if ((A[0] > la) !== (B[0] > la) && lo < (B[1] - A[1]) * (la - A[0]) / (B[0] - A[0]) + A[1]) d = !d; } return d; }
  async function fuenteDe(la, lo) { const c = await contornos();
    if (dentro(c.es, la, lo) || dentro(c.ic, la, lo)) return 'es';
    if (dentro(c.fr, la, lo)) return 'fr';
    if (!c.es && la > 35 && la < 44 && lo > -9.5 && lo < 4.5) return 'es';   // sin contornos: caja de España
    return null; }

  // ---------- capa del mapa guardado ----------
  const FONDO = L.layerGroup(); let ACTIVO = false, AVISO = null;
  function rehaz() { FONDO.clearLayers(); for (const zn of zonas()) { const f = FUENTES[zn.f]; if (!f) continue;
    FONDO.addLayer(L.tileLayer(f.t, {bounds: caja(zn), minZoom: 0, minNativeZoom: ZMIN, maxNativeZoom: zn.zmax, maxZoom: 19, zIndex: 5, attribution: f.at, className: 'cmFondoOff'})); } }
  function enVista() { const v = map.getBounds(); return zonas().some(zn => v.intersects(caja(zn))); }
  function muestra(si) { if (si && !zonas().length) return; ACTIVO = si; if (si) { rehaz(); if (!map.hasLayer(FONDO)) map.addLayer(FONDO); } else if (map.hasLayer(FONDO)) map.removeLayer(FONDO); pintaLista(); }
  const satActivo = () => { try { return typeof satOn === 'function' && satOn(); } catch (e) { return false; } };
  function quitaSat() { const b = map.getContainer().querySelector('.satB'); if (b && satActivo()) b.click(); }
  function avisa(txt, boton, fn) {
    if (AVISO) AVISO.remove(); const d = document.createElement('div'); d.className = 'cmFoAv'; d.setAttribute('role', 'status');
    d.innerHTML = `<span>${txt}</span>` + (boton ? `<button type="button" class="cmFoAvB">${boton}</button>` : '') + '<button type="button" class="cmFoAvX" aria-label="Cerrar" title="Cerrar">✕</button>';
    if (boton) d.querySelector('.cmFoAvB').onclick = () => { d.remove(); AVISO = null; fn(); };
    d.querySelector('.cmFoAvX').onclick = () => { d.remove(); AVISO = null; };
    document.body.appendChild(d); AVISO = d; if (!boton) setTimeout(() => { if (AVISO === d) { d.remove(); AVISO = null; } }, 6000); }
  let OFERTA = 0;
  function sinRed(porque) {
    if (!zonas().length) return;
    if (satActivo()) { if (Date.now() - OFERTA < 60000 || !enVista()) return; OFERTA = Date.now();
      avisa('📵 Sin conexión: el satélite no carga. Tienes el mapa normal de esta zona guardado.', 'Ver mapa guardado', () => { quitaSat(); muestra(true); });
      return; }
    if (!ACTIVO) { muestra(true); if (enVista()) avisa('📵 Sin conexión: se ve el mapa guardado de esta zona.'); }
  }
  // Una tesela que no carga (de cualquier capa salvo la guardada) = probablemente sin cobertura aunque el móvil diga que hay red.
  let ERR = [];
  map.getContainer().addEventListener('error', e => { const t = e.target; if (!t || t.tagName !== 'IMG' || !t.classList.contains('leaflet-tile') || esNuestra(t.src)) return;
    const ahora = Date.now(); ERR = ERR.filter(x => ahora - x < 15000); ERR.push(ahora); if (ERR.length >= 2) sinRed('teselas'); }, true);
  addEventListener('offline', () => sinRed('offline'));
  addEventListener('online', () => { ERR = []; if (ACTIVO && !MANUAL) muestra(false); });
  // Al activar el satélite a mano, el mapa guardado se quita (iría encima).
  map.getContainer().addEventListener('click', e => { if (e.target && e.target.closest && e.target.closest('.satB')) setTimeout(() => { if (satActivo() && ACTIVO) { MANUAL = false; muestra(false); } }, 0); }, true);
  let MANUAL = false;
  setTimeout(() => { if (!navigator.onLine) sinRed('inicio'); }, 1500);

  // ---------- descarga ----------
  let TRABAJO = null;   // {cancelado}
  async function descarga(zn, lista, prog) {
    const c = await caches.open(CACHE), nuevas = [], job = TRABAJO = {cancelado: false};
    let i = 0, hechas = 0, bytes = 0, fallos = 0;
    async function una(t) {
      const u = url(zn.f, t[0], t[1], t[2]);
      const ya = await c.match(u); if (ya) { bytes += +(ya.headers.get('Content-Length') || 0) || (await ya.blob()).size; return; }
      for (let k = 0; k < 3 && !job.cancelado; k++) {
        try { const r = await fetch(u, {mode: 'cors', credentials: 'omit'});
          if (r.ok) { const b = await r.blob(); if (!/^image\//.test(b.type || r.headers.get('Content-Type') || '')) throw new Error('no es imagen');
            await c.put(u, new Response(b, {headers: {'Content-Type': b.type || 'image/png', 'Content-Length': String(b.size)}})); nuevas.push(u); bytes += b.size; return; }
          if (r.status === 404 || r.status === 400) break; } catch (e) { if (e && e.name === 'QuotaExceededError') { job.cancelado = true; job.lleno = true; return; } }
        await new Promise(ok => setTimeout(ok, 800 * (k + 1))); }
      if (!job.cancelado) fallos++; }
    await Promise.all(Array.from({length: PARALELO}, async () => { while (!job.cancelado && i < lista.length) { await una(lista[i++]); hechas++; prog(hechas, lista.length, bytes); } }));
    TRABAJO = null;
    if (job.cancelado) { const otras = usadas(null); await Promise.all(nuevas.filter(u => !otras.has(u)).map(u => c.delete(u))); return {cancelado: true, lleno: !!job.lleno}; }
    return {bytes, fallos, n: lista.length}; }
  function usadas(sinId) { const s = new Set(); for (const z of zonas()) if (z.id !== sinId) for (const t of teselas(z.la, z.lo, z.r, z.zmax)) s.add(url(z.f, t[0], t[1], t[2])); return s; }
  async function borra(id) {
    const zn = zonas().find(z => z.id === id); if (!zn) return;
    const otras = usadas(id), c = await caches.open(CACHE);
    await Promise.all(teselas(zn.la, zn.lo, zn.r, zn.zmax).map(t => url(zn.f, t[0], t[1], t[2])).filter(u => !otras.has(u)).map(u => c.delete(u)));
    guardaZonas(zonas().filter(z => z.id !== id)); if (!zonas().length) { MANUAL = false; muestra(false); } else if (ACTIVO) rehaz(); pintaLista(); }

  // ---------- ventana (v3.82: panel abajo en el móvil / a la derecha en escritorio, con el mapa visible) ----------
  // Punto de referencia: «📍 Alrededor de mí» (GPS) o tocar el mapa / arrastrar el marcador. Antes de descargar se ve el círculo,
  // las teselas y los MB estimados y cuántas actividades quedan dentro (con los datos ya cargados). «Descargar» confirma; «Cancelar» sale.
  let D = null, CENTRO = null, SELEC = false, MK_C = null, CIRC = null, T_EST = 0, PDOWN = null;
  const st = document.createElement('style');
  st.textContent = '#cmFo{position:fixed;left:0;right:0;bottom:0;z-index:3100;background:var(--panel,#fff);color:var(--fg,#222);max-height:min(54vh,560px);overflow-y:auto;overscroll-behavior:contain;border-radius:14px 14px 0 0;padding:8px 14px calc(10px + env(safe-area-inset-bottom));box-sizing:border-box;box-shadow:0 -3px 16px #0005}'
    + '#cmFo[hidden]{display:none}@media (min-width:701px){#cmFo{left:auto;right:12px;top:64px;bottom:12px;width:400px;max-height:none;border-radius:14px;box-shadow:0 4px 20px #0006}}'
    + '#cmFo h2{font-size:17px;margin:0 0 4px;display:flex;justify-content:space-between;align-items:center;gap:8px}#cmFo h2 button{border:0;background:transparent;color:inherit;font-size:22px;width:44px;height:44px;cursor:pointer;flex:none}'
    + '#cmFo p{margin:5px 0;font-size:14px;line-height:1.4}#cmFo .rd{display:flex;gap:8px;margin:6px 0}#cmFo .rd label{flex:1;border:1px solid var(--line,#ccc);border-radius:10px;padding:10px 4px;text-align:center;cursor:pointer;font-weight:600;position:relative}'
    + '#cmFo .rd input{position:absolute;opacity:0}#cmFo .rd label:has(input:checked){background:#e6510022;border-color:#e65100;outline:2px solid #e65100}'
    + '#cmFo .bt{display:flex;gap:8px;margin:8px -14px 4px;padding:6px 14px;flex-wrap:wrap;position:sticky;bottom:calc(-10px - env(safe-area-inset-bottom));background:var(--panel,#fff);z-index:1;box-shadow:0 -6px 8px -6px #0003}#cmFo .bt button,#cmFo .zl button,#cmFo .gp{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;font:inherit;cursor:pointer}'
    + '#cmFo .gp{width:100%;font-weight:700;margin:4px 0}#cmFo .bt .ok{background:#e65100;color:#fff;border-color:#e65100;font-weight:700;flex:2}#cmFo .bt .ca{flex:1}#cmFo button:disabled{opacity:.5;cursor:default}#cmFo progress{width:100%;height:14px}'
    + '#cmFo .av{color:#b71c1c;font-weight:600}#cmFo .ce.mal{background:#ffebee;color:#b71c1c;border-radius:8px;padding:6px 8px}#cmFo .zl{list-style:none;padding:0;margin:6px 0}#cmFo .zl li{display:flex;align-items:center;gap:6px;flex-wrap:wrap;border-top:1px solid var(--line,#ddd);padding:8px 0;font-size:14px}#cmFo .zl li span{flex:1;min-width:150px}'
    + '#cmFo .ac{display:flex;flex-wrap:wrap;gap:4px 6px;margin:4px 0;padding:0;list-style:none;font-size:13px}#cmFo .ac li{border:1px solid var(--line,#ddd);border-radius:999px;padding:2px 9px;white-space:nowrap}#cmFo .ac li b{margin-left:3px}'
    + '#cmFo .box{border:1px solid var(--line,#ddd);border-radius:10px;padding:6px 10px;margin:6px 0}#cmFo details summary{cursor:pointer;font-weight:600;font-size:14px;min-height:32px;display:flex;align-items:center}'
    + '#cmFo small{opacity:.85}.cmFoMk{font-size:30px;line-height:30px;text-align:center;filter:drop-shadow(0 1px 2px #0008)}#map.cmFoSel{cursor:crosshair}'
    + '.cmFoAv{position:fixed;left:50%;transform:translateX(-50%);bottom:max(70px,calc(env(safe-area-inset-bottom) + 60px));z-index:2900;background:#263238;color:#fff;border-radius:12px;padding:8px 10px 8px 14px;display:flex;align-items:center;gap:8px;max-width:min(94vw,480px);box-shadow:0 2px 10px #0006;font-size:14px}'
    + '.cmFoAv button{min-height:40px;border-radius:8px;border:0;font:inherit;cursor:pointer}.cmFoAvB{background:#e65100;color:#fff;font-weight:700;padding:0 12px}.cmFoAvX{background:transparent;color:#fff;width:36px}';
  document.head.appendChild(st);
  const $f = s => D.querySelector(s);
  function construye() {
    D = document.createElement('div'); D.id = 'cmFo'; D.hidden = true; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'false'); D.setAttribute('aria-labelledby', 'cmFoT');
    D.innerHTML = '<h2 id="cmFoT">🗺️ Guardar mapa de una zona<button type="button" class="x" aria-label="Cerrar" title="Cerrar">✕</button></h2>'
      + '<button type="button" class="gp">📍 Alrededor de mí</button>'
      + '<p class="ce" aria-live="polite"></p>'
      + '<p><small>👆 <b>Toca el mapa</b> o <b>arrastra el 📍</b> para poner el centro en otro sitio (por ejemplo, la zona de una salida).</small></p>'
      + '<div class="rd" role="radiogroup" aria-label="Radio de la zona">' + [10, 25, 50].map(r => `<label><input type="radio" name="cmFoR" value="${r}"${r === 10 ? ' checked' : ''}> ${r} km</label>`).join('') + '</div>'
      + '<div class="box"><p class="es" aria-live="polite"></p><p class="al"></p><p class="act" style="margin-bottom:0"></p><ul class="ac"></ul></div>'
      + '<div class="bt"><button type="button" class="ok">⬇ Descargar</button><button type="button" class="ca">Cancelar</button></div>'
      + '<progress max="1" value="0" hidden></progress><p class="pr" aria-live="polite"></p>'
      + '<details class="zd"><summary>Zonas guardadas <span class="zn"></span></summary><ul class="zl"></ul>'
      + '<p><button type="button" class="vr" style="min-height:40px;border-radius:10px;border:1px solid var(--line,#ccc);background:var(--bg,#fff);color:inherit;font:inherit;padding:0 12px;cursor:pointer"></button></p></details>'
      + '<p><small>Se descarga el <b>mapa normal</b> (no el satélite) para verlo <b>sin cobertura</b>. Los puntos y las fichas ya se guardan solos.</small></p>'
      + '<p><small class="fu"></small></p>';
    document.body.appendChild(D);
    $f('.x').onclick = cierra;
    D.addEventListener('keydown', e => { if (e.key === 'Escape') cierra(); });
    D.querySelectorAll('input[name=cmFoR]').forEach(i => i.onchange = () => { pinta(true); });
    $f('.ok').onclick = empieza;
    $f('.ca').onclick = () => { if (TRABAJO) TRABAJO.cancelado = true; else cierra(); };   // durante la descarga la anula; si no, sale sin bajar nada
    $f('.gp').onclick = gps;
    $f('.vr').onclick = () => { MANUAL = !ACTIVO; if (!ACTIVO && satActivo()) quitaSat(); muestra(!ACTIVO); };
  }
  // ---------- punto y círculo en el mapa ----------
  const icoC = () => L.divIcon({className: 'cmFoMk', html: '📍', iconSize: [30, 30], iconAnchor: [15, 28]});
  function ponCentro(la, lo, gps, encuadra) {
    if (TRABAJO) return;
    CENTRO = {la, lo, gps: !!gps}; const ll = [la, lo];
    if (!MK_C) { MK_C = L.marker(ll, {icon: icoC(), draggable: true, zIndexOffset: 2000, keyboard: false, title: 'Centro de la zona (arrástralo)', autoPan: true});
      MK_C.on('drag', e => { const p = e.target.getLatLng(); CENTRO = {la: p.lat, lo: p.lng, gps: false}; pinta(false, true); });
      MK_C.on('dragend', e => { const p = e.target.getLatLng(); ponCentro(p.lat, p.lng, false, false); }); }
    else MK_C.setLatLng(ll);
    if (!map.hasLayer(MK_C)) MK_C.addTo(map);
    const ce = $f('.ce'); ce.classList.remove('mal');
    ce.innerHTML = `<small>Centro: <b>${gps ? 'tu ubicación' : 'punto elegido en el mapa'}</b> (${la.toFixed(4)}, ${lo.toFixed(4)}).</small>`;
    pinta(encuadra); }
  function encuadra() {
    if (!CIRC) return; const movil = innerWidth <= 700, h = D.offsetHeight || 0, w = D.offsetWidth || 0;
    map.fitBounds(CIRC.getBounds(), movil ? {paddingTopLeft: [16, 16], paddingBottomRight: [16, h + 16], maxZoom: 13} : {paddingTopLeft: [16, 16], paddingBottomRight: [w + 40, 16], maxZoom: 13}); }
  // pinta(encuadrar, rapido): círculo al momento; cuentas y teselas con una pequeña espera (al arrastrar no se recalcula en cada píxel)
  function pinta(enc, rapido) {
    if (!CENTRO) return; const r = radio(), ll = [CENTRO.la, CENTRO.lo];
    if (!CIRC) CIRC = L.circle(ll, {radius: r * 1000, color: '#e65100', weight: 3, dashArray: '8 6', fillColor: '#e65100', fillOpacity: .08, interactive: false});
    else { CIRC.setLatLng(ll); CIRC.setRadius(r * 1000); }
    if (!map.hasLayer(CIRC)) CIRC.addTo(map);
    if (enc) encuadra();
    clearTimeout(T_EST); T_EST = setTimeout(estima, rapido ? 250 : 0); }
  function quitaMapa() { if (MK_C && map.hasLayer(MK_C)) map.removeLayer(MK_C); if (CIRC && map.hasLayer(CIRC)) map.removeLayer(CIRC); }
  // Tocar el mapa mueve el punto (mientras el panel está abierto). Se captura antes que Leaflet para no abrir fichas al elegir.
  const enControl = t => !!(t && t.closest && t.closest('.leaflet-control-container,.leaflet-popup,.cmFoMk'));
  map.getContainer().addEventListener('pointerdown', e => { PDOWN = SELEC ? {x: e.clientX, y: e.clientY, t: Date.now()} : null; }, true);
  map.getContainer().addEventListener('click', e => {
    if (!SELEC || enControl(e.target)) return;
    e.stopPropagation(); e.preventDefault();
    if (PDOWN && (Math.abs(e.clientX - PDOWN.x) > 10 || Math.abs(e.clientY - PDOWN.y) > 10)) return;   // fue un arrastre del mapa
    if (TRABAJO) return;
    const p = map.mouseEventToLatLng(e); ponCentro(p.lat, p.lng, false, false); }, true);
  function gps() {
    const ce = $f('.ce'), b = $f('.gp');
    const mal = t => { ce.classList.add('mal'); ce.innerHTML = t; b.disabled = false; b.textContent = '📍 Alrededor de mí'; };
    if (!navigator.geolocation) { mal('⚠️ Este navegador no da la ubicación. <b>Toca el mapa</b> para elegir el centro.'); return; }
    b.disabled = true; b.textContent = '📍 Buscando tu ubicación…'; ce.classList.remove('mal');
    navigator.geolocation.getCurrentPosition(p => { b.disabled = false; b.textContent = '📍 Alrededor de mí'; ponCentro(p.coords.latitude, p.coords.longitude, true, true); },
      er => { if (er && er.code === 1) mal('⚠️ <b>No hay permiso de ubicación.</b> Actívalo para esta web en el navegador, o <b>toca el mapa</b> para elegir el centro a mano.');
        else mal('⚠️ <b>No hay señal de ubicación</b> ahora mismo. Vuelve a probar al aire libre, o <b>toca el mapa</b> para elegir el centro a mano.'); },
      {enableHighAccuracy: true, maximumAge: 120000, timeout: 15000}); }
  // ---------- actividades dentro del círculo (datos ya cargados: P, Y, X de app.js) ----------
  const GRUPOS = [['bar', '🏞 Barrancos'], ['fer', '🪜 Ferratas'], ['cue', '🦇 Cuevas'], ['per', '🚐 Pernocta'], ['ref', '🛖 Refugios'], ['esc', '🧗 Escalada'], ['mon', '⛷ Travesía, raquetas y alpinismo'],
    ['nor', '🎿 Esquí nórdico'], ['alp', '🚡 Esquí alpino'], ['agu', '💧 Agua'], ['vac', '🚐 Vaciado'], ['duc', '🚿 Duchas']];
  const KP = {b: 'bar', f: 'fer', c: 'cue', p: 'per', r: 'ref', n: 'nor', u: 'alp'}, KY = {b: 'bar', z: 'esc', n: 'nor', m: 'mon', r: 'ref'}, KX = {f: 'agu', g: 'agu', d: 'agu', m: 'agu', x: 'agu', v: 'vac', h: 'duc'};
  const lista = n => { try { return n === 'P' ? (typeof P !== 'undefined' ? P : []) : n === 'Y' ? (typeof Y !== 'undefined' ? Y : []) : (typeof X !== 'undefined' ? X : []); } catch (e) { return []; } };   // P, Y, X: «let» de app.js (ámbito global de scripts)
  function cuenta(la, lo, r) {
    const dla = r / 111.32, dlo = r / (111.32 * Math.cos(la * Math.PI / 180)), n = {};
    const en = (a, b) => a != null && b != null && Math.abs(a - la) <= dla && Math.abs(b - lo) <= dlo && km(la, lo, a, b) <= r;
    const ck = id => !!(document.getElementById(id) || {}).checked, cvSi = ck('sinInfo'), cvDep = ck('soloDep');   // cuevas: mismo criterio que el mapa (sin datos / sin interés deportivo)
    for (const p of lista('P') || []) if (en(p.la, p.lo) && !(p.t === 'c' && ((p.si && !cvSi) || (p.nd && cvDep)))) { const k = KP[p.t]; if (k) n[k] = (n[k] || 0) + 1; }
    for (const y of lista('Y') || []) if (en(y.la, y.lo)) { const k = y.y === 'm' && y.gg === 'f' ? 'fer' : KY[y.y]; if (k) n[k] = (n[k] || 0) + 1; }
    for (const x of lista('X') || []) if (en(x.la, x.lo)) { const k = KX[x.k]; if (k) n[k] = (n[k] || 0) + 1; }
    return n; }
  function pintaCuenta() {
    const n = cuenta(CENTRO.la, CENTRO.lo, radio()), tot = Object.values(n).reduce((s, v) => s + v, 0);
    $f('.act').innerHTML = tot ? `<b>${tot.toLocaleString('es-ES')} sitios dentro</b> <small>(con los datos cargados ahora en el mapa)</small>:` : '<small>Ningún sitio de los datos cargados dentro del círculo.</small>';
    $f('.ac').innerHTML = GRUPOS.filter(g => n[g[0]]).map(g => `<li>${g[1]}<b>${n[g[0]].toLocaleString('es-ES')}</b></li>`).join(''); }
  function cierra() {
    if (TRABAJO) { if (!confirm('Se está descargando. ¿Cancelar la descarga y salir?')) return; TRABAJO.cancelado = true; }
    if (D) D.hidden = true; SELEC = false; map.getContainer().classList.remove('cmFoSel'); quitaMapa(); }
  const radio = () => +((D.querySelector('input[name=cmFoR]:checked') || {}).value || 10);
  let EST = null;
  async function estima() {
    if (!CENTRO) return; const c0 = CENTRO, r = radio(), zmax = ZMAX(r), f = await fuenteDe(c0.la, c0.lo), ok = $f('.ok');
    if (c0 !== CENTRO || r !== radio()) return;   // se movió mientras tanto
    pintaCuenta();
    if (!f) { EST = null; $f('.es').innerHTML = '<span class="av">Aquí no se puede guardar: por ahora solo el mapa de España (IGN) y de Francia (IGN France). Mueve el punto.</span>'; $f('.al').textContent = ''; ok.disabled = true; return; }
    const l = teselas(c0.la, c0.lo, r, zmax), b = l.reduce((s, t) => s + BYTES(t[0]), 0);
    EST = {f, r, zmax, l, b, c: c0};
    $f('.es').innerHTML = `Ocupará <b>unos ${mb(b)}</b> · <b>${l.length.toLocaleString('es-ES')} teselas</b><br><small>Círculo de ${r} km, hasta zoom ${zmax}. Los MB son una <b>estimación</b>; el tamaño real sale al acabar.</small>`;
    $f('.fu').innerHTML = 'Fuente: ' + FUENTES[f].n + (f === 'es' ? ' — © Instituto Geográfico Nacional, CC BY 4.0.' : ' — © IGN France, Licence Ouverte 2.0.') + ' El mapa de OpenStreetMap que ves normalmente no se puede descargar (sus normas lo prohíben).';
    ok.disabled = !!TRABAJO; await espacio(b); }
  async function espacio(b) {
    const al = $f('.al'); al.textContent = '';
    try { if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(), libre = (e.quota || 0) - (e.usage || 0);
      if (e.quota && libre < b * 1.2) { al.innerHTML = `<span class="av">⚠️ El navegador solo deja unos ${mb(Math.max(0, libre))} libres: no cabe. Prueba con un radio menor o libera espacio.</span>`; $f('.ok').disabled = true; return false; }
      if (e.quota) al.innerHTML = `<small>Espacio libre para la web: unos ${mb(libre)}.</small>`; } } catch (e) {}
    return true; }
  function pintaLista() {
    if (!D) return; const l = zonas(), ul = $f('.zl');
    $f('.zn').textContent = l.length ? `(${l.length})` : '';
    ul.innerHTML = l.length ? l.map(z => `<li><span>📍 ${z.r} km · ${esc(new Date(z.fecha).toLocaleString('es-ES', {dateStyle: 'short', timeStyle: 'short'}))} · ${mb(z.bytes)}${z.fallos ? ` · <b class="av">${z.fallos} teselas sin bajar</b>` : ''}<br><small>${esc(FUENTES[z.f] ? FUENTES[z.f].n : z.f)} · hasta zoom ${z.zmax}</small></span><button type="button" data-v="${esc(z.id)}">Ver</button><button type="button" data-b="${esc(z.id)}">🗑 Borrar</button></li>`).join('')
      : '<li><small>Ninguna todavía.</small></li>';
    ul.querySelectorAll('[data-b]').forEach(b => b.onclick = async () => { b.disabled = true; await borra(b.dataset.b); estima(); });
    ul.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { const z = zonas().find(x => x.id === b.dataset.v); if (!z) return; MANUAL = true; if (satActivo()) quitaSat(); muestra(true); cierra(); map.fitBounds(caja(z)); });
    const vr = $f('.vr'); vr.hidden = !l.length; vr.textContent = ACTIVO ? 'Volver al mapa normal (con conexión)' : 'Ver ahora el mapa guardado';
  }
  async function empieza() {
    if (!EST || TRABAJO || EST.c !== CENTRO) return; const ok = $f('.ok'), pg = $f('progress'), pr = $f('.pr'), gp = $f('.gp');
    if (!(await espacio(EST.b))) return;
    let persiste = true; try { if (navigator.storage && navigator.storage.persist) persiste = (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch (e) {}
    const zn = {id: 'z' + Date.now().toString(36), la: +CENTRO.la.toFixed(5), lo: +CENTRO.lo.toFixed(5), r: EST.r, zmax: EST.zmax, f: EST.f, fecha: new Date().toISOString(), centro: CENTRO.gps ? 'gps' : 'mapa'};
    ok.disabled = true; gp.disabled = true; if (MK_C && MK_C.dragging) MK_C.dragging.disable(); D.querySelectorAll('input[name=cmFoR]').forEach(i => i.disabled = true);
    $f('.ca').textContent = 'Cancelar descarga'; pg.hidden = false; pg.value = 0; pr.textContent = 'Descargando…';
    const t0 = Date.now();
    const res = await descarga(zn, EST.l, (h, n, b) => { pg.value = h / n; pr.textContent = `${h.toLocaleString('es-ES')} de ${n.toLocaleString('es-ES')} teselas · ${mb(b)}`; });
    pg.hidden = true; ok.disabled = false; gp.disabled = false; if (MK_C && MK_C.dragging) MK_C.dragging.enable(); D.querySelectorAll('input[name=cmFoR]').forEach(i => i.disabled = false);
    $f('.ca').textContent = 'Cancelar';
    if (res.cancelado) { pr.innerHTML = res.lleno ? '<span class="av">Se llenó el almacenamiento del navegador: descarga anulada.</span>' : 'Descarga cancelada (se ha borrado lo descargado).'; return; }
    zn.n = res.n; zn.bytes = res.bytes; zn.fallos = res.fallos; zn.seg = Math.round((Date.now() - t0) / 1000);
    guardaZonas(zonas().concat(zn)); if (ACTIVO) rehaz();
    pr.innerHTML = `✅ Guardado: ${res.n.toLocaleString('es-ES')} teselas, <b>${mb(res.bytes)}</b>.` + (res.fallos ? ` <span class="av">${res.fallos} no se pudieron bajar; vuelve a pulsar Descargar con cobertura para completarlas.</span>` : '')
      + (persiste ? '' : '<br><small>⚠️ El navegador no garantiza conservarlo si le falta espacio; instalar la web en el móvil ayuda.</small>');
    try { if (typeof gEvento === 'function') gEvento('fondo-offline-' + zn.r); } catch (e) {}
    pintaLista(); estima(); }
  async function abre() {
    if (!('caches' in window)) { alert('Este navegador no permite guardar el mapa.'); return; }
    try { const app = document.getElementById('app'); if (app && app.classList.contains('m-filtros') && typeof ponModo === 'function') { ponModo('mapa'); map.invalidateSize(); } } catch (e) {}
    if (!D) construye(); D.hidden = false; SELEC = true; map.getContainer().classList.add('cmFoSel'); pintaLista(); $f('.pr').textContent = ''; setTimeout(() => $f('.x').focus(), 30);
    if (TRABAJO) return;
    const ya = CENTRO, c = ya || {la: map.getCenter().lat, lo: map.getCenter().lng}; ponCentro(c.la, c.lo, ya && ya.gps, true);
    if (!ya) $f('.ce').innerHTML = '<small>Centro: <b>el centro del mapa</b>. Pulsa «📍 Alrededor de mí» o toca el mapa para cambiarlo.</small>';
    // Si la ubicación ya está permitida, se usa sin preguntar; si no, solo con el botón.
    try { if (navigator.permissions && navigator.geolocation) { const s = await navigator.permissions.query({name: 'geolocation'}); if (s.state === 'granted' && !D.hidden) gps(); } } catch (e) {}
  }
  window.cmFondoOffline = {abre, cierra, zonas, muestra: s => { MANUAL = !!s; muestra(!!s); }, activo: () => ACTIVO, borra, _teselas: teselas, _fuenteDe: fuenteDe, _cuenta: cuenta, _centro: () => CENTRO};
})();
