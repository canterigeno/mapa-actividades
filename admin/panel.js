// v2.48j (Rafael 23:12): la dirección antigua canterigeno.github.io/mapa-actividades manda a cantermaps.com (misma ruta, consulta y #).
// v2.62 (Rafael 2026-12-08 10:04): WEB DE PRUEBAS. canterigeno.github.io/mapa-actividades/?pruebas abre la versión en pruebas y lo recuerda
// en ese navegador (no redirige más); cantermaps.com es la ESTABLE y solo se actualiza cuando Rafael da una versión por buena. ?estable lo quita.
try { if (/[?&]pruebas\b/.test(location.search)) localStorage.setItem('e114-pruebas', '1'); if (/[?&]estable\b/.test(location.search)) localStorage.removeItem('e114-pruebas'); } catch (e) {}
try { if (location.hostname === 'canterigeno.github.io' && location.pathname.indexOf('/mapa-actividades') === 0 && !/[?&](noredir|pruebas)\b/.test(location.search) && !localStorage.getItem('e114-pruebas'))
  location.replace('https://cantermaps.com' + (location.pathname.slice('/mapa-actividades'.length) || '/') + location.search + location.hash); } catch (e) {}
// CanterMaps — PANEL PRIVADO de Rafael (E-114, piloto 1 Claude Code E-119, 2026-12-05; encargos 16:36/16:38/16:39/16:41/16:44/16:59).
// v2.31 (2026-12-06, revisión de Rafael 08:55): aviso claro sin la llave de GoatCounter, resumen con datos de la hoja, buzón en lenguaje humano
// con Aprobar / Rechazar / Editar (Codigo.gs v3) y la CSP del panel deja leer los archivos de la propia web (era el «Failed to fetch» de Ediciones).
// Todo pasa por el servidor Apps Script (la contraseña se comprueba allí; aquí solo se guarda el token de sesión en este navegador).
'use strict';
const SRV_PUBLICO = 'https://script.google.com/macros/s/AKfycbzKEltiFqBZ60kk1MdQVbBKVBOhJsHX_cXuf0GC-DbXZCMBag7_Yn4fQSq-IttKFRyTrQ/exec';   // URL /exec del Apps Script (se pone al publicar, cuando Rafael la dé)
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const SRV = (() => { try { const q = new URLSearchParams(location.search).get('srv'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return q; } catch (e) {} return SRV_PUBLICO; })();
const SES_KEY = 'cm-admin-sesion';
let SES = null; try { SES = JSON.parse(localStorage.getItem(SES_KEY) || 'null'); if (SES && SES.caduca < Date.now()) SES = null; } catch (e) { SES = null; }
let ESQ = null, PEND = [], TODAS = [];

// v3.29 (Rafael 2026-12-10 08:14: en el móvil «Failed to fetch» intermitente; desde el PC tarda ~10 s). Todas las llamadas al Apps Script:
//  · hasta API_INTENTOS intentos con espera creciente (1, 2, 4 s) y un tiempo límite por intento; reintenta solo fallos de RED (sin respuesta,
//    tiempo agotado, HTTP 5xx o respuesta que no es JSON), nunca una respuesta del servidor con ok:false;
//  · mientras reintenta, abajo sale «Reintentando… (n/4)» en vez de «Failed to fetch»;
//  · LECTURAS: la última respuesta buena de cada una se guarda en este navegador (localStorage, try/catch) y se enseña AL INSTANTE con
//    «datos de hace X min» mientras llega la nueva; al llegar, se repinta la pestaña. Sin red del todo: error con botón «Reintentar»;
//  · ESCRITURAS (aprobar, rechazar, deshacer, pasar del buzón…): mismos reintentos, sin caché; si falla del todo devuelven
//    {ok:false, error:'sin_conexion'} (no se pierde nada: la tarjeta sigue ahí para repetir). El servidor ya protege las repeticiones
//    (buzon_pasar → ya_pasada; deshacer → no_aprobada; decidir solo reescribe el mismo estado).
const API_INTENTOS = 4, API_ESPERA = [1000, 2000, 4000, 8000], API_LIMITE = 30000;
const LECTURAS = new Set(['stats', 'pendientes', 'lista', 'historial', 'buzon', 'fallos', 'foto', 'fallo_foto', 'com_lista']);
const API_MEM = {}, API_VUELO = {}, API_TABS = {}, CACHE_PRE = 'cm-admin-c-';
let TAB_ACT = 'res';
function redEstado(txt) { let el = $('redEst'); if (!el) { el = document.createElement('div'); el.id = 'redEst'; el.setAttribute('role', 'status');
    el.style.cssText = 'position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:50;background:#263238;color:#fff;border:1px solid #fbc02d;border-radius:18px;padding:6px 14px;font-size:14px;box-shadow:0 2px 8px #0008'; document.body.appendChild(el); }
  el.textContent = txt || ''; el.hidden = !txt; }
let RED_N = 0;
async function apiRed(a, extra) {   // una llamada con reintentos; lanza Error(e.red = true) si no hay manera
  if (!SRV) throw new Error('El servidor aún no está configurado (falta la URL del Apps Script).');
  const cuerpo = JSON.stringify(Object.assign({a, token: SES && SES.token}, extra || {}));
  let ult = null;
  for (let n = 1; n <= API_INTENTOS; n++) {
    if (n > 1) { RED_N++; redEstado('Reintentando… (' + n + '/' + API_INTENTOS + ')'); await new Promise(r => setTimeout(r, API_ESPERA[n - 2])); }
    const ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = ctl ? setTimeout(() => ctl.abort(), API_LIMITE) : null;
    try {
      const r = await fetch(SRV, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: cuerpo, signal: ctl ? ctl.signal : undefined});
      if (r.status >= 500) throw new Error('HTTP ' + r.status);
      const j = await r.json();   // si no es JSON (página de error de Google), también se reintenta
      if (n > 1 && --RED_N <= 0) { RED_N = 0; redEstado(''); }
      return j;
    } catch (e) { ult = e; if (n > 1 && --RED_N <= 0) { RED_N = 0; redEstado(''); } }
    finally { if (tm) clearTimeout(tm); }
  }
  const e = new Error('Sin conexión con el servidor (' + API_INTENTOS + ' intentos' + (ult && ult.name === 'AbortError' ? ', tardaba demasiado' : '') + ').'); e.red = true; throw e;
}
function cacheLee(k) { try { return JSON.parse(localStorage.getItem(CACHE_PRE + k) || 'null'); } catch (e) { return null; } }
function cacheGuarda(k, j) { try { localStorage.setItem(CACHE_PRE + k, JSON.stringify({t: Date.now(), j})); } catch (e) {} }
function cacheBorra() { try { Object.keys(localStorage).filter(k => k.indexOf(CACHE_PRE) === 0).forEach(k => localStorage.removeItem(k)); } catch (e) {} }
const haceTxt = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'hace menos de 1 min' : m < 90 ? 'hace ' + m + ' min' : m < 48 * 60 ? 'hace ' + Math.round(m / 60) + ' h' : 'hace ' + Math.round(m / 1440) + ' días'; };
const VIEJO = {};   // pestaña → fecha más antigua de los datos guardados que enseña
async function api(a, extra) {
  if (!LECTURAS.has(a)) {   // escrituras y login
    try { const j = await apiRed(a, extra); if (!j.ok && j.error === 'sesion') { salir(); throw new Error('La sesión ha caducado: vuelve a entrar.'); } return j; }
    catch (e) { if (e.red) return {ok: false, error: 'sin_conexion'}; throw e; }
  }
  const k = a + JSON.stringify(extra || {}), tab = TAB_ACT;
  (API_TABS[k] = API_TABS[k] || new Set()).add(tab);
  if (API_MEM[k]) return API_MEM[k];
  const fresca = () => API_VUELO[k] || (API_VUELO[k] = apiRed(a, extra).then(j => {
    if (!j.ok && j.error === 'sesion') { salir(); throw new Error('La sesión ha caducado: vuelve a entrar.'); }
    API_MEM[k] = j; if (j.ok !== false) cacheGuarda(k, j); return j; }).finally(() => { delete API_VUELO[k]; }));
  const c = cacheLee(k);
  if (c && c.j) {   // al instante lo guardado; la nueva, por detrás → repintar
    VIEJO[tab] = Math.min(VIEJO[tab] || Infinity, c.t);
    fresca().then(() => repinta(k)).catch(e => avisaViejo(tab, e));
    return c.j;
  }
  return fresca();
}
let REPINTA_T = null; const REPINTA = new Set();
function repinta(k) { (API_TABS[k] || []).forEach(t => REPINTA.add(t)); clearTimeout(REPINTA_T); REPINTA_T = setTimeout(() => {
  const vis = document.querySelector('#tabs .on') && document.querySelector('#tabs .on').dataset.t;
  REPINTA.forEach(t => { delete CARGA[t]; if (t === 'res') STATS = {}; }); const ya = REPINTA.has(vis); REPINTA.clear();
  if (ya) { STATS = {}; limpiaSec(vis); abreTab(vis); } }, 400); }
function limpiaSec(t) { const s = $('t-' + t); if (s) s.querySelectorAll('.aviso,.errst,p.err,.viejo').forEach(x => x.remove()); }
function notaViejo(t) {   // tras pintar con datos guardados
  const s = $('t-' + t); if (!s || !VIEJO[t]) return; const p = s.querySelector('.viejo') || document.createElement('p');
  p.className = 'mut viejo'; p.innerHTML = '🕘 Datos guardados en este dispositivo, de ' + esc(haceTxt(VIEJO[t])) + ' · actualizando…'; s.prepend(p); }
function avisaViejo(t, e) { const s = $('t-' + t); if (!s) return; const p = s.querySelector('.viejo'); if (!p) return;
  p.innerHTML = '🕘 Datos de ' + esc(haceTxt(VIEJO[t] || Date.now())) + ' · <span class="err">no se pudo actualizar (' + esc(e && e.message || e) + ')</span> <button type="button" class="btn gris" data-a="reintenta" data-t="' + t + '">Reintentar</button>'; }
function salir() { try { if (SES) api('salir').catch(() => {}); } catch (e) {} SES = null; try { localStorage.removeItem(SES_KEY); } catch (e) {} cacheBorra(); $('app').hidden = true; $('login').hidden = false; }

// ---------- entrar ----------
async function entrar() {
  $('le').textContent = ''; $('lb').disabled = true;
  try {
    const j = await api('login', {u: $('lu').value, c: $('lc').value});
    if (!j.ok) { $('le').textContent = j.error === 'bloqueado' ? `Demasiados intentos. Espera ${j.minutos} min.` : j.error === 'sin_clave' ? 'El servidor aún no tiene contraseña (falta ADMIN_CLAVE_TEMP).' : 'Usuario o contraseña incorrectos.'; return; }
    SES = {token: j.token, caduca: j.caduca}; try { localStorage.setItem(SES_KEY, JSON.stringify(SES)); } catch (e) {}
    $('lc').value = ''; arranca();
  } catch (e) { $('le').textContent = e.message || 'Sin conexión con el servidor.'; } finally { $('lb').disabled = false; }
}
$('lb').onclick = entrar; $('lc').addEventListener('keydown', e => { if (e.key === 'Enter') entrar(); });
$('salir').onclick = salir;

// ---------- pestañas ----------
const CARGA = {};
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => abreTab(b.dataset.t));
function abreTab(t) {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id !== 't-' + t);
  if (!CARGA[t]) { CARGA[t] = 1; TAB_ACT = t; delete VIEJO[t];
    ({res: resumen, pai: paises, mir: miran, int: interaccion, edi: ediciones, his: historial, buz: buzon, fal: fallos, com: comentarios})[t]().then(() => notaViejo(t)).catch(e => { delete CARGA[t]; avisa(t, e); }); }
  if (t === 'mir' && ZMAP) setTimeout(() => ZMAP.invalidateSize(), 50);
}
function avisa(t, e) { const s = $('t-' + t); s.insertAdjacentHTML('afterbegin', `<p class="err">${esc(e.message || e)} <button type="button" class="btn gris" data-a="reintenta" data-t="${esc(t)}">Reintentar</button></p>`); }   // v3.29: con «Reintentar»
$('recargar').onclick = () => { for (const k in CARGA) delete CARGA[k]; for (const k in API_MEM) delete API_MEM[k]; STATS = {}; SIN_TOKEN = false; document.querySelectorAll('main .aviso, main .errst, main section > p.err').forEach(x => x.remove()); const t = document.querySelector('#tabs .on').dataset.t; contarPend(); abreTab(t); };

// ---------- gráficos sencillos ----------
function barras(el, filas, max) {
  filas = filas.filter(f => f[1] > 0).slice(0, max || 15);
  if (!filas.length) { el.innerHTML = '<p class="vacio">Sin datos todavía.</p>'; return; }
  const m = Math.max(...filas.map(f => f[1]));
  el.innerHTML = filas.map(f => `<div class="barra"><span>${esc(f[0])}</span><i style="width:${Math.max(1, f[1] / m * 100)}%"></i><em>${f[1].toLocaleString('es-ES')}</em></div>`).join('');
}
function grafDias(el, dias) {   // dias = [[AAAA-MM-DD, n], …]
  if (!dias.length) { el.innerHTML = '<p class="vacio">Sin datos todavía.</p>'; return; }
  const W = 600, H = 140, m = Math.max(1, ...dias.map(d => d[1])), bw = W / dias.length;
  el.innerHTML = `<svg class="dias" viewBox="0 0 ${W} ${H + 14}" preserveAspectRatio="none">` + dias.map((d, i) => {
    const h = d[1] / m * H; return `<rect x="${i * bw + 1}" y="${H - h}" width="${bw - 2}" height="${h}" fill="#1e88e5"><title>${esc(d[0])}: ${d[1]}</title></rect>`; }).join('') +
    `<text x="0" y="${H + 12}" fill="#9fb2bf" font-size="11">${esc(dias[0][0].slice(5))}</text><text x="${W}" y="${H + 12}" fill="#9fb2bf" font-size="11" text-anchor="end">${esc(dias[dias.length - 1][0].slice(5))}</text></svg>`;
}

// ---------- estadísticas (GoatCounter por el servidor) ----------
// v2.31 (revisión de Rafael 2026-12-06 08:55): sin token, un aviso claro de qué falta y cómo ponerlo (no «falta token» ni ceros).
let STATS = {}, SIN_TOKEN = false;
const AVISO_TOKEN = `<div class="tar aviso"><h2>📈 Faltan las estadísticas de visitas</h2>
  <p>El panel aún no puede leer las visitas porque <b>falta la llave de lectura de GoatCounter</b> (el contador de visitas de la web). El resto del panel funciona igual.</p>
  <p><b>Cómo ponerla (5 minutos):</b></p><ol>
  <li>Entra en <b>mapa-actividades.goatcounter.com</b> con tu cuenta de GoatCounter.</li>
  <li>Arriba a la derecha: <b>User → API</b> (o <i>Settings → API</i>) → <b>New token</b>. Nombre: «panel CanterMaps». Marca <b>solo</b> «Read statistics» y guarda. Copia el código que sale.</li>
  <li>Abre el Apps Script del panel (script.google.com) → ⚙️ <b>Configuración del proyecto</b> → <b>Propiedades del script</b> → <b>Añadir propiedad</b>: nombre <code>GOAT_TOKEN</code>, valor = el código copiado → Guardar.</li>
  <li>Vuelve aquí y pulsa <b>↻</b>. No hace falta volver a publicar el Apps Script.</li></ol>
  <p class="mut">La llave solo permite leer estadísticas; no da acceso a nada más. Guárdala también en tu documento de credenciales.</p></div>`;
async function st(que, extra) {   // v3.29: extra = {desde, hasta, paginas} (el servidor ya acepta desde/hasta; «paginas» lo ignora hasta la versión propuesta)
  const k = que + (extra ? JSON.stringify(extra) : '');
  if (!STATS[k] || STATS[k] instanceof Promise) { const j = await api('stats', Object.assign({que}, extra || {}));
    if (!j.ok) { if (j.error === 'sin_token') { SIN_TOKEN = true; const e = new Error('sin_token'); e.sinToken = true; throw e; } throw new Error('No se pudieron leer las estadísticas (GoatCounter: ' + j.error + ').'); }
    STATS[k] = j.datos; }
  return STATS[k];
}
function avisaStats(sec, e) {   // en la pestaña de estadísticas: el aviso del token o el error, arriba
  const s = $('t-' + sec); if (s.querySelector('.aviso,.errst')) return;
  s.insertAdjacentHTML('afterbegin', e && e.sinToken ? AVISO_TOKEN : `<p class="err errst">${esc(e && e.message || e)}</p>`);
}
async function hits() { const d = await st('hits'); return (d && d.hits) || []; }
async function hitsPag() { const d = await st('hits', {paginas: 1}); return ((d && d.hits) || []).filter(h => !h.event); }   // v3.29: con el servidor propuesto, solo rutas de páginas
const sumaDias = h => (h.stats || []).reduce((a, s) => a + (s.daily || 0), 0);
// v3.29 (lote de comentarios de los probadores): las cifras de visitas salían de SUMAR la lista de las 100 rutas principales (stats/hits,
// limit=100), y cuando los eventos (fichas, filtros, zonas…) llenaban ese top 100 las rutas de páginas se quedaban fuera y el número BAJABA.
// Ahora salen del TOTAL de GoatCounter (stats/total, ya permitido por el servidor con desde/hasta): visitas a páginas = total − total_events.
// Cada cifra lleva su periodo. Fechas en UTC, como el servidor y GoatCounter.
// v3.30b (Rafael 08:26: «Visitas totales (desde el inicio)» salía «?»): GoatCounter empezó a contar el 2026-11-29 (comprobado con el
// contador público: con start=2026-11-29 o antes da lo mismo; con 2026-11-30 baja). Pedir el total con «desde» 2026-11-01 fallaba en el
// servidor desplegado (no lo he podido ver sin el token; lo más probable es que la API de GoatCounter rechace un inicio anterior a la
// creación del sitio o un rango demasiado largo). Ahora: desde 2026-11-29 y por tramos de 30 días sumados; si aun así falla, la suma de
// los contadores PÚBLICOS de las páginas («/» y «/mapa-actividades/», sin eventos) marcada con «≈» (caché de GoatCounter de hasta 4 h).
const INICIO_WEB = '2026-11-29';
const GC_PUB = 'https://mapa-actividades.goatcounter.com/counter/';
async function paginasInicio() {
  const tramos = []; for (let a = new Date(INICIO_WEB + 'T00:00:00Z'); a.getTime() <= Date.now(); a = new Date(a.getTime() + 30 * 864e5)) {
    const b = new Date(Math.min(a.getTime() + 29 * 864e5, Date.now())); tramos.push([a.toISOString().slice(0, 10), b.toISOString().slice(0, 10)]); }
  try { const v = await Promise.all(tramos.map(async ([d, h]) => { const x = await st('total', {desde: d, hasta: h}); if (!x || typeof x.total !== 'number') throw new Error('sin total'); return Math.max(0, x.total - (x.total_events || 0)); }));
    return v.reduce((a, b) => a + b, 0); } catch (e) { if (e.sinToken) throw e; }
  try { const n = await Promise.all(['%2F', '%2Fmapa-actividades%2F'].map(async p => { const r = await fetch(GC_PUB + p + '.json', {cache: 'no-store'}); if (r.status === 404) return 0; if (!r.ok) throw new Error(r.status);
      return parseInt(String((await r.json()).count || '0').replace(/\D/g, ''), 10) || 0; }));
    const t = n[0] + n[1]; if (t > 0) return '≈ ' + String(t).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); } catch (e) {}
  return null;
}
const diaUTC = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
async function paginas(desde) {   // visitas a páginas (sin eventos) desde esa fecha (UTC) hasta hoy; null si no se puede
  const d = await st('total', desde ? {desde} : null);
  if (!d || typeof d.total !== 'number') return null;
  return Math.max(0, d.total - (d.total_events || 0));
}
// v3.29 (Rafael 08:14): el resumen se pinta YA con «…» y cada tarjeta se rellena por su cuenta (lo esencial —ediciones, buzón, fallos,
// versión, puntos— no espera a GoatCounter, y si un bloque falla los demás siguen). Las visitas salen del total (sin eventos).
async function resumen() {
  const K = [['pend', 'Ediciones pendientes'], ['buz', 'Buzón sin revisar'], ['fal', 'Fallos nuevos'], ['hoy', 'Visitas hoy (UTC)'], ['d7', 'Visitas últimos 7 días'],
    ['d30', 'Visitas últimos 30 días'], ['ini', 'Visitas totales (desde el inicio)'], ['sem', 'Visitas semana anterior (días 7 a 13 atrás)'], ['ver', 'Versión publicada'], ['pts', 'Puntos del mapa']];
  $('kpis').innerHTML = K.map(([id, t]) => `<div class="kpi"><b id="kpi-${id}">…</b><span>${esc(t)}</span></div>`).join('');
  $('resErr').textContent = ''; $('graf').innerHTML = '<p class="vacio">Cargando…</p>';
  const pon = (id, v) => { const el = $('kpi-' + id); if (el) el.textContent = typeof v === 'number' ? v.toLocaleString('es-ES') : String(v); };
  const tarea = (id, fn) => fn().then(v => pon(id, v)).catch(() => pon(id, '?'));
  const hoy = new Date().toISOString().slice(0, 10);
  const T = [
    tarea('pend', async () => { await contarPend(); return PEND.length; }),
    tarea('buz', async () => { const b = await api('buzon'); BUZ = b.filas || []; BUZ_V = b.v || 2; return BUZ.filter(x => !x.estado || x.estado === 'pasada').length; }),
    tarea('fal', async () => { const f = await api('fallos'); return f.ok ? (f.fallos || []).filter(x => x.estado === 'nuevo').length : '?'; }),
    tarea('ver', async () => { const sw = await (await fetch('../sw.js', {cache: 'no-store'})).text(); return (/const VERSION = '([^']+)'/.exec(sw) || [])[1] || '?'; }),
    tarea('pts', async () => { const n = await (await fetch('../novedades.json', {cache: 'no-store'})).json(); return n.total || 0; })];
  // estadísticas (más lentas): cada cifra por separado; si el total no llega, la suma de la lista marcada con «*»
  let sinTot = false, sinStats = false;
  const tot = ([id, d]) => tarea(id, async () => { try { const v = id === 'ini' ? await paginasInicio() : await paginas(d); if (v != null) return v; } catch (e) { if (e.sinToken) { sinStats = true; avisaStats('res', e); return '—'; } }
    sinTot = true; const hs = await hitsPag(), porDia = {};
    for (const h of hs) for (const s of h.stats || []) porDia[s.day] = (porDia[s.day] || 0) + (s.daily || 0);
    const dias = Object.keys(porDia).sort(); if (id === 'ini') return '?'; if (id === 'hoy') return (porDia[hoy] || 0) + ' *';
    return dias.slice(id === 'd7' ? -7 : -30).reduce((a, x) => a + porDia[x], 0) + ' *'; });
  T.push(...[['hoy', hoy], ['d7', diaUTC(6)], ['d30', null], ['ini', INICIO_WEB]].map(tot));
  T.push(tarea('sem', async () => {   // v3.30: semana anterior (días −13 a −7) y cambio frente a los últimos 7 días
    const d = await st('total', {desde: diaUTC(13) < INICIO_WEB ? INICIO_WEB : diaUTC(13), hasta: diaUTC(7)});   // v3.30b: nunca antes del inicio de GoatCounter if (!d || typeof d.total !== 'number') return '?';
    const ant = Math.max(0, d.total - (d.total_events || 0)); let ya = null; try { ya = await paginas(diaUTC(6)); } catch (e) {}
    return ant.toLocaleString('es-ES') + (ya != null && ant ? ' (' + (ya >= ant ? '+' : '') + Math.round((ya - ant) / ant * 100) + ' % ahora)' : ''); }));
  T.push(hitsPag().then(hs => { const porDia = {};
    for (const h of hs) for (const s of h.stats || []) porDia[s.day] = (porDia[s.day] || 0) + (s.daily || 0);
    grafDias($('graf'), Object.keys(porDia).sort().map(d => [d, porDia[d]])); })
    .catch(e => { if (e.sinToken) { avisaStats('res', e); $('graf').innerHTML = '<p class="vacio">Sin estadísticas de visitas hasta poner la llave de GoatCounter (ver arriba).</p>'; }
      else $('graf').innerHTML = `<p class="err">No se pudo cargar la gráfica (${esc(e.message || e)}). <button type="button" class="btn gris" data-a="reintenta" data-t="res">Reintentar</button></p>`; }));
  await Promise.all(T);
  if (sinTot && !sinStats) $('resErr').textContent = '* Sin el total de GoatCounter: suma de la lista de las 100 rutas principales (puede quedarse corta).';
}
const evs = (hs, pre) => { const m = {}; for (const h of hs) if (h.event && h.path.replace(/^\//, '').indexOf(pre) === 0) { const k = h.path.replace(/^\//, '').slice(pre.length); m[k] = (m[k] || 0) + (h.count || sumaDias(h)); } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const lista = d => ((d && d.stats) || []).map(s => [s.name || s.id || '?', s.count || 0]);
const pct = filas => { const t = filas.reduce((a, f) => a + f[1], 0) || 1; return filas.map(f => [f[0], f[1], Math.round(f[1] / t * 1000) / 10]); };
function barrasPct(el, filas, max) {   // v3.30: con porcentaje
  filas = pct(filas.filter(f => f[1] > 0)).slice(0, max || 15);
  if (!filas.length) { el.innerHTML = '<p class="vacio">Sin datos todavía.</p>'; return; }
  const m = Math.max(...filas.map(f => f[1]));
  el.innerHTML = filas.map(f => `<div class="barra"><span>${esc(f[0])}</span><i style="width:${Math.max(1, f[1] / m * 100)}%"></i><em>${f[1].toLocaleString('es-ES')} · ${f[2].toLocaleString('es-ES')} %</em></div>`).join('');
}
// ---------- v3.30 (Rafael 2026-12-10 08:18, punto 8b): NOMBRES HUMANOS en vez de códigos internos ----------
// Tabla fija con lo principal + etiquetas sacadas solas de ../index.html (la misma clave que manda la web: id de la casilla o
// «clase-valor», con el texto de su etiqueta y su apartado). Si no hay traducción, se enseña el código tal cual.
const NOMBRES = {
  't-b': 'Barrancos', 't-f': 'Ferratas', 't-c': 'Cuevas', 't-p': 'Pernocta', 't-r': 'Refugios',
  'act-s': 'Escalada', 'act-e': 'Esquí de travesía', 'act-r': 'Raquetas', 'act-a': 'Alpinismo', 'act-c': 'Crestas', 'act-h': 'Hielo y mixto',
  'cap-a': 'Agua', 'cap-s': 'Vaciado furgo/AC', 'cap-h': 'Duchas', 'cy-r': 'Refugios libres (Refuges.info)', 'cy-z': 'Escalada (zonas)', 'cy-m': 'Montaña (Camptocamp)',
  'lv-I': 'Barrancos compromiso I', 'lv-II': 'Barrancos compromiso II', 'lv-III': 'Barrancos compromiso III', 'lv-IV': 'Barrancos compromiso IV', 'lv-V': 'Barrancos compromiso V', 'lv-VI': 'Barrancos compromiso VI',
  'pt-ac': 'Pernocta: áreas AC', 'pt-cam': 'Pernocta: campings', 'pt-nat': 'Pernocta: naturales', 'pg-g': 'Pernocta: gratis', 'pg-p': 'Pernocta: de pago', 'pg-?': 'Pernocta: precio sin dato',
  're-l': 'Refugios libres', 're-g': 'Refugios guardados', 're-x': 'Refugios cerrados / privados', 're-?': 'Refugios sin dato',
  'xk-f': 'Fuentes potables', 'xk-g': 'Grifos', 'xk-d': 'Llenado de depósito', 'xk-m': 'Manantiales potables', 'xk-x': 'Manantiales sin confirmar', 'xk-v': 'Vaciado (grises / WC químico)', 'xk-h': 'Duchas',
  'xg-g': 'Servicios: gratis', 'xg-p': 'Servicios: de pago', 'xg-?': 'Servicios: precio sin dato',
  incSin: 'Barrancos: incluir los que no tienen el dato', sinComb: 'Barrancos sin combinación de coches', conComb: 'Barrancos con combinación de coches', rSin: 'Barrancos: ocultar sin rápel máximo',
  verP: 'Ver parkings', soloTopo: 'Cuevas: solo con topografía', soloDep: 'Cuevas: solo interés deportivo', sinInfo: 'Cuevas sin información', escSin: 'Escalada: zonas sin datos', duPlaya: 'Duchas de playa', ydup: 'Refugios libres: ocultar repetidos',
  vmax: 'Barrancos: dificultad V máx.', amax: 'Barrancos: dificultad A máx.', ret: 'Barrancos: retorno máx.', apx: 'Barrancos: aproximación máx.', dsc: 'Barrancos: descenso máx.', rdesde: 'Barrancos: rápel desde', rhasta: 'Barrancos: rápel hasta',
  'filtros/abrir': 'Abrir los filtros'
};
for (const k of ['K1', 'K2', 'K3', 'K4', 'K5', 'K6', '?']) NOMBRES['k-' + k] = 'Ferratas ' + (k === '?' ? 'sin K' : k);
const TIPO_FICHA = {Barranco: 'Barrancos', Ferrata: 'Ferratas', 'Vía ferrata': 'Ferratas', Cueva: 'Cuevas', Pernocta: 'Pernocta', Refugio: 'Refugios', 'Refugio guardado': 'Refugios', 'Refugio libre / cabaña': 'Refugios libres',
  Agua: 'Agua', Vaciado: 'Vaciado', Camping: 'Pernocta', 'Pueblo / lugar': 'Lugares'};
let NOMBRES_WEB = null;
async function nombresWeb() {   // etiquetas de las casillas de ../index.html
  if (NOMBRES_WEB) return NOMBRES_WEB; NOMBRES_WEB = {};
  try { const d = new DOMParser().parseFromString(await (await fetch('../index.html', {cache: 'no-store'})).text(), 'text/html');
    d.querySelectorAll('#side input, #side select').forEach(e => {
      const k = e.id || ((e.getAttribute('class') || 'f').split(' ')[0] + '-' + e.value); const l = e.closest('label');
      let t = ''; if (l) { const c = l.cloneNode(true); c.querySelectorAll('small,input,select,button').forEach(x => x.remove()); t = c.textContent.replace(/\s+/g, ' ').trim(); }
      if (!t) { const dv = e.closest('div'), b = dv && dv.querySelector('b'); t = b ? b.textContent.trim() : (e.getAttribute('aria-label') || ''); }
      const fs = e.closest('fieldset'), lg = fs && fs.querySelector('legend'); if (t) NOMBRES_WEB[k] = (lg && lg.textContent.trim() && !t.includes(lg.textContent.trim()) ? lg.textContent.trim() + ': ' : '') + t; });
  } catch (e) {} return NOMBRES_WEB;
}
function nomFiltro(k) {   // «t-b-off» → «Barrancos (apagada)»
  const m = /^(.*?)(-on|-off)?$/.exec(k), base = m[1], suf = m[2] === '-on' ? ' (encendida/marcada)' : m[2] === '-off' ? ' (apagada/desmarcada)' : '';
  const n = NOMBRES[base] || (NOMBRES_WEB && NOMBRES_WEB[base]); return n ? n + suf : k;
}
const nomCasilla = k => NOMBRES[k] || (NOMBRES_WEB && NOMBRES_WEB[k]) || k;
// ---------- v3.30 (punto 9b): nombre de cada zona del mapa (la VISTA del mapa, no la posición de nadie) ----------
let LUG = null, ADM = null;
async function indicesGeo() { if (!LUG) { try { LUG = (await (await fetch('../lugares.json')).json()).rows || []; } catch (e) { LUG = []; } try { ADM = await (await fetch('../geo/lugares-admin.json')).json(); } catch (e) { ADM = null; } } }
function nombreZona(la, lo) {   // centro de la celda → «cerca de Pueblo (provincia/región)» o las regiones de esa celda de 1°
  let mejor = null, dm = 1e9; const cl = Math.cos(la * Math.PI / 180);
  for (const r of LUG || []) { const dx = (r[1] - lo) * cl, dy = r[0] - la, d = dx * dx + dy * dy * 1 - (r[3] === 'c' ? 0.004 : r[3] === 't' ? 0.0015 : 0); if (d < dm) { dm = d; mejor = r; } }
  const km = mejor ? Math.round(Math.sqrt(Math.max(0, ((mejor[1] - lo) * cl) ** 2 + (mejor[0] - la) ** 2)) * 111) : 1e9;
  let reg = ''; try { const c = Math.floor(la) + '_' + Math.floor(lo); const rs = (ADM && ADM.regiones || []).filter(r => (r[3] || []).includes(c)).map(r => r[1]); reg = rs.length === 1 ? rs[0] : '';   /* con varias regiones en esa celda de 1° no se adivina */ } catch (e) {}
  if (mejor && km <= 25) return 'cerca de ' + mejor[2] + (reg ? ' (' + reg + ')' : '');
  return reg || (la.toFixed(2) + '°, ' + lo.toFixed(2) + '°');
}
async function paises() {
  let hs; try { hs = await hits(); } catch (e) { avisaStats('pai', e); for (const id of ['paises', 'idiomas', 'sistemas', 'refs']) $(id).innerHTML = '<p class="vacio">—</p>'; return; }
  barrasPct($('paises'), lista(await st('locations').catch(() => null)), 25);
  const idi = {};
  for (const [k, n] of evs(hs, 'idioma-nav/')) idi['navegador ' + k] = n;
  for (const [k, n] of evs(hs, 'idioma/')) idi['elegido ' + k] = n;
  barrasPct($('idiomas'), Object.entries(idi).sort((a, b) => b[1] - a[1]), 20);
  barrasPct($('sistemas'), lista(await st('systems').catch(() => null)), 10);
  barrasPct($('refs'), lista(await st('toprefs').catch(() => null)), 15);
}
let ZMAP = null;
// v3.30 (puntos 8 y 9a): QUÉ ACTIVIDAD se mira más (fichas abiertas por tipo y actividades encendidas, con %), últimos 7 y 30 días;
// fichas más vistas con su nombre; filtros con nombres humanos; búsquedas (antes nunca salía nada: el panel leía «buscado/» y la web
// manda «busca/<tipo>/<sitio elegido>» desde la v1.52 —E-102—; además ahora cuenta «buscar/sin-resultados», sin el texto).
function actividades(hs) {   // [[nombre, n]] uniendo fichas por tipo y actividades encendidas
  const m = {}; const suma = (k, n) => { m[k] = (m[k] || 0) + n; };
  for (const [k, n] of evs(hs, 'tipo/')) suma(TIPO_FICHA[k] || k, n);
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}
const encendidas = hs => { const m = {}; for (const [k, n] of evs(hs, 'activa/')) { const nm = nomCasilla(k); m[nm] = (m[nm] || 0) + n; }
  for (const [k, n] of evs(hs, 'filtro/')) { const r = /^((t|act|cap|cy)-[^-]+)-on$/.exec(k); if (r) { const nm = nomCasilla(r[1]); m[nm] = (m[nm] || 0) + n; } } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
async function miran() {
  let hs; try { hs = await hits(); } catch (e) { avisaStats('mir', e); for (const id of ['tipos', 'tipos7', 'activas', 'fichasTop', 'filtros', 'busquedas', 'buscaTipos', 'zonas']) if ($(id)) $(id).innerHTML = '<p class="vacio">—</p>'; $('zonasMapa').hidden = true; return; }
  await nombresWeb(); $('zonasMapa').hidden = false;
  barrasPct($('tipos'), actividades(hs), 15);
  st('hits', {desde: diaUTC(6)}).then(d => barrasPct($('tipos7'), actividades((d && d.hits) || []), 15)).catch(e => { $('tipos7').innerHTML = `<p class="err">${esc(e.message || e)}</p>`; });
  barrasPct($('activas'), encendidas(hs), 20);
  const fi = hs.filter(h => h.event && /^\/?ficha\//.test(h.path)).map(h => [(h.title || h.path.replace(/^\/?ficha\//, '')) + (h.title ? ' · ' + h.path.replace(/^\/?ficha\//, '') : ''), h.count || sumaDias(h)]).sort((a, b) => b[1] - a[1]);
  barras($('fichasTop'), fi, 25);
  barras($('filtros'), evs(hs, 'filtro/').map(([k, n]) => [nomFiltro(k), n]), 25);
  const bt = {}; let bTot = 0; for (const [k, n] of evs(hs, 'busca/')) { const t = k.split('/')[0]; bt[t] = (bt[t] || 0) + n; bTot += n; }
  for (const [k, n] of evs(hs, 'buscar/')) if (k === 'sin-resultados') bt['(sin resultados)'] = (bt['(sin resultados)'] || 0) + n;
  barrasPct($('buscaTipos'), Object.entries(bt).sort((a, b) => b[1] - a[1]), 12);
  barras($('busquedas'), evs(hs, 'busca/').map(([k, n]) => [k.split('/').slice(1).join(' / ') + ' (' + k.split('/')[0] + ')', n]), 25);
  // zonas: celdas de 0,25° (v3.30) y, si no hay, las antiguas de 5°
  await indicesGeo();
  const z2 = evs(hs, 'zona2/').map(([k, n]) => { const [la, lo] = k.split('_').map(Number); return {la, lo, n, t: 0.25}; }).filter(z => isFinite(z.la) && isFinite(z.lo));
  const z5 = evs(hs, 'zona/').map(([k, n]) => { const [la, lo] = k.split('_').map(Number); return {la, lo, n, t: 5}; }).filter(z => isFinite(z.la) && isFinite(z.lo));
  const Z = z2.length ? z2 : z5;
  $('zonasNota').textContent = z2.length ? 'Celdas de 0,25° (~25 km) del centro de la vista del mapa (no es la posición de nadie).' : 'Aún sin celdas finas (llegan desde la v3.30): se ven las antiguas de 5°.';
  barras($('zonas'), Z.map(z => [z.t < 1 ? nombreZona(z.la + z.t / 2, z.lo + z.t / 2) : z.la + '°N ' + z.lo + '°E (5°)', z.n]), 20);
  if (ZMAP) { try { ZMAP.remove(); } catch (e) {} ZMAP = null; }   // v3.29: al repintar con los datos nuevos
  ZMAP = L.map('zonasMapa', {attributionControl: true}).setView([40, -3], 5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 12, referrerPolicy: 'strict-origin', attribution: '© OpenStreetMap'}).addTo(ZMAP);
  const m = Math.max(1, ...Z.map(x => x.n)), bb = [];
  for (const z of Z) { L.rectangle([[z.la, z.lo], [z.la + z.t, z.lo + z.t]], {color: '#e65100', weight: 1, fillOpacity: 0.15 + 0.6 * z.n / m}).bindTooltip((z.t < 1 ? nombreZona(z.la + z.t / 2, z.lo + z.t / 2) + ': ' : '') + z.n + ' vistas').addTo(ZMAP); bb.push([z.la, z.lo], [z.la + z.t, z.lo + z.t]); }
  if (bb.length) ZMAP.fitBounds(bb, {padding: [20, 20], maxZoom: 9});
}
async function interaccion() {
  let hs; try { hs = await hits(); } catch (e) { avisaStats('int', e); $('inter').innerHTML = '<p class="vacio">—</p>'; return; }
  const G = {cafe: '☕ Café', guardar: '📲 Guardar / instalar', propuesta: '📤 Propuesta', fuiste: '❓ ¿Fuiste?', compartir: '🔗 Compartir', edicion: '✏️ Edición enviada', nota: '⭐ Nota', fallo: '🐞 Aviso de fallo'};
  const SUB = {'abre-android': 'abre la hoja (Android)', 'abre-iphone': 'abre la hoja (iPhone)', 'abre-ios': 'pantalla de instalar (iPhone)', 'abre-ios-ipad': 'pantalla de instalar (iPad)', 'abre-ios-otro': 'pantalla de instalar (otro navegador iOS)',
    'abre-ios-app': 'pantalla de instalar (dentro de otra app)', 'pulsa-instalar': 'pulsa «Instalar»', acepta: 'acepta instalar', rechaza: 'rechaza instalar', instalado: 'app instalada', 'boton-instalar': 'botón «Instalar» de arriba',
    'ya-lo-tengo': '«Ya lo tengo»', copia: 'copia el enlace', manda: 'se lo manda', 'franja-ahora-no': 'franja «Ahora no»', mapa: 'el mapa', ficha: 'una ficha', abre: 'abre el formulario'};
  const f = [];
  for (const g of Object.keys(G)) for (const [k, n] of evs(hs, g + '/')) f.push([G[g] + ' · ' + (SUB[k] || k.replace(/^gps-/, 'GPS con ')), n]);
  barras($('inter'), f.sort((a, b) => b[1] - a[1]), 50);
  const inst = evs(hs, 'guardar/').filter(([k]) => k === 'instalado' || k === 'acepta').reduce((a, x) => a + x[1], 0);
  $('instN').textContent = inst.toLocaleString('es-ES');
}

// ---------- ediciones ----------
async function esquema() { if (!ESQ) ESQ = await (await fetch('../esquema-edicion.json', {cache: 'no-store'})).json(); return ESQ; }
function camposDe(capa) { return ESQ.comun.concat((ESQ.capas[capa] || {c: []}).c); }
function texto(def, v) {
  if (v == null || v === '') return '';
  if (def && def.v) { const et = x => ((def.v.find(o => o[0] === x) || [])[1]) || x; return Array.isArray(v) ? v.map(et).join(', ') : et(v); }
  return Array.isArray(v) ? v.join(', ') : String(v) + (def && def.u ? ' ' + def.u : '');
}
async function contarPend() { try { const j = await api('pendientes'); PEND = j.ediciones || []; $('nPend').textContent = PEND.length; } catch (e) {} }
async function ediciones() {
  await esquema(); await contarPend();
  const el = $('ediciones');
  if (!PEND.length) { el.innerHTML = '<p class="vacio">No hay ediciones pendientes. 🎉</p>'; return; }
  el.innerHTML = PEND.map((e, i) => tarjeta(e, i)).join('');
  PEND.forEach((e, i) => minimapa(e, i));
  avisaDuplicados().catch(() => {});
}
// v2.53 (Rafael 2026-12-08 00:38): al aprobar un sitio NUEVO, avisar si ya hay uno del mismo tipo a < 40 m (= el mismo sitio, la web los junta)
// o cerca (< 150 m). Se compara con los datos del mapa, con lo ya aprobado por usuarios y con las otras propuestas pendientes.
let REF = null;
const MISMO_M = 40, CERCA_M = 150, TIPO_P = {barranco: 'b', ferrata: 'f', cueva: 'c', pernocta: 'p', refugio: 'r'}, CLASES_X = {agua: 'fgmxd', vaciado: 'v', ducha: 'h'};
const distM = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return 6371000 * Math.hypot(x, y); };
async function cargaRef() {
  if (REF) return REF; REF = {};
  const pon = (capa, n, la, lo, de) => { if (la == null || la === '') return; (REF[capa] = REF[capa] || []).push({n: n || '(sin nombre)', la: +la, lo: +lo, de}); };
  try { const d = await (await fetch('../datos.json', {cache: 'no-cache'})).json(), I = {}; d.cols.forEach((k, i) => I[k] = i);
    const inv = Object.fromEntries(Object.entries(TIPO_P).map(([c, t]) => [t, c]));
    for (const r of d.rows) { const c = inv[r[I.t]]; if (c) pon(c, r[I.nombre], r[I.lat], r[I.lon], 'ya en el mapa'); } } catch (e) {}
  try { const ix = await (await fetch('../datos-extra/indice.json', {cache: 'no-cache'})).json();   // v3.36: cuevas ocultas por defecto, fuera de datos.json
    for (const f of ix.archivos || []) { const d = await (await fetch('../datos-extra/' + f, {cache: 'no-cache'})).json(), I = {}; d.cols.forEach((k, i) => I[k] = i);
      for (const r of d.rows) pon('cueva', r[I.nombre], r[I.lat], r[I.lon], 'ya en el mapa (oculta por defecto)'); } } catch (e) {}
  try { const d = await (await fetch('../capas.json', {cache: 'no-cache'})).json();
    for (const r of d.rows) for (const [c, ks] of Object.entries(CLASES_X)) if (ks.includes(r[2])) pon(c, r[3], r[0], r[1], 'ya en el mapa'); } catch (e) {}
  try { const j = await (await fetch(SRV + '?a=aprobadas', {cache: 'no-cache'})).json();
    for (const c of (j.cambios || [])) if (c.tipo === 'nuevo') pon(c.capa, (c.campos || {}).nombre, c.la, c.lo, 'aprobado por usuarios' + (c.f ? ' el ' + String(c.f).slice(0, 10) : '')); } catch (e) {}
  return REF;
}
async function avisaDuplicados() {
  const nuevos = PEND.map((e, i) => [e, i]).filter(([e]) => e.tipo === 'nuevo' && e.la !== '' && e.la != null); if (!nuevos.length) return;
  const R = await cargaRef();
  for (const [e, i] of nuevos) {
    const c = JSON.parse(e.campos_json || '{}'), cand = (R[e.capa] || []).slice();
    PEND.forEach((o, j) => { if (j !== i && o.tipo === 'nuevo' && o.capa === e.capa && o.la !== '') cand.push({n: JSON.parse(o.campos_json || '{}').nombre || '(sin nombre)', la: +o.la, lo: +o.lo, de: 'otra propuesta pendiente (' + o.id + ')'}); });
    const cerca = cand.map(x => Object.assign({d: distM(+e.la, +e.lo, x.la, x.lo)}, x)).filter(x => x.d < CERCA_M).sort((a, b) => a.d - b.d).slice(0, 4);
    if (!cerca.length) continue;
    const mismo = cerca[0].d < MISMO_M, tar = $('ed' + i); if (!tar) continue;
    const div = document.createElement('div'); div.className = 'dup' + (mismo ? ' mismo' : '');
    div.innerHTML = (mismo ? '⚠️ <b>Parece el MISMO sitio</b> que ya existe (a menos de ' + MISMO_M + ' m). Si lo apruebas, en el mapa se junta con él como una visita más; si no aporta nada, recházalo.'
      : 'ℹ️ Hay sitios del mismo tipo cerca (no a menos de ' + MISMO_M + ' m): comprueba que no sea el mismo.')
      + '<ul>' + cerca.map(x => `<li>«${esc(x.n)}» — a ${Math.round(x.d)} m · ${esc(x.de)}</li>`).join('') + '</ul>';
    tar.querySelector('.cab').after(div);
  }
}
function tarjeta(e, i) {
  const c = JSON.parse(e.campos_json || '{}'), a = JSON.parse(e.antes_json || '{}'), defs = camposDe(e.capa);
  const filas = defs.filter(d => d.k in c).map(d => `<tr><th>${esc(d.l)}</th><td class="viejo">${esc(texto(d, a[d.k]))}</td><td class="nuevo">${esc(texto(d, c[d.k]))}</td></tr>`).join('')
    + (e.pla !== '' && e.pla != null ? `<tr><th>${esc(PK_NOM[c.parking] || 'Parking')}</th><td class="viejo">${a.la != null && c.parking ? esc(a.la + ', ' + a.lo) : ''}</td><td class="nuevo">${esc(e.pla + ', ' + e.plo)}</td></tr>` : '');
  const cap = (ESQ.capas[e.capa] || {}).l || e.capa;
  return `<div class="tar ed" id="ed${i}"><div class="cab"><b>${e.tipo === 'nuevo' ? '➕ NUEVO' : '✏️ Corrección'} · ${esc(cap)} · ${esc(e.nombre_actual || c.nombre || '')}</b><span class="mut">${esc(e.fecha)} · ${esc(e.id)}${e.punto_id ? ' · ' + esc(e.punto_id) : ''}</span></div>
    <table><tr><th>Campo</th><th>Antes</th><th>Propuesto</th></tr>${filas || '<tr><td colspan="3" class="mut">Solo cambia la ubicación o la foto.</td></tr>'}</table>
    ${e.la !== '' || e.pla !== '' ? `<div class="mini" id="mm${i}"></div><p class="mut">🟠 propuesto · ⚪ actual (si se conoce) · 🅿️ parking. Puedes arrastrar los puntos antes de aprobar.</p>${e.la !== '' ? `<p class="mut">Punto: ${coordTxt(esc(e.la), esc(e.lo))}</p>` : ''}${e.pla !== '' ? `<p class="mut">🅿️ Parking: ${coordTxt(esc(e.pla), esc(e.plo))}</p>` : ''}` : ''}
    ${e.foto_id ? `<button class="btn gris" type="button" data-a="foto" data-i="${i}">📷 Ver foto</button><div id="ft${i}"></div>` : ''}
    <div class="acc"><button class="btn ok" type="button" data-a="aprobar" data-i="${i}">✅ Aprobar</button><button class="btn mal" type="button" data-a="rechazar" data-i="${i}">❌ Rechazar</button>
    <button class="btn gris" type="button" data-a="editar" data-i="${i}">✏️ Editar antes de aprobar</button>${e.punto_id ? `<button class="btn gris" type="button" data-a="hist" data-i="${i}">🕘 Historial</button>` : ''}</div><div id="ex${i}"></div></div>`;
}
const MM = {};
function minimapa(e, i) {
  const el = $('mm' + i); if (!el) return;
  const m = L.map(el, {zoomControl: true, attributionControl: false}); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, referrerPolicy: 'strict-origin'}).addTo(m);
  const pts = [], o = MM[i] = {map: m};
  const a = JSON.parse(e.antes_json || '{}');
  if (a.la != null && a.lo != null) { L.circleMarker([a.la, a.lo], {radius: 7, color: '#fff', fillOpacity: 0.3}).addTo(m); pts.push([a.la, a.lo]); }
  if (e.la !== '') { o.p = L.marker([e.la, e.lo], {draggable: true, icon: L.icon({iconUrl: '../vendor/marker-icon.png', iconRetinaUrl: '../vendor/marker-icon.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], tooltipAnchor: [16, -28]})}).addTo(m); pts.push([e.la, e.lo]); }
  if (e.pla !== '') { o.pk = L.marker([e.pla, e.plo], {draggable: true, title: 'Parking', icon: L.icon({iconUrl: '../vendor/marker-icon.png', iconRetinaUrl: '../vendor/marker-icon.png', iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], tooltipAnchor: [16, -28]})}).bindTooltip('🅿️', {permanent: true}).addTo(m); pts.push([e.pla, e.plo]); }
  if (pts.length > 1) m.fitBounds(pts, {padding: [25, 25], maxZoom: 16}); else m.setView(pts[0], 15);
}
window.verFoto = async i => { const j = await api('foto', {id: PEND[i].id}); $('ft' + i).innerHTML = j.ok ? `<img src="${j.data}" alt="Foto de la propuesta">` : '<p class="err">No se pudo cargar la foto.</p>'; };
window.decide = async (i, decision, campos) => {
  const e = PEND[i], extra = {id: e.id, decision};
  if (decision === 'rechazar') { const nota = prompt('Motivo del rechazo (opcional, solo para ti):', ''); if (nota === null) return; extra.nota = nota; }
  if (campos) extra.campos = campos;
  const o = MM[i];
  if (decision === 'aprobar' && o) { if (o.p) { const ll = o.p.getLatLng(); extra.la = ll.lat; extra.lo = ll.lng; } if (o.pk) { const ll = o.pk.getLatLng(); extra.pla = ll.lat; extra.plo = ll.lng; } if (!campos) extra.campos = JSON.parse(e.campos_json || '{}'); }
  const j = await api('decidir', extra);
  if (!j.ok) { alert('No se pudo: ' + j.error + (j.malos ? ' (' + j.malos.join(', ') + ')' : '')); return; }
  $('ed' + i).innerHTML = `<p><b>${j.estado === 'aprobada' ? '✅ Aprobada: ya se ve en el mapa para todos (en 5 min como mucho).' : '❌ Rechazada.'}</b> ${esc(e.id)}</p>`;
  $('nPend').textContent = Math.max(0, (+$('nPend').textContent || 1) - 1); delete CARGA.his;
};
window.editaAntes = i => {
  const e = PEND[i], c = JSON.parse(e.campos_json || '{}'), defs = camposDe(e.capa);
  const campo = d => {
    const v = c[d.k], id = `f${i}_${d.k}`;
    if (d.t === 'uno') return `<label>${esc(d.l)}<select id="${id}"><option value="">—</option>${d.v.map(o => `<option value="${esc(o[0])}"${o[0] === v ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
    if (d.t === 'varios') return `<label>${esc(d.l)}</label><div class="chips" id="${id}">${d.v.map(o => `<label><input type="checkbox" value="${esc(o[0])}"${(v || []).indexOf(o[0]) >= 0 ? ' checked' : ''}>${esc(o[1])}</label>`).join('')}</div>`;
    if (d.t === 'num') return `<label>${esc(d.l)}${d.u ? ' (' + esc(d.u) + ')' : ''}<input id="${id}" type="number" min="${d.min}" max="${d.max}" step="any" value="${v == null ? '' : esc(v)}"></label>`;
    if (d.t === 'fecha') return `<label>${esc(d.l)}<input id="${id}" type="date" value="${esc(v || '')}"></label>`;
    if (d.largo) return `<label>${esc(d.l)}<textarea id="${id}" maxlength="${d.max}" rows="3">${esc(v || '')}</textarea></label>`;
    return `<label>${esc(d.l)}<input id="${id}" type="${d.t === 'url' ? 'url' : 'text'}" maxlength="${d.max || 300}" value="${esc(v || '')}"></label>`;
  };
  $('ex' + i).innerHTML = `<div class="edit">${defs.map(campo).join('')}<div class="acc"><button class="btn ok" type="button" data-a="aprobarEd" data-i="${i}">✅ Aprobar con estos datos</button></div></div>`;
};
window.apruebaEditado = i => {
  const e = PEND[i], out = {}, c0 = JSON.parse(e.campos_json || '{}');
  if (c0.parking) out.parking = c0.parking;   // v2.31: qué parking cambia (no sale en el formulario, se conserva)
  for (const d of camposDe(e.capa)) {
    const el = $(`f${i}_${d.k}`); if (!el) continue;
    if (d.t === 'varios') { const v = [...el.querySelectorAll('input:checked')].map(x => x.value); if (v.length) out[d.k] = v; }
    else if (el.value !== '') out[d.k] = d.t === 'num' ? Number(el.value) : el.value;
  }
  decide(i, 'aprobar', out);
};
window.verHist = async i => { const j = await api('historial', {punto_id: PEND[i].punto_id}); $('ex' + i).innerHTML = tablaHist(j.historial || [], false); };
function tablaHist(h, conDeshacer) {
  if (!h.length) return '<p class="vacio">Sin cambios anteriores.</p>';
  return '<table class="ed">' + h.map(f => `<tr><td>${esc(f[0])}</td><td><b>${esc(f[1])}</b></td><td>${esc(f[2])}</td><td>${esc(f[3])}</td><td><pre>${esc(f[5] || '')}</pre></td><td>${conDeshacer && f[1] === 'aprobar' ? `<button class="btn mal" type="button" data-a="deshacer" data-id="${esc(f[2])}">↩ Deshacer</button>` : ''}</td></tr>`).join('') + '</table>';
}
async function historial() { const j = await api('historial', {}); $('historial').innerHTML = tablaHist(j.historial || [], true); }
window.deshaz = async (id, b) => {
  if (!confirm('¿Deshacer el cambio ' + id + '? Dejará de verse en el mapa.')) return;
  const j = await api('deshacer', {id}); b.outerHTML = j.ok ? '<span>↩ deshecho</span>' : `<span class="err">${esc(j.error)}</span>`;
};
// ---------- BUZÓN (Google Form antiguo) en lenguaje humano, con Aprobar / Rechazar / Editar (v2.31, revisión de Rafael 2026-12-06 08:55) ----------
let BUZ = [], BUZ_V = 0;
const PK_NOM = {s: 'Parking superior / de inicio', i: 'Parking inferior / de salida'};
const BZ_ASUNTO = {sugerencia: 'Sugerencia', error: 'Error en un punto', falta: 'Falta un sitio', fuentes: 'Contacto o permisos de fuentes de datos', otro: 'Otro'};
const BZ_PTIPO = {nat: 'Natural / acampada', ac: 'Área de autocaravanas', cam: 'Camping', parking: 'Parking'}, BZ_PAGO = {g: 'Gratis', p: 'De pago', '?': 'No lo sé'};
const BZ_SERV = {agua: 'Agua potable', grises: 'Vaciado de grises', negras: 'Vaciado de negras / WC químico', luz: 'Electricidad', ducha: 'Ducha', wc: 'WC', basura: 'Basura',
  wifi: 'Wifi', cobertura: 'Cobertura 4G/5G', sombra: 'Sombra', tranquilo: 'Tranquilo de noche', grande: 'Apto furgo / autocaravana grande'};
const BZ_EST = {pasada: '➡️ Pasada a Ediciones (pendiente)', aprobada: '✅ Aprobada', rechazada: '❌ Rechazada', archivada: '🗄 Archivada', hecha: '✅ Atendida'};
const BZ_VAL = {bien: 'Bien', regular: 'Regular', cerrado: 'Cerrado o no existe', precio: 'Precio distinto'};
// v3.50 (2026-12-10, chat CanterMaps encuesta): ENCUESTAS de escalada y barrancos dentro del «¿Fuiste?» (item.enc = {t, e: estado con fecha fd, d: datos propuestos}).
// Los DATOS (enc.d) son propuestas: no cambian el mapa; aquí se ven con «👥 N coinciden» cuando varias personas dicen lo mismo del mismo sitio.
// El ESTADO del barranco (enc.e) sale ya en la ficha como «Último estado reportado»; para retirarlo hace falta el servidor v5.4 (ecid + denuncia).
const ENC_NOM = {es: 'Tipo de escalada', ro: 'Roca', ori: 'Orientación', nv: 'Nº de vías (≈)', gmin: 'Grado mín.', gmax: 'Grado máx.', lm: 'Altura (m) / L = largos', eq: 'Equipada', ap: 'Aproximación (min, ≤)', reg: 'Restricciones',
  acc: 'Acceso', sal: 'Salida', agua: 'Agua', moj: 'Mojarse', cau: 'Caudal', ins: 'Instalaciones', comb: 'Combinación de coches', ta: 'T. aproximación (min, ≤)', td: 'T. descenso (min, ≤)', tr: 'T. retorno (min, ≤)', pk_s: 'Parking (arriba)', pk_i: 'Parking (abajo)', pk_z: 'Parking'};
function encCoinc(id, c, v) { let n = 0; const s = JSON.stringify(v);
  for (const x of BUZ || []) { let o = {}; try { o = JSON.parse(x.json); } catch (e) {} if (o.tipo !== 'validacion') continue;
    for (const it of o.items || []) if (it.id === id && it.enc && it.enc.d && it.enc.d[c] != null && (/^pk_/.test(c) ? Math.abs(it.enc.d[c][0] - v[0]) < 0.002 && Math.abs(it.enc.d[c][1] - v[1]) < 0.002 : JSON.stringify(it.enc.d[c]) === s)) n++; }
  return n; }
function encTxt(it) { const en = it.enc; if (!en || typeof en !== 'object') return '';
  const e = en.e ? '<br>🌊 <b>Estado</b> (' + esc(en.fd || '') + '): ' + Object.keys(en.e).map(c => esc((ENC_NOM[c] || c) + ': ' + en.e[c])).join(' · ') : '';
  const d = en.d ? '<br>📝 <b>Propuesta de datos</b> (no cambia el mapa): ' + Object.keys(en.d).map(c => { const v = en.d[c], n = encCoinc(it.id, c, v);
    return esc(ENC_NOM[c] || c) + ': ' + (/^pk_/.test(c) && Array.isArray(v) ? coordTxt(esc(v[0]), esc(v[1])) : esc(String(v))) + (n > 1 ? ' <b style="color:#2e7d32">👥 ' + n + ' coinciden</b>' : ''); }).join(' · ') : '';
  return e + d; }
const metros = (a, b, c, d) => { const R = 6371000, r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return Math.round(Math.sqrt(x * x + y * y) * R); };
const distTxt = m => m >= 1000 ? (m / 1000).toLocaleString('es-ES', {maximumFractionDigits: 1}) + ' km' : m + ' m';
const coordTxt = (la, lo) => `${la}, ${lo} · <a href="https://www.openstreetmap.org/?mlat=${encodeURIComponent(la)}&mlon=${encodeURIComponent(lo)}#map=17/${encodeURIComponent(la)}/${encodeURIComponent(lo)}" target="_blank" rel="noopener">ver en el mapa</a>`;
// Traduce una propuesta del Form antiguo al formato de Ediciones (lo que entra en el mapa al aprobarla). null = no es un cambio del mapa.
function aEdicion(o, fecha) {
  if (o.tipo === 'parking' && o.id_actividad && o.la != null) {
    const capa = ESQ && ESQ.capas[o.tipo_actividad] ? o.tipo_actividad : 'otro';
    return {tipo: 'correccion', capa, punto_id: String(o.id_actividad), nombre_actual: String(o.nombre_actividad || '').slice(0, 120), pla: o.la, plo: o.lo,
      campos: {parking: o.k === 'i' ? 'i' : 's', comentario: `Del buzón antiguo (${fecha}): ${o.parking || 'parking'} marcado en la web.`.slice(0, 1000)},
      antes: o.antes ? {la: o.antes.la, lo: o.antes.lo, fuente: o.antes.fuente || ''} : null};
  }
  if (o.tipo === 'pernocta' && o.la != null && o.nombre) {
    const serv = (o.servicios || []).map(s => ({grises: 'grises', negras: 'negras', luz: 'electricidad', wc: 'wc', ducha: 'ducha'})[s]).filter(Boolean);
    const otros = (o.servicios || []).filter(s => !['grises', 'negras', 'luz', 'wc', 'ducha'].includes(s)).map(s => BZ_SERV[s] || s);
    const campos = {nombre: String(o.nombre).slice(0, 120), comentario: [o.descripcion, otros.length ? 'Además: ' + otros.join(', ') : '', `(buzón antiguo, ${fecha})`].filter(Boolean).join(' · ').slice(0, 1000)};
    const ts = {nat: 'naturaleza', ac: 'area_ac', cam: 'camping', parking: 'parking'}[o.pernocta_tipo]; if (ts) campos.tipo_sitio = ts;
    if (o.pago === 'g') campos.pago = 'gratis'; if (o.pago === 'p') campos.pago = 'pago'; if (serv.length) campos.servicios = serv;
    return o.correccion_de ? {tipo: 'correccion', capa: 'pernocta', punto_id: String(o.correccion_de), nombre_actual: String(o.nombre_existente || '').slice(0, 120), la: o.la, lo: o.lo, campos}
      : {tipo: 'nuevo', capa: 'pernocta', la: o.la, lo: o.lo, campos};
  }
  return null;
}
function humano(o, x) {   // [título, html del cuerpo]
  const t = o.tipo;
  if (t === 'parking') {
    const d = o.antes && o.antes.la != null ? metros(+o.antes.la, +o.antes.lo, +o.la, +o.lo) : null;
    return [`🅿️ ${esc(o.parking || 'Parking')} · ${esc(o.tipo_actividad || '')} «${esc(o.nombre_actividad || '')}»`,
      `<table><tr><th></th><th>Antes</th><th>Propuesto</th></tr><tr><th>Ubicación</th><td class="viejo">${o.antes ? esc(o.antes.la + ', ' + o.antes.lo) : 'no había parking'}</td><td class="nuevo">${coordTxt(esc(o.la), esc(o.lo))}</td></tr>
      ${o.antes && o.antes.fuente ? `<tr><th>Fuente anterior</th><td colspan="2" class="mut">${esc(o.antes.fuente)}</td></tr>` : ''}
      ${d != null ? `<tr><th>Se mueve</th><td colspan="2">${distTxt(d)}</td></tr>` : ''}${o.dist_al_punto_m != null ? `<tr><th>Distancia a la actividad</th><td colspan="2">${distTxt(+o.dist_al_punto_m)}</td></tr>` : ''}
      <tr><th>Actividad</th><td colspan="2">${esc(o.id_actividad || '')}</td></tr></table>`];
  }
  if (t === 'pernocta') return [`🚐 ${o.correccion_de ? 'Corrección de «' + esc(o.nombre_existente || '') + '»' : 'Sitio de pernocta nuevo'} · ${esc(o.nombre || '')}`,
    `<table>${o.correccion_de && o.nombre_existente !== o.nombre ? `<tr><th>Nombre</th><td class="viejo">${esc(o.nombre_existente || '')}</td><td class="nuevo">${esc(o.nombre)}</td></tr>` : ''}
    <tr><th>Tipo</th><td colspan="2">${esc(BZ_PTIPO[o.pernocta_tipo] || o.pernocta_tipo || '—')}</td></tr><tr><th>Pago</th><td colspan="2">${esc(BZ_PAGO[o.pago] || 'No lo sé')}</td></tr>
    <tr><th>Servicios</th><td colspan="2">${esc((o.servicios || []).map(s => BZ_SERV[s] || s).join(', ') || 'ninguno marcado')}</td></tr>
    ${o.descripcion ? `<tr><th>Descripción</th><td colspan="2">${esc(o.descripcion)}</td></tr>` : ''}<tr><th>Ubicación</th><td colspan="2">${coordTxt(esc(o.la), esc(o.lo))}${o.dist_al_existente_m != null ? ' · a ' + distTxt(+o.dist_al_existente_m) + ' del que había' : ''}</td></tr></table>`];
  if (t === 'buzon') return [`📬 ${esc(BZ_ASUNTO[o.asunto] || o.asunto || 'Mensaje')}${o.punto_nombre ? ' · «' + esc(o.punto_nombre) + '»' : ''}`,
    `<p style="white-space:pre-wrap">${esc(o.mensaje || '')}</p>${o.correo ? `<p>✉ <a href="mailto:${esc(o.correo)}">${esc(o.correo)}</a> (quiere respuesta)</p>` : ''}${o.la != null ? `<p class="mut">Punto: ${coordTxt(esc(o.la), esc(o.lo))}${o.punto_id ? ' · ' + esc(o.punto_id) : ''}</p>` : ''}`];
  if (t === 'validacion') return [`❓ ¿Fuiste? · ${(o.items || []).length} respuesta(s)${(o.items || []).some(v => v && v.enc) ? ' · 📋 con encuesta' : ''}`,
    `<ul>${(o.items || []).map(v => `<li><b>${esc(v.n || v.id)}</b>: ${esc(BZ_VAL[v.est] || v.est || 'fue')}${v.com ? ' — «' + esc(v.com) + '»' : ''} <span class="mut">(mirado ${esc(v.visto || '')})</span>${encTxt(v)}</li>`).join('')}</ul>`];
  return [`📍 ${esc(t || 'Propuesta')} · ${esc(o.nombre || '')}`, `<table>${Object.keys(o).filter(k => !['v', 'disp', 'app', 'fecha'].includes(k)).map(k => `<tr><th>${esc(k)}</th><td>${esc(typeof o[k] === 'object' ? JSON.stringify(o[k]) : o[k])}</td></tr>`).join('')}</table>`];
}
async function buzon() {
  await esquema(); const j = await api('buzon'); BUZ = j.filas || []; BUZ_V = j.v || 2;
  const el = $('buzon');
  if (!BUZ.length) { el.innerHTML = '<p class="vacio">Buzón vacío.</p>'; return; }
  const abiertas = BUZ.filter(x => !x.estado), cerradas = BUZ.filter(x => x.estado);
  const cab = BUZ_V < 3 ? `<p class="err">Para aprobar o rechazar desde aquí falta actualizar el Apps Script a la <b>v3</b> (archivo «E-114 - Codigo.gs v3» preparado en Drive; se pega y se publica como versión nueva del MISMO despliegue, igual que la v2). Mientras tanto se pueden leer.</p>` : '';
  el.innerHTML = cab + `<p class="mut">${abiertas.length} sin revisar · ${cerradas.length} ya revisadas</p>` + abiertas.concat(cerradas).map(x => tarjetaBz(x)).join('');
  for (const x of BUZ) miniBz(x);
}
function tarjetaBz(x) {
  let o = {}; try { o = JSON.parse(x.json); } catch (e) {}
  const i = BUZ.indexOf(x), [tit, cuerpo] = humano(o, x), ed = aEdicion(o, x.fecha), v3 = BUZ_V >= 3, abierta = !x.estado;
  const acc = !abierta ? '' : ed ? `<div class="acc"><button class="btn ok" type="button" data-a="bzAprobar" data-i="${i}"${v3 ? '' : ' disabled'}>✅ Aprobar</button><button class="btn mal" type="button" data-a="bzRechazar" data-i="${i}"${v3 ? '' : ' disabled'}>❌ Rechazar</button>
      <button class="btn gris" type="button" data-a="bzEditar" data-i="${i}"${v3 ? '' : ' disabled'}>✏️ Editar antes de aprobar</button></div>`
    : `<div class="acc"><button class="btn ok" type="button" data-a="bzHecha" data-i="${i}"${v3 ? '' : ' disabled'}>✅ Atendida</button><button class="btn gris" type="button" data-a="bzArchivar" data-i="${i}"${v3 ? '' : ' disabled'}>🗄 Archivar</button></div>`;
  const tieneMapa = (o.tipo === 'parking' || o.tipo === 'pernocta') && o.la != null;
  return `<div class="tar ed bz" id="bz${i}"${abierta ? '' : ' style="opacity:.7;border-left-color:#455a64"'}><div class="cab"><b>${tit}</b><span class="mut">${esc(x.fecha)}${o.app ? ' · web ' + esc(o.app) : ''}${x.estado ? ' · ' + esc(BZ_EST[x.estado] || x.estado) + (x.id_edicion ? ' (' + esc(x.id_edicion) + ')' : '') : ''}</span></div>
    ${cuerpo}${tieneMapa ? `<div class="mini" id="bm${i}"></div><p class="mut">🟠 propuesto${o.tipo === 'parking' ? ' · ⚪ parking que había' : ''}</p>` : ''}${acc}<div id="bx${i}"></div>
    <details><summary class="mut">Datos técnicos</summary><pre>${esc(x.json)}</pre></details></div>`;
}
function miniBz(x) {
  const i = BUZ.indexOf(x), el = $('bm' + i); if (!el || typeof L === 'undefined') return;
  let o = {}; try { o = JSON.parse(x.json); } catch (e) { return; }
  const m = L.map(el, {zoomControl: true, attributionControl: false}); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, referrerPolicy: 'strict-origin'}).addTo(m);
  const pts = [[+o.la, +o.lo]]; L.circleMarker(pts[0], {radius: 8, color: '#e65100', fillOpacity: 0.8}).addTo(m);
  if (o.antes && o.antes.la != null) { const p = [+o.antes.la, +o.antes.lo]; L.circleMarker(p, {radius: 7, color: '#fff', fillOpacity: 0.3}).addTo(m); pts.push(p); }
  if (pts.length > 1) m.fitBounds(pts, {padding: [25, 25], maxZoom: 16}); else m.setView(pts[0], 15);
}
async function bzPasar(i, aprobar, b) {
  const x = BUZ[i]; let o = {}; try { o = JSON.parse(x.json); } catch (e) {}
  const prop = aEdicion(o, x.fecha); if (!prop) return;
  b.disabled = true;
  try {
    const j = await api('buzon_pasar', {clave: x.clave, fila: x.fila, prop, aprobar: !!aprobar});
    if (!j.ok) { alert('No se pudo: ' + (j.error === 'accion' ? 'el Apps Script aún no es la v3' : j.error === 'ya_pasada' ? 'ya estaba pasada a Ediciones (' + j.id + ')' : j.error) + (j.malos ? ' (' + j.malos.join(', ') + ')' : '')); b.disabled = false; return; }
    x.estado = j.estado === 'aprobada' ? 'aprobada' : 'pasada'; x.id_edicion = j.id; delete CARGA.edi; delete CARGA.his; contarPend();
    if (aprobar) $('bz' + i).innerHTML = `<p><b>✅ Aprobada: ya se ve en el mapa para todos (en 5 min como mucho).</b> ${esc(x.fecha)} · ${esc(j.id)}</p>`;
    else abreTab('edi');   // «Editar antes de aprobar»: queda pendiente en Ediciones, con el formulario y los puntos arrastrables de siempre
  } catch (e) { alert(e.message || 'Sin conexión con el servidor.'); b.disabled = false; }
}
async function bzEstado(i, estado, b) {
  const x = BUZ[i]; let nota = '';
  if (estado === 'rechazada') { nota = prompt('Motivo del rechazo (opcional, solo para ti):', ''); if (nota === null) return; }
  b.disabled = true;
  const j = await api('buzon_estado', {clave: x.clave, fila: x.fila, estado, nota}).catch(e => ({ok: false, error: e.message}));
  if (!j.ok) { alert('No se pudo: ' + (j.error === 'accion' ? 'el Apps Script aún no es la v3' : j.error)); b.disabled = false; return; }
  x.estado = estado; $('bz' + i).innerHTML = `<p><b>${esc(BZ_EST[estado])}</b> · ${esc(x.fecha)}</p>`;
}

// ---------- v2.27: avisos de fallo (Codigo.gs v2) ----------
let FALLOS = [];
const FA_EST = {nuevo: '🆕 nuevo', visto: '👀 visto', resuelto: '✅ resuelto', descartado: '🗑 descartado'};
async function fallos() {
  const j = await api('fallos');
  if (!j.ok) { $('fallos').innerHTML = j.error === 'accion' ? '<p class="err">El servidor aún no sabe recibir avisos de fallo: pega Codigo.gs v2 en el Apps Script y publica una versión nueva del MISMO despliegue (la URL no cambia).</p>' : `<p class="err">${esc(j.error || 'error')}</p>`; return; }
  FALLOS = j.fallos || [];
  $('fallos').innerHTML = FALLOS.length ? FALLOS.map((f, i) => { let ab = {}, er = []; try { ab = JSON.parse(f.abierto_json || '{}'); } catch (e) {} try { er = JSON.parse(f.errores_json || '[]'); } catch (e) {}
    return `<div class="tar"><div class="cab"><b>🐞 ${esc(f.fecha)} · ${esc(f.version)}</b> <span class="mut">${esc(FA_EST[f.estado] || f.estado)}</span></div><p>${esc(f.texto)}</p>
      ${f.correo ? `<p>✉ <a href="mailto:${esc(f.correo)}">${esc(f.correo)}</a> (quiere respuesta)</p>` : ''}
      <p class="mut">${esc(f.pantalla)}${ab.punto ? ' · ficha «' + esc(ab.punto) + '»' + (ab.punto_id ? ' (' + esc(ab.punto_id) + ')' : '') : ''}${ab.dialogo ? ' · ' + esc(ab.dialogo) : ''}${ab.mapa ? ' · mapa ' + esc(ab.mapa) : ''}</p>
      ${er.length ? `<details><summary class="mut">${er.length} error(es) interno(s)</summary><pre>${esc(er.map(x => x.t + ' ' + x.m + (x.d ? ' @ ' + x.d : '')).join('\n'))}</pre></details>` : ''}
      <details><summary class="mut">Navegador</summary><pre>${esc(f.navegador)}</pre></details>
      <p>${f.foto_id ? `<button data-a="faFoto" data-i="${i}">🖼 Ver captura</button> ` : ''}${['visto', 'resuelto', 'descartado'].filter(e => e !== f.estado).map(e => `<button data-a="faEst" data-i="${i}" data-e="${e}">${FA_EST[e]}</button>`).join(' ')}</p><div class="fafoto"></div></div>`; }).join('') : '<p class="vacio">Ningún aviso de fallo.</p>';
}
async function faFoto(i, b) { const j = await api('fallo_foto', {id: FALLOS[i].id}); const d = b.closest('.tar').querySelector('.fafoto'); d.innerHTML = j.ok ? `<img src="${j.data}" alt="captura" style="max-width:100%">` : '<p class="err">Sin captura.</p>'; }
async function faEst(i, b) { const j = await api('fallo_estado', {id: FALLOS[i].id, estado: b.dataset.e}); if (j.ok) { FALLOS[i].estado = b.dataset.e; delete CARGA.fal; abreTab('fal'); } else b.insertAdjacentHTML('afterend', `<span class="err">${esc(j.error)}</span>`); }

// ---------- v3.32 (Rafael 2026-12-10 09:13): COMENTARIOS PARA REVISAR (servidor v5.3: com_lista / com_decidir) ----------
let COMENT = [];
async function comentarios() {
  const j = await api('com_lista');
  if (!j.ok) { $('comentarios').innerHTML = j.error === 'accion' ? '<p class="err">El servidor aún no tiene la revisión de comentarios (hace falta la v5.3).</p>' : `<p class="err">${esc(j.error || 'error')}</p>`; return; }
  COMENT = j.comentarios || []; const n = $('nCom'); if (n) { n.textContent = COMENT.length; n.hidden = !COMENT.length; }
  $('comentarios').innerHTML = COMENT.length ? COMENT.map((c, i) => `<div class="tar"><div class="cab"><b>💬 ${esc(c.fecha)}</b> <span class="mut">${esc(c.nombre || c.punto || '')}${c.punto ? ' (' + esc(c.punto) + ')' : ''}${c.nota ? ' · ' + '★'.repeat(Math.max(0, Math.min(5, +c.nota || 0))) : ''}</span></div>
      <p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(c.texto)}</p><p class="mut">Retenido por: ${esc(c.motivo)}${c.denuncias ? ' · ' + esc(c.denuncias) + ' denuncia' + (+c.denuncias === 1 ? '' : 's') : ''}</p>
      <p><button data-a="comAprobar" data-i="${i}">✅ Aprobar (se vuelve a mostrar)</button> <button data-a="comBorrar" data-i="${i}">🗑 Borrar</button></p></div>`).join('') : '<p class="vacio">Ningún comentario para revisar.</p>';
}
async function comDecide(i, decision, b) {
  const c = COMENT[i]; if (!c) return;
  if (decision === 'borrar' && !confirm('¿Borrar este comentario para siempre? (la nota de estrellas se conserva)')) return;
  b.disabled = true; const j = await api('com_decidir', {cid: c.cid, t: c.t, decision});
  if (j.ok) { Object.keys(API_MEM).forEach(k => { if (k.indexOf('com_lista') === 0) delete API_MEM[k]; }); delete CARGA.com; abreTab('com'); }
  else { b.disabled = false; b.insertAdjacentHTML('afterend', ` <span class="err">${esc(j.error === 'sin_conexion' ? 'Sin conexión: inténtalo otra vez.' : j.error)}</span>`); }
}
async function contarCom() { try { const j = await api('com_lista'); const n = $('nCom'); if (j.ok && n) { n.textContent = (j.comentarios || []).length; n.hidden = !(j.comentarios || []).length; } } catch (e) {} }

document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-a]'); if (!b) return; const i = +b.dataset.i;
  ({foto: () => verFoto(i), aprobar: () => decide(i, 'aprobar'), rechazar: () => decide(i, 'rechazar'), editar: () => editaAntes(i), hist: () => verHist(i),
    aprobarEd: () => apruebaEditado(i), deshacer: () => deshaz(b.dataset.id, b), faFoto: () => faFoto(i, b), faEst: () => faEst(i, b), comAprobar: () => comDecide(i, 'aprobar', b), comBorrar: () => comDecide(i, 'borrar', b),
    reintenta: () => { const t = b.dataset.t; delete CARGA[t]; Object.keys(API_MEM).forEach(k => { if (API_TABS[k] && API_TABS[k].has(t)) delete API_MEM[k]; }); STATS = {}; limpiaSec(t); abreTab(t); },
    bzAprobar: () => bzPasar(i, true, b), bzEditar: () => bzPasar(i, false, b), bzRechazar: () => bzEstado(i, 'rechazada', b), bzHecha: () => bzEstado(i, 'hecha', b), bzArchivar: () => bzEstado(i, 'archivada', b)})[b.dataset.a]();
});
// ---------- arranque ----------
function arranca() { $('login').hidden = true; $('app').hidden = false; contarPend(); contarCom(); abreTab('res'); }
if (!SRV) { $('login').hidden = false; $('le').textContent = 'El servidor aún no está configurado.'; }
else if (SES) arranca(); else $('login').hidden = false;
