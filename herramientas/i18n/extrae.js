// CanterMaps — herramientas/i18n/extrae.js (v4.20): saca del código los textos en español que se pintan en la página,
// con la MISMA forma de clave que usa i18n.js (frases con <1>…</1> y {0}). Sirve para ver qué falta por traducir.
// Uso (desde la raíz del repo, con un servidor local en marcha:  python3 -m http.server 8765):
//   NODE_PATH=<carpeta con acorn y playwright> node herramientas/i18n/extrae.js http://127.0.0.1:8765 > /tmp/claves.json
// Salida: {"clave": ["archivo", …], …}. Compárala con las claves de lang/en.js para ver las que faltan.
const acorn = require('acorn'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:8765';
const JS = ['app.js', 'cuentas.js', 'avisos-material.js', 'guias-papel.js', 'mis-gpx.js', 'fondo-offline.js', 'aludes-meteo.js', 'estado-barrancos.js', 'edicion.js', 'fallo.js', 'estadisticas.js'];
const HTML = ['index.html', 'condiciones.html'];
const H = i => '⟦' + i + '⟧';
const letras = s => /[A-Za-zÀ-ÿ]{2}/.test(s);
function deJS(f) {
  const src = fs.readFileSync(f, 'utf8'), ast = acorn.parse(src, {ecmaVersion: 'latest', sourceType: 'script', allowReturnOutsideFunction: true});
  const out = [];
  const NOARG = /^(getElementById|querySelector|querySelectorAll|addEventListener|removeEventListener|getItem|setItem|removeItem|add|remove|toggle|contains|createElement|createElementNS|getAttribute|setAttribute|hasAttribute|removeAttribute|closest|matches|startsWith|endsWith|includes|indexOf|split|join|replace|test|match|open|fetch|has|get|set|delete|\$|localeCompare|toLocaleString|toLocaleDateString|toLocaleTimeString|log|warn|error|postMessage|import|importScripts|dispatchEvent|CustomEvent|Event|RegExp|URL|append|setProperty|padStart|padEnd)$/;
  function plano(n, partes) {   // aplana a + b + c
    if (n.type === 'BinaryExpression' && n.operator === '+') { plano(n.left, partes); plano(n.right, partes); }
    else if (n.type === 'Literal' && typeof n.value === 'string') partes.push({t: n.value});
    else if (n.type === 'TemplateLiteral') { n.quasis.forEach((q, i) => { partes.push({t: q.value.cooked || ''}); if (i < n.expressions.length) partes.push({h: n.expressions[i]}); }); }
    else if (n.type === 'ParenthesizedExpression') plano(n.expression, partes);
    else partes.push({h: n});
  }
  function emite(partes) {
    if (!partes.some(p => p.t != null && letras(p.t))) return;
    let s = '', k = 0; for (const p of partes) s += p.t != null ? p.t : H(k++);
    out.push(s);
  }
  function anda(n, padre, clave) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'BinaryExpression' && n.operator === '+') {
      const partes = []; plano(n, partes);
      if (partes.some(p => p.t != null)) { emite(partes); for (const p of partes) if (p.h) anda(p.h, n, 'x'); return; }
    }
    if (n.type === 'TemplateLiteral') { const partes = []; plano(n, partes); emite(partes); for (const p of partes) if (p.h) anda(p.h, n, 'x'); return; }
    if (n.type === 'Literal' && typeof n.value === 'string') {
      if (padre) {
        if (padre.type === 'BinaryExpression' && /^[!=]==?$|^in$/.test(padre.operator)) return;
        if (padre.type === 'SwitchCase' && clave === 'test') return;
        if (padre.type === 'Property' && clave === 'key') return;
        if (padre.type === 'MemberExpression') return;
        if ((padre.type === 'CallExpression' || padre.type === 'NewExpression') && clave === 'arguments') {
          const c = padre.callee, nom = c.type === 'Identifier' ? c.name : (c.type === 'MemberExpression' && c.property ? c.property.name : '');
          if (NOARG.test(nom || '')) return;
        }
      }
      emite([{t: n.value}]); return;
    }
    for (const k in n) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && anda(x, n, k));
      else if (v && typeof v.type === 'string') anda(v, n, k);
    }
  }
  anda(ast, null, '');
  return out;
}
(async () => {
  const b = await chromium.launch(), pg = await b.newPage();
  await pg.route('**/*', r => { const u = r.request().url(); if (/i18n\.js|vacio\.html/.test(u)) return r.continue(); r.abort(); });
  await pg.route('**/vacio.html', r => r.fulfill({contentType: 'text/html', body: '<!doctype html><html><head><meta charset="utf-8"><script src="i18n.js"></script></head><body></body></html>'}));
  await pg.goto(BASE + '/vacio.html');
  const recoge = (items) => {
    const A = window.CMI18N, TR = A._tr, res = {};
    const pon = (k, f) => { if (!k || !/[A-Za-zÀ-ÿ]{2}/.test(k.replace(/<\/?\d+\/?>|\{\d+\}/g, ''))) return; (res[k] = res[k] || []).includes(f) || res[k].push(f); };
    const huecos = s => { let n = 0; const m = {}; return s.replace(/⟦(\d+)⟧/g, (x, i) => { if (!(i in m)) m[i] = n++; return '{' + m[i] + '}'; }); };
    const nucleo = s => { const m = A.parte(s.replace(/\s+/g, ' ')); return m ? m[2] : ''; };
    const directo = el => { for (let c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && /[A-Za-zÀ-ÿ]{2}/.test(c.data.replace(/⟦\d+⟧/g, ''))) return true; return false; };
    function anda(el, f) {
      if (A._vetado(el)) return;
      for (const a of A._atrib) { const v = el.getAttribute(a); if (v) pon(nucleo(huecos(v)), f); }
      if (el.nodeName === 'INPUT' && /^(button|submit)$/.test(el.type) && el.value) pon(nucleo(huecos(el.value)), f);
      let unidad = false;
      if (directo(el)) { unidad = true; pon(nucleo(huecos(A.serie(el))), f); }
      for (let h = el.firstElementChild; h; h = h.nextElementSibling) {
        const tr = TR[h.nodeName] && !A._vetado(h);
        if (unidad && tr) { op(h, f); continue; }
        anda(h, f);
      }
    }
    function op(el, f) { for (const a of A._atrib) { const v = el.getAttribute(a); if (v) pon(nucleo(huecos(v)), f); } for (let h = el.firstElementChild; h; h = h.nextElementSibling) { if (TR[h.nodeName] && !A._vetado(h)) op(h, f); else anda(h, f); } }
    for (const [f, s, esDoc] of items) {
      if (esDoc) { const d = new DOMParser().parseFromString(s, 'text/html'); pon(nucleo(d.title), f); anda(d.body, f); continue; }
      if (!/[<&]/.test(s)) { pon(nucleo(huecos(s)), f); continue; }
      const t = document.createElement('template'); t.innerHTML = s; const div = document.createElement('div'); div.appendChild(t.content); anda(div, f);
    }
    return res;
  };
  const items = [];
  for (const f of JS) for (const s of deJS(f)) items.push([f, s, false]);
  for (const f of HTML) items.push([f, fs.readFileSync(f, 'utf8'), true]);
  const res = await pg.evaluate(recoge, items);
  await b.close();
  process.stdout.write(JSON.stringify(res, null, 0));
})();
