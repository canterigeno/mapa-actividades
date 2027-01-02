// CanterMaps v3.54 (2026-12-10 23:53, chat CanterMaps avisos de material): sección «⚠️ Avisos de material».
// Lee avisos-material.json (solo fuentes oficiales: fabricante, Safety Gate, CPSC, organismos oficiales, UIAA).
// Buscador «Comprueba tu material» + navegación por tipo y marca; los de los últimos 6 meses, destacados.
// Se abre con el botón del panel, con la línea de la bienvenida o con #avisos-material en la dirección.
// v3.57 (2026-12-11 01:30, chat CanterMaps fotos avisos): miniatura en cada aviso (foto libre del modelo si la hay;
// si no, dibujo genérico del tipo con «Imagen orientativa…»), carga diferida y ampliación al tocarla.
// v3.61 (2026-12-11 11:05, chat CanterMaps fotos reales avisos): FOTO REAL del modelo afectado en cada aviso (grande, se amplía al tocarla)
// y, si la fuente la da, la de dónde mirar el lote o nº de serie. Guardadas (CPSC, Safety Gate) o incrustadas del comunicado del fabricante;
// si una incrustada no carga, botón «📷 Ver foto oficial del modelo afectado». El dibujo genérico solo queda pequeño si no hay ninguna foto.
(() => {
  'use strict';
  const URL_JSON = 'avisos-material.json';
  const ACC = {dejar: '⛔ Dejar de usar', revisar: '🔍 Revisar', devolver: '↩️ Devolver o cambiar', actualizar: '🔄 Actualizar (firmware)'};
  const FUENTE = {fabricante: 'fabricante', 'safety-gate': 'Safety Gate (UE)', cpsc: 'CPSC (EE. UU.)', 'gov-uk': 'gov.uk (Reino Unido)', 'health-canada': 'Health Canada', uiaa: 'UIAA'};
  let D = null, cargando = null, tipoSel = '', q = '';
  const el = (t, a, ...h) => { const e = document.createElement(t); if (a) for (const k in a) { if (k === 'class') e.className = a[k]; else if (k === 'text') e.textContent = a[k]; else e.setAttribute(k, a[k]); } for (const x of h) if (x != null) e.append(x); return e; };
  const norm = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const hace6m = (() => { const d = new Date(); d.setMonth(d.getMonth() - 6); return d.toISOString().slice(0, 10); })();
  const reciente = a => !!a.fecha && (a.fecha.length === 7 ? a.fecha + '-31' : a.fecha) >= hace6m;
  const fechaTxt = f => { if (!f) return 'fecha no indicada en la fuente'; const p = f.split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : p[1] + '/' + p[0]; };
  const httpsOk = u => /^https:\/\//i.test(u || '');

  const css = `#amD{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto}
#amD[hidden]{display:none}#amD .amc{background:#fff;color:#222;width:min(720px,100%);min-height:100%;padding:12px 16px 24px;box-sizing:border-box}
@media(min-width:760px){#amD .amc{min-height:auto;margin:24px 0;border-radius:10px}}
#amD h2{margin:4px 0 6px;font-size:1.25em}#amD .amx{float:right;font-size:1.2em;padding:4px 10px}
#amD .ambus{background:#fff8e1;border:1px solid #e0b100;border-radius:8px;padding:8px 10px;margin:6px 0}
#amD .ambus input{width:100%;box-sizing:border-box;font-size:16px;padding:8px;margin-top:4px;border:1px solid #999;border-radius:6px}
#amD .amres{margin-top:6px;font-size:.95em}#amD .amnd{color:#222;font-weight:bold}#amD .amok{color:#1b5e20}#amD .amhay{color:#b71c1c;font-weight:bold}
#amD .amchips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#amD .amchips button{font-size:.85em;padding:4px 8px;border-radius:14px;border:1px solid #999;background:#f4f4f4;color:#222}
#amD .amchips button[aria-pressed=true]{background:#e65100;color:#fff;border-color:#e65100}
#amD details.amm{border-top:1px solid #ddd;padding:4px 0}#amD details.amm>summary{cursor:pointer;font-weight:bold;padding:4px 0}
#amD .ama{border:1px solid #ccc;border-left:5px solid #e65100;border-radius:6px;padding:8px 10px;margin:6px 0;background:#fafafa;overflow-wrap:anywhere}
#amD .ama.cerr{border-left-color:#9e9e9e;opacity:.85}#amD .ama b.mod{font-size:1.02em}
#amD .amnew{display:inline-block;background:#c62828;color:#fff;border-radius:10px;padding:0 7px;font-size:.75em;margin-left:4px;vertical-align:middle}
#amD .amcer{display:inline-block;background:#757575;color:#fff;border-radius:10px;padding:0 7px;font-size:.75em;margin-left:4px}
#amD .ama p{margin:4px 0}#amD .amacc{font-weight:bold}#amD .amlk a{display:inline-block;margin:2px 10px 2px 0}
#amD .ampie{margin-top:14px;padding:8px 10px;background:#ffebee;border:1px solid #c62828;border-radius:8px;font-weight:bold}
#amD .amsub{color:#555;font-size:.85em}
#amD .amfotos{margin:6px 0}#amD .amfotos figure{margin:0}
#amD .amfg{display:block;width:100%;padding:0;border:1px solid #ccc;border-radius:8px;background:#fff;cursor:zoom-in;overflow:hidden}
#amD .amfg img{display:block;width:100%;height:auto;max-height:280px;object-fit:contain;background:#fff}
#amD .amf1 figcaption{font-size:.85em;margin-top:3px}
#amD .amfr{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#amD .amf2{width:calc(33.3% - 4px);min-width:92px;max-width:150px}
#amD .amfm{display:block;width:100%;height:92px;padding:0;border:1px solid #ccc;border-radius:6px;background:#fff;cursor:zoom-in;overflow:hidden}
#amD .amfm img{display:block;width:100%;height:100%;object-fit:contain}
#amD .amf2 figcaption{font-size:.72em;line-height:1.25;margin-top:2px}
#amD .amcrp{font-size:.75em;color:#555;margin:4px 0 0}
#amD .amfob{display:block;text-align:center;background:#e65100;color:#fff;font-weight:bold;font-size:1.05em;padding:12px;border-radius:8px;text-decoration:none;margin:4px 0}
#amD .amgen{display:flex;align-items:center;gap:8px;font-size:.75em;color:#555}#amD .amgen img{width:56px;height:56px}
#amD .ama::after{content:'';display:block;clear:both}
#amZ{position:fixed;inset:0;z-index:4100;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box}
#amZ[hidden]{display:none}#amZ figure{margin:0;background:#fff;color:#222;border-radius:10px;padding:10px;max-width:min(520px,100%);max-height:100%;overflow:auto;box-sizing:border-box}
#amZ img{display:block;width:100%;max-height:70vh;object-fit:contain;background:#f3f5f7;border-radius:6px}
#amZ figcaption{font-size:.85em;margin-top:6px}#amZ .amzx{float:right;font-size:1.1em;padding:2px 10px;margin:-4px -4px 4px 4px}
#amBtn{display:block;width:100%;margin:6px 0;padding:7px 10px;text-align:left;background:#fff3e0;border:1px solid #e65100;color:#8a2c00;border-radius:8px;font-weight:bold;cursor:pointer}
#amBtn .amn,#amBien .amn{background:#c62828;color:#fff;border-radius:10px;padding:0 7px;font-size:.8em;margin-left:6px}
#amBien{margin:6px 0}#amBien button{background:none;border:0;color:#8a2c00;text-decoration:underline;cursor:pointer;font:inherit;padding:0}
@media(prefers-color-scheme:dark){#amD .amc{background:#1e1e1e;color:#eee}#amD .ama{background:#2a2a2a;border-color:#555}#amD .ambus{background:#3a3000;border-color:#a08000}
#amD .amchips button{background:#333;color:#eee}#amD .amcrp,#amD .amgen{color:#bbb}#amZ figure{background:#1e1e1e;color:#eee}#amD .ampie{background:#4a1515}#amD .amsub{color:#bbb}#amD .amok{color:#81c784}#amD .amnd{color:#eee}#amD .amhay{color:#ef9a9a}}`;

  function carga() {
    if (!cargando) cargando = fetch(URL_JSON, {cache: 'no-cache'}).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(j => { D = j; D.avisos = (D.avisos || []).filter(a => a && a.marca && a.modelo && httpsOk(a.url)); D.avisos.forEach(a => { a._t = norm([a.marca, a.modelo, (D.tipos || {})[a.tipo], a.afectados].join(' ')); a._rs = (Array.isArray(a.refs) ? a.refs : []).map(r => String(r).toLowerCase().replace(/[^a-z0-9]/g, '')).filter(Boolean); }); return D; })
      .catch(e => { cargando = null; throw e; });
    return cargando;
  }

  // v3.61: fotos REALES del aviso (a.fotos: guardadas de CPSC/Safety Gate o incrustadas del comunicado del fabricante).
  // Si no hay ninguna: botón «Ver foto oficial» (a.foto_boton) y, pequeño, el dibujo genérico del tipo (imagenes_tipo).
  const ROL = {modelo: '', lote: '🔢 Dónde mirar el lote o nº de serie', revisar: '🔍 Qué revisar'};
  const srcOk = u => !!u && !/^(javascript|data):/i.test(u) && (/^https:\/\//i.test(u) || /^img\//.test(u));
  function fotos(a) { return (Array.isArray(a.fotos) ? a.fotos : []).filter(f => f && srcOk(f.src)); }
  function generica(a) {
    const f = (D.imagenes_tipo || {})[a.tipo] || (D.imagenes_tipo || {}).otro;
    return f && srcOk(f.src) ? f : null;
  }
  function credito(f) {
    const c = el('span', {class: 'amcr'});
    if (httpsOk(f.url_origen)) c.append(el('a', {href: f.url_origen, target: '_blank', rel: 'noopener', text: f.credito || 'origen'}));
    else c.append(f.credito || '');
    return c;
  }
  function botonOficial(a, url) {
    return el('a', {class: 'amfob', href: httpsOk(url) ? url : a.url, target: '_blank', rel: 'noopener', text: '📷 Ver foto oficial del modelo afectado'});
  }
  function amplia(a, f) {
    let z = document.getElementById('amZ');
    if (!z) {
      z = el('div', {id: 'amZ', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Foto ampliada', hidden: ''});
      z.addEventListener('click', e => { if (e.target === z || e.target.classList.contains('amzx')) z.hidden = true; });
      addEventListener('keydown', e => { if (e.key === 'Escape' && !z.hidden) { e.stopImmediatePropagation(); z.hidden = true; } }, true);
      document.body.append(z);
    }
    z.textContent = '';
    const cap = el('figcaption', null, el('b', {text: (ROL[f.rol] ? ROL[f.rol] + ' · ' : '') + (f.pie || '')}), el('br'), credito(f));
    if (f.licencia) cap.append(el('br'), el('small', {text: f.licencia}));
    z.append(el('figure', null, el('button', {type: 'button', class: 'amzx', 'aria-label': 'Cerrar', text: '✕'}),
      el('b', {text: a.marca + ' · ' + a.modelo}), el('img', {src: f.src, alt: f.alt || f.pie || ''}), cap));
    z.hidden = false; z.querySelector('.amzx').focus();
  }
  // Bloque de fotos de la ficha: la primera grande; las demás (lote, qué revisar…) en miniatura debajo. Todas se amplían al tocarlas.
  function bloqueFotos(a) {
    const L = fotos(a);
    if (!L.length) {
      const g = generica(a), w = el('div', {class: 'amfotos'});
      w.append(botonOficial(a, a.foto_boton && a.foto_boton.url));
      if (g) w.append(el('figure', {class: 'amgen'}, el('img', {src: g.src, alt: '', loading: 'lazy', decoding: 'async', width: '56', height: '56'}),
        el('figcaption', {text: 'Dibujo orientativo, no es el modelo afectado.'})));
      return w;
    }
    const w = el('div', {class: 'amfotos'});
    let fallos = 0;
    const falla = () => { if (++fallos === L.length) { w.textContent = ''; w.append(botonOficial(a, L[0].url_origen)); } };
    const pon = (f, grande) => {
      const im = el('img', {src: f.src, alt: f.alt || f.pie || '', loading: 'lazy', decoding: 'async'});
      if (f.ancho && f.alto) { im.setAttribute('width', f.ancho); im.setAttribute('height', f.alto); }
      const b = el('button', {type: 'button', class: grande ? 'amfg' : 'amfm', 'aria-label': 'Ampliar foto: ' + (f.pie || ''), title: 'Ampliar'}, im);
      b.onclick = () => amplia(a, f);
      const fig = el('figure', {class: grande ? 'amf1' : 'amf2'}, b, el('figcaption', {text: (ROL[f.rol] ? ROL[f.rol] + (grande ? ' · ' : ': ') : '') + (f.pie || '')}));
      im.addEventListener('error', () => { fig.remove(); falla(); }, {once: true});
      return fig;
    };
    w.append(pon(L[0], true));
    if (L.length > 1) { const r = el('div', {class: 'amfr'}); L.slice(1).forEach(f => r.append(pon(f, false))); w.append(r); }
    const cr = el('p', {class: 'amcrp'}, credito(L[0]));
    const otras = [...new Set(L.slice(1).map(f => f.credito))].filter(c => c && c !== L[0].credito);
    if (otras.length) cr.append(' · ' + otras.join(' · '));
    w.append(cr);
    return w;
  }

  function tarjeta(a) {
    const T = (D.tipos || {})[a.tipo] || a.tipo;
    const cab = el('div', null, el('b', {class: 'mod', text: a.marca + ' · ' + a.modelo}));
    if (reciente(a)) cab.append(el('span', {class: 'amnew', text: 'NUEVO (6 meses)'}));
    if (a.estado === 'cerrado') cab.append(el('span', {class: 'amcer', text: 'cerrado o antiguo'}));
    const lk = el('p', {class: 'amlk'}, el('a', {href: a.url, target: '_blank', rel: 'noopener', text: '📄 Comunicado oficial (' + (FUENTE[a.fuente] || a.fuente) + ')'}));
    if (httpsOk(a.url_comprobar)) lk.append(el('a', {href: a.url_comprobar, target: '_blank', rel: 'noopener', text: '🔢 Comprobar nº de serie'}));
    return el('div', {class: 'ama' + (a.estado === 'cerrado' ? ' cerr' : '')}, cab, bloqueFotos(a),
      el('p', {class: 'amsub', text: T + ' · aviso del ' + fechaTxt(a.fecha)}),
      el('p', {class: 'amacc', text: ACC[a.accion] || a.accion}),
      a.afectados ? el('p', null, el('b', {text: 'Afectados: '}), a.afectados) : el('p', {class: 'amsub', text: 'Lotes o números de serie: mira el comunicado oficial.'}),
      a.resumen ? el('p', {text: a.resumen}) : null, lk);
  }

  // v4.14: la búsqueda mira SIEMPRE en todos los avisos (no solo en la categoría marcada) y también en las referencias
  // completas expandidas (a.refs, herramientas/avisos_refs.py), sin distinguir mayúsculas, espacios ni guiones.
  const enTipo = a => !tipoSel || a.tipo === tipoSel || (Array.isArray(a.tipos2) && a.tipos2.includes(tipoSel));
  const coincide = (a, pal) => {
    const junto = pal.join('');
    if (junto.length >= 5 && a._rs.some(r => r.includes(junto))) return true;
    return pal.every(p => a._t.includes(p) || (p.length >= 5 && a._rs.some(r => r.includes(p))));
  };
  function marcaConocida(nq) {
    for (const a of D.avisos) { const m = norm(a.marca).split(' ')[0]; if (m.length >= 3 && nq.split(' ').includes(m) && httpsOk(a.url)) { try { return {marca: a.marca, url: new URL(a.url).origin}; } catch (e) {} } }
    return null;
  }
  function pinta() {
    const C = document.getElementById('amL'), R = document.getElementById('amR'); C.textContent = ''; R.textContent = '';
    const tipos = D.tipos || {}, nq = norm(q), pal = nq ? nq.split(' ') : [];
    let lista = nq ? D.avisos.filter(a => coincide(a, pal)) : D.avisos.filter(enTipo);
    const fuera = nq && tipoSel ? lista.filter(a => !enTipo(a)).length : 0;
    if (nq) {
      const n = lista.length;
      if (n) {
        R.append(el('span', {class: 'amhay', text: '⚠️ ' + n + (n === 1 ? ' aviso' : ' avisos') + ' para «' + q.trim() + '». Míralo abajo y comprueba tu lote o número de serie.'}));
        if (fuera) R.append(el('div', {class: 'amsub', text: 'Hay ' + fuera + (fuera === 1 ? ' aviso' : ' avisos') + ' en otras categorías, fuera del filtro «' + (tipos[tipoSel] || tipoSel) + '»: se muestran todos. La búsqueda mira siempre en toda la lista.'}));
      } else {
        const mc = marcaConocida(nq);
        R.append(el('span', {class: 'amnd', text: 'No hemos encontrado avisos para «' + q.trim() + '» en nuestra lista. Eso no garantiza que sea seguro: la lista puede no estar completa ni al día. Consulta la web del fabricante.'}));
        if (mc) R.append(' ', el('a', {href: mc.url, target: '_blank', rel: 'noopener', text: 'Web de ' + mc.marca}));
      }
    }
    // Chips por tipo (con cuántos hay)
    const ch = document.getElementById('amT'); ch.textContent = '';
    const cuenta = {}; D.avisos.forEach(a => { new Set([a.tipo].concat(Array.isArray(a.tipos2) ? a.tipos2 : [])).forEach(t => { cuenta[t] = (cuenta[t] || 0) + 1; }); });
    const chip = (k, txt) => { const b = el('button', {type: 'button', 'aria-pressed': String(tipoSel === k), text: txt}); b.onclick = () => { tipoSel = tipoSel === k && k ? '' : k; pinta(); }; ch.append(b); };
    chip('', 'Todos (' + D.avisos.length + ')');
    Object.keys(tipos).forEach(k => { if (cuenta[k]) chip(k, tipos[k] + ' (' + cuenta[k] + ')'); });
    // Destacados: últimos 6 meses (solo sin búsqueda ni filtro)
    if (!nq && !tipoSel) {
      const rec = D.avisos.filter(reciente);
      if (rec.length) { const d = el('details', {class: 'amm', open: ''}, el('summary', {text: '🆕 Últimos 6 meses (' + rec.length + ')'})); rec.forEach(a => d.append(tarjeta(a))); C.append(d); }
    }
    // Por tipo y, dentro, por marca
    const porTipo = {}; lista.forEach(a => { (porTipo[a.tipo] = porTipo[a.tipo] || {})[a.marca] = (porTipo[a.tipo][a.marca] || []).concat(a); });
    Object.keys(tipos).concat(Object.keys(porTipo).filter(k => !tipos[k])).forEach(k => {
      const m = porTipo[k]; if (!m) return;
      const n = Object.values(m).reduce((s, x) => s + x.length, 0);
      const d = el('details', {class: 'amm'}, el('summary', {text: (tipos[k] || k) + ' (' + n + ')'}));
      if (nq || tipoSel) d.open = true;
      Object.keys(m).sort((a, b) => a.localeCompare(b, 'es')).forEach(marca => {
        const dm = el('details', {class: 'amm', style: 'margin-left:10px'}, el('summary', {text: marca + ' (' + m[marca].length + ')'}));
        if (nq || Object.keys(m).length === 1) dm.open = true;
        m[marca].forEach(a => dm.append(tarjeta(a))); d.append(dm);
      });
      C.append(d);
    });
  }

  function dialogo() {
    let d = document.getElementById('amD'); if (d) return d;
    const inp = el('input', {id: 'amQ', type: 'search', placeholder: 'Marca o modelo: p. ej. «Edelrid» o «Petzl Grigri»', autocomplete: 'off', 'aria-label': 'Marca o modelo de tu material'});
    const x = el('button', {type: 'button', class: 'amx', 'aria-label': 'Cerrar', text: '✕'});
    d = el('div', {id: 'amD', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'amH', hidden: ''},
      el('div', {class: 'amc'}, x, el('h2', {id: 'amH', text: '⚠️ Avisos de material'}),
        el('p', {class: 'amsub', id: 'amS', text: 'Avisos de seguridad y retiradas de material deportivo (montaña, escalada, barrancos, esquí, ferratas…) y de trabajos en altura, publicados por los fabricantes y los organismos oficiales (CPSC, Safety Gate, RappelConso…).'}),
        el('div', {class: 'ambus'}, el('label', {for: 'amQ'}, el('b', {text: '🔎 Comprueba tu material'})), inp, el('div', {class: 'amres', id: 'amR', 'aria-live': 'polite'})),
        el('div', {class: 'amchips', id: 'amT', role: 'group', 'aria-label': 'Tipo de material'}),
        el('div', {id: 'amL'}, el('p', {text: 'Cargando avisos…'})),
        el('p', {class: 'ampie', text: '⚠️ Comprueba siempre el comunicado oficial del fabricante; esta lista puede no estar completa ni al día.'}),
        el('p', {class: 'amsub', id: 'amF'})));
    document.body.append(d);
    x.onclick = cierra; d.addEventListener('click', e => { if (e.target === d) cierra(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) cierra(); });
    let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = inp.value; if (D) pinta(); }, 150); });
    return d;
  }
  function abre(porHash) {
    const d = dialogo(); d.hidden = false; setTimeout(() => { const i = document.getElementById('amQ'); if (i) i.focus(); }, 30);
    carga().then(() => {
      pinta();
      document.getElementById('amF').textContent = 'Lista revisada el ' + fechaTxt(D.actualizado) + ' · ' + D.avisos.length + ' avisos · ' + (D.alcance || '') + '. Fuentes: páginas de avisos de los fabricantes, Safety Gate (UE), CPSC (EE. UU.), organismos oficiales y UIAA.';
    }).catch(() => { document.getElementById('amL').textContent = 'No se han podido cargar los avisos (¿sin conexión?). Prueba más tarde.'; });
    window.cmVent.abre('#avisos-material', porHash);
  }
  function cierra() {
    const d = document.getElementById('amD'); if (!d || d.hidden) return; d.hidden = true;
    window.cmVent.cierra('#avisos-material');
  }
  addEventListener('popstate', () => { const d = document.getElementById('amD'); if (d && !d.hidden && location.hash !== '#avisos-material') d.hidden = true; });
  window.cmAvisosMaterial = abre;

  function inicia() {
    document.head.append(el('style', {text: css}));
    // Botón en el panel, debajo del título
    const ancla = document.getElementById('novP') || document.querySelector('.cabh');
    const b = el('button', {id: 'amBtn', type: 'button'}, '⚠️ Avisos de material', el('span', {class: 'amn', hidden: ''}));
    b.title = 'Avisos de seguridad y retiradas de mosquetones, arneses, cuerdas, ARVA…'; b.onclick = abre;
    if (ancla && ancla.parentNode) ancla.parentNode.insertBefore(b, ancla.nextSibling);
    // Línea en la bienvenida
    const bc = document.querySelector('#bienD .bcj'); let lb = null;
    if (bc) { lb = el('p', {id: 'amBien', hidden: ''}); const bb = el('button', {type: 'button'}); bb.onclick = () => { const bd = document.getElementById('bienOk'); if (bd) bd.click(); else document.getElementById('bienD').hidden = true; abre(); }; lb.append(bb); const h = bc.querySelector('.actu'); h && h.parentNode === bc ? bc.insertBefore(lb, h.nextSibling) : bc.append(lb); }
    carga().then(() => {
      const n = D.avisos.filter(reciente).length;
      if (n) { const s = b.querySelector('.amn'); s.textContent = n + ' nuevo' + (n === 1 ? '' : 's'); s.hidden = false; s.title = 'Avisos de los últimos 6 meses';
        if (lb) { lb.firstChild.textContent = '⚠️ ' + n + (n === 1 ? ' aviso' : ' avisos') + ' de material (deporte y montaña) en los últimos 6 meses: compruébalos'; lb.hidden = false; } }
    }).catch(() => {});
    if (location.hash === '#avisos-material') abre();
    addEventListener('hashchange', () => { if (location.hash === '#avisos-material') abre(true); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
