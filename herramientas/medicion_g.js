#!/usr/bin/env node
// J4-4 (b) (2026-12-19, piloto 1): MEDICION (g) de la "caida a 0" de los 23 puntos de Madeira, sobre v4.
// Para cada modo (carga normal y respaldo, escritorio y movil emulado Pixel 5): carga -> mover -> zoom + -> zoom - -> quitar filtro Pernocta -> ponerlo,
// dos veces. Un muestreador en la pagina (requestAnimationFrame + performance.now()) anota cuantos de los 23 estan en la capa (cl.hasLayer) y con icono visible.
// Por accion: minimo de la capa, ms con 0 en la capa, ms hasta volver a 23 (recuperacion), hueco maximo entre lecturas. Criterio: recuperacion <= 1000 ms.
// «persistente» = no vuelve a 23 en 5 s. NO se arregla nada: solo mide. Uso: node herramientas/medicion_g.js [salida.json]
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium, devices} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const IDS = []; for (let i = 1; i <= 21; i++) IDS.push('P-IFCN-' + String(i).padStart(4, '0')); IDS.push('P-OSMM-0001', 'R-OSMM-0001');
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp'};
let SIN_TROZOS = false;
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  if (SIN_TROZOS && /^\/trozos\//.test(p)) { r.writeHead(404); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const madrid = d => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'medium'}).format(d);
const ACC = [
  ['carga (setView zoom 12)', 'map.setView([32.76,-16.95],12,{animate:false})'],
  ['mover (panBy 200 px)', 'map.panBy([200,0],{animate:false})'], ['mover de vuelta', 'map.panBy([-200,0],{animate:false})'],
  ['zoom +', 'map.zoomIn()'], ['zoom -', 'map.zoomOut()'],
  ['quitar filtro Pernocta (1)', 'F(false)'], ['poner filtro Pernocta (1)', 'F(true)'],
  ['quitar filtro Pernocta (2)', 'F(false)'], ['poner filtro Pernocta (2)', 'F(true)']];
async function modo(nombre, ctxOpc, url) {
  const b = await chromium.launch(); const ctx = await b.newContext(Object.assign({serviceWorkers: 'block', locale: 'es-ES', timezoneId: 'Europe/Madrid'}, ctxOpc)); const pg = await ctx.newPage();
  const err = []; pg.on('pageerror', e => err.push(e.message));
  await ctx.route(u => !/^http:\/\/127\.0\.0\.1[:/]/.test(u.href), r => r.abort());
  await pg.goto(url, {waitUntil: 'domcontentloaded'});
  const cargado = await pg.waitForFunction(ids => typeof P !== 'undefined' && ids.every(id => P.some(p => p.id === id)), IDS, {timeout: 120000}).then(() => true, () => false);
  if (!cargado) { await b.close(); return {modo: nombre, error: 'no cargo', errores_js: err}; }
  await pg.evaluate(() => { for (const v of ['p', 'r']) { const e = document.querySelector('#side input.t[value="' + v + '"]'); if (!e.checked) { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); } } });
  await pg.evaluate(ids => {
    window.F = on => { const e = document.querySelector('#side input.t[value="p"]'); e.checked = on; e.dispatchEvent(new Event('change', {bubbles: true})); };
    const ix = ids.map(id => P.findIndex(p => p.id === id)); const M = window.__M = {s: []};
    const lee = () => { let capa = 0, vis = 0; for (const i of ix) { const m = MK[i]; if (m && cl.hasLayer(m)) capa++; if (m && m._icon && m._icon.isConnected) { const r = m._icon.getBoundingClientRect(); if (r.width > 0 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight) vis++; } } return [Math.round(performance.now()), capa, vis]; };
    const tk = () => { M.s.push(lee()); requestAnimationFrame(tk); }; requestAnimationFrame(tk);
  }, IDS);
  await pg.waitForTimeout(1500);
  const filas = [];
  for (const [txt, js] of ACC) {
    const esperado = txt.startsWith('quitar') ? null : 23;
    const t0 = await pg.evaluate(js => { const t = performance.now(); (0, eval)(js); return Math.round(t); }, js);
    await pg.waitForTimeout(txt.startsWith('carga') ? 6000 : 3000);
    const r = await pg.evaluate(({t0, esperado}) => {
      const s = window.__M.s.filter(x => x[0] >= t0); let min = 99, cero = 0, maxCero = 0, run = 0, rec = null, hueco = 0, minVis = 99, estable = null, seg = 0;
      for (let i = 0; i < s.length; i++) {
        const [t, c, v] = s[i]; if (c < min) min = c; if (v < minVis) minVis = v;
        if (i) { const d = t - s[i - 1][0]; if (d > hueco) hueco = d; if (s[i - 1][1] === 0) { cero += d; run += d; if (run > maxCero) maxCero = run; } else run = 0; }
        if (esperado !== null) { if (c === esperado && rec === null) rec = t - t0; seg = c === esperado ? seg + 1 : 0; if (seg >= 3 && estable === null) estable = t - t0; }
      }
      return {lecturas: s.length, min_capa: min, min_visibles: minVis, ms_con_0_en_capa: Math.round(cero), max_racha_0_ms: Math.round(maxCero), ms_hasta_23: rec === null ? null : Math.round(rec), ms_estable_23: estable === null ? null : Math.round(estable), max_hueco_ms: hueco, capa_final: s.length ? s[s.length - 1][1] : null};
    }, {t0, esperado});
    r.accion = txt; r.criterio = esperado === null ? 'n/a (se espera bajar)' : (r.ms_estable_23 !== null && r.ms_estable_23 <= 1000 ? 'OK' : (r.ms_estable_23 === null ? 'PERSISTENTE' : 'SUPERA 1 s'));
    filas.push(r);
  }
  await b.close(); return {modo: nombre, errores_js: err, filas};
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port; const out = {inicio_madrid: madrid(new Date()), modos: []};
  const E = {viewport: {width: 1366, height: 800}};
  out.modos.push(await modo('CARGA NORMAL · escritorio', E, base + '/index.html'));
  out.modos.push(await modo('CARGA NORMAL · movil Pixel 5 emulado', devices['Pixel 5'], base + '/index.html'));
  out.modos.push(await modo('RESPALDO (?datos=datos.json) · escritorio', E, base + '/index.html?datos=datos.json'));
  SIN_TROZOS = true;
  out.modos.push(await modo('RESPALDO (trozos 404) · movil Pixel 5 emulado', devices['Pixel 5'], base + '/index.html'));
  out.fin_madrid = madrid(new Date()); srv.close();
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  for (const m of out.modos) { console.log('\n== ' + m.modo + (m.error ? ' ' + m.error : '') + ' (errores JS: ' + (m.errores_js || []).length + ')'); for (const f of m.filas || []) console.log(`${f.criterio.padEnd(12)} ${f.accion.padEnd(30)} min ${f.min_capa} vis ${f.min_visibles} | 0: ${f.ms_con_0_en_capa} ms (racha ${f.max_racha_0_ms}) | a 23: ${f.ms_hasta_23} | estable: ${f.ms_estable_23} | hueco ${f.max_hueco_ms} | final ${f.capa_final}`); }
})();
