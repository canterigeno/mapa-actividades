// CanterMaps — PANEL PRIVADO de Rafael (E-114, piloto 1 Claude Code E-119, 2026-12-05; encargos 16:36/16:38/16:39/16:41/16:44/16:59).
// Todo pasa por el servidor Apps Script (la contraseña se comprueba allí; aquí solo se guarda el token de sesión en este navegador).
'use strict';
const SRV_PUBLICO = 'https://script.google.com/macros/s/AKfycbzKEltiFqBZ60kk1MdQVbBKVBOhJsHX_cXuf0GC-DbXZCMBag7_Yn4fQSq-IttKFRyTrQ/exec';   // URL /exec del Apps Script (se pone al publicar, cuando Rafael la dé)
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const SRV = (() => { try { const q = new URLSearchParams(location.search).get('srv'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return q; } catch (e) {} return SRV_PUBLICO; })();
const SES_KEY = 'cm-admin-sesion';
let SES = null; try { SES = JSON.parse(localStorage.getItem(SES_KEY) || 'null'); if (SES && SES.caduca < Date.now()) SES = null; } catch (e) { SES = null; }
let ESQ = null, PEND = [], TODAS = [];

async function api(a, extra) {
  if (!SRV) throw new Error('El servidor aún no está configurado (falta la URL del Apps Script).');
  const r = await fetch(SRV, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(Object.assign({a, token: SES && SES.token}, extra || {}))});
  const j = await r.json();
  if (!j.ok && j.error === 'sesion') { salir(); throw new Error('La sesión ha caducado: vuelve a entrar.'); }
  return j;
}
function salir() { try { if (SES) api('salir').catch(() => {}); } catch (e) {} SES = null; try { localStorage.removeItem(SES_KEY); } catch (e) {} $('app').hidden = true; $('login').hidden = false; }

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
  if (!CARGA[t]) { CARGA[t] = 1; ({res: resumen, pai: paises, mir: miran, int: interaccion, edi: ediciones, his: historial, buz: buzon, fal: fallos})[t]().catch(e => avisa(t, e)); }
  if (t === 'mir' && ZMAP) setTimeout(() => ZMAP.invalidateSize(), 50);
}
function avisa(t, e) { const s = $('t-' + t); s.insertAdjacentHTML('afterbegin', `<p class="err">${esc(e.message || e)}</p>`); }
$('recargar').onclick = () => { for (const k in CARGA) delete CARGA[k]; STATS = {}; const t = document.querySelector('#tabs .on').dataset.t; contarPend(); abreTab(t); };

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
let STATS = {};
async function st(que) { if (!STATS[que]) { const j = await api('stats', {que}); if (!j.ok) throw new Error(j.error === 'sin_token' ? 'Falta el token de GoatCounter (propiedad GOAT_TOKEN del servidor).' : 'GoatCounter: ' + j.error); STATS[que] = j.datos; } return STATS[que]; }
async function hits() { const d = await st('hits'); return (d && d.hits) || []; }
const sumaDias = h => (h.stats || []).reduce((a, s) => a + (s.daily || 0), 0);
async function resumen() {
  const hs = await hits().catch(e => { $('resErr').textContent = e.message; return []; });
  const pags = hs.filter(h => !h.event), porDia = {};
  for (const h of pags) for (const s of h.stats || []) porDia[s.day] = (porDia[s.day] || 0) + (s.daily || 0);
  const dias = Object.keys(porDia).sort().map(d => [d, porDia[d]]), hoy = new Date().toISOString().slice(0, 10);
  const ult = n => dias.slice(-n).reduce((a, d) => a + d[1], 0);
  let ver = '?', puntos = '?';
  try { const sw = await (await fetch('../sw.js', {cache: 'no-store'})).text(); ver = (/const VERSION = '([^']+)'/.exec(sw) || [])[1] || '?'; } catch (e) {}
  try { const n = await (await fetch('../novedades.json', {cache: 'no-store'})).json(); puntos = (n.total || 0).toLocaleString('es-ES'); } catch (e) {}
  const k = [['Hoy', porDia[hoy] || 0], ['7 días', ult(7)], ['30 días', ult(30)], ['Ediciones pendientes', PEND.length], ['Versión publicada', ver], ['Puntos del mapa', puntos]];
  $('kpis').innerHTML = k.map(x => `<div class="kpi"><b>${esc(typeof x[1] === 'number' ? x[1].toLocaleString('es-ES') : x[1])}</b><span>${esc(x[0])}</span></div>`).join('');
  grafDias($('graf'), dias);
}
const evs = (hs, pre) => { const m = {}; for (const h of hs) if (h.event && h.path.indexOf(pre) === 0) { const k = h.path.slice(pre.length); m[k] = (m[k] || 0) + (h.count || sumaDias(h)); } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const lista = d => ((d && d.stats) || []).map(s => [s.name || s.id || '?', s.count || 0]);
async function paises() {
  barras($('paises'), lista(await st('locations').catch(() => null)), 25);
  const hs = await hits(); const idi = {};
  for (const [k, n] of evs(hs, 'idioma-nav/')) idi['navegador ' + k] = n;
  for (const [k, n] of evs(hs, 'idioma/')) idi['elegido ' + k] = n;
  barras($('idiomas'), Object.entries(idi).sort((a, b) => b[1] - a[1]), 20);
  barras($('sistemas'), lista(await st('systems').catch(() => null)), 10);
  barras($('refs'), lista(await st('toprefs').catch(() => null)), 15);
}
let ZMAP = null;
async function miran() {
  const hs = await hits();
  barras($('tipos'), evs(hs, 'tipo/'), 15); barras($('filtros'), evs(hs, 'filtro/'), 20); barras($('busquedas'), evs(hs, 'buscado/'), 25);
  const z = evs(hs, 'zona/'); barras($('zonas'), z.map(([k, n]) => [k.replace('_', '°N ') + '°E', n]), 12);
  ZMAP = L.map('zonasMapa', {attributionControl: true}).setView([40, -3], 3);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 8, attribution: '© OpenStreetMap'}).addTo(ZMAP);
  const m = Math.max(1, ...z.map(x => x[1]));
  for (const [k, n] of z) { const [la, lo] = k.split('_').map(Number); if (isFinite(la) && isFinite(lo)) L.rectangle([[la, lo], [la + 5, lo + 5]], {color: '#e65100', weight: 1, fillOpacity: 0.15 + 0.6 * n / m}).bindTooltip(n + ' vistas').addTo(ZMAP); }
}
async function interaccion() {
  const hs = await hits(), f = [];
  const grupo = (pre, nom) => { for (const [k, n] of evs(hs, pre)) f.push([nom + ' · ' + k, n]); };
  grupo('cafe/', '☕ Café'); grupo('guardar/', '📲 Guardar / instalar'); grupo('propuesta/', '📤 Propuesta'); grupo('fuiste/', '❓ ¿Fuiste?'); grupo('compartir/', '🔗 Compartir');
  barras($('inter'), f.sort((a, b) => b[1] - a[1]), 40);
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
}
function tarjeta(e, i) {
  const c = JSON.parse(e.campos_json || '{}'), a = JSON.parse(e.antes_json || '{}'), defs = camposDe(e.capa);
  const filas = defs.filter(d => d.k in c).map(d => `<tr><th>${esc(d.l)}</th><td class="viejo">${esc(texto(d, a[d.k]))}</td><td class="nuevo">${esc(texto(d, c[d.k]))}</td></tr>`).join('');
  const cap = (ESQ.capas[e.capa] || {}).l || e.capa;
  return `<div class="tar ed" id="ed${i}"><div class="cab"><b>${e.tipo === 'nuevo' ? '➕ NUEVO' : '✏️ Corrección'} · ${esc(cap)} · ${esc(e.nombre_actual || c.nombre || '')}</b><span class="mut">${esc(e.fecha)} · ${esc(e.id)}${e.punto_id ? ' · ' + esc(e.punto_id) : ''}</span></div>
    <table><tr><th>Campo</th><th>Antes</th><th>Propuesto</th></tr>${filas || '<tr><td colspan="3" class="mut">Solo cambia la ubicación o la foto.</td></tr>'}</table>
    ${e.la !== '' || e.pla !== '' ? `<div class="mini" id="mm${i}"></div><p class="mut">🟠 propuesto · ⚪ actual (si se conoce) · 🅿️ parking. Puedes arrastrar los puntos antes de aprobar.</p>` : ''}
    ${e.foto_id ? `<button class="btn gris" type="button" data-a="foto" data-i="${i}">📷 Ver foto</button><div id="ft${i}"></div>` : ''}
    <div class="acc"><button class="btn ok" type="button" data-a="aprobar" data-i="${i}">✅ Aprobar</button><button class="btn mal" type="button" data-a="rechazar" data-i="${i}">❌ Rechazar</button>
    <button class="btn gris" type="button" data-a="editar" data-i="${i}">✏️ Editar antes de aprobar</button>${e.punto_id ? `<button class="btn gris" type="button" data-a="hist" data-i="${i}">🕘 Historial</button>` : ''}</div><div id="ex${i}"></div></div>`;
}
const MM = {};
function minimapa(e, i) {
  const el = $('mm' + i); if (!el) return;
  const m = L.map(el, {zoomControl: true, attributionControl: false}); L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19}).addTo(m);
  const pts = [], o = MM[i] = {map: m};
  const a = JSON.parse(e.antes_json || '{}');
  if (a.la != null && a.lo != null) { L.circleMarker([a.la, a.lo], {radius: 7, color: '#fff', fillOpacity: 0.3}).addTo(m); pts.push([a.la, a.lo]); }
  if (e.la !== '') { o.p = L.marker([e.la, e.lo], {draggable: true}).addTo(m); pts.push([e.la, e.lo]); }
  if (e.pla !== '') { o.pk = L.marker([e.pla, e.plo], {draggable: true, title: 'Parking'}).bindTooltip('🅿️', {permanent: true}).addTo(m); pts.push([e.pla, e.plo]); }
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
  const e = PEND[i], out = {};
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
async function buzon() {
  const j = await api('buzon'); const f = j.filas || [];
  $('buzon').innerHTML = f.length ? f.map(x => { let o = {}; try { o = JSON.parse(x.json); } catch (e) {}
    const t = o.tipo || '?'; return `<div class="tar"><div class="cab"><b>${esc(t === 'buzon' ? '📬 ' + (o.asunto || 'Mensaje') : t === 'parking' ? '🅿️ Parking · ' + (o.nombre_actividad || '') : t === 'validacion' ? '❓ ¿Fuiste? (' + ((o.items || []).length) + ')' : '📍 ' + t + ' · ' + (o.nombre || ''))}</b> <span class="mut">${esc(x.fecha)}</span></div>
      ${o.mensaje ? `<p>${esc(o.mensaje)}</p>` : ''}<details><summary class="mut">Datos</summary><pre>${esc(x.json)}</pre></details></div>`; }).join('') : '<p class="vacio">Buzón vacío.</p>';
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

document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-a]'); if (!b) return; const i = +b.dataset.i;
  ({foto: () => verFoto(i), aprobar: () => decide(i, 'aprobar'), rechazar: () => decide(i, 'rechazar'), editar: () => editaAntes(i), hist: () => verHist(i),
    aprobarEd: () => apruebaEditado(i), deshacer: () => deshaz(b.dataset.id, b), faFoto: () => faFoto(i, b), faEst: () => faEst(i, b)})[b.dataset.a]();
});
// ---------- arranque ----------
function arranca() { $('login').hidden = true; $('app').hidden = false; contarPend(); abreTab('res'); }
if (!SRV) { $('login').hidden = false; $('le').textContent = 'El servidor aún no está configurado.'; }
else if (SES) arranca(); else $('login').hidden = false;
