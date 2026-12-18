#!/usr/bin/env node
// CanterMaps E-056 — PRUEBA v2 de ferratas Portugal + Pirineo francés (corrige auditoría Dot 2026-12-16 19:21).
// Playwright headless contra el CÓDIGO REAL (app.js) en DOS modos de carga:
//   A) normal: paquete servido por bloques (trozos/)            B) respaldo: trozos/indice.json da 404 → la web baja datos.json entero
// En cada modo, para las 8 F-PT y 2 F-DES: la ficha REAL (fichaDe → DOM) se abre, muestra nombre/K, los enlaces de fuente son <a href>
// pulsables, las discrepancias se VEN, las medidas vacías no salen y el parking solo sale donde la ficha lo da.
// Uso: node herramientas/prueba_ferratas_v2.js   (sale con 1 si algo falla)
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp', '.pmtiles': 'application/octet-stream'};
let SIN_TROZOS = false, pedidos = [];
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  pedidos.push(p);
  if (SIN_TROZOS && p.startsWith('/trozos/')) { r.writeHead(404); return r.end(); }
  const f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const res = []; let mal = 0;
const ok = (c, txt) => { res.push((c ? '  ✔ ' : '  ✘ ') + txt); if (!c) mal++; };
const FICHAS = JSON.parse(fs.readFileSync(path.join(RAIZ, 'propuestas/ferratas-fichas/portugal.json'), 'utf8')).ferratas;
const FR = ['F-DES-0006', 'F-DES-0030'];

async function modo(b, base, nombre) {
  res.push(`\n== Modo ${nombre} ==`);
  const ctx = await b.newContext({serviceWorkers: 'block', locale: 'es-ES'}); const pg = await ctx.newPage(); const err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_INTERNET|tile|tesela|pmtiles|favicon|404/i.test(m.text())) err.push('console: ' + m.text()); });
  pedidos = [];
  await pg.goto(base + '/index.html?id=F-PT-0004&pruebas', {waitUntil: 'domcontentloaded'});
  await pg.waitForFunction(() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }, {timeout: 120000});
  await pg.waitForTimeout(1500);
  const usoTrozos = pedidos.some(p => /^\/trozos\/base-/.test(p)), usoDatos = pedidos.includes('/datos.json');
  ok(nombre === 'normal' ? usoTrozos && !usoDatos : usoDatos, `carga ${nombre}: ${usoTrozos ? 'trozos/ ' : ''}${usoDatos ? 'datos.json' : ''}`);
  // ficha abierta desde el enlace ?id=
  const fEnl = await pg.evaluate(() => [...document.querySelectorAll('.pop')].map(e => e.innerText).join('\n'));
  ok(/Pinheirinhos/.test(fEnl) && /DISCREPANCIA/.test(fEnl), 'enlace ?id=F-PT-0004 abre su ficha y la discrepancia se ve');
  for (const f of FICHAS.concat(FR.map(id => ({id, fr: true})))) {
    const d = await pg.evaluate(async (id) => {
      const p = P.find(x => x.id === id); if (!p) return null;
      document.querySelectorAll('.pop').forEach(e => e.remove());
      fichaDe(p);
      for (let i = 0; i < 60 && !p.det; i++) await new Promise(r => setTimeout(r, 250));
      fichaDe(p); await new Promise(r => setTimeout(r, 300));
      const pops = [...document.querySelectorAll('.pop')].filter(e => e.innerText.includes(p.n));
      const el = pops[pops.length - 1]; const cont = el ? (el.closest('.leaflet-popup-content, #fichaC0, .ficha') || el.parentElement) : null;
      return {n: p.n, K: p.K, desn: p.desn, lonm: p.lonm, ps: !!p.ps, txt: cont ? cont.innerText : '', a: cont ? [...cont.querySelectorAll('a[href]')].map(a => a.href) : [], det: p.det};
    }, f.id);
    if (!d) { ok(false, `${f.id}: no está en P`); continue; }
    if (f.fr) { ok(d.a.some(u => /equipements\.sports\.gouv\.fr\/explore\/dataset\/data-es/.test(u)), `${f.id}: ficha con enlace Data ES pulsable`); continue; }
    const c = f.campos;
    ok(d.det && d.txt.includes(f.nombre), `${f.id}: ficha abierta en el DOM con nombre (${f.nombre})`);
    ok(d.K === c.K && d.txt.includes(c.K), `${f.id}: K = ${c.K} en campo y en ficha`);
    ok((c.lonm ?? null) === d.lonm && (c.desn ?? null) === d.desn, `${f.id}: lonm=${d.lonm} desn=${d.desn} como la ficha de fuentes`);
    ok(c.desn != null ? /(^|\n)(Desnivel|Elevation gain)\t/.test(d.txt) : !/(^|\n)(Desnivel|Elevation gain)\t/.test(d.txt), `${f.id}: fila Desnivel ${c.desn != null ? 'presente' : 'AUSENTE (vacío)'}` + (process.env.DBG ? ' «' + d.txt.slice(0, 700).replace(/\n/g, ' ⏎ ') + '»' : ''));
    const urls = f.fuentes.map(x => x[1]);
    const falta = urls.filter(u => !d.a.includes(u));
    ok(falta.length === 0, `${f.id}: ${urls.length} enlaces de fuente pulsables en la ficha${falta.length ? ' — faltan: ' + falta.join(', ') : ''}`);
    ok(!!c.ps_lat === d.ps, `${f.id}: parking ${c.ps_lat ? 'de la fuente' : 'NINGUNO (sin inventar)'}`);
    if ((f.discrepancias || []).length || /DISCREPANCIA/.test(c.kf || '')) ok(/DISCREPANCIA/.test(d.txt), `${f.id}: discrepancia visible en la ficha`);
  }
  const k = await pg.evaluate(() => { document.querySelectorAll('input.k').forEach(c => { c.checked = (c.value === 'K3'); }); document.getElementById('q').value = ''; aplicar();
    const s = new Set(VIS.filter(p => p.t === 'f').map(p => p.id)); return ['F-PT-0002', 'F-PT-0003', 'F-PT-0006', 'F-PT-0008', 'F-PT-0004'].map(i => s.has(i)); });
  ok(k[0] && k[1] && k[2] && k[3] && !k[4], 'filtro K3: salen 0002/0003/0006/0008 y no 0004 (K4)');
  const q = await pg.evaluate(() => { document.querySelectorAll('input.k').forEach(c => { c.checked = true; }); const e = document.getElementById('q'); e.value = 'teto do mundo'; aplicar(); return VIS.some(p => p.id === 'F-PT-0008'); });
  ok(q, 'búsqueda «teto do mundo» encuentra F-PT-0008');
  ok(err.length === 0, 'sin errores de JS' + (err.length ? ': ' + err.slice(0, 3).join(' | ') : ''));
  await ctx.close();
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  SIN_TROZOS = false; await modo(b, base, 'normal');
  SIN_TROZOS = true; await modo(b, base, 'respaldo');
  console.log(res.join('\n')); console.log(mal ? `\n${mal} comprobación(es) FALLARON` : '\nTODO OK');
  await b.close(); srv.close(); process.exit(mal ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
