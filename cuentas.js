// CanterMaps — «HECHOS» y «FAVORITOS» con CUENTA OPCIONAL (rama «cuentas», 2026-12-10, chat CanterMaps jueves). SOLO EN PRUEBAS.
// · Sin cuenta: ✔ Hecho y ★ Favorito se guardan en ESTE navegador (localStorage «e140-listas»), como el resto de cosas del mapa.
// · Con cuenta (opcional, solo si el servidor la tiene encendida: config → cuentas.activas): se sincronizan entre dispositivos.
//   Entrar: con Google (v3.86: botón oficial de Google Identity Services en ventana emergente, sin salir del mapa; la redirección OpenID Connect queda de alternativa; ámbito «openid» solo: Google NO nos da ni el correo ni el nombre) o con un ENLACE
//   MÁGICO por correo (el servidor no guarda el correo; manda un enlace de un solo uso que vale 30 min).
// · El servidor da un código de sesión FIRMADO (HMAC) que caduca; se guarda solo en este navegador. «Cerrar sesión» lo anula en el servidor.
// · Fusión local ↔ nube sin perder nada: cada sitio lleva, por lista, la HORA del último cambio (positiva = marcado, negativa = quitado);
//   gana el cambio más reciente de cada lista. Lo quitado se recuerda 200 días para que no «resucite» desde otro dispositivo.
// · Nada de esto cambia la web si el servidor no tiene las cuentas encendidas: solo sale el botón ★ con las listas de este navegador.
(() => {
  'use strict';
  const LK = 'e140-listas', TK = 'e140-cuenta', GK = 'e140-google', SK = 'e140-sinc';
  const NSH = 8, SH_MAX = 44000, BORRADOS_S = 200 * 86400, NOM_MAX = 80;
  const ID_OK = /^[A-Za-z0-9_.:,@+-]{1,80}$/, MALO = /^(__proto__|constructor|prototype)$/;
  const ahoraS = () => Math.floor(Date.now() / 1000);
  const $$ = id => document.getElementById(id);
  const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const srv = () => (window.CM_EDICION && window.CM_EDICION.srv) || '';
  const avisa = (t, ms) => { try { aviso(t, ms || 3200); } catch (e) {} };

  // ---------- almacén local ----------
  // m[id] = [hecho, favorito, nombre, lat, lon, tipo]; hecho/favorito = segundos (+ marcado, − quitado, 0 nunca)
  const limpia = (o) => { const m = Object.create(null); if (!o || typeof o !== 'object') return m;
    for (const id of Object.keys(o)) { const x = o[id]; if (!ID_OK.test(id) || MALO.test(id) || !Array.isArray(x)) continue;
      const h = Math.trunc(+x[0]) || 0, f = Math.trunc(+x[1]) || 0; if (!h && !f) continue;
      const la = +x[3], lo = +x[4];
      m[id] = [h, f, String(x[2] || '').slice(0, NOM_MAX), isFinite(la) ? +la.toFixed(5) : null, isFinite(lo) ? +lo.toFixed(5) : null, String(x[5] || '').slice(0, 4)]; }
    return m; };
  let L = (() => { try { const o = JSON.parse(localStorage.getItem(LK) || 'null'); if (o && o.v === 1) return limpia(o.m); } catch (e) {} return Object.create(null); })();
  const guardaLocal = () => { try { localStorage.setItem(LK, JSON.stringify({v: 1, m: L})); } catch (e) { avisa('No se ha podido guardar en este navegador.'); } };
  const esta = (id, i) => !!(L[id] && L[id][i] > 0);
  const ultimo = x => Math.max(Math.abs(x[0]), Math.abs(x[1]));
  // Fusión: por cada lista gana el cambio con la hora más reciente (empate: marcado). Los datos del sitio, del lado más reciente.
  function fusiona(a, b) {
    const r = Object.create(null);
    for (const id of new Set(Object.keys(a).concat(Object.keys(b)))) {
      const x = a[id], y = b[id]; if (!x || !y) { r[id] = (x || y).slice(); continue; }
      const k = i => Math.abs(x[i]) !== Math.abs(y[i]) ? (Math.abs(x[i]) > Math.abs(y[i]) ? x[i] : y[i]) : Math.max(x[i], y[i]);
      const base = ultimo(x) >= ultimo(y) ? x : y; r[id] = [k(0), k(1)].concat(base.slice(2));
    }
    return r;
  }
  function poda(m) { const lim = ahoraS() - BORRADOS_S; for (const id of Object.keys(m)) if (m[id][0] <= 0 && m[id][1] <= 0 && ultimo(m[id]) < lim) delete m[id]; return m; }
  const trozo = id => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return h % NSH; };
  function trozos(m) { const t = Array.from({length: NSH}, () => ({})); for (const id of Object.keys(m).sort()) t[trozo(id)][id] = m[id]; return t; }

  // ---------- marcar desde la ficha ----------
  function meta(id) {
    let p = null; try { p = typeof FICHA !== 'undefined' && FICHA && FICHA.id === id ? FICHA : null; } catch (e) {}
    let ll = null; try { ll = typeof FICHA_LL !== 'undefined' ? FICHA_LL : null; } catch (e) {}
    const c0 = $$('fichaC0'), b = c0 && c0.querySelector('b');
    return {n: p ? p.n : ((b && b.textContent) || 'Sitio').trim(), la: p ? p.la : ll && +ll[0], lo: p ? p.lo : ll && +ll[1], k: p ? 'P' + p.t : 'X'};
  }
  function cambia(id, i, on) {
    if (!ID_OK.test(id) || MALO.test(id)) return;
    const x = L[id] ? L[id].slice() : [0, 0, '', null, null, ''], t = Math.max(ahoraS(), Math.abs(x[i]) + 1), m = meta(id);
    x[i] = on ? t : -t; x[2] = String(m.n || x[2]).slice(0, NOM_MAX); if (m.la != null && isFinite(m.la)) { x[3] = +(+m.la).toFixed(5); x[4] = +(+m.lo).toFixed(5); } x[5] = m.k || x[5];
    L[id] = x; guardaLocal(); pintaFicha(); sincLuego();
  }
  function fichaHtml(ll, p) {
    if (!ll) return ''; let id; try { id = notaId(ll, p); } catch (e) { return ''; }
    if (!ID_OK.test(id) || MALO.test(id)) return '';
    return `<div class="mlis" data-lid="${escH(id)}"><button type="button" data-li="0" class="${esta(id, 0) ? 'on' : ''}" aria-pressed="${esta(id, 0)}">${esta(id, 0) ? '✔ Hecho' : '☐ Hecho'}</button>` +
      `<button type="button" data-li="1" class="${esta(id, 1) ? 'on' : ''}" aria-pressed="${esta(id, 1)}">${esta(id, 1) ? '★ Favorito' : '☆ Favorito'}</button></div>`;
  }
  function pintaFicha() { const box = document.querySelector('#fichaC0 .mlis'); if (!box) return; const id = box.dataset.lid;
    box.querySelectorAll('[data-li]').forEach(b => { const i = +b.dataset.li, on = esta(id, i); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
      b.textContent = i === 0 ? (on ? '✔ Hecho' : '☐ Hecho') : (on ? '★ Favorito' : '☆ Favorito'); }); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.mlis [data-li]'); if (!b) return; e.preventDefault();
    const id = b.closest('.mlis').dataset.lid, i = +b.dataset.li, on = !esta(id, i); cambia(id, i, on);
    avisa(i === 0 ? (on ? '✔ Apuntado en «Hechos».' : 'Quitado de «Hechos».') : (on ? '★ Añadido a «Favoritos».' : 'Quitado de «Favoritos».'), 1800); }, true);

  // ---------- servidor ----------
  let CFG = null;
  async function config() { if (CFG) return CFG; const u = srv(); if (!u) return (CFG = {});
    try { const j = await (await fetch(u + '?a=config', {cache: 'no-cache'})).json(); CFG = (j && j.ok && j.cuentas) || {}; } catch (e) { return {}; }
    try { localStorage.setItem('e140-cfg', JSON.stringify(CFG)); } catch (e) {}
    return CFG; }
  // v3.88 (Rafael 2026-12-13 01:25: «tarda 4 o 5 segundos, debería salir al momento»): para la bienvenida se usa al momento la
  // última config guardada o, la primera vez, la de por defecto (Google sí, correo no; el ID de cliente es público). La del
  // servidor llega después: si dice que las cuentas están apagadas, se quita el recuadro.
  const CFG0 = {activas: true, google: true, correo: false, google_id: '184215009852-lft54p2rbdb7lct8dc44trtg6bats6k1.apps.googleusercontent.com'};
  const configYa = () => { if (CFG) return CFG; try { const x = JSON.parse(localStorage.getItem('e140-cfg') || 'null'); if (x && x.google_id) return x; } catch (e) {} return CFG0; };
  async function post(o, reintentos) { const f = reintentos ? (window.CM_FETCH || fetch) : fetch;
    const r = await f(srv(), {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(o)}); return r.json(); }
  const sesion = () => { try { const s = JSON.parse(localStorage.getItem(TK) || 'null'); return s && /^[0-9a-f]{64}$/.test(s.t) && +s.cad > Date.now() ? s : null; } catch (e) { return null; } };
  let ULT_EM = '';   // v3.89: correo de la cuenta de Google con la que se entra, sacado del id_token; SOLO en este navegador (no va al servidor)
  const correoDe = tok => { try { const p = JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))))); return typeof p.email === 'string' ? p.email.slice(0, 120) : ''; } catch (e) { return ''; } };
  const ponSesion = (j) => { try { localStorage.setItem(TK, JSON.stringify({t: j.token, id: j.cuenta.id, prov: j.cuenta.proveedor, cad: j.caduca, em: ULT_EM || ''})); } catch (e) {} ULT_EM = ''; };
  const quitaSesion = () => { try { localStorage.removeItem(TK); localStorage.removeItem(SK); } catch (e) {} };
  const azar = n => { const a = new Uint8Array(n); crypto.getRandomValues(a); return Array.from(a, x => ('0' + x.toString(16)).slice(-2)).join(''); };

  // Sincronizar: leer la nube, fusionar con lo de aquí, guardar aquí y subir SOLO los trozos que cambian (como mucho 8 por envío).
  let SINC = null, SINC_T = null, SINC_OTRA = false;
  function sincLuego(ms) { if (!sesion()) return; clearTimeout(SINC_T); SINC_T = setTimeout(sinc, ms == null ? 4000 : ms); }
  async function sinc() {
    const s = sesion(); if (!s || !srv()) return false; if (navigator.onLine === false) return false;
    if (SINC) { SINC_OTRA = true; return SINC; }
    SINC = (async () => {
      try {
        const r = await post({a: 'yo_leer', token: s.t}, true);
        if (!r || !r.ok) { if (r && r.error === 'sesion_cuenta') { quitaSesion(); pintaPanel(); avisa('Tu sesión ha caducado: vuelve a entrar para sincronizar. Tus listas siguen en este navegador.', 5000); } return false; }
        let nube = Object.create(null); const prev = {};
        for (let i = 0; i < NSH; i++) { const d = r.datos && r.datos['listas.' + i]; const v = d && d.valor && d.valor.v === 1 ? limpia(d.valor.m) : Object.create(null);
          prev[i] = JSON.stringify(trozos(v)[i]); nube = fusiona(nube, v); }
        L = poda(fusiona(L, nube)); guardaLocal(); pintaFicha();
        const t = trozos(L), varios = [];
        for (let i = 0; i < NSH; i++) { const j = JSON.stringify(t[i]); if (j === prev[i]) continue;
          if (j.length > SH_MAX) { avisa('Tus listas son demasiado grandes para guardarlas en la cuenta. Quita algunos sitios.', 5000); continue; }
          varios.push({clave: 'listas.' + i, valor: {v: 1, m: t[i]}}); }
        if (varios.length) { const w = await post({a: 'yo_guardar', token: s.t, varios}, true);
          if (!w || !w.ok) { if (w && w.error === 'limite') avisa('Has hecho muchos cambios seguidos: se sincronizará más tarde.', 4000); return false; } }
        try { localStorage.setItem(SK, String(Date.now())); } catch (e) {}
        pintaPanel(); return true;
      } catch (e) { return false; }
      finally { SINC = null; if (SINC_OTRA) { SINC_OTRA = false; sincLuego(1500); } }
    })();
    return SINC;
  }
  addEventListener('online', () => sincLuego(1000));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sincLuego(500); });

  // ---------- entrar: vuelta de Google o del enlace mágico ----------
  // La dirección de vuelta tiene que ser EXACTAMENTE una de las que admite el servidor (y la «URI de redirección» del cliente de Google).
  function vuelta() {
    if (location.hostname === 'cantermaps.com' || location.hostname === 'www.cantermaps.com') return 'https://cantermaps.com/';
    if (location.hostname === 'canterigeno.github.io') return 'https://canterigeno.github.io/mapa-actividades/' + (/[?&]pruebas\b/.test(location.search) ? '?pruebas' : '');
    return undefined;   // en local (pruebas): el servidor pone la suya
  }
  const redirGoogle = () => location.origin + location.pathname.replace(/index\.html$/, '');   // sin consulta: Google exige la dirección exacta registrada
  // abrir: true = abrir «Mis sitios» al terminar (enlace por correo, vuelta de la redirección); 'si-estaba' = solo repintarlo si ya está abierto.
  async function trasEntrar(j, como, abrir) {
    if (!j || !j.ok || !j.token) { const e = j && j.error; avisa(e === 'caducado' ? 'Ese enlace ya no vale (caduca a los 30 min y solo sirve una vez). Pide otro.' : e === 'desactivado' ? 'Las cuentas no están disponibles ahora.' : 'No se ha podido entrar. Prueba otra vez.', 5000); if (abrir === true) abrePanel(); return false; }
    ponSesion(j); eligeEntrada('cuenta'); cierraEntrada(); const n = Object.keys(L).length; await sinc();
    const em = (sesion() || {}).em; avisa(`✅ Has entrado con ${como}` + (em ? ` como ${em}` : '') + '.' + (n ? ' Tus listas de este navegador se han unido a las de tu cuenta.' : ''), 5500);
    if (abrir === true) abrePanel(); else pintaPanel();
    try { dispatchEvent(new Event('cm-sesion')); } catch (e) {}
    return true;
  }
  async function alVolver() {
    const h = location.hash || ''; let m;
    if ((m = /^#cuenta=([a-f0-9]{48})$/.exec(h))) {
      history.replaceState(null, '', location.pathname + location.search);
      try { await trasEntrar(await post({a: 'cuenta_enlace_ok', codigo: m[1]}), 'tu correo'); } catch (e) { avisa('Sin conexión: no se ha podido usar el enlace. Ábrelo otra vez con cobertura (vale 30 min).', 5000); }
    } else if (/^#(id_token|error|state)=/.test(h) || /[#&](id_token|error)=/.test(h)) {
      const q = new URLSearchParams(h.slice(1)); history.replaceState(null, '', location.pathname + location.search);
      let g = null; try { g = JSON.parse(sessionStorage.getItem(GK) || 'null'); sessionStorage.removeItem(GK); } catch (e) {}
      // v3.86: la redirección solo se usa si no carga el botón de Google; al volver se reabre «Mis sitios» (si se salió desde ahí).
      const reabre = () => { if (!g || g.desde !== 'bien') abrePanel(); };
      if (q.get('error')) { avisa('Has cancelado la entrada con Google.', 3000); reabre(); return; }
      if (!g || !q.get('state') || q.get('state') !== g.st || Date.now() - g.t > 10 * 60e3) { avisa('La entrada con Google no es válida o ha tardado demasiado. Prueba otra vez.', 4500); reabre(); return; }
      ULT_EM = correoDe(q.get('id_token') || ''); try { await trasEntrar(await post({a: 'cuenta_google', id_token: q.get('id_token') || '', nonce: g.n}), 'Google', g.desde !== 'bien'); } catch (e) { avisa('No se ha podido entrar con Google. Prueba otra vez.', 4000); reabre(); }
    }
  }
  const idOk = c => !!(c && c.google && /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(c.google_id || ''));
  // ALTERNATIVA (antes de v3.86 era la única): redirección a Google. La página entera se va y vuelve recargada.
  async function entraGoogle(desde) {
    const c = await config(); if (!idOk(c)) { avisa('La entrada con Google aún no está preparada.'); return; }
    const g = {n: azar(24), st: azar(16), t: Date.now(), desde: desde || 'panel'}; try { sessionStorage.setItem(GK, JSON.stringify(g)); } catch (e) { avisa('Este navegador no deja guardar la entrada. Prueba con el correo.'); return; }
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({client_id: c.google_id, response_type: 'id_token', scope: 'openid email',
      redirect_uri: redirGoogle(), nonce: g.n, state: g.st, prompt: 'select_account'}));
  }
  let ABIERTO = 0;
  async function pideEnlace(correo, trampa) {
    let disp = ''; try { disp = dispositivo(); } catch (e) {} if (!/^[a-z0-9]{6,16}$/.test(disp)) disp = azar(5);
    const o = {a: 'cuenta_correo', correo: String(correo || '').trim(), disp, abierto_ms: Date.now() - ABIERTO, trampa: trampa || ''}; const v = vuelta(); if (v) o.vuelta = v;
    let j; try { j = await post(o); } catch (e) { return 'Sin conexión: prueba otra vez con cobertura.'; }
    if (j && j.ok) return '';
    return ({correo: 'Esa dirección de correo no parece válida.', rapido: 'Espera un momento y vuelve a pulsar.', limite: 'Ya has pedido varios enlaces: mira tu correo (también en spam) o prueba más tarde.',
      limite_global: 'Hoy se han mandado demasiados enlaces. Prueba mañana o entra con Google.', correo_sin_permiso: 'La entrada por correo aún no está preparada.', desactivado: 'Las cuentas no están disponibles ahora.'})[j && j.error] || 'No se ha podido mandar el enlace. Prueba más tarde.';
  }

  // ---------- v3.86: Google Identity Services — entrar SIN SALIR del mapa (Rafael 2026-12-13 00:46) ----------
  // Botón oficial «Iniciar sesión con Google» en ventana emergente de Google / hoja de Android (FedCM); la página no se recarga.
  // Devuelve el «credential» (id_token JWT, ámbito openid) a esta misma página y se manda al servidor (acción cuenta_google con nonce).
  // No se lee ni se guarda el correo ni el nombre: el token se manda tal cual y se olvida. El script de Google se carga SOLO al
  // enseñar la bienvenida o «Mis sitios» sin sesión. Si no carga (bloqueado, sin red), queda la redirección de antes.
  const GSI_URL = 'https://accounts.google.com/gsi/client';
  let GSI_P = null, GSI_ID = '', GSI_N = '', GSI_DESDE = 'panel';
  const gsiListo = () => !!(window.google && google.accounts && google.accounts.id);
  function cargaGsi() {
    if (gsiListo()) return Promise.resolve(true); if (GSI_P) return GSI_P;
    GSI_P = new Promise(res => { const s = document.createElement('script'); s.src = GSI_URL; s.async = true;
      const t = setTimeout(() => res(gsiListo()), 9000);
      s.onload = () => { clearTimeout(t); res(gsiListo()); }; s.onerror = () => { clearTimeout(t); res(false); };
      document.head.appendChild(s); }).then(ok => { if (!ok) GSI_P = null; return ok; });
    return GSI_P;
  }
  async function iniciaGsi() {
    const c = CFG || configYa(); if (!idOk(c) || !await cargaGsi()) return false;   // v3.88: no espera al servidor
    if (GSI_ID !== c.google_id || !GSI_N) {   // un nonce nuevo para cada entrada
      GSI_N = azar(24); GSI_ID = c.google_id;
      // v4.11 (Rafael 2026-12-13 12:37, tablets): use_fedcm_for_button false — con FedCM el botón «Continuar como …» volvía a sacar el selector de cuentas
      try { google.accounts.id.initialize({client_id: c.google_id, callback: credencial, nonce: GSI_N, auto_select: false, cancel_on_tap_outside: true,
        context: 'signin', ux_mode: 'popup', itp_support: true, use_fedcm_for_prompt: true, use_fedcm_for_button: false}); } catch (e) { GSI_ID = ''; return false; }
    }
    return true;
  }
  async function credencial(r) {
    const tok = r && typeof r.credential === 'string' ? r.credential : '', n = GSI_N, desde = GSI_DESDE;
    GSI_N = '';   // el siguiente intento lleva nonce nuevo
    if (!/^[\w-]+\.[\w-]+\.[\w-]+$/.test(tok)) { avisa('No se ha podido entrar con Google. Prueba otra vez.', 4000); repinta(); return; }
    ULT_EM = correoDe(tok); avisa('Entrando con Google…', 2500);
    let j = null; try { j = await post({a: 'cuenta_google', id_token: tok, nonce: n}); } catch (e) { j = null; }
    if (!j) { avisa('No se ha podido entrar con Google (sin conexión con el servidor). Prueba otra vez.', 4500); repinta(); return; }
    const ok = await trasEntrar(j, 'Google', false);
    if (!ok) repinta(); else if (desde === 'panel' && $$('misD') && !$$('misD').hidden) pintaPanel();
  }
  function repinta() { try { pintaPanel(); } catch (e) {} try { pintaEntrada(); } catch (e) {} }
  // Pinta el botón oficial en «el»; si no carga, el botón de siempre (redirección).
  async function botonGoogle(el, desde, texto) {
    if (!el) return; el.innerHTML = '<p class="mpeq mgsiE">Cargando el botón de Google…</p>';
    const ok = await iniciaGsi(); if (!el.isConnected) return;
    if (!ok) { el.innerHTML = '<button type="button" class="mb mp" data-g="redir">Entrar con Google</button>'; el.querySelector('button').onclick = () => entraGoogle(desde); return; }
    el.innerHTML = ''; const w = Math.max(220, Math.min(400, Math.floor(el.clientWidth || 300)));
    const box = document.createElement('div'); box.className = 'mgsiB'; el.appendChild(box);
    box.addEventListener('pointerdown', () => { GSI_DESDE = desde; }, true); box.addEventListener('click', () => { GSI_DESDE = desde; }, true);
    try { google.accounts.id.renderButton(box, {type: 'standard', theme: 'filled_blue', size: 'large', shape: 'pill', text: texto || 'signin_with', logo_alignment: 'left', width: w, locale: 'es', click_listener: () => { GSI_DESDE = desde; }});
      // Por si Google no acepta el origen o el botón no responde: la vía de antes (redirección), discreta, debajo.
      const alt = document.createElement('button'); alt.type = 'button'; alt.className = 'mgsiAlt'; alt.textContent = '¿No funciona el botón? Entrar con Google por otra vía';
      alt.onclick = () => entraGoogle(desde); el.appendChild(alt); }
    catch (e) { el.innerHTML = '<button type="button" class="mb mp" data-g="redir">Entrar con Google</button>'; el.querySelector('button').onclick = () => entraGoogle(desde); }
  }

  // ---------- v3.86: BIENVENIDA de cuentas la primera vez (Rafael 2026-12-13 00:49) ----------
  // Solo con cuentas activas y sin sesión. Tres salidas: Google · correo (solo si config.correo) · invitado. Elegida una, no vuelve
  // (se guarda en este navegador); siempre se puede entrar desde ☰ → «★ Mis sitios». Si la bienvenida general (bienD) está abierta,
  // va DENTRO de ella (una sola ventana). No sale en pruebas automáticas (navigator.webdriver).
  const EK = 'e140-entrada';
  const elegida = () => { try { return !!localStorage.getItem(EK); } catch (e) { return true; } };
  function eligeEntrada(v) { try { localStorage.setItem(EK, v + ' ' + new Date().toISOString().slice(0, 10)); } catch (e) {} }
  const ENT_HTML = (c) => '<p class="entTx">Guarda tus <b>favoritos</b> y los sitios que ya has <b>hecho</b> y tenlos en todos tus dispositivos. Es opcional y gratis; no guardamos tu nombre ni tu correo.</p>' +
    (c.google ? '<div class="mgsi" id="entG"></div>' : '') +
    '<div id="entCo">' + (c.correo ? '<button type="button" class="mb" data-en="correo">✉ Entrar con correo electrónico</button>' : '') + '</div>' +
    '<button type="button" class="mb entInv" data-en="inv">Continuar como invitado</button><p class="mpeq">Como invitado, tus listas se guardan solo en este navegador. Puedes entrar cuando quieras desde ☰ → «★ Mis sitios».</p>';
  function cierraEntrada() {
    const d = $$('entD'); if (d) d.hidden = true;
    const b = $$('bienCu'); if (b) b.remove();
    try { google.accounts.id.cancel(); } catch (e) {}
  }
  function enganchaEntrada(box) {
    box.querySelectorAll('[data-en]').forEach(b => b.onclick = () => {
      if (b.dataset.en === 'inv') { eligeEntrada('invitado'); const enBien = !!b.closest('#bienD'); cierraEntrada(); if (enBien) { const ok = $$('bienOk'); if (ok) ok.click(); } avisa('Sigues como invitado: tus listas se guardan en este navegador.', 3000); }
      else if (b.dataset.en === 'correo') { eligeEntrada('correo'); cierraEntrada(); const bd = $$('bienD'); if (bd && !bd.hidden) { const ok = $$('bienOk'); if (ok) ok.click(); } abrePanel(); setTimeout(() => { const dt = document.querySelector('#misD details'); if (dt) { dt.open = true; const e = $$('misE'); if (e) e.focus(); } }, 400); }
    });
  }
  async function pintaEntrada() {
    const c = CFG || {}; const g = $$('entG'); if (g && !g.firstChild) botonGoogle(g, 'bien', 'continue_with');
  }
  function montaEntrada(c) {
    if ($$('entD')) return $$('entD');
    const d = document.createElement('div'); d.id = 'entD'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'entT');
    d.innerHTML = '<div class="bcj"><img src="logo-cantermaps.svg" alt="" class="entLogo" width="64" height="64"><h2 id="entT">Bienvenido a CanterMaps</h2>' + ENT_HTML(c) + '</div>';
    document.body.appendChild(d); enganchaEntrada(d); return d;
  }
  const otroDialogo = () => Array.from(document.querySelectorAll('[role=dialog]')).some(x => x.id !== 'entD' && !x.hidden && getComputedStyle(x).display !== 'none');
  async function bienvenidaCuentas(bienAlEmpezar) {
    if (navigator.webdriver || elegida() || sesion()) return;
    const bd = $$('bienD');
    if (bd && !bd.hidden && !$$('bienCu')) {   // v3.88: al momento, con la config guardada o la de por defecto
      const c0 = configYa();
      if (c0.activas && (c0.google || c0.correo)) {
        const box = document.createElement('div'); box.id = 'bienCu'; box.className = 'entBien'; box.innerHTML = ENT_HTML(c0);
        const cj = bd.querySelector('.bcj'), ref = bd.querySelector('.bcj > .actu'); if (ref) ref.after(box); else cj.prepend(box);
        try { cj.scrollTop = 0; } catch (e) {}
        enganchaEntrada(box); const g = $$('entG'); if (g && !g.firstChild && c0.google_id) botonGoogle(g, 'bien', 'continue_with');
        new MutationObserver((m, o) => { if (bd.hidden) { o.disconnect(); if (!elegida() && !sesion()) eligeEntrada('invitado'); const x = $$('bienCu'); if (x) x.remove(); try { google.accounts.id.cancel(); } catch (e) {} } }).observe(bd, {attributes: true, attributeFilter: ['hidden']});
        config().then(c => { if (!c.activas || !(c.google || c.correo)) { const x = $$('bienCu'); if (x) x.remove(); } else if (!bd.classList.contains('simple')) { unToque(); } });
        return;
      }
    }
    const c = await config(); if (!c.activas || !(c.google || c.correo) || elegida() || sesion()) return;
    if (bd && !bd.hidden) {   // primera visita: dentro de la bienvenida general, arriba (bajo el título); la ventana se sube al principio para que se vea
      if ($$('bienCu')) return;
      const box = document.createElement('div'); box.id = 'bienCu'; box.className = 'entBien'; box.innerHTML = ENT_HTML(c);
      const cj = bd.querySelector('.bcj'), ref = bd.querySelector('.bcj > .actu'); if (ref) ref.after(box); else cj.prepend(box);
      try { cj.scrollTop = 0; } catch (e) {}
      enganchaEntrada(box); pintaEntrada(); if (!bd.classList.contains('simple')) unToque();
      // si cierra la bienvenida con «Entendido» sin elegir, cuenta como invitado (no se le enseña otra ventana después)
      new MutationObserver((m, o) => { if (bd.hidden) { o.disconnect(); if (!elegida() && !sesion()) eligeEntrada('invitado'); const x = $$('bienCu'); if (x) x.remove(); try { google.accounts.id.cancel(); } catch (e) {} } }).observe(bd, {attributes: true, attributeFilter: ['hidden']});
      return;
    }
    if (bienAlEmpezar) return;   // la bienvenida general se cerró mientras cargaba: no enseñar otra ventana justo detrás (saldrá la próxima vez)
    CM_TURNO.pide('cuentas', 5, () => { if (otroDialogo() || elegida() || sesion()) return false;
      const d = montaEntrada(c); d.hidden = false; pintaEntrada(); unToque(); return true; });
  }
  async function unToque() {   // aviso automático «Continuar como …» de Google (si el navegador lo permite); auto_select desactivado
    if (!await iniciaGsi()) return; GSI_DESDE = 'bien';
    try { google.accounts.id.prompt(); } catch (e) {}
  }

  // ---------- panel «Mis sitios» ----------
  let PEST = 1;
  const CSS = '#misD{position:fixed;inset:0;z-index:1445;background:#000a;display:flex;align-items:center;justify-content:center;padding:16px}#misD[hidden]{display:none}' +
    '#misD .bcj{position:relative;background:var(--panel);color:var(--fg);border:1px solid var(--line);border-radius:14px;width:min(440px,100%);max-height:calc(100% - 32px);overflow:auto;padding:16px 18px;box-shadow:0 8px 28px #0009;font-size:15px;line-height:1.4}' +
    '#misD h2{margin:0 36px 8px 0;font-size:19px}#misD .mtab{display:flex;gap:6px;margin:0 0 8px}#misD .mtab button{flex:1;padding:8px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font-size:15px}#misD .mtab button.on{background:#e65100;border-color:#e65100;color:#fff;font-weight:700}' +
    '#misD .mli{list-style:none;margin:0;padding:0;max-height:45vh;overflow:auto}#misD .mli li{display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding:6px 0}#misD .mli li button.ir{flex:1;text-align:left;background:none;border:0;color:inherit;padding:2px 0;font-size:15px;cursor:pointer}#misD .mli small{display:block;opacity:.7}#misD .mli button.qx{flex:none;width:32px;height:32px;padding:0;border:1px solid var(--line);border-radius:50%;background:transparent;color:inherit}' +
    '#misD .mcu{margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}#misD .mcu button.mb{display:block;width:100%;margin:6px 0;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--fg);font-size:15px}#misD .mcu button.mp{background:#1565c0;border-color:#1565c0;color:#fff;font-weight:700}' +
    '#misD .mcu input[type=email]{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:9px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font-size:16px}#misD .mtr{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}#misD .mpeq{font-size:.85em;opacity:.8}#misD details summary{cursor:pointer;margin:6px 0}#misD .mrojo{color:#c62828;border-color:#c62828!important}' +
    '.mlis{display:flex;gap:8px;margin:10px 0 4px}.mlis button{flex:1;padding:9px 6px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--fg);font-size:15px;cursor:pointer}.mlis button.on{background:#2e7d32;border-color:#2e7d32;color:#fff;font-weight:700}.mlis button[data-li="1"].on{background:#f9a825;border-color:#f9a825;color:#3e2700}#btnMios{font-size:19px;color:#f9a825}' +
    '.mgsi{min-height:48px;margin:8px 0;display:flex;flex-direction:column;align-items:center}.mgsiAlt{margin:6px 0 0;padding:8px 4px;min-height:40px;border:0;background:none;color:inherit;opacity:.75;font-size:14px;text-decoration:underline;cursor:pointer}.mgsiB{display:flex;justify-content:center;width:100%}.mgsiE{text-align:center;width:100%}.mgsi button.mb{min-height:48px;font-size:16px}' +
    '#entD{position:fixed;inset:0;z-index:1446;background:#000a;display:flex;align-items:center;justify-content:center;padding:16px}#entD[hidden]{display:none}' +
    '#entD .bcj{position:relative;background:var(--panel);color:var(--fg);border:1px solid var(--line);border-radius:14px;width:min(420px,100%);max-height:calc(100% - 32px);overflow:auto;padding:18px 20px;box-shadow:0 8px 28px #0009;font-size:16px;line-height:1.4;text-align:center}' +
    '#entD h2{margin:4px 0 8px;font-size:20px}.entLogo{display:block;margin:0 auto}#entD .mpeq,.entBien .mpeq{font-size:.85em;opacity:.8}' +
    '#entD button.entInv,.entBien button.entInv{background:#2e7d32!important;border-color:#2e7d32!important;color:#fff!important}' +
    '#entD button.mb,.entBien button.mb{display:block;width:100%;min-height:48px;margin:8px 0;padding:11px;border:1px solid var(--line);border-radius:24px;background:var(--bg);color:var(--fg);font-size:16px;font-weight:600}' +
    '.entBien{margin:8px 0 12px;padding:10px 12px;border:1px solid #1565c0;border-radius:12px;background:var(--bg);text-align:center}.entBien .entTx{margin:0 0 6px}';
  function montaPanel() {
    if ($$('misD')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const d = document.createElement('div'); d.id = 'misD'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'misT');
    d.innerHTML = '<div class="bcj"><button type="button" class="cafex" id="misX" aria-label="Cerrar" title="Cerrar">✕</button><h2 id="misT">Mis sitios</h2>' +
      '<div class="mtab" role="tablist"><button type="button" data-pe="1" role="tab">★ Favoritos <span id="misN1"></span></button><button type="button" data-pe="0" role="tab">✔ Hechos <span id="misN0"></span></button></div>' +
      '<ul class="mli" id="misL"></ul><div class="mcu" id="misCu"></div></div>';
    document.body.appendChild(d);
    d.addEventListener('click', e => { if (e.target === d) cierraPanel(); });
    $$('misX').onclick = cierraPanel;
    d.querySelectorAll('[data-pe]').forEach(b => b.onclick = () => { PEST = +b.dataset.pe; pintaPanel(); });
    $$('misL').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const li = b.closest('li'), id = li && li.dataset.id; if (!id || !L[id]) return;
      if (b.classList.contains('qx')) { cambia(id, PEST, false); pintaPanel(); return; }
      irA(id); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) cierraPanel(); });
    const top = $$('btnInfo'); if (top && !$$('btnMios')) { const b = document.createElement('button'); b.id = 'btnMios'; b.type = 'button'; b.className = 'info'; b.title = 'Mis sitios: hechos y favoritos'; b.setAttribute('aria-label', 'Mis sitios: hechos y favoritos'); b.textContent = '★'; b.onclick = abrePanel; top.parentNode.insertBefore(b, top); }
  }
  function irA(id) {
    const x = L[id]; cierraPanel(); let p = null; try { p = typeof puntoPorId === 'function' ? puntoPorId(id) : P.find(y => y.id === id); } catch (e) {}   // v4.24: alias de duplicados
    try { if (p) { map.setView([p.la, p.lo], Math.max(map.getZoom(), 14)); fichaDe(p); return; }
      if (x[3] != null) { map.setView([x[3], x[4]], Math.max(map.getZoom(), 15)); abreFicha(`<b>${escH(x[2] || 'Sitio')}</b><br><small>De tus listas. Toca el punto en el mapa para ver su ficha completa.</small>`, [x[3], x[4]], null); } } catch (e) {}
  }
  const fechaS = s => { try { return new Date(Math.abs(s) * 1000).toLocaleDateString('es-ES', {day: 'numeric', month: 'short', year: 'numeric'}); } catch (e) { return ''; } };
  async function pintaPanel() {
    const d = $$('misD'); if (!d || d.hidden) return;
    const lista = i => Object.keys(L).filter(id => L[id][i] > 0).sort((a, b) => L[b][i] - L[a][i]);
    $$('misN1').textContent = '(' + lista(1).length + ')'; $$('misN0').textContent = '(' + lista(0).length + ')';
    d.querySelectorAll('[data-pe]').forEach(b => { b.classList.toggle('on', +b.dataset.pe === PEST); b.setAttribute('aria-selected', String(+b.dataset.pe === PEST)); });
    const ids = lista(PEST), tipo = k => { try { return /^P/.test(k) && BNOM[k.slice(1)] ? BNOM[k.slice(1)] : ''; } catch (e) { return ''; } };
    $$('misL').innerHTML = ids.length ? ids.map(id => { const x = L[id]; return `<li data-id="${escH(id)}"><button type="button" class="ir">${escH(x[2] || 'Sitio')}<small>${escH([tipo(x[5]), (PEST ? 'añadido el ' : 'hecho, apuntado el ') + fechaS(x[PEST])].filter(Boolean).join(' · '))}</small></button><button type="button" class="qx" title="Quitar" aria-label="Quitar ${escH(x[2] || 'sitio')} de la lista">✕</button></li>`; }).join('')
      : `<li><small>${PEST ? 'Aún no tienes favoritos. En la ficha de cualquier sitio pulsa «☆ Favorito».' : 'Aún no has apuntado nada. En la ficha de un sitio donde ya has estado pulsa «☐ Hecho».'}</small></li>`;
    const cu = $$('misCu'), s = sesion(), c = await config();
    if (!c.activas) { cu.innerHTML = '<p class="mpeq">Se guardan en este navegador. Si borras los datos del navegador, se pierden.</p>'; return; }
    if (s) { const u = +localStorage.getItem(SK) || 0;
      cu.innerHTML = `<p>✅ Sesión iniciada (${s.prov === 'google' ? 'con Google' : 'con tu correo'}${s.em ? ': <b>' + escH(s.em) + '</b>' : ''}). Tus listas se sincronizan entre tus dispositivos.<br><span class="mpeq">${u ? 'Última sincronización: ' + new Date(u).toLocaleString('es-ES', {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}) : 'Aún sin sincronizar.'}</span></p>` +
        '<button type="button" class="mb" data-cu="sinc">🔄 Sincronizar ahora</button><button type="button" class="mb" data-cu="salir">Cerrar sesión en este dispositivo</button>' +
        '<details><summary class="mpeq">Más opciones de la cuenta</summary><button type="button" class="mb" data-cu="todas">Cerrar sesión en todos mis dispositivos</button><button type="button" class="mb" data-cu="exportar">⬇ Descargar todos mis datos</button><button type="button" class="mb mrojo" data-cu="borrar">Borrar mi cuenta</button>' +
        '<p class="mpeq">No guardamos tu nombre, tu correo ni ninguna contraseña: solo una huella del identificador con el que entras y tus listas.</p></details>';
    } else {
      cu.innerHTML = '<p class="mpeq">Ahora se guardan solo en este navegador. <b>Opcional:</b> entra para tenerlos en todos tus dispositivos y no perderlos. No hace falta contraseña y no guardamos tu nombre ni tu correo.</p>' +
        (c.google ? '<div class="mgsi" id="misG"></div>' : '') +
        (c.correo ? '<details><summary>Entrar con un enlace por correo</summary><form id="misF"><input type="email" id="misE" required maxlength="120" autocomplete="email" placeholder="tu@correo.com" aria-label="Tu correo"><input class="mtr" id="misTr" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit" class="mb">Mandarme el enlace</button><p class="mpeq" id="misFm">Te llega un enlace que vale 30 minutos y una sola vez. Tu correo solo se usa para mandarlo: no se guarda.</p></form></details>' : '') +
        (!c.google && !c.correo ? '<p class="mpeq">La entrada con cuenta aún no está preparada.</p>' : '');
      const f = $$('misF'); if (f) f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('button'); b.disabled = true; $$('misFm').textContent = 'Mandando…';
        const err = await pideEnlace($$('misE').value, $$('misTr').value); b.disabled = false;
        $$('misFm').textContent = err || '📧 Enlace enviado. Mira tu correo (también en spam) y ábrelo en ESTE navegador. Vale 30 minutos.'; };
    }
    cu.querySelectorAll('[data-cu]').forEach(b => b.onclick = () => accion(b.dataset.cu, b));
    if (!s && c.google) botonGoogle($$('misG'), 'panel', 'signin_with');
  }
  async function accion(a, b) {
    const s = sesion();
    if (a === 'google') return entraGoogle('panel');
    if (!s) return pintaPanel();
    b.disabled = true;
    try {
      if (a === 'sinc') { avisa(await sinc() ? '🔄 Sincronizado.' : 'No se ha podido sincronizar ahora.', 2500); }
      else if (a === 'salir' || a === 'todas') { if (a === 'todas' && !confirm('¿Cerrar la sesión en TODOS tus dispositivos?')) return; await sinc();
        try { await post({a: a === 'todas' ? 'cuenta_salir_todas' : 'cuenta_salir', token: s.t}); } catch (e) {}
        quitaSesion(); avisa('Sesión cerrada. Tus listas se quedan en este navegador.', 3500); }
      else if (a === 'exportar') { const j = await post({a: 'cuenta_exportar', token: s.t}, true); if (!j || !j.ok) { avisa('No se han podido descargar tus datos ahora.'); return; }
        const el = document.createElement('a'); el.href = URL.createObjectURL(new Blob([JSON.stringify(j, null, 2)], {type: 'application/json'})); el.download = 'cantermaps-mis-datos-' + new Date().toISOString().slice(0, 10) + '.json'; el.click(); setTimeout(() => URL.revokeObjectURL(el.href), 3000); }
      else if (a === 'borrar') { if (!confirm('¿Borrar tu cuenta y todo lo guardado en ella? No se puede deshacer. Tus listas se quedan solo en este navegador.')) return;
        const j = await post({a: 'cuenta_borrar', token: s.t}); if (!j || !j.ok) { avisa('No se ha podido borrar ahora. Prueba más tarde.'); return; } quitaSesion(); avisa('Cuenta borrada. En el servidor no queda nada tuyo.', 4000); }
    } finally { b.disabled = false; pintaPanel(); }
  }
  function abrePanel() { montaPanel(); ABIERTO = Date.now(); $$('misD').hidden = false; pintaPanel(); sincLuego(300); }
  function cierraPanel() { const d = $$('misD'); if (d) d.hidden = true; }

  async function salir() {   // v3.84: «Cerrar sesión» al final del menú ☰ (Rafael 2026-12-13 00:45)
    const s = sesion(); if (!s) return; try { await sinc(); } catch (e) {}
    try { await post({a: 'cuenta_salir', token: s.t}); } catch (e) {}
    try { localStorage.setItem('e140-listas-salida', JSON.stringify({v: 1, m: L, t: Date.now()})); } catch (e) {}   // copia por si no se llegó a sincronizar
    quitaSesion(); L = Object.create(null); guardaLocal(); try { pintaFicha(); } catch (e) {}   // v3.89: al salir se vacían las listas de este navegador (ya están en la cuenta): si entra otra cuenta, no hereda las de la anterior
    try { google.accounts.id.disableAutoSelect(); } catch (e) {}
    avisa('Sesión cerrada. Tus listas siguen guardadas en tu cuenta.', 3500); try { pintaPanel(); } catch (e) {}
  }
  window.CM_LISTAS = {fichaHtml, abrePanel, sinc, fusiona, salir, conSesion: () => !!sesion(), _L: () => L, _credencial: credencial};   // _credencial: solo para pruebas automáticas
  const arranca = () => { montaPanel(); alVolver(); if (sesion()) sincLuego(2500);
    const bd = $$('bienD'), bienAlEmpezar = !!(bd && !bd.hidden); bienvenidaCuentas(bienAlEmpezar); setTimeout(() => bienvenidaCuentas(bienAlEmpezar || !!(bd && !bd.hidden)), 150);
    if (!sesion() && !elegida()) { cargaGsi(); }
    if (bd) new MutationObserver((m, o) => { if (!bd.hidden) { o.disconnect(); bienvenidaCuentas(true); } }).observe(bd, {attributes: true, attributeFilter: ['hidden']}); };
  addEventListener('hashchange', alVolver);   // enlace abierto en una pestaña donde el mapa ya estaba abierto
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
})();
