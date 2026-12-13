// CanterMaps v4.05 (2026-12-13, Rafael por voz 11:10): menú ☰ «🥾 Mis tracks GPX». Cada persona sube SUS archivos GPX y se le pintan
// en el mapa. PERSONAL: se guardan SOLO en este navegador (IndexedDB), no se suben a ningún servidor ni los ve nadie más.
// Lee tracks (trk/trkseg/trkpt), rutas (rte/rtept) y waypoints (wpt). Cada track: mostrar/ocultar, centrar y borrar.
(() => {
  const DB = 'cm-gpx', ST = 'tracks', COLS = ['#d81b60', '#1e88e5', '#8e24aa', '#f4511e', '#00897b', '#6d4c41', '#3949ab', '#c0ca33'];
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  let db = null, L0 = [], capas = {};
  const abreDB = () => db ? Promise.resolve(db) : new Promise((ok, ko) => { try { const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST, {keyPath: 'id'}); r.onsuccess = () => ok(db = r.result); r.onerror = () => ko(r.error); } catch (x) { ko(x); } });
  const tx = (modo, f) => abreDB().then(d => new Promise((ok, ko) => { const t = d.transaction(ST, modo), s = t.objectStore(ST), r = f(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }));
  const todos = () => tx('readonly', s => s.getAll());
  const guarda = o => tx('readwrite', s => s.put(o));
  const borra = id => tx('readwrite', s => s.delete(id));

  // --- lectura del GPX ---
  function leeGpx(txt, nomArchivo) {
    const x = new DOMParser().parseFromString(txt, 'application/xml');
    if (x.getElementsByTagName('parsererror').length) throw new Error('No es un GPX válido');
    const pt = n => { const la = +n.getAttribute('lat'), lo = +n.getAttribute('lon'); return isFinite(la) && isFinite(lo) ? [+la.toFixed(6), +lo.toFixed(6)] : null; };
    const hijo = (n, t) => { const c = n.getElementsByTagName(t)[0]; return c ? c.textContent.trim() : ''; };
    const lin = [];
    for (const s of x.getElementsByTagName('trkseg')) { const a = [...s.getElementsByTagName('trkpt')].map(pt).filter(Boolean); if (a.length > 1) lin.push(a); }
    for (const r of x.getElementsByTagName('rte')) { const a = [...r.getElementsByTagName('rtept')].map(pt).filter(Boolean); if (a.length > 1) lin.push(a); }
    const wp = [...x.getElementsByTagName('wpt')].map(n => { const p = pt(n); return p ? {ll: p, n: hijo(n, 'name') || hijo(n, 'desc')} : null; }).filter(Boolean).slice(0, 500);
    if (!lin.length && !wp.length) throw new Error('El archivo no tiene tracks, rutas ni waypoints');
    const meta = x.getElementsByTagName('metadata')[0], trk = x.getElementsByTagName('trk')[0];
    const nom = (trk && hijo(trk, 'name')) || (meta && hijo(meta, 'name')) || nomArchivo.replace(/\.gpx$/i, '');
    let km = 0; lin.forEach(a => { for (let i = 1; i < a.length; i++) km += map.distance(a[i - 1], a[i]) / 1000; });
    return {nom, lin, wp, km: Math.round(km * 10) / 10};
  }

  // --- pintar ---
  function pinta(t) {
    quita(t.id); const g = L.featureGroup();
    t.lin.forEach(a => {
      L.polyline(a, {color: '#fff', weight: 7, opacity: .8, interactive: false}).addTo(g);
      L.polyline(a, {color: t.col, weight: 4, opacity: .95}).bindPopup(`<b>${e(t.nom)}</b><br><small>Tu track GPX (solo en este móvil) · ${t.km} km</small>`).addTo(g);
    });
    const p0 = t.lin[0] && t.lin[0][0], l = t.lin[t.lin.length - 1], p1 = l && l[l.length - 1];
    if (p0) L.circleMarker(p0, {radius: 7, color: '#fff', weight: 2, fillColor: '#2e7d32', fillOpacity: 1}).bindTooltip('Inicio: ' + t.nom).addTo(g);
    if (p1) L.circleMarker(p1, {radius: 7, color: '#fff', weight: 2, fillColor: '#c62828', fillOpacity: 1}).bindTooltip('Final: ' + t.nom).addTo(g);
    t.wp.forEach(w => L.circleMarker(w.ll, {radius: 5, color: t.col, weight: 2, fillColor: '#fff', fillOpacity: 1}).bindTooltip(e(w.n || 'Waypoint')).addTo(g));
    g.addTo(map); capas[t.id] = g;
  }
  function quita(id) { if (capas[id]) { map.removeLayer(capas[id]); delete capas[id]; } }
  const centra = t => { const g = capas[t.id]; if (g) { try { map.fitBounds(g.getBounds(), {padding: [30, 30], maxZoom: 16}); } catch (x) {} } };

  // --- diálogo ---
  const css = `#gxD{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto}
#gxD[hidden]{display:none}#gxD .gxc{background:var(--panel,#fff);color:var(--fg,#222);width:min(620px,100%);min-height:100%;padding:10px 16px 24px;box-sizing:border-box}
@media(min-width:760px){#gxD .gxc{min-height:auto;margin:24px 0;border-radius:10px}}
#gxD h2{margin:4px 0 6px;font-size:1.25em}#gxD .gxx{float:right;font-size:1.2em;padding:4px 12px;min-height:40px}
#gxD .gxsub{display:block;margin:10px 0;padding:12px;text-align:center;border:2px dashed #1e88e5;border-radius:10px;font-weight:600;cursor:pointer}
#gxD .gxt{border:1px solid var(--line,#ccc);border-radius:8px;padding:8px 10px;margin:8px 0}#gxD .gxt b{display:block}
#gxD .gxt .gxb{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#gxD .gxt button{min-height:36px}
#gxD .gxsw{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin-right:6px}`;
  function dialogo() {
    let D = document.getElementById('gxD'); if (D) return D;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    D = document.createElement('div'); D.id = 'gxD'; D.hidden = true; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true');
    D.innerHTML = `<div class="gxc"><button type="button" class="gxx" aria-label="Cerrar">✕</button><h2>🥾 Mis tracks GPX</h2>
<p><small>Sube un archivo .gpx (de Wikiloc, tu reloj, una reseña…) y se pinta en el mapa. <b>Es solo tuyo:</b> se guarda en este navegador, no se sube a ningún sitio y nadie más lo ve. Si borras los datos del navegador, se pierden.</small></p>
<label class="gxsub">📂 Subir archivo GPX<input type="file" accept=".gpx,application/gpx+xml,application/xml,text/xml" multiple hidden></label>
<div class="gxl"></div></div>`;
    document.body.appendChild(D);
    D.querySelector('.gxx').onclick = () => { D.hidden = true; };
    D.addEventListener('click', ev => { if (ev.target === D) D.hidden = true; });
    D.querySelector('input[type=file]').onchange = async ev => {
      const fs = [...ev.target.files]; ev.target.value = ''; let ult = null;
      for (const f of fs) {
        try {
          if (f.size > 15e6) throw new Error('archivo de más de 15 MB');
          const t = leeGpx(await f.text(), f.name);
          t.id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); t.col = COLS[L0.length % COLS.length]; t.vis = true; t.fecha = new Date().toISOString();
          await guarda(t); L0.push(t); pinta(t); ult = t;
        } catch (x) { (window.aviso || alert)('«' + f.name + '»: ' + (x && x.message || x), 5000); }
      }
      lista(); if (ult) { D.hidden = true; centra(ult); }
    };
    D.querySelector('.gxl').addEventListener('click', async ev => {
      const b = ev.target.closest('button[data-g]'); if (!b) return; const t = L0.find(x => x.id === b.dataset.id); if (!t) return;
      if (b.dataset.g === 'ver') { t.vis = !t.vis; await guarda(t); t.vis ? pinta(t) : quita(t.id); lista(); }
      else if (b.dataset.g === 'ir') { if (!t.vis) { t.vis = true; await guarda(t); pinta(t); lista(); } D.hidden = true; centra(t); }
      else if (b.dataset.g === 'borra') {
        if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = '¿Seguro? Toca otra vez'; setTimeout(() => { if (b.isConnected) { b.dataset.ok = ''; b.textContent = '🗑 Borrar'; } }, 4000); return; }
        await borra(t.id); quita(t.id); L0 = L0.filter(x => x !== t); lista(); }
    });
    return D;
  }
  function lista() {
    const D = dialogo(), c = D.querySelector('.gxl');
    c.innerHTML = L0.length ? L0.map(t => `<div class="gxt"><b><span class="gxsw" style="background:${t.col}"></span>${e(t.nom)}</b><small>${t.km} km${t.wp.length ? ' · ' + t.wp.length + ' waypoints' : ''} · subido el ${new Date(t.fecha).toLocaleDateString('es-ES')}</small>
<div class="gxb"><button type="button" data-g="ir" data-id="${t.id}">🗺 Ver en el mapa</button><button type="button" data-g="ver" data-id="${t.id}">${t.vis ? '🙈 Ocultar' : '👁 Mostrar'}</button><button type="button" data-g="borra" data-id="${t.id}">🗑 Borrar</button></div></div>`).join('')
      : '<p><small>Todavía no has subido ningún track.</small></p>';
  }
  window.cmGpxLineas = () => L0.filter(t => t.vis).map(t => ({col: t.col, nom: t.nom, lin: t.lin}));   // v4.16: el formulario de proponer/editar los pinta en su mapa pequeño
  window.cmMisGpx = () => { const D = dialogo(); lista(); D.hidden = false; };
  // al arrancar: pinta los que estaban visibles
  const arranca = () => { if (typeof map === 'undefined' || !window.L) return setTimeout(arranca, 500);
    todos().then(a => { L0 = (a || []).sort((x, y) => String(x.fecha).localeCompare(String(y.fecha))); L0.filter(t => t.vis).forEach(pinta); }).catch(() => {}); };
  arranca();
})();
