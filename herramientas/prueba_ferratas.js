#!/usr/bin/env node
// CanterMaps E-056 — PRUEBA de la ampliación de ferratas (Portugal + Pirineo francés), 2026-12-16.
// Smoke headless con Playwright contra el CÓDIGO REAL (app.js) y el PAQUETE SERVIDO REAL (trozos/), sin desplegar.
// Comprueba, con las filas reales ya partidas:
//   1) Las 7 ferratas nuevas de Portugal (F-PT-*) cargan con dificultad en el CAMPO ESTRUCTURADO K (K1-K6) y las medidas
//      (desn/lonm) como NÚMERO, no deducidas de texto.
//   2) El enlace a la fuente va en 'acceso' y la ficha lo pinta como enlace PULSABLE (via-ferrata.de).
//   3) El Pirineo francés (F-DES-*) ahora tiene el enlace a la fuente oficial (Data ES) pulsable en la ficha.
//   4) El FILTRO DE DIFICULTAD real (casillas K) filtra ferratas por el campo K.
//   5) La BÚSQUEDA real (filtro de texto) encuentra una ferrata por su nombre.
//   6) La VISTA (ficha ?id=) se abre sin errores de JS.
// Uso:  node herramientas/prueba_ferratas.js
// Sale con código 1 si algo falla. No toca nada fuera de la carpeta.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp', '.pmtiles': 'application/octet-stream'};
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  let f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const res = []; let mal = 0;
const ok = (c, txt) => { res.push((c ? '  ✔ ' : '  ✘ ') + txt); if (!c) mal++; };
const PT = ['F-PT-0001', 'F-PT-0002', 'F-PT-0003', 'F-PT-0004', 'F-PT-0005', 'F-PT-0006', 'F-PT-0007', 'F-PT-0008'];
const FR = ['F-DES-0006', 'F-DES-0007', 'F-DES-0017', 'F-DES-0030', 'F-DES-0031', 'F-DES-0032', 'F-DES-0033', 'F-DES-0034'];

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const ctx = await b.newContext({locale: 'es-ES'}); const pg = await ctx.newPage();
  const err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_INTERNET|tile|tesela|pmtiles|favicon/i.test(m.text())) err.push('console: ' + m.text()); });

  // --- 6) VISTA: abrir la ficha de una ferrata portuguesa por ?id= ---
  await pg.goto(base + '/index.html?id=F-PT-0006&pruebas', {waitUntil: 'domcontentloaded'});
  // P = puntos normalizados; TROZOS = estado de carga por trozos (son `let`/`const` globales, no window.*)
  await pg.waitForFunction(() => { try { return typeof P !== 'undefined' && P.length > 0 && typeof TROZOS !== 'undefined' && TROZOS.total > 0 && TROZOS.cargados >= TROZOS.total; } catch (e) { return false; } }, {timeout: 90000});
  await pg.waitForTimeout(800);   // deja que abreDesdeEnlace() termine de pintar la ficha

  // --- 1) campo estructurado K + medidas numéricas (sobre el paquete servido real) ---
  const datos = await pg.evaluate((ids) => {
    const byId = {}; for (const p of P) byId[p.id] = p;
    const out = {};
    for (const id of ids) {
      const p = byId[id];
      out[id] = p ? {t: p.t, K: p.K, tK: typeof p.K, desn: p.desn, tDesn: typeof p.desn, lonm: p.lonm, tLonm: typeof p.lonm,
                     acc: (p.acc || []).map(a => a.u)} : null;
    }
    return out;
  }, PT);
  for (const id of PT) {
    const p = datos[id];
    ok(!!p && p.t === 'f', `${id}: cargada como ferrata`);
    ok(!!p && p.tK === 'string' && /^K[1-6]$/.test(p.K || ''), `${id}: dificultad en campo estructurado K = ${p && p.K}`);
    if (p && p.desn != null) ok(p.tDesn === 'number', `${id}: desnivel numérico (${p.desn})`);
    if (p && p.lonm != null) ok(p.tLonm === 'number', `${id}: longitud numérica (${p.lonm})`);
    ok(!!p && p.acc.length >= 2, `${id}: ${p && p.acc.length} enlaces de fuente en acceso (v2: barrido por ficha)`);
  }

  // --- 3) Pirineo francés: enlace a la fuente oficial pulsable ---
  const fr = await pg.evaluate((ids) => {
    const byId = {}; for (const p of P) byId[p.id] = p;
    const out = {}; for (const id of ids) { const p = byId[id]; out[id] = p ? (p.acc || []).map(a => a.u) : null; } return out;
  }, FR);
  for (const id of FR) ok(!!fr[id] && fr[id].some(u => /equipements\.sports\.gouv\.fr/.test(u)), `${id}: enlace a Data ES (fuente oficial) en acceso`);

  // --- 2) + 6) la FICHA real pinta nombre, K y el enlace pulsable ---
  const ficha = await pg.evaluate(() => {
    const f = document.querySelector('#ficha') || document.body;
    const txt = f.innerText || '';
    const enlaces = [...f.querySelectorAll('a[href]')].map(a => a.href);
    return {txt, enlaces};
  });
  ok(/Raba/i.test(ficha.txt), 'ficha F-PT-0006: muestra el nombre (Rabaçal)');
  ok(/K3/.test(ficha.txt), 'ficha F-PT-0006: muestra la dificultad K3 (v2: KS2+ vs K3 del operador → la más alta)');
  ok(ficha.enlaces.some(u => /via-ferrata\.de/.test(u)), 'ficha F-PT-0006: enlace a la fuente PULSABLE (<a href>)');

  // --- 4) FILTRO DE DIFICULTAD real: solo K4 ---
  const filtK4 = await pg.evaluate(() => {
    document.querySelectorAll('input.k').forEach(c => { c.checked = (c.value === 'K4'); });
    document.getElementById('q').value = '';
    aplicar();
    const f = VIS.filter(p => p.t === 'f');
    return {total: f.length, noK4: f.filter(p => p.K !== 'K4').map(p => p.id).slice(0, 5),
            ids: new Set(f.map(p => p.id))};
  });
  ok(filtK4.noK4.length === 0, `filtro K4: todas las ferratas visibles son K4 (${filtK4.total} visibles; fuera de K4: ${filtK4.noK4.join(',') || 'ninguna'})`);
  const inK4 = await pg.evaluate(() => { const s = new Set(VIS.filter(p => p.t === 'f').map(p => p.id)); return {a: s.has('F-PT-0001'), b: s.has('F-PT-0004'), c: s.has('F-PT-0007')}; });
  ok(inK4.a && inK4.b, 'filtro K4: F-PT-0001 y F-PT-0004 (K4) están visibles');
  ok(!inK4.c, 'filtro K4: F-PT-0007 (K1) NO está visible');

  // --- 5) BÚSQUEDA real por nombre ---
  const busca = await pg.evaluate(() => {
    document.querySelectorAll('input.k').forEach(c => { c.checked = true; });
    const q = document.getElementById('q'); q.value = 'rabaçal'; aplicar();
    const ids = new Set(VIS.map(p => p.id));
    return {tiene: ids.has('F-PT-0006'), nFerr: VIS.filter(p => p.t === 'f').length};
  });
  ok(busca.tiene, 'búsqueda «rabaçal»: encuentra F-PT-0006');
  ok(busca.nFerr <= 2, `búsqueda «rabaçal»: filtra el resto (ferratas visibles: ${busca.nFerr})`);

  ok(err.length === 0, 'sin errores de JS' + (err.length ? ': ' + err.slice(0, 3).join(' | ') : ''));

  console.log(res.join('\n'));
  console.log(mal ? `\n${mal} comprobación(es) FALLARON` : '\nTODO OK');
  await b.close(); srv.close();
  process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
