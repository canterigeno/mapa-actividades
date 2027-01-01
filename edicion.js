// CanterMaps — EDITAR Y AÑADIR CON APROBACIÓN (E-114, piloto 1 Claude Code E-119, 2026-12-05; encargos de Rafael 16:36, 16:44, 16:50, 16:52,
// 16:54, 16:57 y 16:59). Se carga DESPUÉS de app.js y usa sus globales (map, P, X, $, esc, dispositivo, fichaDe, abreFicha, FICHA, estado).
// - «✏️ Editar ficha» en cada ficha y «➕ Añadir» (actividades y pernocta). Formulario con parte común + campos del tipo, TODO lo cerrado en
//   desplegables/botones/casillas (esquema-edicion.json, igual que el servidor). Ubicación: «📍 Estoy aquí» (GPS con precisión) o «✋ Elegir en el
//   mapa», y afinar arrastrando. Aviso de DUPLICADOS al añadir. Foto opcional (se reduce a 1280 px JPEG en el móvil).
// - El cambio se queda YA en este navegador con «Tu cambio — pendiente de revisión» y Deshacer; se envía al servidor (Apps Script); sin cobertura
//   queda «pendiente de enviar» y se manda solo al volver la red. Lo rechazado se quita con un aviso; lo aprobado lo ven todos al abrir el mapa.
// Sin datos personales: solo el número al azar del dispositivo (el mismo de las propuestas E-079).
'use strict';
(() => {
const SRV = 'https://script.google.com/macros/s/AKfycbzKEltiFqBZ60kk1MdQVbBKVBOhJsHX_cXuf0GC-DbXZCMBag7_Yn4fQSq-IttKFRyTrQ/exec';   // URL /exec del Apps Script de Rafael (desplegado 2026-12-05 21:5x). Vacío = el botón no sale.
const SRV_URL = (() => { try { const q = new URLSearchParams(location.search).get('srv'); if (q && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return q; } catch (e) {} return SRV; })();
if (!SRV_URL) return;
const KEY = 'cm-ediciones-v1', CAPA_P = {b: 'barranco', f: 'ferrata', c: 'cueva', p: 'pernocta', r: 'refugio'}, CAPA_X = {a: 'agua', v: 'vaciado', h: 'ducha'};
const DUP_M = {pernocta: 150, agua: 150, vaciado: 150, ducha: 150};
// v2.47: icono explícito (el de Leaflet por defecto pedía vendor/images/marker-icon-2x.png y marker-shadow.png, que no existen: icono roto)
// v2.91 (Rafael 2026-12-08 12:38): chincheta azul como la de antes, algo más grande, con «MUÉVEME» dentro (el punto se puede arrastrar)
const MUEVE_T = {es: 'MUÉVEME', en: 'MOVE ME', fr: 'BOUGE-MOI', de: 'SCHIEB MICH', it: 'SPOSTAMI', pt: 'MOVE-ME', ca: 'MOU-ME', eu: 'MUGI', gl: 'MÓVEME', nl: 'SLEEP MIJ',
  pl: 'PRZESUŃ', cs: 'POSUŇ MĚ', sk: 'POSUŇ MA', sl: 'PREMAKNI', hr: 'POMAKNI', hu: 'MOZGASS', ro: 'MUTĂ-MĂ', bg: 'ПРЕМЕСТИ', el: 'ΜΕΤΑΚΙΝΗΣΕ', sv: 'FLYTTA', da: 'FLYT MIG',
  no: 'FLYTT MEG', fi: 'SIIRRÄ', et: 'LIIGUTA', lv: 'PĀRVIETO', lt: 'PERKELK', uk: 'ПЕРЕМІСТИ', ru: 'ДВИГАЙ', tr: 'TAŞI', ar: 'حرّكني', 'zh-CN': '移动我', ja: '動かして', ko: '옮겨줘'};
const MUEVE = (() => { let l = 'es'; try { l = (typeof idiomaActual === 'function' && idiomaActual()) || 'es'; } catch (e) {} return MUEVE_T[l] || MUEVE_T[String(l).split('-')[0]] || MUEVE_T.en; })();   // v2.92: en el idioma elegido
const MUEVE_FS = Math.max(6, Math.min(10, 34 / (0.74 * [...MUEVE].length)));
const ICO_ED = L.divIcon({className: 'icoMueve', html: `<svg translate="no" class="notranslate" xmlns="http://www.w3.org/2000/svg" width="56" height="74" viewBox="0 0 56 74"><path d="M28 72 C22 58 3 44 3 27 A25 25 0 0 1 53 27 C53 44 34 58 28 72 Z" fill="#2a81cb" stroke="#1a5c94" stroke-width="2.5"/><circle cx="28" cy="27" r="21" fill="#fff"/><text x="28" y="${27 + MUEVE_FS * .36}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${MUEVE_FS.toFixed(1)}" font-weight="700" fill="#1a5c94">${MUEVE}</text></svg>`, iconSize: [56, 74], iconAnchor: [28, 72], popupAnchor: [0, -66], tooltipAnchor: [24, -50]});
const NOM_OPC = new Set(['pernocta', 'agua', 'vaciado', 'ducha']);   // v2.47 (Rafael 15:05): nombre opcional al añadir   // el resto (actividades) 300 m
let ESQ = null, MIAS = [], APROB = [], ED = null;
try { MIAS = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { MIAS = []; }
const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(MIAS.slice(-200))); } catch (e) {} };
const ev = (r, t) => { try { window.GC && window.GC.activo && window.GC.evento && window.GC.evento(r, t); } catch (e) {} };
async function esquema() { if (!ESQ) ESQ = await (await fetch('esquema-edicion.json', {cache: 'no-cache'})).json(); return ESQ; }
const camposDe = capa => ESQ.comun.concat((ESQ.capas[capa] || {c: []}).c);
async function post(o) { const r = await (window.CM_FETCH || fetch)(SRV_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(o)}); return r.json(); }   // v3.29: con reintentos (fallo.js)
const dist = (a, b, c, d) => map.distance([a, b], [c, d]);

// ---------- valores actuales de un punto (para rellenar el formulario) ----------
function actuales(capa, p, x) {
  const o = {};
  if (p) { o.nombre = p.n || '';
    if (p.t === 'f' && /^K[1-6]$/.test(p.K || '')) o.grado = p.K;
    if (p.t === 'b') { if (p.V != null) o.v = 'v' + p.V; if (p.A != null) o.a = 'a' + p.A; if (/^(I|II|III|IV|V|VI)$/.test(p.C || '')) o.compromiso = p.C; if (p.ta) o.aproximacion_min = p.ta; if (p.td) o.descenso_min = p.td; if (p.tr) o.retorno_min = p.tr; if (p.rm != null) o.rapel_max_m = p.rm; if (p._coches) o.coches = p._coches; }
    if (p.tap) o.tipo_aprox = p.tap;   // v4.16
    if (p.t === 'f' || p.t === 'c' || p.t === 'r') { if (p.ta) o.aproximacion_min = p.ta; if (p.td) o.duracion_min = p.td; if (p.tr) o.retorno_min = p.tr; }   // v4.15 (Rafael 22:08): tiempos de aproximación / actividad / retorno
    if (p.t === 'p') { const tp = {ac: 'area_ac', cam: 'camping', nat: 'naturaleza'}[p.pt]; if (tp) o.tipo_sitio = tp; if (p.pg === 'g') o.pago = 'gratis'; if (p.pg === 'p') o.pago = 'pago'; }
  } else if (x) { o.nombre = x.n || ''; if (x._campos) Object.assign(o, x._campos); }   // v2.51: sitio nuevo aprobado: lo último que se sabe
  const a = APROB.filter(c => c.punto_id === idDe(p, x)).pop(); if (a) Object.assign(o, a.campos);   // lo ya aprobado manda
  return o;
}
const idDe = (p, x) => p ? p.id : x ? (x._nid || 'x:' + (x.osm || x.gi)) : '';
const nidDe = c => 'n:' + (c.id || (+c.la).toFixed(5) + ',' + (+c.lo).toFixed(5));   // v2.51: id de un sitio nuevo ya aprobado

// ---------- formulario ----------
function html(capa, v, titulo, conUbic) {
  const campo = d => {
    const val = v[d.k], id = 'ed_' + d.k;
    if (d.t === 'uno' && d.v.length <= 3) return `<div class="edc"><span>${esc(d.l)}</span><div class="edb" data-k="${d.k}">${d.v.map(o => `<button type="button" data-v="${esc(o[0])}" class="${o[0] === val ? 'on' : ''}">${esc(o[1])}</button>`).join('')}</div></div>`;
    if (d.t === 'uno') return `<label class="edc">${esc(d.l)}<select id="${id}"><option value="">—</option>${d.v.map(o => `<option value="${esc(o[0])}"${o[0] === val ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
    if (d.t === 'varios') return `<div class="edc"><span>${esc(d.l)}</span><div class="edv" id="${id}">${d.v.map(o => `<label><input type="checkbox" value="${esc(o[0])}"${(val || []).indexOf(o[0]) >= 0 ? ' checked' : ''}> ${esc(o[1])}</label>`).join('')}</div></div>`;
    if (d.t === 'num') return `<label class="edc">${esc(d.l)}${d.u ? ' (' + esc(d.u) + ')' : ''}<input id="${id}" type="number" inputmode="decimal" min="${d.min}" max="${d.max}" step="any" value="${val == null ? '' : esc(val)}"></label>`;
    if (d.t === 'fecha') return `<label class="edc">${esc(d.l)}<input id="${id}" type="date" max="${new Date().toISOString().slice(0, 10)}" value="${esc(val || '')}"></label>`;
    if (d.largo) return `<label class="edc">${esc(d.l)}<textarea id="${id}" maxlength="${d.max}" rows="3">${esc(val || '')}</textarea></label>`;
    return `<label class="edc">${esc(d.l)}<input id="${id}" type="${d.t === 'url' ? 'url' : 'text'}" maxlength="${d.max || 300}" value="${esc(val || '')}"></label>`;
  };
  const pts = conUbic && ESQ.puntos && ESQ.puntos[capa] ? `<div class="edc" id="edPts"><span>Puntos en el mapa (opcionales)</span><small class="actu">Toca un botón y después el mapa pequeño (o sobre tu track GPX). Puedes arrastrar cada punto.</small>${ESQ.puntos[capa].map(q => `<div class="edpt" data-pt="${q[0]}"><button type="button" data-pta="pon">${q[2]} ${esc(q[1])}</button><small class="ptv"></small><button type="button" data-pta="quita" hidden aria-label="Quitar este punto">✖</button></div>`).join('')}<small id="edPtH" class="actu" hidden></small></div>` : '';
  return `<div class="edf"><h3>${esc(titulo)}</h3>${conUbic ? '<div class="edmapbtn"><button type="button" id="edVerMapa">🗺️ Ver el mapa grande (pliega el formulario)</button></div>' : ''}${conUbic ? `<div class="edc"><span>Ubicación</span><div class="edb edu"><button type="button" id="edAqui">📍 Estoy aquí</button><button type="button" id="edMapa">✋ Elegir en el mapa</button></div><small id="edUbi" class="actu"></small><div id="edMini" hidden></div></div>` : ''}
    ${camposDe(capa).map(campo).join('')}${pts}
    <div class="edc"><span>Foto (opcional)</span><div class="edb"><button type="button" id="edCam">📷 Hacer foto</button></div><input id="ed_cam" type="file" accept="image/*" capture="environment" hidden><small id="edCamT" class="actu"></small><label class="actu">o elige una de la galería: <input id="ed_foto" type="file" accept="image/*"></label></div>
    <input id="ed_web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-5000px">
    <p class="actu">Lo verás ya en tu móvil como «pendiente de revisión». Lo revisa una persona antes de que lo vean los demás. No se guarda ningún dato tuyo.</p>
    <div class="edacc"><button type="button" id="edOk" class="edok">Revisar y enviar</button><button type="button" id="edNo">Cancelar</button></div><p id="edErr" class="ederr"></p></div>`;
}
function lee(capa) {
  const out = {}, malos = [];
  for (const d of camposDe(capa)) {
    if (d.t === 'uno' && d.v.length <= 3) { const b = document.querySelector(`.edb[data-k="${d.k}"] .on`); if (b) out[d.k] = b.dataset.v; continue; }
    const el = $('ed_' + d.k); if (!el) continue;
    if (d.t === 'varios') { const v = [...el.querySelectorAll('input:checked')].map(i => i.value); if (v.length) out[d.k] = v; continue; }
    const v = el.value.trim(); if (v === '') continue;
    if (d.t === 'num') { const n = Number(v); if (!isFinite(n) || n < d.min || n > d.max) malos.push(d.l); else out[d.k] = n; }
    else if (d.t === 'url' && (!/^https:\/\/\S+$/.test(v) || (d.dominio && !new RegExp('(^|\\.)' + d.dominio.replace('.', '\\.') + '$').test((v.split('/')[2] || '').toLowerCase())))) malos.push(d.l);
    else out[d.k] = v;
  }
  if (typeof ED !== 'undefined' && ED && ESQ && ESQ.puntos) for (const q of (ESQ.puntos[capa] || [])) { const v = PT[q[0]]; if (v) { out[q[0] + '_la'] = v.la; out[q[0] + '_lo'] = v.lo; } }   // v4.16
  return {out, malos};
}
async function foto() {
  const f = ($('ed_cam') && $('ed_cam').files[0]) || ($('ed_foto') && $('ed_foto').files[0]); if (!f) return null;   // v2.47: cámara o galería
  const img = await createImageBitmap(f), m = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * m); c.height = Math.round(img.height * m);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.8);
}

// ---------- abrir el editor ----------
let UB = null, UBMK = null, GPS_W = null, GPS_T = null;
let PT = {}, PTMK = {}, PTSEL = null;   // v4.16: puntos opcionales {ps, pi, ini, fin}: {la, lo}
function ponUbic(la, lo, prec, desdeMini) {
  UB = {la: Math.round(la * 1e6) / 1e6, lo: Math.round(lo * 1e6) / 1e6};
  if (!UBMK) { UBMK = L.marker([la, lo], {draggable: true, zIndexOffset: 2000, icon: ICO_ED}).addTo(map); UBMK.on('dragstart', () => { window.ED_MOVIDO = Date.now(); }); UBMK.on('dragend', () => { const ll = UBMK.getLatLng(); UB = {la: +ll.lat.toFixed(6), lo: +ll.lng.toFixed(6)}; pinta(); }); }
  else UBMK.setLatLng([la, lo]);
  const pinta = () => { const t = $('edUbi'); if (t) t.textContent = `${UB.la.toFixed(5)}, ${UB.lo.toFixed(5)}` + (prec ? ` · precisión ±${Math.round(prec)} m` + (prec > 50 ? ' ⚠️ mala: afina arrastrando el punto' : '') : '') + ' · puedes arrastrar el punto'; };
  pinta(); if (!desdeMini) miniUbic(prec); else if (EDMINI && EDMINI._circ) { EDMINI.removeLayer(EDMINI._circ); EDMINI._circ = null; }
}
// v2.93 (Rafael 2026-12-08 12:45): en el mapa pequeño del formulario se ven los sitios que YA hay en el mapa (los del mismo tipo en naranja y
// con nombre; los demás en gris), para que nadie proponga uno que ya está. Tocar uno dice qué es (no mueve tu chincheta).
function miniYa() { if (!EDMINI || !EDMINI._ya || !ED) return; const g = EDMINI._ya; g.clearLayers(); const b = EDMINI.getBounds().pad(.2), capa = ED.capa;
  const tP = Object.keys(CAPA_P).find(k => CAPA_P[k] === capa), tX = Object.keys(CAPA_X).find(k => CAPA_X[k] === capa); let n = 0;
  // v2.94 (Rafael 12:45): con los MISMOS iconos que el mapa grande (no puntos de colores)
  const pon = (la, lo, nom, mismo, ico) => { if (la == null || !b.contains([la, lo]) || n > 300) return; n++;
    const m = ico ? L.marker([la, lo], {icon: ico, bubblingMouseEvents: false, keyboard: false, zIndexOffset: mismo ? 500 : 0})
      : L.circleMarker([la, lo], {radius: mismo ? 9 : 6, color: '#fff', weight: 2, fillColor: mismo ? '#e65100' : '#757575', fillOpacity: .95, bubblingMouseEvents: false});
    m.bindTooltip(esc(nom || 'sin nombre'), {permanent: mismo && EDMINI.getZoom() >= 15, direction: 'right', offset: ico ? [12, 0] : [8, 0], className: 'ttYa'}).addTo(g); };
  const icoDe = (mk) => { try { return mk && mk.options && mk.options.icon; } catch (er) { return null; } };
  P.forEach((p, i) => pon(p.la, p.lo, p.n, p.t === tP, icoDe(typeof MK !== 'undefined' && MK[i])));
  for (const x of X) { let ic = null; try { ic = x.k === 'h' ? icoDu(x) : icoX(x.k); } catch (er) {} pon(x.la, x.lo, x.n, x.k === tX, ic); }
  for (const mk of window.NUEVOS_MK || []) { if (!mk._x) continue; const q = mk.getLatLng(); pon(q.lat, q.lng, mk._x.n || (mk._mio ? 'Tu propuesta' : 'Propuesta'), mk._capa === capa, icoDe(mk)); } }
// v2.48h (Rafael 22:57): el punto se ve y se arrastra en un MAPA PEQUEÑO dentro del formulario (el grande queda tapado detrás).
let EDMINI = null, EDMK = null;
function miniUbic(prec) { const d = $('edMini'); if (!d || !UB) return; d.hidden = false;
  if (!EDMINI) { EDMINI = L.map(d, {attributionControl: false, zoomControl: true}).setView([UB.la, UB.lo], 17);
    let MF = capaBase(19).addTo(EDMINI); satBtn(EDMINI, () => { EDMINI.removeLayer(MF); MF = capaBase(19).addTo(EDMINI); });   // v3.07
    EDMK = L.marker([UB.la, UB.lo], {draggable: true, icon: ICO_ED}).addTo(EDMINI);
    EDMK.on('dragstart', () => { window.ED_MOVIDO = Date.now(); }); EDMK.on('dragend', () => { const ll = EDMK.getLatLng(); ponUbic(ll.lat, ll.lng, null, true); });
    EDMINI.on('click', ev => { if (ptColoca(ev.latlng.lat, ev.latlng.lng)) return; EDMK.setLatLng(ev.latlng); ponUbic(ev.latlng.lat, ev.latlng.lng, null, true); });
    EDMINI._ya = L.layerGroup().addTo(EDMINI); EDMINI.on('moveend', miniYa); setTimeout(miniYa, 120); miniGpx(); ptRepinta();
    setTimeout(() => { try { EDMINI.invalidateSize(); EDMINI.setView([UB.la, UB.lo], 17); } catch (e) {} }, 80); }
  else { EDMK.setLatLng([UB.la, UB.lo]); EDMINI.panTo([UB.la, UB.lo]); }
  if (EDMINI._circ) { EDMINI.removeLayer(EDMINI._circ); EDMINI._circ = null; }
  if (prec) EDMINI._circ = L.circle([UB.la, UB.lo], {radius: prec, color: '#1e88e5', weight: 1, fillOpacity: .12, interactive: false}).addTo(EDMINI); }
function quitaMini() { if (EDMINI) { try { EDMINI.remove(); } catch (e) {} EDMINI = null; EDMK = null; } }
function quitaUbic() { if (UBMK) { map.removeLayer(UBMK); UBMK = null; } UB = null; quitaMini(); PT = {}; PTMK = {}; PTSEL = null; }
// ---------- v4.16 (Rafael 22:18/22:28): PUNTOS OPCIONALES al proponer/editar (parking superior o único, parking inferior, inicio, final) ----------
const PT_COL = {ps: '#1565c0', pi: '#6a1b9a', ini: '#2e7d32', fin: '#c62828'}, PT_L = {ps: 'P↑', pi: 'P↓', ini: 'I', fin: 'F'};
const ptIco = k => L.divIcon({className: 'icoPt', html: `<div style="background:${PT_COL[k]};color:#fff;border:2px solid #fff;border-radius:50%;width:30px;height:30px;line-height:26px;text-align:center;font-weight:700;font-size:12px;box-shadow:0 1px 4px #0009">${PT_L[k]}</div>`, iconSize: [30, 30], iconAnchor: [15, 15]});
const r6 = x => Math.round(x * 1e6) / 1e6;
const ptNom = k => { const q = ED && ESQ.puntos && (ESQ.puntos[ED.capa] || []).find(z => z[0] === k); return q ? q[1] : k; };
function ptTexto(k) { const el = document.querySelector(`.edpt[data-pt="${k}"]`); if (!el) return; const v = PT[k];
  el.querySelector('.ptv').textContent = v ? ` ✔ ${v.la.toFixed(5)}, ${v.lo.toFixed(5)}` : ''; el.querySelector('[data-pta="quita"]').hidden = !v; el.classList.toggle('on', !!v);
  el.querySelector('[data-pta="pon"]').classList.toggle('sel', PTSEL === k); }
function ptAviso(t) { const h = $('edPtH'); if (h) { h.hidden = !t; h.textContent = t || ''; } }
function bProg() { if (BT) clearTimeout(BT); BT = setTimeout(bGuarda, 400); }
function ptPon(k, la, lo) { PT[k] = {la: r6(la), lo: r6(lo)};
  if (EDMINI) { if (!PTMK[k]) { const m = L.marker([la, lo], {draggable: true, icon: ptIco(k), zIndexOffset: 1500, title: ptNom(k)}).addTo(EDMINI); m.bindTooltip(esc(ptNom(k)), {direction: 'top', offset: [0, -12]});
      m.on('dragstart', () => { window.ED_MOVIDO = Date.now(); }); m.on('dragend', () => { const ll = m.getLatLng(); PT[k] = {la: r6(ll.lat), lo: r6(ll.lng)}; ptTexto(k); bProg(); }); PTMK[k] = m; }
    else PTMK[k].setLatLng([la, lo]); }
  ptTexto(k); bProg(); }
function ptQuita(k) { delete PT[k]; if (PTMK[k]) { try { PTMK[k].remove(); } catch (e) {} delete PTMK[k]; } if (PTSEL === k) { PTSEL = null; ptAviso(''); } ptTexto(k); bProg(); }
function ptRepinta() { if (!EDMINI) return; for (const k in PT) { const v = PT[k]; if (!PTMK[k]) ptPon(k, v.la, v.lo); } }
function ptElige(k) { if (!UB) { ptAviso('Primero pon la ubicación aproximada del sitio («📍 Estoy aquí» o «✋ Elegir en el mapa»); luego colocas este punto.'); return; }
  PTSEL = k; for (const q of ((ESQ.puntos || {})[ED.capa] || [])) ptTexto(q[0]); ptAviso('👆 Toca el mapa pequeño (o sobre tu track GPX) para colocar: ' + ptNom(k) + '. También vale el mapa grande (botón «Ver el mapa grande»).');
  try { $('edMini').scrollIntoView({block: 'nearest', behavior: 'smooth'}); } catch (e) {} }
function ptColoca(la, lo) { const k = PTSEL; if (!k) return false; PTSEL = null; ptPon(k, la, lo); ptAviso('✔ ' + ptNom(k) + ' colocado. Arrástralo si no está exacto.'); for (const q of ((ESQ.puntos || {})[ED.capa] || [])) ptTexto(q[0]); return true; }
// el track GPX que la persona ha subido (mis-gpx.js) se ve también en el mapa pequeño del formulario y se puede tocar para colocar puntos
function miniGpx() { if (!EDMINI || !window.cmGpxLineas) return; try { const g = L.layerGroup().addTo(EDMINI); let n = 0;
  window.cmGpxLineas().forEach(t => t.lin.forEach(a => { n++; L.polyline(a, {color: '#fff', weight: 8, opacity: .85, interactive: false}).addTo(g); L.polyline(a, {color: t.col, weight: 5, opacity: .95}).addTo(g); }));
  EDMINI._gpx = g; if (n && ED && ED.nuevo && !ED._gpxAviso) { ED._gpxAviso = 1; const u = $('edUbi'); if (u && !u.textContent) u.textContent = '🥾 Tu track GPX se ve en el mapa pequeño: tócalo para colocar los puntos.'; } } catch (e) {} }
const ptCss = document.createElement('style'); ptCss.textContent = '.edpt{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:6px 0}.edpt button{min-height:38px}.edpt.on>button[data-pta="pon"]{border-color:#2e7d32}.edpt button.sel{outline:3px solid #fb8c00}.edmapbtn{margin:0 0 8px}#edVuelve{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:1460;padding:12px 18px;font-size:16px;font-weight:700;border-radius:24px;background:#1e88e5;color:#fff;border:2px solid #fff;box-shadow:0 2px 8px #0008}#edVuelve[hidden]{display:none}.edfecha{color:#555}'; document.head.appendChild(ptCss);

// ---------- v4.15 (Rafael 22:03): BORRADOR — lo escrito se guarda en el dispositivo mientras se escribe y se recupera al volver ----------
const KEYB = 'cm-borradores-v1', CAD_B = 14 * 864e5;
const bLee = () => { try { const o = JSON.parse(localStorage.getItem(KEYB) || '{}') || {}, ya = Date.now(); for (const k in o) if (!o[k] || ya - o[k].t > CAD_B) delete o[k]; return o; } catch (e) { return {}; } };
const bEsc = o => { try { localStorage.setItem(KEYB, JSON.stringify(o)); } catch (e) {} };
const bClave = () => ED ? ED.capa + '|' + (ED.nuevo ? 'nuevo' : idDe(ED.p, ED.x)) : '';
let BT = null;
function bGuarda() { if (!ED || !$('edC') || !$('ed_web')) return; clearTimeout(BT); BT = null;
  const {out} = lee(ED.capa), k = bClave(), o = bLee();
  if (!Object.keys(out).length && !(UB && ED.nuevo)) { delete o[k]; bEsc(o); return; }
  o[k] = {t: Date.now(), campos: out, ub: UB && (ED.nuevo || !ED.orig || dist(UB.la, UB.lo, ED.orig.la, ED.orig.lo) > 3) ? {la: UB.la, lo: UB.lo} : null}; bEsc(o); }
function bBorra() { const k = bClave(), o = bLee(); if (k in o) { delete o[k]; bEsc(o); } }
function bAplica(b) { const capa = ED.capa;
  for (const d of camposDe(capa)) { const v = b.campos[d.k]; if (v == null) continue;
    if (d.t === 'uno' && d.v.length <= 3) { const g = document.querySelector(`.edb[data-k="${d.k}"]`); if (g) g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.v === v)); continue; }
    const el = $('ed_' + d.k); if (!el) continue;
    if (d.t === 'varios') { el.querySelectorAll('input').forEach(i => { i.checked = v.indexOf(i.value) >= 0; }); continue; }
    el.value = v; }
  if (b.ub && !UB) ponUbic(b.ub.la, b.ub.lo); else if (b.ub && UB && ED.nuevo) ponUbic(b.ub.la, b.ub.lo);
  for (const q of ((ESQ.puntos || {})[capa] || [])) { const la = b.campos[q[0] + '_la'], lo = b.campos[q[0] + '_lo']; if (la != null && lo != null && UB) ptPon(q[0], la, lo); } }   // v4.16: puntos del borrador
function bIniciar() { const b = bLee()[bClave()]; const c = $('edC');
  if (b) { bAplica(b); const f = c.querySelector('.edf'), a = document.createElement('div'); a.className = 'actu'; a.id = 'edBorr';
    a.innerHTML = '📝 Recuperado lo que estabas escribiendo (' + esc(new Date(b.t).toLocaleString()) + '). La foto no se guarda. <button type="button" id="edBorrNo">Descartar borrador</button>';
    f.insertBefore(a, f.children[1] || null);
    $('edBorrNo').onclick = () => { bBorra(); const t = ED.capa, p = ED.p, x = ED.x, n = ED.nuevo; cierra(); abre(t, p, x, n); }; }
  const prog = bProg;
  ['input', 'change', 'click'].forEach(e => c.addEventListener(e, ev2 => { if (ev2.target && ev2.target.id === 'edBorrNo') return; prog(); }));
  if (!window._bGancho) { window._bGancho = 1;
    document.addEventListener('visibilitychange', () => { if (document.hidden) bGuarda(); });
    window.addEventListener('pagehide', bGuarda); } }

async function abre(capa, p, x, nuevo) {
  await esquema(); PT = {}; PTMK = {}; PTSEL = null; ED = {capa, p, x, nuevo, t0: Date.now()};
  const v = nuevo ? {} : actuales(capa, p, x), tit = (nuevo ? '➕ Añadir: ' : '✏️ Editar: ') + ESQ.capas[capa].l;
  $('edD').hidden = false; $('edC').innerHTML = html(capa, v, tit, true); ED.antes = v;
  if (!nuevo) { const la = p ? p.la : x.la, lo = p ? p.lo : x.lo; ponUbic(la, lo); ED.orig = {la, lo}; }
  $('edC').querySelectorAll('.edb:not(.edu)').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const on = b.classList.contains('on'); g.querySelectorAll('button').forEach(x => x.classList.remove('on')); if (!on) b.classList.add('on'); }));
  // v2.47 (Rafael 15:08): la primera lectura del GPS suele salir desviada: se escuchan varias durante hasta 12 s y se queda la más precisa
  $('edAqui').onclick = () => { if (!navigator.geolocation) return ($('edUbi').textContent = 'Este navegador no da la posición.');
    if (GPS_W != null) { navigator.geolocation.clearWatch(GPS_W); GPS_W = null; }
    $('edUbi').textContent = 'Buscando tu posición (afinando unos segundos)…'; let mejor = null, n = 0; const t0 = Date.now();
    const fin = () => { if (GPS_W != null) { navigator.geolocation.clearWatch(GPS_W); GPS_W = null; } clearTimeout(GPS_T);
      if (mejor && !puesto && $('edUbi')) { puesto = true; ponUbic(mejor.latitude, mejor.longitude, mejor.accuracy); map.setView([UB.la, UB.lo], Math.max(map.getZoom(), 16)); }
      const t = $('edUbi'); if (t) t.textContent = mejor ? '✔ Posición fijada (± ' + Math.round(mejor.accuracy) + ' m). Si no es exacta, arrastra el punto.' : 'No se pudo saber tu posición: usa «Elegir en el mapa».'; };
    // v2.89 (Rafael 2026-12-08 12:35): no se pone el punto con la primera lectura (salía en otro sitio): se espera a una con ≤ 100 m
    // de error o a 6 s; mientras, el texto dice que sigue afinando y con cuánto error va.
    let puesto = false; const tic = setInterval(() => { const t = $('edUbi'); if (!t || GPS_W == null) return clearInterval(tic); t.textContent = '📡 Afinando tu posición: quedan ' + Math.max(0, 20 - Math.round((Date.now() - t0) / 1000)) + ' s' + (mejor ? ' · ± ' + Math.round(mejor.accuracy) + ' m' : '') + (puesto ? ' (puedes mover el punto)' : ''); }, 1000);   // v2.89 (Rafael 12:35): cuenta atrás de 20 s
    GPS_W = navigator.geolocation.watchPosition(g => { n++; const c = g.coords; if (mejor && c.accuracy >= mejor.accuracy) return; mejor = c;
        if (!$('edUbi')) return fin(); if ((window.ED_MOVIDO || 0) > t0) return fin();   // la persona ya movió el punto: se respeta
        if (!puesto && c.accuracy > 100 && Date.now() - t0 < 6000) return;
        puesto = true; ponUbic(c.latitude, c.longitude, c.accuracy); map.setView([UB.la, UB.lo], Math.max(map.getZoom(), 16));
        if (c.accuracy <= 8) fin(); },
      () => {}, {enableHighAccuracy: true, timeout: 20000, maximumAge: 0});
    GPS_T = setTimeout(fin, 20000); };
  $('edCam').onclick = () => $('ed_cam').click();
  $('ed_cam').onchange = () => { const f = $('ed_cam').files[0]; $('edCamT').textContent = f ? '✔ Foto hecha (' + Math.round(f.size / 1024) + ' KB)' : ''; if (f && $('ed_foto')) $('ed_foto').value = ''; };
  if (nuevo && NOM_OPC.has(capa) && $('ed_nombre')) { const l = $('ed_nombre').closest('label'); if (l && l.firstChild) l.firstChild.textContent = 'Nombre (opcional)';
    $('ed_nombre').placeholder = 'Si lo dejas vacío: «' + ESQ.capas[capa].l + '»'; }
  $('edMapa').onclick = () => { $('edD').hidden = true; estado('Toca en el mapa dónde está (luego puedes arrastrar el punto).');
    map.once('click', e => { ponUbic(e.latlng.lat, e.latlng.lng); $('edD').hidden = false; estado(''); }); };
  $('edNo').onclick = () => { bBorra(); cierra(); }; $('edOk').onclick = enviar;
  const pts = $('edPts'); if (pts) pts.addEventListener('click', e => { const b = e.target.closest('button[data-pta]'); if (!b) return; const k = b.closest('.edpt').dataset.pt; if (b.dataset.pta === 'pon') ptElige(k); else ptQuita(k); });
  if ($('edVerMapa')) $('edVerMapa').onclick = () => { $('edD').hidden = true; let v = $('edVuelve'); if (!v) { v = document.createElement('button'); v.id = 'edVuelve'; v.type = 'button'; document.body.appendChild(v); }
    v.textContent = PTSEL ? '📝 Cancelar y volver al formulario' : '📝 Volver al formulario'; v.hidden = false; v.onclick = () => { v.hidden = true; $('edD').hidden = false; };
    estado(PTSEL ? 'Toca el mapa (o sobre tu track) para colocar: ' + ptNom(PTSEL) : 'Mapa grande: tu track GPX se ve aquí. Pulsa «Volver al formulario» cuando quieras.'); };   // Cancelar = descartar el borrador
  bIniciar();
}
function cierra() { const v = $('edVuelve'); if (v) v.hidden = true; quitaPrevia(); if (GPS_W != null) { navigator.geolocation.clearWatch(GPS_W); GPS_W = null; } $('edD').hidden = true; $('edC').innerHTML = ''; quitaUbic(); ED = null; }

// ---------- duplicados (16:59): al AÑADIR, ¿hay otro del mismo tipo muy cerca? ----------
function cercanos(capa, la, lo) {
  const m = DUP_M[capa] || 300, out = [];
  const tP = Object.keys(CAPA_P).find(k => CAPA_P[k] === capa), tX = Object.keys(CAPA_X).find(k => CAPA_X[k] === capa);
  if (tP) for (const p of P) if (p.t === tP && Math.abs(p.la - la) < 0.01 && dist(p.la, p.lo, la, lo) < m) out.push({p, d: dist(p.la, p.lo, la, lo)});
  if (tX) for (const x of X) if (x.k === tX && Math.abs(x.la - la) < 0.01 && dist(x.la, x.lo, la, lo) < m) out.push({x, d: dist(x.la, x.lo, la, lo)});
  for (const mk of window.NUEVOS_MK || []) if (mk._capa === capa && !mk._mio && mk._x) { const q = mk.getLatLng(), d = dist(q.lat, q.lng, la, lo); if (d < m) out.push({x: mk._x, d, mk}); }   // v2.51 (v2.96: con su marcador, para el icono)
  return out.sort((a, b) => a.d - b.d).slice(0, 4);
}

// ---------- enviar ----------
async function enviar() {
  const {capa, p, x, nuevo} = ED, {out, malos} = lee(capa);
  if (malos.length) return ($('edErr').textContent = 'Revisa: ' + malos.join(', '));
  if (nuevo && !out.nombre && NOM_OPC.has(capa)) out.nombre = ESQ.capas[capa].l;   // v2.47: sin nombre, el del tipo (el servidor lo pide)
  if (nuevo && (!UB || !out.nombre)) return ($('edErr').textContent = !UB ? 'Falta la ubicación: «📍 Estoy aquí» o «✋ Elegir en el mapa».' : 'Falta el nombre.');
  const cambios = {}; for (const k in out) if (JSON.stringify(out[k]) !== JSON.stringify(ED.antes[k])) cambios[k] = out[k];
  const movido = UB && (nuevo || dist(UB.la, UB.lo, ED.orig.la, ED.orig.lo) > 3);
  let fo = null; try { fo = await foto(); } catch (e) {}
  if (!nuevo && !Object.keys(cambios).length && !movido && !fo && !(x && x._nid)) return ($('edErr').textContent = 'No has cambiado nada.');
  if (false) { const c = [];   // v2.90: la pregunta de duplicados va ahora DENTRO de la burbuja de «Revisa antes de enviar»
    if (c.length) { $('edErr').innerHTML = '¿Es alguno de estos? ' + c.map((o, i) => `<button type="button" data-dup="${i}">${esc((o.p || o.x).n || 'sin nombre')} (${Math.round(o.d)} m)</button>`).join(' ') + ' <button type="button" data-dup="no">No, es otro</button>';
      $('edErr').onclick = e => { const b = e.target.closest('[data-dup]'); if (!b) return; if (b.dataset.dup === 'no') { ED.dupOk = 1; enviar(); return; } const o = c[+b.dataset.dup]; cierra(); abre(capa, o.p || null, o.x || null, false); };
      return; } }
  const prop = {tipo: nuevo ? 'nuevo' : 'correccion', capa, punto_id: nuevo ? '' : idDe(p, x), nombre_actual: nuevo ? '' : ((p || x).n || '').slice(0, 120),
    campos: nuevo ? out : cambios, antes: nuevo ? null : Object.assign({}, ED.antes, ED.orig)};
  if (movido) { prop.la = UB.la; prop.lo = UB.lo; }
  if (fo) prop.foto = fo;
  if (!ED.previa) { muestraPrevia(prop, fo); return; }   // v2.48i (Rafael 23:02): vista previa antes de enviar, con opción de cambiar
  const r = {loc: Date.now().toString(36), f: new Date().toISOString(), estado: 'cola', prop, web: $('ed_web').value, ms: Date.now() - ED.t0};
  MIAS.push(r); guarda(); bBorra(); cierra(); aplicaTodo();
  if (nuevo && prop.la != null) { try { ponModo('mapa', true); } catch (e) {}   // v2.48h: ver dónde ha quedado
    setTimeout(() => { try { map.setView([prop.la, prop.lo], Math.max(map.getZoom(), 16)); L.popup({autoPan: true}).setLatLng([prop.la, prop.lo]).setContent('✅ <b>Tu propuesta</b><br>pendiente de revisión').openOn(map); } catch (e) {} }, 250); }
  await manda(); ev('edicion/' + prop.tipo + '-' + capa, 'Edición'); try { window.cafeTrasAporte && window.cafeTrasAporte(); } catch (e) {}   // v3.00
  estado(r.estado === 'enviada' ? '✅ Guardado y enviado: lo verás ya en tu móvil como «pendiente de revisión».' : '📴 Sin conexión: queda guardado y se enviará solo al volver la cobertura.');
}
// v2.48i: VISTA PREVIA antes de enviar — el punto en un mapa y lo rellenado; «✅ Enviar» o «✏️ Cambiar» (vuelve al formulario tal cual).
let EDPREV = null;
function quitaPrevia() { if (EDPREV) { try { EDPREV.remove(); } catch (e) {} EDPREV = null; } const d = $('edPrev'); if (d) d.remove(); }
function muestraPrevia(prop, fo) { quitaPrevia();
  const dups = prop.tipo === 'nuevo' && !ED.dupOk && UB ? cercanos(prop.capa, UB.la, UB.lo) : [];   // v2.90 (Rafael 12:37): duplicados en la burbuja
  const ll = prop.la != null ? [prop.la, prop.lo] : (ED.orig ? [ED.orig.la, ED.orig.lo] : null), cap = (ESQ.capas[prop.capa] || {}).l || prop.capa;
  const d = document.createElement('div'); d.id = 'edPrev'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Revisa antes de enviar');
  d.innerHTML = `<div class="edf"><h3>👀 Revisa antes de enviar</h3>${ll ? '<div id="edPrevMap"></div>' : ''}
    <p><b>${esc(prop.campos.nombre || prop.nombre_actual || cap)}</b> <small>${esc(cap)}${prop.tipo === 'nuevo' ? ' · sitio nuevo' : ' · corrección'}</small></p>
    <table>${filasCampos(prop.capa, prop.campos)}</table>${fo ? '<p>📷 Con foto</p>' : ''}
    ${dups.length ? `<div class="eddup"><b>⚠️ ¿Es alguno de estos sitios que ya están en el mapa?</b>${dups.map((o, i) => `<button type="button" data-pdup="${i}">${i + 1}. ${esc((o.p || o.x).n || 'sin nombre')} <small>(a ${Math.round(o.d)} m)</small></button>`).join('')}<small>Si es uno de ellos, tócalo para añadir tu información a ese sitio. Si no, pulsa «No, es otro: enviar».</small></div>` : ''}
    <div class="edacc"><button type="button" id="edPrevOk" class="edok">${dups.length ? '✅ No, es otro: enviar' : '✅ Enviar'}</button><button type="button" id="edPrevNo">✏️ Cambiar</button></div></div>`;
  $('edD').appendChild(d);
  $('edPrevNo').onclick = () => { quitaPrevia(); };
  $('edPrevOk').onclick = () => { quitaPrevia(); ED.previa = 1; ED.dupOk = 1; enviar(); };
  d.querySelectorAll('[data-pdup]').forEach(b => b.onclick = () => { const o = dups[+b.dataset.pdup]; quitaPrevia(); const capa = prop.capa; cierra(); abre(capa, o.p || null, o.x || null, false); });
  try { d.scrollIntoView({block: 'start'}); d.scrollTop = 0; } catch (e) {}
  if (ll) setTimeout(() => { try { EDPREV = L.map('edPrevMap', {attributionControl: false, zoomControl: true}).setView(ll, 17);
    let MF2 = capaBase(19).addTo(EDPREV); satBtn(EDPREV, () => { EDPREV.removeLayer(MF2); MF2 = capaBase(19).addTo(EDPREV); });   // v3.07 L.marker(ll, {icon: ICO_ED, interactive: false}).addTo(EDPREV);
    // v2.92 (Rafael 12:41): los sitios parecidos de la lista salen también en el mapa de la burbuja, en naranja y con su nombre
    if (dups.length) { const bb = L.latLngBounds([ll]); dups.forEach((o, i) => { const q = o.p || o.x; if (q.la == null) return; bb.extend([q.la, q.lo]);
        let ic = null; try { ic = o.mk ? o.mk.options.icon : o.p ? (MK[P.indexOf(o.p)] || {options: {}}).options.icon : (o.x.k === 'h' ? icoDu(o.x) : icoX(o.x.k)); } catch (er) {}
        (ic ? L.marker([q.la, q.lo], {icon: ic, interactive: false}) : L.circleMarker([q.la, q.lo], {radius: 10, color: '#fff', weight: 3, fillColor: '#e65100', fillOpacity: 1})).bindTooltip(`${i + 1}. ${esc(q.n || 'sin nombre')} (${Math.round(o.d)} m)`, {permanent: true, direction: 'right', offset: [10, 0]}).addTo(EDPREV); });
      EDPREV.invalidateSize(); EDPREV.fitBounds(bb.pad(.4), {maxZoom: 19}); }
    EDPREV.invalidateSize(); } catch (e) {} }, 60); }
let MANDANDO = false;
async function manda() {
  if (MANDANDO || navigator.onLine === false) return; MANDANDO = true;
  try { for (const r of MIAS.filter(r => r.estado === 'cola')) {
    try { const j = await post({a: 'proponer', disp: dispositivo(), trampa: r.web || '', abierto_ms: Math.max(r.ms, 3000), prop: r.prop});
      if (j.ok) { r.estado = 'enviada'; r.id = j.id; } else if (j.error === 'limite' || j.error === 'limite_global') break; else { r.estado = 'error'; r.error = j.error; }
    } catch (e) { break; } }
  } finally { MANDANDO = false; guarda(); }
  if (MIAS.some(r => r.estado === 'cola')) { clearTimeout(MANDA_T); MANDA_T = setTimeout(manda, 120000); }   // v3.29: lo que queda en cola se reintenta solo cada 2 min
}
var MANDA_T = null;
addEventListener('online', manda);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && MIAS.some(r => r.estado === 'cola')) manda(); });

// ---------- al abrir: aprobadas para todos + estado de lo mío ----------
// Solo filas legibles (Dot 2026-12-31 23:19): una lista con todas las filas rotas no pisa la copia guardada.
// Dot 2027-01-01 08:46: además tienen que decir a qué sitio van (punto_id) o ser un sitio nuevo con posición.
const filas = l => l.filter(c => c && typeof c === 'object' && c.campos && typeof c.campos === 'object' && !Array.isArray(c.campos)
  && ((c.punto_id != null && c.punto_id !== '') || (c.tipo === 'nuevo' && c.la != null && c.lo != null)));
const claveFila = c => JSON.stringify([c.id, c.tipo, c.punto_id, c.capa, c.f, c.la, c.lo]);
const guardadas = () => { try { const g = JSON.parse(localStorage.getItem('cm_aprobadas')); return Array.isArray(g) ? filas(g) : null; } catch (e) { return null; } };
async function sincroniza() {
  try { await esquema(); } catch (e) {}   // v4.15 (Rafael 2026-12-13 22:11): sin el esquema cargado, la ficha de lo aprobado salía vacía
  // v4.40: lo aprobado se guarda para verlo sin conexión (como la estable) y solo se acepta si 'cambios' es una lista (Dot 2026-12-31 21:16)
  try { const j = await (await fetch(SRV_URL + '?a=aprobadas', {cache: 'no-cache'})).json(); if (!j || !j.ok || !Array.isArray(j.cambios) || (j.cambios.length && !filas(j.cambios).length)) throw 0;
    let l = filas(j.cambios);
    // Respuesta parcial (alguna fila rota): no se pierden las guardadas. La siguiente respuesta entera manda, también para lo retirado.
    if (l.length < j.cambios.length) { const nuevas = new Set(l.map(claveFila)); l = (guardadas() || []).filter(c => !nuevas.has(claveFila(c))).concat(l); }
    APROB = l; try { localStorage.setItem('cm_aprobadas', JSON.stringify(APROB)); } catch (e) {} }
  catch (e) { const g = guardadas(); if (g) APROB = g; }
  const ids = MIAS.filter(r => r.estado === 'enviada').map(r => r.id);
  if (ids.length && navigator.onLine !== false) try {
    const j = await post({a: 'estado', disp: dispositivo(), ids}), quitadas = [];
    for (const r of MIAS) { const e = j.estados && j.estados[r.id]; if (e === 'rechazada' || e === 'deshecha') { r.estado = 'rechazada'; quitadas.push(r); } else if (e === 'aprobada') r.estado = 'aprobada'; }
    if (quitadas.length) estado(`Se ha revisado ${quitadas.length === 1 ? 'un cambio tuyo y no se ha aceptado' : quitadas.length + ' cambios tuyos y no se han aceptado'}: ya no se muestra${quitadas.length === 1 ? '' : 'n'}.`);
    guarda();
  } catch (e) {}
  aplicaTodo(); manda();
}
// v2.48e (Rafael 2026-12-07 22:24): los sitios nuevos de usuarios salen con el icono de SU tipo (no la chincheta genérica); los míos pendientes, medio transparentes.
const NOMCAPA = {pernocta: 'Pernocta', ferrata: 'Vía ferrata', barranco: 'Barranco', cueva: 'Cueva', refugio: 'Refugio', ducha: 'Ducha', agua: 'Agua', vaciado: 'Vaciado'};
function icoCapa(c) { try { const cs = c.campos || {};
  switch (c.capa) {
    case 'pernocta': return ICOVAN.verde;   // Rafael 22:26: furgo para todas (el camping sale con el filtro de pago)
    case 'ferrata': return icoAct('f', COL.gris);
    case 'barranco': return icoAct('B', COL.gris);
    case 'cueva': return icoAct('K', CUEVA);
    case 'refugio': return icoAct('Q', REFU);
    case 'ducha': return icoAct('D', XK.h.c);
    case 'agua': return icoAct('G', XK.a.c);
    case 'vaciado': return icoAct('V', XK.v.c);
  } } catch (e) {}
  return ICO_ED; }
// Aplica encima de los datos: primero lo aprobado (todos), después lo mío pendiente (solo aquí). Lo nuevo se pinta en una capa propia.
const NUEVOS = L.layerGroup();   // v2.48g: ya no va suelto en el mapa; sus marcadores entran en el agrupador de app.js (window.NUEVOS_MK)
window.NUEVOS_MK = [];
const MISMO_M = 40;   // v2.49: metros por debajo de los cuales dos sitios del mismo tipo son el mismo
// v4.16 (Rafael 22:26/22:28): un sitio AÑADIDO por usuarios y aprobado es un punto NORMAL de P (mismo formato que datos.json) y se abre con la ficha normal
// (fichaDe): parking superior/inferior, «Añadir otro parking», tiempos, Wikiloc, ¿Fuiste?, nota, hecho/favorito… Las visitas quedan debajo (p._ed).
const COMB_T = {uno: 'no (un solo coche)', dos: 'sí (dos coches: uno arriba y otro abajo)', otro: 'sí (bus, taxi o autoestop)'}, REF_T = {libre: 'Libre', guardado: 'Guardado', cerrado: 'Cerrado'};
const num0 = v => v == null || v === '' || !isFinite(+v) ? null : +v;
function aNormal(m) {
  const ok = m._hist.filter(v => !v.mio), c0 = ok.length ? ok[0].c : m._c, K = Object.assign({}, ...ok.map(v => v.c.campos)), capa = c0.capa, ult = ok.length ? ok[ok.length - 1].c : c0;
  const pos = ok.map(v => v.c).filter(c => c.la != null).pop() || c0, fu = 'Añadido por usuarios y revisado' + (fechaC(ult) ? ' (' + fechaC(ult) + ')' : '');
  const o = {id: m._x._nid, t: capa, nombre: K.nombre || NOMCAPA[capa] || '', lat: pos.la, lon: pos.lo, zona: 'Añadido por usuarios', fuente: fu, desc: K.comentario || '', url: K.enlace || '',
    ta: num0(K.aproximacion_min), tr: num0(K.retorno_min)};
  if (capa === 'barranco') { Object.assign(o, {V: K.v ? +String(K.v).slice(1) : null, A: K.a ? +String(K.a).slice(1) : null, C: K.compromiso || '', lv: K.compromiso || '', rm: num0(K.rapel_max_m), td: num0(K.descenso_min), comb: COMB_T[K.coches] || '', epoca: (K.epoca || []).map(e => ({primavera: 'Primavera', verano: 'Verano', otono: 'Otoño', invierno: 'Invierno', todo_el_ano: 'Todo el año'}[e] || e)).join(', ')}); }
  else if (capa === 'ferrata') Object.assign(o, {K: K.grado || '', td: num0(K.duracion_min)});
  else if (capa === 'cueva' || capa === 'refugio') Object.assign(o, {td: num0(K.duracion_min), pt: capa === 'refugio' ? REF_T[K.tipo_refugio] || '' : ''});
  else if (capa === 'pernocta') Object.assign(o, {pt: K.tipo_sitio || 'natural', pg: K.pago === 'pago' ? 'p' : K.pago === 'gratis' ? 'g' : '?'});
  for (const k of ['ps', 'pi']) if (K[k + '_la'] != null && K[k + '_lo'] != null) { o[k + '_lat'] = +K[k + '_la']; o[k + '_lon'] = +K[k + '_lo']; o[k + '_fu'] = 'Añadido por usuarios y revisado'; }
  const p = normal(o); p.tap = K.tipo_aprox || ''; p._coches = K.coches || ''; p._nuevo = true; p._nid = o.id;
  const up = {}; for (const k of ['ini', 'fin']) if (K[k + '_la'] != null && K[k + '_lo'] != null) up[k] = {la: +K[k + '_la'], lo: +K[k + '_lo']};
  if (Object.keys(up).length) p.upt = up;
  p.ps0 = p.ps; p.pi0 = p.pi;
  p._ed = m._hist.filter((v, i) => v.mio || (ok.length && v !== ok[0])).map(v => ({c: Object.assign({}, v.c, {visita: true}), mio: v.mio}));   // las visitas, debajo
  return p;
}
let NP_SIG = '';
function aplicaTodo() {
  for (let i = P.length - 1; i >= 0; i--) if (P[i]._nuevo) { P.splice(i, 1); try { MK.splice(i, 1); } catch (e) {} }   // v4.16: se recalculan cada vez
  NUEVOS.clearLayers(); window.NUEVOS_MK = []; const POSN = [];
  const lista = APROB.map(c => ({c, mio: false})).concat(MIAS.filter(r => r.estado === 'cola' || r.estado === 'enviada').map(r => ({c: Object.assign({}, r.prop, {campos: r.prop.campos}), mio: r})));
  for (const {c, mio} of lista) {
    if (c.tipo === 'nuevo' && c.la != null) {
      if (typeof paisVisible === 'function' && !paisVisible(c.la, c.lo)) continue;   // J5b: sitio nuevo fuera de ES/PT/FR (o sin poder clasificar) no se pinta; no se borra
      // v2.49 (Rafael 2026-12-07 23:37): a menos de 40 m del mismo tipo = el MISMO sitio. Se queda el primero (los aprobados van antes que los míos)
      // o el que ya está en el mapa; los demás no se pintan otra vez, solo suman un aviso más a ese sitio.
      const ya = window.NUEVOS_MK.find(q => q._capa === c.capa && dist(q.getLatLng().lat, q.getLatLng().lng, c.la, c.lo) < MISMO_M);
      if (ya) { ya._veces = (ya._veces || 1) + 1; ya._hist.push({c, mio}); if (!mio && ya._x) { Object.assign(ya._x._campos, c.campos); if (c.campos.nombre) ya._x.n = c.campos.nombre; } continue; }
      if (cercanos(c.capa, c.la, c.lo).some(o => o.d < MISMO_M)) continue;
      const m = L.marker([c.la, c.lo], {title: (c.campos.nombre || NOMCAPA[c.capa] || '') + (mio ? ' (pendiente de revisar)' : ''), icon: icoCapa(c), opacity: mio ? .55 : 1}).addTo(NUEVOS);
      m._c = c; m._hist = [{c, mio}]; m._capa = c.capa; m._mio = !!mio;
      if (!mio) m._x = {n: c.campos.nombre || '', la: c.la, lo: c.lo, _nid: nidDe(c), _campos: Object.assign({}, c.campos)};
      m.on('click', () => abreFicha(fichaNuevo(m), [m.getLatLng().lat, m.getLatLng().lng], null)); window.NUEVOS_MK.push(m); continue;
    }
    if (/^n:/.test(c.punto_id || '')) { POSN.push({c, mio}); continue; }   // v2.51: visita / actualización de un sitio nuevo aprobado
    const p = P.find(q => q.id === c.punto_id);
    if (p) { if (!p._orig) p._orig = {n: p.n, la: p.la, lo: p.lo, K: p.K, V: p.V, A: p.A, C: p.C, rm: p.rm, ps: p.ps, pi: p.pi};
      if (c.campos.nombre) p.n = c.campos.nombre; if (c.la != null) { p.la = c.la; p.lo = c.lo; }
      if (c.campos.grado) p.K = c.campos.grado; if (c.campos.v) p.V = +c.campos.v.slice(1); if (c.campos.a) p.A = +c.campos.a.slice(1); if (c.campos.compromiso) p.C = c.campos.compromiso; if (c.campos.rapel_max_m != null && c.campos.rapel_max_m !== '') p.rm = +c.campos.rapel_max_m;   // v2.26
      if (c.pla != null && c.pla !== '') {   // v2.31: parking aprobado (s = superior/inicio, i = inferior/salida); lo que marcó este usuario a mano sigue mandando en su móvil
        const k = c.campos.parking === 'i' ? 'pi' : 'ps', v = {la: +c.pla, lo: +c.plo, fu: mio ? 'Tu cambio — pendiente de revisión' : 'Corregido por usuarios y revisado' + (c.f ? ' (' + fechaEs(c.f) + ')' : '')};
        try { if (typeof ORIG !== 'undefined') { if (!ORIG[p.id]) ORIG[p.id] = {ps: p.ps, pi: p.pi}; ORIG[p.id][k] = v; } } catch (er) {}
        const mm = (typeof MIOS !== 'undefined' && MIOS[p.id]) || {}; if (!mm[k === 'pi' ? 'i' : 's']) p[k] = v; }
      p._ed = (p._ed || []).concat([{c, mio}]); }
  }
  for (const {c, mio} of POSN) { const m = window.NUEVOS_MK.find(q => q._x && q._x._nid === c.punto_id); if (!m) continue;
    m._hist.push({c, mio}); if (!mio) { Object.assign(m._x._campos, c.campos); if (c.campos.nombre) m._x.n = c.campos.nombre; } }
  const CP = new Set(Object.values(CAPA_P)), conv = window.NUEVOS_MK.filter(m => !m._mio && m._x && CP.has(m._capa));   // v4.16: lo aprobado de actividades y pernocta pasa a P
  for (const m of conv) { try { const p = aNormal(m); P.push(p); MK.push(marcador(p)); NUEVOS.removeLayer(m); window.NUEVOS_MK.splice(window.NUEVOS_MK.indexOf(m), 1); } catch (e) { try { console.warn('aNormal', e); } catch (e2) {} } }
  const sig = conv.map(m => m._x._nid + m._hist.length).join('|'); if (sig !== NP_SIG) { NP_SIG = sig; try { if (typeof aplicaMios === 'function') aplicaMios(); if (typeof indiceBusca === 'function') indiceBusca(); } catch (e) {} }
  try { if (typeof aplicar === 'function' && typeof P !== 'undefined' && P.length) aplicar(); } catch (e) {}   // v2.48g: repinta el agrupador con los nuevos
}
function filasCampos(capa, campos) {
  if (!ESQ) return '';
  return camposDe(capa).filter(d => campos[d.k] != null && d.k !== 'comentario').map(d => {
    const v = campos[d.k], et = x => ((d.v || []).find(o => o[0] === x) || [])[1] || x;
    return `<tr><td>${esc(d.l)}</td><td>${esc(Array.isArray(v) ? v.map(et).join(', ') : d.v ? et(v) : v + (d.u ? ' ' + d.u : ''))}</td></tr>`; }).join('')
    + ((ESQ.puntos || {})[capa] || []).filter(q => campos[q[0] + '_la'] != null && campos[q[0] + '_lo'] != null).map(q => `<tr><td>${esc(q[1])}</td><td>${(+campos[q[0] + '_la']).toFixed(5)}, ${(+campos[q[0] + '_lo']).toFixed(5)}</td></tr>`).join('');   // v4.16: puntos
}
// v2.51 (Rafael 2026-12-08 00:06): un sitio = una ficha. Arriba, lo último que se sabe (cada visita revisada pisa lo anterior); debajo,
// las VISITAS con su fecha (la del alta, las repetidas a < 40 m y las actualizaciones); las fotos de todas, juntas.
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaEs = f => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(f || '')); return m && +m[2] >= 1 && +m[2] <= 12 ? (+m[3]) + ' de ' + MESES[+m[2] - 1] + ' de ' + m[1] : String(f || ''); };   // v4.16: «13 de diciembre de 2026»; lo que no sea ISO (el servidor viejo manda «Sun Dec 13») se deja tal cual
const fechaC = c => c.f ? fechaEs(c.f) : '';
function fichaNuevo(m) {
  const c = m._c, mio = m._mio, h = m._hist.slice(), ok = h.filter(v => !v.mio), ult = ok.length ? ok[ok.length - 1].c : c;
  const campos = Object.assign({}, ...ok.map(v => v.c.campos)), fotos = h.map(v => v.c.foto).filter(Boolean);
  const vis = h.slice().reverse().map(({c: v, mio: mm}) => `<div class="${mm ? 'edpend' : 'edapr'}">${mm ? '✏️ Tu visita — pendiente de revisión' : '📅 Visita' + (fechaC(v) ? ' del ' + esc(fechaC(v)) : '')}<table>${filasCampos(v.capa || c.capa, v.campos || {})}</table>${mm ? `<button type="button" data-edx="${esc(mm.loc)}">↩ Deshacer</button>` : ''}</div>`).join('');
  return `<div class="pop"><b>${esc(campos.nombre || c.campos.nombre || '')}</b> <small>${esc((ESQ && ESQ.capas[c.capa] || {}).l || c.capa)}</small>${mio ? '<div class="edpend">✏️ Tu propuesta — pendiente de revisión</div>' : `<div class="actu">Añadido por usuarios y revisado${fechaC(ult) ? ' · actualizado el ' + esc(fechaC(ult)) : ''}${h.length > 1 ? ' · ' + h.length + ' visitas' : ''}</div>`}
    <table>${filasCampos(c.capa, mio ? c.campos : campos)}</table>${fotos.map(u => `<img src="${esc(u)}" alt="" style="max-width:100%;border-radius:8px;margin-top:4px">`).join('')}
    ${m._x ? `<p><button type="button" data-edvis="${esc(m._x._nid)}">✏️ He estado aquí / actualizar</button></p>` : ''}
    ${h.length > 1 || mio ? `<details${mio ? ' open' : ''}><summary>Historial de visitas (${h.length})</summary>${vis}</details>` : ''}</div>`;
}
// Bloque que se añade a la ficha de un punto con cambios (lo llama abreFicha a través del observador de abajo)
function bloqueFicha(p) {
  if (!p || !p._ed || !p._ed.length) return '';
  return p._ed.map(({c, mio}) => `<div class="${mio ? 'edpend' : 'edapr'}">${mio ? '✏️ Tu cambio — pendiente de revisión' : (c.visita ? '📅 Visita' : '✏️ Corregido por usuarios') + (c.f ? ' (' + esc(fechaEs(c.f)) + ')' : '')}<table>${filasCampos(c.capa, c.campos)}</table>${mio ? `<button type="button" data-edx="${esc(mio.loc)}">↩ Deshacer mi cambio</button>` : ''}</div>`).join('');
}
function deshaz(loc) {
  const r = MIAS.find(x => x.loc === loc); if (!r) return; r.estado = 'deshecha-por-mi'; guarda();
  for (const p of P) if (p._orig) { Object.assign(p, p._orig); delete p._orig; p._ed = null; }
  aplicaTodo(); $('ficha').hidden = true; estado('Cambio deshecho en este móvil.');
}

// ---------- botones ----------
const btnF = '<p class="fbuz"><button type="button" id="fichaEd">✏️ Editar ficha</button></p>';
new MutationObserver(() => {
  const c = $('fichaC0'); if (!c || !c.firstChild || c.querySelector('#fichaEd')) return;
  const p = (typeof FICHA !== "undefined" && FICHA) || null, x = (typeof FICHA_X !== "undefined" && FICHA_X) || null;
  const capa = p ? CAPA_P[p.t] : x ? CAPA_X[x.k] : null; if (!capa) return;
  c.insertAdjacentHTML('beforeend', bloqueFicha(p) + btnF);
}).observe($('fichaC0'), {childList: true});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#fichaEd,[data-edx],#btnAnadir,[data-anadir],[data-edvis]'); if (!b) return;
  if (b.dataset.edvis) { const m = (window.NUEVOS_MK || []).find(q => q._x && q._x._nid === b.dataset.edvis); if (m) abre(m._capa, null, m._x, false); return; }   // v2.51
  if (b.id === 'fichaEd') { const p = (typeof FICHA !== "undefined" && FICHA) || null, x = (typeof FICHA_X !== "undefined" && FICHA_X) || null; abre(p ? CAPA_P[p.t] : CAPA_X[x.k], p, x, false); }
  else if (b.dataset.edx) deshaz(b.dataset.edx);
  else if (b.id === 'btnAnadir') { esquema().then(() => { $('edD').hidden = false; $('edC').innerHTML = '<div class="edf"><h3>➕ ¿Qué quieres añadir?</h3><div class="edb edtipos">' +
    Object.keys(ESQ.capas).filter(k => k !== 'otro').map(k => `<button type="button" data-anadir="${k}">${esc(ESQ.capas[k].l)}</button>`).join('') + '</div><div class="edacc"><button type="button" id="edNo">Cancelar</button></div></div>'; $('edNo').onclick = cierra; }); }
  else if (b.dataset.anadir) abre(b.dataset.anadir, null, null, true);
});
map.on('click', e => { if (ED && PTSEL && $('edD').hidden && $('edVuelve') && !$('edVuelve').hidden) { ptColoca(e.latlng.lat, e.latlng.lng); $('edVuelve').hidden = true; $('edD').hidden = false; estado(''); } });   // v4.16: colocar un punto tocando el mapa grande (se ve el GPX)
window.CM_EDICION = {srv: SRV_URL, PT: () => PT, sincroniza, aplicaTodo, cercanos, manda, MIAS: () => MIAS, APROB: () => APROB};
if (document.readyState === 'complete') setTimeout(sincroniza, 1500); else addEventListener('load', () => setTimeout(sincroniza, 1500));
})();
