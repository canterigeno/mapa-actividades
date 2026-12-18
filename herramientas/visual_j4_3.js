#!/usr/bin/env node
// J4-3 (2026-12-18): COMPROBACION VISUAL con capturas: abre en NAVEGADOR DE ESCRITORIO (Chromium normal, sin emulacion) la ficha de cada punto citado por Dot
// (los 42 barrancos B-DC de Azores v4, Teto F-PT-0008, Trois-Freres C-WP-0004, Chao dos Louros P-IFCN-0008), guarda captura de pantalla y comprueba:
//   - el punto existe y su ficha se abre y muestra su nombre; sin «undefined»/«NaN»; sin errores JS;
//   - el enlace GPS de la ficha lleva EXACTAMENTE la latitud y longitud del punto (tolerancia 1e-4) y no la de otro;
//   - el punto esta dentro de la caja de su isla/zona (Azores 36.9-39.8 N, -31.4--25.0 E) cuando es de Azores.
// Uso: node herramientas/visual_j4_3.js [modo: normal|respaldo]   Guarda herramientas/evidencias/j4_3_visual/<modo>/<id>.png y RESULTADO.json. Solo lee.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const RAIZ = path.resolve(__dirname, '..'), MODO = process.argv[2] || 'normal';
const OUT = path.join(__dirname, 'evidencias', 'j4_3_visual', MODO); fs.mkdirSync(OUT, {recursive: true});
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.woff2': 'font/woff2'};
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  if (MODO === 'respaldo' && p.startsWith('/trozos/')) { r.writeHead(404); return r.end(); }
  const f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const res = []; let mal = 0;
const ok = (c, t) => { res.push({ok: !!c, t}); console.log((c ? '  OK ' : '  FALLA ') + t); if (!c) mal++; };
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch(); const ctx = await b.newContext({serviceWorkers: 'block', locale: 'es-ES', viewport: {width: 1280, height: 860}}); const pg = await ctx.newPage(); const err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_INTERNET|tile|tesela|pmtiles|favicon|404/i.test(m.text())) err.push('console: ' + m.text()); });
  await pg.goto(base + '/index.html?pruebas', {waitUntil: 'domcontentloaded'});
  await pg.waitForFunction(() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }, {timeout: 120000});
  await pg.waitForTimeout(1500);
  const az = await pg.evaluate(() => P.filter(p => /^B-DC-/.test(p.id) && (p.la ?? p.lat ?? p.y) > 36.9 && (p.la ?? p.lat ?? p.y) < 39.8 && (p.lo ?? p.lon ?? p.lng ?? p.x) > -31.4 && (p.lo ?? p.lon ?? p.lng ?? p.x) < -25.0).map(p => p.id));
  console.log('modo', MODO, '| puntos B-DC dentro de la caja de Azores:', az.length);
  ok(az.length === 42, `hay exactamente 42 barrancos B-DC de Azores (v4) (hay ${az.length})`);
  const ids = az.concat(['F-PT-0008', 'C-WP-0004', 'P-IFCN-0008']);
  for (const id of ids) {
    const d = await pg.evaluate(async (id) => {
      const p = P.find(x => x.id === id); if (!p) return null;
      document.querySelectorAll('.pop').forEach(e => e.remove());
      fichaDe(p);
      for (let i = 0; i < 60 && !p.det; i++) await new Promise(r => setTimeout(r, 250));
      fichaDe(p); await new Promise(r => setTimeout(r, 400));
      const pops = [...document.querySelectorAll('.pop')].filter(e => e.innerText.includes(p.n));
      const el = pops[pops.length - 1]; const cont = el ? (el.closest('.leaflet-popup-content, #fichaC0, .ficha') || el.parentElement) : null;
      const k = Object.keys(p).filter(x => /^(la|lo|lat|lon|lng|y|x)$/.test(x));
      return {n: p.n, la: p.la ?? p.lat ?? p.y, lo: p.lo ?? p.lon ?? p.lng ?? p.x, claves: k, txt: cont ? cont.innerText : '', a: cont ? [...cont.querySelectorAll('a[href]')].map(a => a.href) : []};
    }, id);
    if (!d) { ok(false, `${id}: NO existe en el mapa`); continue; }
    await pg.screenshot({path: path.join(OUT, id + '.png')});
    const nums = s => (s.match(/-?\d{1,3}\.\d{3,}/g) || []).map(Number);
    const gps = d.a.filter(h => /google\.[a-z.]+\/maps|maps\.apple|geo:|waze|openstreetmap|bing\.com\/maps|[?&](q|ll|daddr|destination)=/i.test(decodeURIComponent(h)));
    const coincide = gps.some(h => { const n = nums(decodeURIComponent(h)); return n.some(x => Math.abs(x - d.la) < 1e-4) && n.some(x => Math.abs(x - d.lo) < 1e-4); });
    const malo = /undefined|NaN|\[object/.test(d.txt);
    const enAz = /^B-DC-/.test(id) ? (d.la > 36.9 && d.la < 39.8 && d.lo > -31.4 && d.lo < -25.0) : true;
    ok(d.txt.includes(d.n) && !malo && gps.length > 0 && coincide && enAz,
      `${id} «${d.n}» (${d.la}, ${d.lo}): ficha con nombre ${d.txt.includes(d.n)}, sin undefined ${!malo}, enlaces GPS ${gps.length}, GPS = coordenadas del punto ${coincide}${/^B-DC-/.test(id) ? ', dentro de Azores ' + enAz : ''}`);
  }
  ok(err.length === 0, 'sin errores de JS' + (err.length ? ': ' + err.slice(0, 3).join(' | ') : ''));
  fs.writeFileSync(path.join(OUT, 'RESULTADO.json'), JSON.stringify({modo: MODO, comprobaciones: res, fallos: mal}, null, 1));
  console.log(`\nRESULTADO ${MODO}: ${res.length - mal} OK, ${mal} FALLO(S)`);
  await b.close(); srv.close(); process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
