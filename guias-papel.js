// CanterMaps v3.96 (2026-12-13, tarea guías en papel — Rafael por voz 01:44–01:50): menú ☰ «📚 Guías en papel».
// Lista de todas las guías de guias-papel.json con filtro por actividad y provincia/zona, buscador y «Ver en el mapa»
// (puntos de guias-papel-puntos.json; las guías de provincia/comarca, con su recuadro). Solo datos del libro y dónde conseguirlo.
(() => {
  const ACTS = [['barrancos', 'Barrancos'], ['cuevas', 'Cuevas'], ['ferratas', 'Ferratas'], ['deportiva', 'Escalada deportiva'], ['clasica', 'Escalada clásica'],
    ['bloque', 'Boulder'], ['alpinismo', 'Alpinismo y crestas'], ['raquetas', 'Raquetas'], ['esqui', 'Esquí de travesía']];
  const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const nrm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  let J = null, P = null, act = '', prov = '', q = '', capa = null;
  const tiene = (g, a) => { const A = g.actividades || [], E = g.estilos || [];
    if (a === 'deportiva') return A.includes('escalada') && (!E.length || E.includes('deportiva'));
    if (a === 'clasica') return A.includes('escalada') && (!E.length || E.includes('clasica') || E.includes('clásica'));
    if (a === 'bloque') return A.includes('bloque') || E.includes('boulder');
    if (a === 'esqui') return A.includes('esqui');
    return A.includes(a); };
  const carga = () => J ? Promise.resolve(J) : (window.CM_GUIAS ? Promise.resolve(window.CM_GUIAS) : fetch('guias-papel.json', {cache: 'no-cache'}).then(r => r.json())).then(j => (J = j));
  const cargaP = () => P ? Promise.resolve(P) : fetch('guias-papel-puntos.json', {cache: 'no-cache'}).then(r => r.json()).then(j => (P = j.guias || {}));
  const css = `#gpD{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto}
#gpD[hidden]{display:none}#gpD .gpc{background:var(--panel,#fff);color:var(--fg,#222);width:min(720px,100%);min-height:100%;padding:10px 16px 24px;box-sizing:border-box}
@media(min-width:760px){#gpD .gpc{min-height:auto;margin:24px 0;border-radius:10px}}
#gpD h2{margin:4px 0 6px;font-size:1.25em}#gpD .gpx{float:right;font-size:1.2em;padding:4px 12px;min-height:40px}
#gpD input,#gpD select{width:100%;box-sizing:border-box;font-size:16px;padding:8px;margin:4px 0;border:1px solid #999;border-radius:6px;background:var(--bg,#fff);color:var(--fg,#222)}
#gpD .gpch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#gpD .gpch button{font-size:.88em;padding:6px 10px;min-height:34px;border-radius:16px;border:1px solid #999;background:transparent;color:inherit}
#gpD .gpch button[aria-pressed=true]{background:#1565c0;color:#fff;border-color:#1565c0}
#gpD .gpn{font-size:.9em;opacity:.85;margin:4px 0}
#gpD .gpg{border:1px solid #1e88e5;border-radius:8px;background:#e3f2fd;color:#0d3c61;padding:8px 10px;margin:8px 0}
#gpD .gpg b{display:block}#gpD .gpg a{color:#1565c0;font-weight:600}#gpD .gpg .gpz{font-size:.85em;margin:3px 0}
#gpD .gpg button{margin-top:6px;padding:6px 10px;min-height:36px;border-radius:6px;border:1px solid #1565c0;background:#1565c0;color:#fff;font-weight:600}
#gpD .gpg button[disabled]{opacity:.5}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #gpD .gpg{background:#16202a;color:#cfe3f5;border-color:#2c4357}:root:not([data-theme="light"]) #gpD .gpg a{color:#7fb8ec}}
:root[data-theme="dark"] #gpD .gpg{background:#16202a;color:#cfe3f5;border-color:#2c4357}:root[data-theme="dark"] #gpD .gpg a{color:#7fb8ec}
#gpV{position:fixed;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));z-index:1200;background:#1565c0;color:#fff;border-radius:20px;padding:8px 12px;font-size:.9em;box-shadow:0 2px 8px rgba(0,0,0,.3);display:flex;gap:8px;align-items:center;max-width:calc(100% - 32px)}
#gpV button{background:#fff;color:#1565c0;border:0;border-radius:14px;padding:4px 10px;font-weight:700;min-height:30px}`;
  let D = null;
  function dialogo() {
    if (D) return D;
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    D = document.createElement('div'); D.id = 'gpD'; D.hidden = true; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true'); D.setAttribute('aria-labelledby', 'gpT');
    D.innerHTML = `<div class="gpc"><button type="button" class="gpx" aria-label="Cerrar">✕</button><h2 id="gpT">📚 Guías en papel</h2>
<p class="gpn">Libros de barrancos, cuevas, ferratas, escalada, alpinismo, raquetas y esquí de travesía: datos del libro y dónde conseguirlo. El contenido es de sus autores y editoriales.</p>
<input id="gpQ" type="search" placeholder="Buscar por título, autor o zona…" aria-label="Buscar guía">
<div class="gpch" id="gpA" role="group" aria-label="Actividad"></div>
<select id="gpP" aria-label="Provincia o zona"></select><p class="gpn" id="gpNum"></p><div id="gpL">Cargando…</div></div>`;
    document.body.append(D);
    D.querySelector('.gpx').onclick = cierra; D.addEventListener('click', ev => { if (ev.target === D) cierra(); });
    addEventListener('keydown', ev => { if (ev.key === 'Escape' && !D.hidden) cierra(); });
    const A = D.querySelector('#gpA');
    [['', 'Todas'], ...ACTS].forEach(([k, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset.a = k; b.setAttribute('aria-pressed', String(k === act));
      b.onclick = () => { act = k; A.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.a === act))); pinta(); }; A.append(b); });
    let t; D.querySelector('#gpQ').addEventListener('input', ev => { clearTimeout(t); t = setTimeout(() => { q = ev.target.value; pinta(); }, 150); });
    D.querySelector('#gpP').onchange = ev => { prov = ev.target.value; pinta(); };
    D.querySelector('#gpL').addEventListener('click', ev => { const b = ev.target.closest('button[data-g]'); if (b) verMapa(b.dataset.g); });
    return D;
  }
  function pinta() {
    if (!J) return; const gs = J.guias || [], nq = nrm(q).trim();
    const sel = D.querySelector('#gpP');
    if (!sel.options.length) { const ps = {}; gs.forEach(g => (g.provincias || []).forEach(p => ps[p] = (ps[p] || 0) + 1));
      sel.innerHTML = '<option value="">Todas las provincias y zonas</option>' + Object.keys(ps).sort((a, b) => a.localeCompare(b, 'es')).map(p => `<option value="${e(p)}">${e(p)} (${ps[p]})</option>`).join(''); }
    const L = gs.filter(g => (!act || tiene(g, act)) && (!prov || (g.provincias || []).includes(prov))
      && (!nq || nrm([g.titulo, (g.autores || []).join(' '), g.editorial, (g.cubre || []).join(' '), (g.provincias || []).join(' ')].join(' ')).includes(nq)))
      .sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
    D.querySelector('#gpNum').textContent = L.length + (L.length === 1 ? ' guía' : ' guías');
    D.querySelector('#gpL').innerHTML = L.map(g => { const ds = (g.donde || []).filter(d => d && /^https?:\/\//i.test(d.u)), n = (g.ids || []).length, z = (g.idsz || []).length;
      return `<div class="gpg"><b>📖 ${e(g.titulo)}</b>${e([(g.autores || []).join(', '), g.editorial, g.anio, g.isbn ? 'ISBN ' + g.isbn : ''].filter(Boolean).join(' · '))}`
        + `<div class="gpz">${e((g.actividades || []).map(a => (ACTS.find(x => x[0] === a) || [a, a === 'escalada' ? 'Escalada' : a])[1]).join(', '))}${(g.provincias || []).length ? ' · ' + e(g.provincias.join(', ')) : ''}</div>`
        + ((g.cubre || []).length ? `<div class="gpz">Cubre: ${e(g.cubre.slice(0, 14).join(', '))}${g.cubre.length > 14 ? '…' : ''}</div>` : '')
        + (ds.length ? `<div>Dónde conseguirla: ${ds.map(d => `<a href="${e(d.u)}" target="_blank" rel="noopener">${e(d.t || 'tienda')}</a>`).join(' · ')}</div>` : '')
        + `<button type="button" data-g="${e(g.id)}"${n || z ? '' : ' disabled'}>📍 Ver en el mapa${n ? ` (${n})` : z ? ' (zona)' : ' (sin sitios)'}</button></div>`; }).join('') || '<p>No hay guías con ese filtro.</p>';
  }
  function quitaCapa() { if (capa && typeof map !== 'undefined') map.removeLayer(capa); capa = null; const v = document.getElementById('gpV'); if (v) v.remove(); }
  function verMapa(id) {
    const g = (J.guias || []).find(x => x.id === id); if (!g || !window.L || typeof map === 'undefined') return;
    cargaP().then(P => { const p = P[id]; if (!p) return; quitaCapa(); capa = L.layerGroup(); const B = [];
      if (p.z) { const r = L.rectangle([[p.z[0], p.z[1]], [p.z[2], p.z[3]]], {color: '#1565c0', weight: 2, dashArray: '6 6', fillOpacity: .06, interactive: false}); capa.addLayer(r); B.push([p.z[0], p.z[1]], [p.z[2], p.z[3]]); }
      (p.p || []).forEach(([la, lo, n]) => { B.push([la, lo]); capa.addLayer(L.circleMarker([la, lo], {radius: 9, color: '#0d47a1', weight: 3, fillColor: '#42a5f5', fillOpacity: .55}).bindTooltip(n || '', {direction: 'top'})); });
      capa.addTo(map); cierra();
      if (B.length) map.fitBounds(L.latLngBounds(B).pad(.15), {maxZoom: 13});
      const v = document.createElement('div'); v.id = 'gpV'; v.innerHTML = `<span>📖 ${e(g.titulo)}: ${(p.p || []).length} sitios${p.z ? ` · recuadro: guía de la zona (${p.z[4]})` : ''}</span><button type="button">Quitar</button>`;
      v.querySelector('button').onclick = quitaCapa; document.body.append(v);
    }).catch(() => alert('No se han podido cargar los puntos de la guía (¿sin conexión?).'));
  }
  function abre() {
    dialogo(); D.hidden = false; setTimeout(() => { const i = document.getElementById('gpQ'); if (i) i.focus({preventScroll: true}); }, 30);
    carga().then(pinta).catch(() => { D.querySelector('#gpL').textContent = 'No se han podido cargar las guías (¿sin conexión?).'; });
    if (location.hash !== '#guias-papel') try { history.replaceState(null, '', location.pathname + location.search + '#guias-papel'); } catch (er) {}
  }
  function cierra() { if (D) D.hidden = true; if (location.hash === '#guias-papel') try { history.replaceState(null, '', location.pathname + location.search); } catch (er) {} }
  window.cmGuiasPapel = abre;
  const mira = () => { if (location.hash === '#guias-papel') abre(); };
  addEventListener('hashchange', mira);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mira); else mira();
})();
