// CanterMaps — «AVISAR DE UN FALLO» (E-114, encargo de Rafael 2026-12-05 23:55; piloto 1 Claude Code E-119, v2.27).
// Se carga en <head>, justo después de csp.js, para apuntar desde el principio los últimos errores internos (solo el mensaje y dónde; nada personal).
// Botón en el aviso del café y siempre en el menú. Formulario: «¿Qué ha pasado?» (obligatorio), captura opcional, correo opcional (solo si quieren
// respuesta). Se adjuntan solos: versión, dispositivo/navegador (userAgent y pantalla), lo que había abierto (ficha o pantalla) y los últimos errores.
// Va al MISMO Apps Script de las ediciones (acción «fallo», con la misma protección: trampa, tiempo mínimo, límite por dispositivo y día) y se ve
// en el panel privado, pestaña «Fallos». Si el servidor aún no sabe recibir fallos (ping v < 2), el botón NO sale. Sin Telegram.
// v3.29 (Rafael 2026-12-10 08:14: «Failed to fetch» intermitente con el Apps Script): CM_FETCH = fetch con REINTENTOS (3 intentos, espera
// 1 s y 2 s, límite de tiempo por intento) para los envíos al servidor de toda la web (fallos, ediciones, «¿Fuiste?» y estrellas). Solo
// reintenta fallos de red (sin respuesta, tiempo agotado, HTTP 5xx); una respuesta del servidor con ok:false no se repite.
window.CM_FETCH = async function (url, opt, conf) {
  const n = (conf && conf.intentos) || 3, lim = (conf && conf.limite) || 25000, esp = [1000, 2000, 4000, 8000]; let ult = null;
  for (let i = 1; i <= n; i++) {
    if (i > 1) { if (conf && conf.alReintentar) try { conf.alReintentar(i, n); } catch (e) {} await new Promise(r => setTimeout(r, esp[i - 2])); }
    const ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = ctl ? setTimeout(() => ctl.abort(), lim) : null;
    try { const r = await fetch(url, Object.assign({}, opt || {}, ctl ? {signal: ctl.signal} : {})); if (r.status >= 500) throw new Error('HTTP ' + r.status); return r; }
    catch (e) { ult = e; if (navigator.onLine === false) break;
      if (ctl && ctl.signal.aborted && conf && conf.sinReintentoTrasEspera) { const x = new Error('tiempo'); x.tiempo = true; throw x; } }   // v3.59: pudo llegar; no se repite
    finally { if (tm) clearTimeout(tm); }
  }
  throw ult || new Error('red');
};
(() => {
const ERRS = [], BORR_K = 'e114-fallo-borrador';
// v2.64 (Rafael 2026-12-08 10:20): REGISTRO PEQUEÑO GUARDADO EN EL MÓVIL (sobrevive a cerrar la web): últimos errores y últimos toques
// (qué botón o casilla, sin textos escritos ni posición), como mucho 60 entradas y ~8 KB. Se adjunta solo al enviar un fallo con 🐞.
const REG_K = 'e114-registro', REG_MAX = 60;
let REG = []; try { REG = JSON.parse(localStorage.getItem(REG_K) || '[]'); if (!Array.isArray(REG)) REG = []; } catch (e) { REG = []; }
let regT = 0; const regGuarda = () => { clearTimeout(regT); regT = setTimeout(() => { try { while (JSON.stringify(REG).length > 8000) REG.shift(); localStorage.setItem(REG_K, JSON.stringify(REG)); } catch (e) {} }, 400); };
addEventListener('pagehide', () => { try { localStorage.setItem(REG_K, JSON.stringify(REG)); } catch (e) {} });
const reg = (k, x) => { try { REG.push([new Date().toISOString().slice(5, 19).replace('T', ' '), k, String(x || '').slice(0, 160)]); if (REG.length > REG_MAX) REG.splice(0, REG.length - REG_MAX); regGuarda(); } catch (e) {} };
// v3.23 (Rafael 2026-12-08 18:07): lo que se escribe en el buscador NO va a las estadísticas; se apunta solo aquí, en el móvil,
// y solo sale si la persona envía un fallo con 🐞 (se le dice en «Se adjunta»).
try { window.cmReg = reg; } catch (e) {}
reg('abre', (typeof location !== 'undefined' ? location.pathname : '') + ' · ' + (navigator.onLine === false ? 'sin red' : 'con red'));
addEventListener('click', e => { try { const t = e.target.closest && e.target.closest('button,a,label,summary,input,select,[data-on]'); if (!t) return;
  const q = t.id || t.dataset.on || t.dataset.gab || t.dataset.gall || t.dataset.gnone || (t.className && String(t.className).split(' ')[0]) || t.tagName.toLowerCase();
  const lab = (t.closest('label') || (t.type === 'checkbox' && t.parentElement) || t); const nom = (t.type === 'checkbox' || t.tagName === 'LABEL' || !t.id) ? (lab.innerText || '').replace(/\s+/g, ' ').replace(/\(\d[\d.]*\)/g, '').trim().slice(0, 40) : '';
  reg('toca', q + (nom ? ' «' + nom + '»' : '') + (t.type === 'checkbox' ? (t.checked ? ' ✓' : ' ✗') : '')); } catch (x) {} }, true);
// v2.66b: al cerrar Filtros o mover el mapa, cuántos puntos se ven (para «no salen los puntos»)
addEventListener('click', e => { try { if (!(e.target.closest && e.target.closest('#filMapa2,#btnVerMapa,.filmapa,#lugChipX'))) return;
  setTimeout(() => { const c = document.getElementById('count'); reg('ve', (c && c.innerText || '').replace(/\s+/g, ' ').slice(0, 80) + ' · zoom ' + (typeof map !== 'undefined' && map.getZoom ? map.getZoom() : '?')); }, 1500); } catch (x) {} }, true);
const apunta = (m, d) => { try { ERRS.push({t: new Date().toTimeString().slice(0, 8), m: String(m || '').slice(0, 200), d: String(d || '').replace(/^https?:\/\/[^/]+/, '').slice(0, 120)}); if (ERRS.length > 8) ERRS.shift(); reg('ERROR', ERRS[ERRS.length - 1].m + ' @ ' + ERRS[ERRS.length - 1].d); } catch (e) {} };
addEventListener('error', e => apunta(e.message || (e.target && e.target.tagName ? 'no carga ' + e.target.tagName.toLowerCase() : 'error'), (e.filename ? e.filename + ':' + e.lineno : (e.target && (e.target.src || e.target.href)) || '')), true);
addEventListener('unhandledrejection', e => apunta('promesa: ' + ((e.reason && (e.reason.message || e.reason)) || ''), ''));
const $f = id => document.getElementById(id);
let LISTO = false, ABIERTO = 0, ENVIANDO = false;
function srv() { try { return (window.CM_EDICION && CM_EDICION.srv) || ''; } catch (e) { return ''; } }
function disp() { try { return typeof dispositivo === 'function' ? dispositivo() : ''; } catch (e) { return ''; } }
function queHay() {   // qué tenía abierto: la ficha (id y nombre) o la pantalla/diálogo visible
  const o = {};
  try { if (typeof FICHA !== 'undefined' && FICHA && !$f('ficha').hidden) { o.punto_id = String(FICHA.id || '').slice(0, 80); o.punto = String(FICHA.n || '').slice(0, 120); }
    else if (typeof FICHA_LL !== 'undefined' && FICHA_LL && $f('ficha') && !$f('ficha').hidden) { const b = document.querySelector('#fichaC0 .pop b'); o.punto = b ? b.textContent.slice(0, 120) : ''; o.ll = FICHA_LL.map(x => +(+x).toFixed(5)).join(','); }
    const d = [...document.querySelectorAll('[role=dialog]')].filter(x => !x.hidden && x.id !== 'falloD').map(x => x.id); if (d.length) o.dialogo = d.join(',');
    o.vista = document.body.className || ''; if (typeof map !== 'undefined') { const c = map.getCenter(); o.mapa = [+c.lat.toFixed(3), +c.lng.toFixed(3), map.getZoom()].join(','); }
  } catch (e) {}
  return o;
}
// El servidor guarda «errores» (errores_json) pero no campos nuevos: el registro va también ahí, compacto, como última entrada «REGISTRO».
function regCompacto() { try { let t = REG.slice(-REG_MAX).map(r => r[0].slice(6) + ' ' + r[1] + ' ' + r[2]).join(' | '); if (t.length > 3500) t = '…' + t.slice(-3500);
  return t ? [{t: 'REGISTRO', m: t, d: REG.length + ' pasos'}] : []; } catch (e) { return []; } }
function datos() {
  return {version: (typeof APP_V !== 'undefined' ? APP_V : ''), navegador: navigator.userAgent.slice(0, 300), idioma: (navigator.language || '').slice(0, 12),
    pantalla: screen.width + 'x' + screen.height + ' @' + (devicePixelRatio || 1) + ' ventana ' + innerWidth + 'x' + innerHeight,
    instalada: !!(matchMedia && matchMedia('(display-mode: standalone)').matches), en_linea: navigator.onLine !== false,
    abierto: queHay(), errores: ERRS.slice().concat(regCompacto()), registro: REG.slice(-REG_MAX)};
}
async function captura() {
  const f = $f('fa_foto') && $f('fa_foto').files[0]; if (!f) return null;
  const img = await createImageBitmap(f), m = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * m); c.height = Math.round(img.height * m);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); let u = c.toDataURL('image/jpeg', 0.75);
  if (u.length > 700000) u = c.toDataURL('image/jpeg', 0.55);   // v3.59: captura más ligera = envío más rápido por datos móviles
  return u;
}
// v3.59 (Rafael 2026-12-11 00:25-00:27: llegaron TRES avisos casi iguales): cada aviso lleva un IDENTIFICADOR ÚNICO (datos.idem) que se
// conserva con el borrador hasta que el servidor confirma; los reintentos y el «Enviar» repetido llevan el mismo, así el servidor (parche
// servidor/fallo-idem.gs, pendiente del OK de Rafael) no lo guarda dos veces. Si el servidor tarda y se agota la espera NO se reintenta solo
// (puede que ya lo tenga). Si ya se confirmó un aviso con el mismo texto hace menos de 30 min, no se vuelve a mandar.
const ULT_K = 'e114-fallo-ultimo';
function nuevoIdem() { try { if (crypto.randomUUID) return 'f-' + crypto.randomUUID(); } catch (e) {} return 'f-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12); }
function huella(t) { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return String(h); }
function abre() {
  const d = $f('falloD'); if (!d) return; try { if (typeof cierraCafe === 'function') cierraCafe(); } catch (e) {}
  const x = datos();
  $f('falloC').innerHTML = `<div class="edf"><h3>🐞 Avisar de un fallo</h3>
    <label>¿Qué ha pasado? <textarea id="fa_txt" rows="4" maxlength="1000" placeholder="Qué hacías, qué esperabas y qué salió"></textarea></label>
    <label>Captura de pantalla (opcional) <input id="fa_foto" type="file" accept="image/*"></label>
    <label>Tu correo (opcional, solo si quieres respuesta) <input id="fa_mail" type="email" maxlength="120" autocomplete="email"></label>
    <input id="fa_web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-5000px;height:1px;width:1px">
    <details><summary><small>Se adjunta solo (nada personal; incluye lo que buscaste)</small></summary><small>Versión ${x.version} · ${x.pantalla} · ${x.instalada ? 'app instalada' : 'navegador'}${x.abierto.punto ? ' · ficha «' + x.abierto.punto.replace(/[<>&"]/g, '') + '»' : ''} · ${x.errores.length} error(es) interno(s) recientes · registro de los últimos ${x.registro.length} pasos (qué se tocó y lo que buscaste en el buscador) · navegador y sistema</small></details>
    <p id="fa_est" class="actu"></p>
    <div class="edacc"><button type="button" id="fa_no">Cancelar</button> <button type="button" id="fa_si" class="pri">Enviar aviso</button></div></div>`;
  try { const b = JSON.parse(localStorage.getItem(BORR_K) || 'null'); if (b && b.t) { $f('fa_txt').value = b.t; $f('fa_mail').value = b.m || ''; $f('fa_est').textContent = 'Recuperado lo que escribiste y no se llegó a enviar.'; } } catch (e) {}   // v3.29
  d.hidden = false; ABIERTO = Date.now(); setTimeout(() => { try { $f('fa_txt').focus(); } catch (e) {} }, 30);
  $f('fa_no').addEventListener('click', cierra); $f('fa_si').addEventListener('click', envia);
  try { window.GC && GC.evento && GC.evento('fallo/abre', 'Avisar de un fallo'); } catch (e) {}
}
function cierra() { const d = $f('falloD'); if (d) d.hidden = true; }
// v3.63 (revisión Codex): la huella del «ya enviado» lleva también lo que había abierto (ficha/ubicación/diálogo) y la captura elegida;
// si coincide no se bloquea: se ofrece «Enviar de todas formas».
function huellaAviso(txt) { let q = {}; try { q = queHay(); } catch (e) {} const f = $f('fa_foto') && $f('fa_foto').files[0];
  return huella([txt, q.punto_id || '', q.punto || '', q.ll || '', q.dialogo || '', f ? f.name + ':' + f.size : ''].join('\u0001')); }
async function envia(forzar) {
  if (ENVIANDO) return; forzar = forzar === true; const est = $f('fa_est'), txt = ($f('fa_txt').value || '').trim(), mail = ($f('fa_mail').value || '').trim();
  if (txt.length < 5) { est.textContent = 'Cuéntanos en unas palabras qué ha pasado.'; return; }
  if (mail && !/^[^\s@<>]{1,64}@[^\s@<>]{1,100}\.[a-z]{2,}$/i.test(mail)) { est.textContent = 'Ese correo no parece válido (o déjalo vacío).'; return; }
  if (!forzar) try { const u = JSON.parse(localStorage.getItem(ULT_K) || 'null'); if (u && u.h === huellaAviso(txt) && Date.now() - u.f < 30 * 60000) {
    est.innerHTML = '✅ Este mismo aviso ya se envió a las ' + new Date(u.f).toTimeString().slice(0, 5) + '. No hace falta mandarlo otra vez. <button type="button" id="fa_otra">Enviar de todas formas</button>';
    $f('fa_otra').addEventListener('click', () => envia(true)); return; } } catch (e) {}
  let bor = null; try { bor = JSON.parse(localStorage.getItem(BORR_K) || 'null'); } catch (e) {}
  const hu = huellaAviso(txt), idem = (bor && bor.idem) || nuevoIdem(), conFoto = !!($f('fa_foto') && $f('fa_foto').files[0]);
  ENVIANDO = true; $f('fa_si').disabled = true; $f('fa_no').disabled = true; est.textContent = conFoto ? '⏳ Preparando la captura…' : '⏳ Enviando…';
  try {
    let img = null; try { img = await captura(); } catch (e) { img = null; }
    try { localStorage.setItem(BORR_K, JSON.stringify({t: txt, m: mail, idem})); } catch (e) {}   // v3.29: lo escrito no se pierde si falla (v3.59: con su identificador)
    est.textContent = img ? '⏳ Enviando con la captura… (puede tardar hasta un minuto; no cierres la web)' : '⏳ Enviando…';
    const dd = datos(); dd.idem = idem; dd.con_captura = !!img;
    const resp = await window.CM_FETCH(srv(), {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify({a: 'fallo', disp: disp(), abierto_ms: Date.now() - ABIERTO, trampa: $f('fa_web').value || '', texto: txt, correo: mail, datos: dd, foto: img})},
      {intentos: 3, limite: img ? 90000 : 45000, sinReintentoTrasEspera: true, alReintentar: (i, n) => { est.textContent = '⏳ Sin conexión con el servidor; reintentando… (' + i + '/' + n + ')'; }});
    let r = null; try { r = await resp.json(); } catch (e) { r = {error: 'respuesta'}; }
    if (r && r.ok) { try { localStorage.removeItem(BORR_K); localStorage.setItem(ULT_K, JSON.stringify({h: hu, f: Date.now(), idem})); } catch (e) {}
      try { const K = 'e114-mis-fallos', L0 = JSON.parse(localStorage.getItem(K) || '[]'); if (!L0.some(x => x.idem === idem)) L0.push({f: new Date().toISOString(), t: txt.slice(0, 140), id: r.id || '', idem});   // v2.80: «Mis propuestas» enseña también los avisos de fallo enviados
        localStorage.setItem(K, JSON.stringify(L0.slice(-50))); dispatchEvent(new Event('e114-fallo-enviado')); } catch (e) {}
      est.textContent = '✅ Enviado. ¡Gracias!' + (mail ? ' Te contestaremos a tu correo.' : ''); setTimeout(cierra, 2200); }
    else if (r && r.error === 'respuesta') est.textContent = '⚠️ El servidor contestó de forma rara y puede que el aviso haya llegado. Lo escrito queda guardado; si lo reenvías, va con el mismo identificador y no debería duplicarse.';
    else est.textContent = ({rapido: 'Espera unos segundos y vuelve a enviarlo.', limite: 'Has enviado muchos avisos hoy; prueba mañana.', grande: 'La captura es demasiado grande.'})[r && r.error] || 'No se ha podido enviar. Prueba más tarde.';
  } catch (e) { est.textContent = e && e.tiempo ? '⌛ El servidor está tardando mucho en contestar y puede que el aviso ya haya llegado. Lo escrito queda guardado; si lo reenvías, va con el mismo identificador y no debería duplicarse.'
      : '📴 No se ha podido enviar (sin conexión con el servidor). Lo que has escrito queda guardado: pulsa «Enviar aviso» otra vez cuando tengas cobertura.'; }
  finally { ENVIANDO = false; const b = $f('fa_si'), c = $f('fa_no'); if (b) b.disabled = false; if (c) c.disabled = false; }
}
async function activa() {   // solo si el servidor ya sabe recibir fallos (ping v ≥ 2)
  if (LISTO) return; const u = srv(); if (!u) return;
  try { const j = await (await fetch(u + '?a=ping', {cache: 'no-cache'})).json(); if (!j || !j.ok || !(j.v >= 2)) return; } catch (e) { return; }
  LISTO = true; document.querySelectorAll('.fallob').forEach(b => { b.hidden = false; });
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button.fallob, .fallob button'); if (b) { e.preventDefault(); abre(); } });
if (document.readyState === 'complete') setTimeout(activa, 2500); else addEventListener('load', () => setTimeout(activa, 2500));
window.CM_FALLO = {abre, datos, errores: () => ERRS.slice(), activa};
})();
