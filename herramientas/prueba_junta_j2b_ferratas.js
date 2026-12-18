#!/usr/bin/env node
// J2-bis (2026-12-18, piloto 1): dos pruebas de FERRATAS en navegador real (Playwright), en carga normal (trozos/) y en MODO RESPALDO (datos.json entero).
// SOLO LEE: no toca datos ni app.js. Sale con código 1 si algo falla.
//  (A) PIN VISIBLE: toda ferrata con cierre (ferrataCierre(p) != null) sigue VISIBLE EN EL MAPA con los filtros de la interfaz: se marca «Ferratas»
//      como haría el usuario, se comprueba que entra en VIS y que, centrando el mapa en ella (zoom 15, sin agrupar), su ICONO está pintado dentro de la
//      pantalla (rectángulo con tamaño y dentro del visor). Control negativo: al DESMARCAR «Ferratas» desde la interfaz, esas mismas ferratas salen de VIS y
//      su icono desaparece (si no desaparecieran, la prueba no distinguiría «visible» de «siempre presente» y falla).
//  (B) DOS DESTINOS EN LA MISMA FICHA: se abre la ficha de F-PT-0008 (Teto do Mundo; parking e inicio con coordenadas distintas) con la función real de la
//      web; se leen los botones GPS del DOM y se saca el par latitud-longitud EXACTO de cada destino (número a número, no como subcadenas):
//      el de parking tiene que ser (plat, plon) y el de inicio (lat, lon) de los datos, y no pueden ser el mismo par. Autoprueba del comparador: con dos
//      destinos iguales fabricados tiene que decir MAL.
// Uso: node herramientas/prueba_junta_j2b_ferratas.js
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp'};
let SIN_TROZOS = false;
// MUTA=pin: la web (copia en memoria) oculta las ferratas con cierre · MUTA=destino: el botón de parking de Teto lleva al mismo sitio que el de inicio.
// Sirve para demostrar que cada prueba FALLA cuando el fallo existe (el repo no se toca). Sin MUTA, la prueba corre sobre la web tal cual.
const MUTA = process.env.MUTA || '';
const mutar = t => {
  let n = t;
  if (MUTA === 'pin') n = t.replace('cl.addLayers(on.concat(onN)); VIS = on.map(m => m._p);', "const oc = m => m._p.t === 'f' && ferrataCierre(m._p); cl.addLayers(on.filter(m => !oc(m)).concat(onN)); VIS = on.filter(m => !oc(m)).map(m => m._p);");
  if (MUTA === 'destino') n = t.replace("const ir = (la, lo) => `https://www.google.com/maps/dir/?api=1&destination=${la},${lo}`;", "const ir = (la, lo) => `https://www.google.com/maps/dir/?api=1&destination=${la === 41.712 ? 41.7128 : la},${lo === -7.8249 ? -7.8277 : lo}`;");
  if (n === t) { console.error('MUTA ' + MUTA + ': no se pudo aplicar la mutación (app.js cambió)'); process.exit(2); }
  return n;
};
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  if (SIN_TROZOS && /^\/trozos\//.test(p)) { r.writeHead(404); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); }
    if (MUTA && p === '/app.js') b = Buffer.from(mutar(b.toString('utf8')));   // solo para demostrar que la prueba FALLA (ver MUTA)
    r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const res = []; let mal = 0; const EVID = process.env.EVID || ''; const pend = []; let PGA = null, MODO = '', nF = 0;
const ok = (c, txt) => { res.push((c ? '  ✔ ' : '  ✘ ') + txt); if (!c) { mal++; if (EVID && PGA) { fs.mkdirSync(EVID, {recursive: true}); pend.push(PGA.screenshot({path: path.join(EVID, `ferratas_fallo_${++nF}.png`)}).catch(() => {})); } } };
// par lat,lon de un enlace de Google Maps (…destination=LAT,LON), como números
const par = href => { const m = /[?&]destination=(-?\d+(?:\.\d+)?)(?:,|%2C)(-?\d+(?:\.\d+)?)/i.exec(href || ''); return m ? [+m[1], +m[2]] : null; };
const igual = (a, b) => !!a && !!b && a[0] === b[0] && a[1] === b[1];
const cerca = (a, b) => !!a && !!b && Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;

async function modo(nombre, url) {
  res.push(`\n== ${nombre} ==`); MODO = nombre;
  const b = await chromium.launch(); const ctx = await b.newContext({serviceWorkers: 'block', locale: 'es-ES', timezoneId: 'Europe/Madrid', viewport: {width: 1366, height: 800}});
  const pg = await ctx.newPage(); PGA = pg; const err = [];
  await ctx.route(u => !/^http:\/\/127\.0\.0\.1[:/]/.test(u.href), r => r.abort());
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|tile|teselas/i.test(m.text())) err.push('console: ' + m.text()); });
  await pg.goto(url, {waitUntil: 'domcontentloaded'});
  let cargado = true;
  await pg.waitForFunction(() => { try { return typeof P !== 'undefined' && P.length > 20000 && P.some(p => p.id === 'F-PT-0008') && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }, null, {timeout: 180000}).catch(() => { cargado = false; });
  ok(cargado, 'carga inicial completa: tabla P con ferratas (incluida F-PT-0008)');
  if (!cargado) { ok(false, 'no se pudo seguir: ' + err.join(' | ')); await b.close(); return; }
  await pg.waitForTimeout(1500);

  // ---- (A) PIN VISIBLE ----
  const marca = (v, on) => pg.evaluate(([v, on]) => { const e = document.querySelector('#side input.t[value="' + v + '"]'); if (!e) return false; if (e.checked !== on) { e.checked = on; e.dispatchEvent(new Event('change', {bubbles: true})); } return true; }, [v, on]);
  ok(await marca('f', true), 'existe la casilla «Ferratas» en el panel y se marca desde la interfaz');
  const ids = await pg.evaluate(() => P.filter(p => p.t === 'f' && ferrataCierre(p) && p.la != null).map(p => p.id));
  ok(ids.length >= 29, `ferratas con cierre en la tabla: ${ids.length} (se esperan ≥ 29)`);
  let entran = true; await pg.waitForFunction(ids => ids.every(id => VIS.some(p => p.id === id)), ids, {timeout: 60000}).catch(() => { entran = false; });
  const fuera = await pg.evaluate(ids => ids.filter(id => !VIS.some(p => p.id === id)), ids);
  ok(entran && !fuera.length, `las ${ids.length} ferratas con cierre pasan los filtros de la interfaz (VIS)` + (fuera.length ? ' — FUERA: ' + fuera.join(', ') : ''));
  const capa = await pg.evaluate(ids => ids.filter(id => { const m = MK[P.findIndex(p => p.id === id)]; return !(m && cl.hasLayer(m)); }), ids);
  ok(!capa.length, `los ${ids.length} marcadores están en la capa del mapa` + (capa.length ? ' — FALTAN: ' + capa.join(', ') : ''));
  const sinIcono = [];
  for (const id of ids) {
    let dom = false;
    await pg.evaluate(id => { const p = P.find(x => x.id === id); map.setView([p.la, p.lo], 15, {animate: false}); }, id);
    for (let k = 0; k < 20 && !dom; k++) { await pg.waitForTimeout(150); dom = await pg.evaluate(id => { const m = MK[P.findIndex(p => p.id === id)]; if (!(m && m._icon && m._icon.isConnected)) return false; const r = m._icon.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight; }, id); }
    if (!dom) sinIcono.push(id);
  }
  ok(!sinIcono.length, `centrando el mapa en cada una (zoom 15), el PIN de la ferrata cerrada está pintado en pantalla: ${ids.length - sinIcono.length} de ${ids.length}` + (sinIcono.length ? ' — SIN PIN: ' + sinIcono.join(', ') : ''));
  // control negativo: desmarcar «Ferratas» las oculta de verdad
  await marca('f', false);
  let salen = true; await pg.waitForFunction(ids => ids.every(id => !VIS.some(p => p.id === id)), ids, {timeout: 60000}).catch(() => { salen = false; });
  await pg.waitForTimeout(800);
  const aunIcono = await pg.evaluate(ids => ids.filter(id => { const m = MK[P.findIndex(p => p.id === id)]; return m && cl.hasLayer(m) && m._icon && m._icon.isConnected; }), ids);
  ok(salen && !aunIcono.length, 'control negativo: al DESMARCAR «Ferratas» desde la interfaz las ferratas con cierre salen de VIS y de la capa (la prueba distingue «visible» de «siempre presente»)' + (aunIcono.length ? ' — SIGUEN: ' + aunIcono.slice(0, 5).join(', ') : ''));
  await marca('f', true);
  await pg.waitForFunction(ids => ids.every(id => VIS.some(p => p.id === id)), ids, {timeout: 60000}).catch(() => {});

  // ---- (B) DOS DESTINOS EN LA MISMA FICHA (Teto do Mundo) ----
  const D = await pg.evaluate(() => { const p = P.find(x => x.id === 'F-PT-0008'); return {la: p.la, lo: p.lo, pla: p.pla, plo: p.plo, n: p.n}; });
  ok(D.pla != null && D.plo != null && !(D.la === D.pla && D.lo === D.plo), `Teto: los datos traen parking (${D.pla},${D.plo}) e inicio (${D.la},${D.lo}) distintos`);
  await pg.evaluate(() => { fichaDe(P.find(p => p.id === 'F-PT-0008')); });
  await pg.waitForFunction(() => { const p = P.find(x => x.id === 'F-PT-0008'); return p.det !== false && !/Cargando descripción/.test(document.getElementById('fichaC0').textContent) && document.querySelectorAll('#fichaC0 a.navb').length >= 2; }, null, {timeout: 60000}).catch(() => {});
  const bts = await pg.evaluate(() => [...document.querySelectorAll('#fichaC0 a.navb')].map(a => ({t: a.textContent.trim(), h: a.href})));
  res.push('  · botones de la ficha, en su orden: ' + bts.map((x, i) => `${i + 1}) «${x.t}» → ${JSON.stringify(par(x.h))}`).join(' · '));
  const bp = bts.filter(x => /parking/i.test(x.t)), bi = bts.filter(x => /inicio/i.test(x.t) && !/parking/i.test(x.t));
  ok(bp.length === 1 && bi.length === 1, `la ficha tiene UN botón de parking y UN botón de inicio (parking: ${bp.length}, inicio: ${bi.length})`);
  const pP = bp[0] && par(bp[0].h), pI = bi[0] && par(bi[0].h);
  ok(cerca(pP, [D.pla, D.plo]), `destino del botón de PARKING = (plat, plon) de la ficha: ${JSON.stringify(pP)} esperado ${JSON.stringify([D.pla, D.plo])}`);
  ok(cerca(pI, [D.la, D.lo]), `destino del botón de INICIO = (lat, lon) de la ficha: ${JSON.stringify(pI)} esperado ${JSON.stringify([D.la, D.lo])}`);
  ok(!!pP && !!pI && !igual(pP, pI), 'los dos destinos de la ficha NO son el mismo par latitud-longitud');
  // autoprueba del comparador (tiene que detectar dos destinos iguales fabricados)
  const falso = par('https://www.google.com/maps/dir/?api=1&destination=41.7128,-7.8277');
  ok(igual(falso, par('https://www.google.com/maps/dir/?api=1&destination=41.7128%2C-7.8277')) && !igual(falso, par('https://www.google.com/maps/dir/?api=1&destination=41.712,-7.8249')), 'autoprueba: el comparador marca IGUAL dos destinos idénticos (también con %2C) y DISTINTOS los de Teto');
  ok(!err.length, 'sin errores de JS' + (err.length ? ' — ' + err.slice(0, 5).join(' | ') : ''));
  await b.close();
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  try {
    SIN_TROZOS = false; await modo('CARGA NORMAL (trozos/)', base + '/index.html');
    SIN_TROZOS = true; await modo('MODO RESPALDO (trozos/ da 404 → datos.json entero)', base + '/index.html');
    SIN_TROZOS = false; await modo('MODO RESPALDO (?datos=datos.json)', base + '/index.html?datos=datos.json');
  } catch (e) { ok(false, 'la prueba se rompió: ' + (e && e.stack || e)); }
  await Promise.all(pend); srv.close();
  console.log(res.join('\n'));
  console.log(mal ? `\nRESULTADO: ${mal} comprobación/es FALLAN` : '\nRESULTADO: todo bien');
  process.exit(mal ? 1 : 0);
})();
