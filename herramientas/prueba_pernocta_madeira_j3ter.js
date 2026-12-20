#!/usr/bin/env node
// J3-ter (2026-12-18, piloto 1): PRUEBA DE MADEIRA CON PLAZO EXPLÍCITO. Parte de prueba_pernocta_madeira_j3bis.js (J3-bis, eb70bac4) y cambia SOLO el criterio:
//   (a) en CADA modo FALLA si la lectura estable (3 seguidas con los 23 marcadores en la capa) es nula o llega después de PLAZO_MS (15 000 ms desde map.setView);
//   (b) el tiempo de espera de waitForFunction ya no se ignora: si vence, falla (muestreador sin terminar en 40 s);
//   (c) CONTROL_NEG=1 provoca a propósito un caso lento (la página queda bloqueada PLAZO_MS+500 ms justo tras setView): los 23 acaban en la capa y
//       la prueba TIENE que devolver fallo (lo comprueba control_negativo_j3ter.js);
//   (f) el control viejo de los 2,5 s fijos (control_viejo / control_resultado) se sigue registrando, solo como DIAGNÓSTICO: no decide el resultado.
// Variables: SOLO_MOVIL=1 (solo los dos modos móviles), EVID=<carpeta>, PASOS_JSON, J3_JSON, CONTROL_NEG=1. Sin red exterior; no toca nada fuera de la carpeta.
// CanterMaps — PRUEBA M9 Madeira IFCN (2026-12-17, rama ampliacion-pernocta-madeira-ifcn).
// Comprueba en un navegador de verdad (Playwright) que las 21 zonas de acampada del IFCN (P-IFCN-0001..0021), el camping de Ribeira da
// Janela (P-OSMM-0001) y la Casa de Abrigo do Pico Ruivo (R-OSMM-0001):
//   · están en la tabla y salen en el mapa al marcar «Pernocta» y «Refugios» (de serie esas dos casillas van desmarcadas, como siempre);
//   · en CARGA NORMAL (trozos/) y en MODO RESPALDO (?datos=datos.json y también con trozos/ dando 404 → datos.json entero);
//   · la ficha de cada zona enseña la frase de licencia / 5 € / «no apta para pernocta en furgoneta», el tipo «Zona natural / acampada»
//     (nunca «Área de autocaravanas») y el enlace al PDF del IFCN; el camping y la casa de abrigo, su enlace a la fuente;
//   · el color de calidad cuenta solo los servicios que la ficha del IFCN da como disponibles (agua, WC);
//   · no hay errores de JS.
// Uso: node herramientas/prueba_pernocta_madeira.js     (sale con código 1 si algo falla; no toca nada fuera de la carpeta; sin red exterior)
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium, devices} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const FRASE = 'Zona de acampada con tienda; licencia obligatoria en Simplifica; 5 €/tienda/noche, residentes exentos (IFCN); no apta para pernocta en furgoneta.';
const PDF = 'https://ifcn.madeira.gov.pt/images/Doc_Artigos/ActNatureza/Campismo/';
// id, nombre, lat, lon, PDF, servicios disponibles según la ficha (A agua · W WC · L lareira · P aparcamiento · B basura)
const ZONAS = [
  ['Bica da Cana', 32.756129, -17.058617, 'Bica_da_Cana', 'AWLPB'], ['Boca das Voltas', 32.809902, -16.952870, 'Boca_das_Voltas', 'ALP'],
  ['Caramujo', 32.772487, -17.062585, 'Caramujo', 'P'], ['Carreiras', 32.695670, -16.880473, 'Carreiras', 'P'],
  ['Casa do Sardinha (Ponta de São Lourenço)', 32.742825, -16.685926, 'Casa_do_Sardinha', ''], ['Chão das Feiteiras', 32.723061, -16.886904, 'Chao_das_Feiteiras', 'ALPB'],
  ['Chão do Pasto', 32.715953, -16.846418, 'Chao_do_Pasto', 'P'], ['Chão dos Louros', 32.760023, -17.016503, 'Chao_dos_Louros', 'AWLPB'],
  ['Cruzes de Baixo', 32.718379, -16.876428, 'Cruzes_de_Baixo', 'P'], ['Cruzinhas', 32.788625, -17.184231, 'Cruzinhas', 'ALP'],
  ['Estanquinhos', 32.768962, -17.076667, 'Estanquinhos', 'LPB'], ['Estanquinhos Fontes Ruivas', 32.773187, -17.083676, 'Estanquinhos_Fontes_Ruivas', 'L'],
  ['Fanal', 32.809688, -17.141675, 'Fanal', 'APB'], ['Fonte do Bispo', 32.792237, -17.181877, 'Fonte_do_Bispo', 'AWL'],
  ['Pico das Pedras', 32.777823, -16.896647, 'Pico_das_Pedras', 'ALPB'], ['Pico Ruivo', 32.760333, -16.943527, 'Pico_Ruivo', 'AWL'],
  ['Poiso', 32.711633, -16.890126, 'Poiso', 'PB'], ['Porto Moniz', 32.846687, -17.194049, 'Porto_Moniz', 'AWLPB'],
  ['Ribeira do Alecrim', 32.751826, -17.113013, 'Ribeira_do_Alecrim', 'P'], ['Ribeiro Frio', 32.732864, -16.887993, 'Ribeiro_Frio', 'L'],
  ['Terreiros', 32.718814, -16.867898, 'Terreiros', 'LPB']].map((z, i) => ({id: 'P-IFCN-' + String(i + 1).padStart(4, '0'), n: z[0], la: z[1], lo: z[2], pdf: PDF + z[3] + '.pdf', s: z[4]}));
const OTROS = [{id: 'P-OSMM-0001', la: 32.854073, lo: -17.155233, enl: 'https://www.openstreetmap.org/way/205491326', txt: ['Camping', 'NO apto para caravanas']},
               {id: 'R-OSMM-0001', la: 32.760447, lo: -16.941537, enl: 'https://www.openstreetmap.org/way/214474307', txt: ['NO verificados']}];
const IDS = ZONAS.map(z => z.id).concat(OTROS.map(o => o.id));
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp'};
let SIN_TROZOS = false; const pedidos = {trozos: 0, datos: 0};
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  if (/^\/trozos\//.test(p)) { pedidos.trozos++; if (SIN_TROZOS) { r.writeHead(404); return r.end(); } }
  if (p === '/datos.json') pedidos.datos++;
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const PLAZO_MS = 15000, NEG = !!process.env.CONTROL_NEG;
const res = []; let mal = 0;
const EVID = process.env.EVID || '';              // J2-bis: si hay carpeta, al fallar una comprobación se guarda captura + consola + red de ese modo
let PGA = null, EV = null, NFALLO = 0; const pend = [];
const J3 = []; const pasos = [];                                 // J2-bis: resultado de cada comprobación, por modo (para el registro numerado)
let MODO_ACT = '';
const T0 = Date.now(); const ok = (c, txt) => { res.push((c ? '  ✔ ' : '  ✘ ') + txt); pasos.push({modo: MODO_ACT, ok: !!c, txt: txt.slice(0, 300)}); if (!c) { mal++; if (EVID && PGA) { const n = ++NFALLO; try { fs.mkdirSync(EVID, {recursive: true}); } catch (e) {} pend.push(PGA.screenshot({path: path.join(EVID, `fallo_${n}.png`)}).catch(() => {})); if (EV) fs.writeFileSync(path.join(EVID, `fallo_${n}.json`), JSON.stringify({modo: MODO_ACT, comprobacion: txt, consola: EV.consola, red: EV.red}, null, 1)); } } if (process.env.TRAZA) console.error(((Date.now() - T0) / 1000).toFixed(1) + ' s', c ? 'ok' : 'MAL', txt.slice(0, 70)); };

async function prueba(nombre, ctxOpc, url, modo) {
  res.push(`\n== ${nombre} ==`); MODO_ACT = nombre; pedidos.trozos = 0; pedidos.datos = 0;
  const b = await chromium.launch(); const ctx = await b.newContext(Object.assign({serviceWorkers: 'block', locale: 'es-ES', timezoneId: 'Europe/Madrid'}, ctxOpc)); const pg = await ctx.newPage(); const err = [];
  PGA = pg; EV = {consola: [], red: []};
  pg.on('console', m => EV.consola.push(m.type() + ': ' + m.text().slice(0, 300)));
  pg.on('response', r => { if (r.status() >= 400) EV.red.push(r.status() + ' ' + r.url()); });
  pg.on('requestfailed', r => EV.red.push('FALLO ' + r.url()));
  await ctx.route(u => !/^http:\/\/127\.0\.0\.1[:/]/.test(u.href), r => r.abort());   // sin red exterior (teselas del fondo, etc.)
  let navs = 0; pg.on('framenavigated', f => { if (f === pg.mainFrame() && ++navs > 1) err.push('la página navegó sola a ' + f.url()); });
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|tile|teselas/i.test(m.text())) err.push('console: ' + m.text()); });
  await pg.goto(url, {waitUntil: 'domcontentloaded'});
  let cargado = true;
  await pg.waitForFunction(ids => typeof P !== 'undefined' && ids.every(id => P.some(p => p.id === id)), IDS, {timeout: 120000}).catch(() => { cargado = false; });
  ok(cargado, `los ${IDS.length} puntos nuevos están en la tabla cargada (P)`);
  if (!cargado) { ok(false, 'no se pudo seguir: ' + err.join(' | ')); await b.close(); return; }
  if (modo === 'normal') ok(pedidos.trozos > 0 && pedidos.datos === 0, `carga normal: se bajaron trozos/ (${pedidos.trozos} peticiones) y no datos.json entero`);
  else ok(pedidos.datos > 0, `modo respaldo: se bajó datos.json entero (${pedidos.datos} petición/es; trozos pedidos: ${pedidos.trozos}${SIN_TROZOS ? ', todos 404' : ''})`);
  // datos de cada punto, tal como los normaliza la web
  const dat = await pg.evaluate(ids => ids.map(id => { const p = P.find(x => x.id === id); return {id, n: p.n, la: p.la, lo: p.lo, t: p.t, pt: p.pt, pg: p.pg, q: p.t === 'p' ? calidad(p) : null, pr: p.pr}; }), IDS);
  const D = Object.fromEntries(dat.map(d => [d.id, d]));
  ok(ZONAS.every(z => D[z.id].n === z.n && Math.abs(D[z.id].la - z.la) < 1e-6 && Math.abs(D[z.id].lo - z.lo) < 1e-6), 'las 21 zonas llevan el nombre y la coordenada exacta de su ficha del IFCN');
  ok(OTROS.every(o => Math.abs(D[o.id].la - o.la) < 1e-6 && Math.abs(D[o.id].lo - o.lo) < 1e-6), 'camping y casa de abrigo: coordenada de OpenStreetMap');
  ok(dat.every(d => d.la > 32.6 && d.la < 32.9 && d.lo > -17.3 && d.lo < -16.65), 'todos caen dentro de la isla de Madeira (32,6–32,9 N; 17,3–16,65 O)');
  ok(ZONAS.every(z => D[z.id].t === 'p' && D[z.id].pt === 'nat' && D[z.id].pg === 'p'), 'las 21 zonas: tipo pernocta «natural / acampada» y de pago (ninguna «área de autocaravanas»)');
  ok(D['P-OSMM-0001'].pt === 'cam' && D['R-OSMM-0001'].t === 'r', 'Ribeira da Janela es «camping» y la Casa de Abrigo es «refugio»');
  const qMal = ZONAS.filter(z => D[z.id].q !== (z.s.includes('A') ? 1 : 0) + (z.s.includes('W') ? 1 : 0)).map(z => `${z.n}=${D[z.id].q}`);
  ok(!qMal.length, 'calidad (color): cuenta solo agua y WC cuando la ficha los da como disponibles' + (qMal.length ? ' — MAL: ' + qMal.join(', ') : ''));
  // de serie Pernocta y Refugios van desmarcados: se marcan como haría el usuario
  const antes = await pg.evaluate(ids => ids.filter(id => VIS.some(p => p.id === id)).length, IDS);
  res.push(`  · de serie (casillas «Pernocta» y «Refugios» desmarcadas) se ven ${antes} de ${IDS.length}: es lo normal de la web`);
  for (const v of ['p', 'r']) await pg.evaluate(v => { const e = document.querySelector('#side input.t[value="' + v + '"]'); if (!e.checked) { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); } }, v);
  let vis = true;
  await pg.waitForFunction(ids => ids.every(id => VIS.some(p => p.id === id)), IDS, {timeout: 60000}).catch(() => { vis = false; });
  ok(vis, `al marcar «Pernocta» y «Refugios», los ${IDS.length} pasan los filtros de serie (VIS)`);
  // J3-bis (2026-12-18): CONTROL DE LA CARRERA DE LA PRUEBA. Instante 0 = justo antes de map.setView (reloj de la propia página, performance.now()).
  // Un muestreador DENTRO de la página (cada 50 ms, lecturas baratas con índices precalculados) anota la capa (cl.hasLayer) y el icono (_icon conectado)
  // por separado; lo hace hasta 3 lecturas seguidas con los 23 en la capa o 15 s. En la MISMA pasada, a los 2,5 s fijos de la prueba vieja
  // (waitForTimeout(2500) desde que vuelve el setView) se hace la lectura EXACTA de la prueba vieja («los 23 marcadores están en la capa»): control.
  await pg.evaluate(({ids, neg, plazo}) => {
    const ix = ids.map(id => P.findIndex(p => p.id === id));
    const lee = () => { let capa = 0, icono = 0, vis = 0; for (const i of ix) { const m = MK[i]; if (m && cl.hasLayer(m)) capa++; if (m && m._icon && m._icon.isConnected) { icono++; const r = m._icon.getBoundingClientRect(); if (r.width > 0 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight) vis++; } } return {capa, icono, vis}; };
    const S = window.__S = {t0: 0, tr: [], prim: {capa: null, icono: null, vis: null}, est: {capa: null, icono: null}, ctl: null, fin: false, nlect: 0, seguidas: 0, seguidasI: 0, ultimo: ''};
    S.t0 = performance.now(); S.LT = []; S.maxHueco = 0; S.prevT = 0; S.huecos = [];
    try { new PerformanceObserver(l => l.getEntries().forEach(e => S.LT.push({ini: Math.round(e.startTime - S.t0), dur: Math.round(e.duration)}))).observe({entryTypes: ['longtask']}); } catch (e) {}
    map.setView([32.76, -16.95], 12, {animate: false});
    if (neg) { const f = performance.now(); while (performance.now() - f < plazo + 500) {} }   // CONTROL NEGATIVO: caso lento a propósito
    const tick = () => {
      const t = Math.round(performance.now() - S.t0), v = lee(); S.nlect++; const h = t - S.prevT; if (h > S.maxHueco) S.maxHueco = h; if (h > 200) S.huecos.push({de: S.prevT, a: t}); S.prevT = t;
      const k = v.capa + '/' + v.icono + '/' + v.vis; if (k !== S.ultimo) { S.tr.push({t, capa: v.capa, icono: v.icono, vis: v.vis}); S.ultimo = k; }
      if (v.capa === ix.length && S.prim.capa === null) S.prim.capa = t;
      if (v.icono === ix.length && S.prim.icono === null) S.prim.icono = t;
      if (v.vis === ix.length && S.prim.vis === null) S.prim.vis = t;
      if (!S.ctl && t >= 2500) S.ctl = {t, capa: v.capa, icono: v.icono, vis: v.vis};
      S.seguidas = v.capa === ix.length ? S.seguidas + 1 : 0; S.seguidasI = v.icono === ix.length ? S.seguidasI + 1 : 0;
      if (S.seguidas >= 3 && S.est.capa === null) S.est.capa = t;
      if (S.seguidasI >= 3 && S.est.icono === null) S.est.icono = t;
      if ((S.est.capa !== null && t >= 2600) || t > plazo) { S.fin = true; S.tFin = t; return; }
      setTimeout(tick, 50);
    };
    tick();
  }, {ids: IDS, neg: NEG, plazo: PLAZO_MS});
  await pg.waitForTimeout(2500);
  const ctlViejo = await pg.evaluate(ids => { const a = performance.now() - window.__S.t0; const r = ids.map(id => { const i = P.findIndex(p => p.id === id); const m = MK[i]; return {id, capa: cl.hasLayer(m)}; }); return {t_ini_ms: Math.round(a), t_fin_ms: Math.round(performance.now() - window.__S.t0), n: r.filter(x => x.capa).length, bien: r.every(x => x.capa)}; }, IDS);
  let finOk = true;
  await pg.waitForFunction(() => window.__S.fin, null, {timeout: 40000, polling: 200}).catch(() => { finOk = false; });
  ok(finOk, 'el muestreador terminó dentro de su espera (40 s); si vence, la prueba falla (antes se ignoraba el timeout)');
  const S = await pg.evaluate(() => window.__S);
  const info = await pg.evaluate(ids => ({falta: ids.filter(id => { const i = P.findIndex(p => p.id === id); return !(MK[i] && cl.hasLayer(MK[i])); }), zoom: map.getZoom(), pantalla: innerWidth + 'x' + innerHeight}), IDS);
  J3.push({modo: MODO_ACT, plazo_ms: PLAZO_MS, plazo_cumplido: S.est.capa !== null && S.est.capa <= PLAZO_MS, muestreador_terminado: finOk, control_negativo: NEG, desde: 'justo antes de map.setView (performance.now() de la pagina)', ms_primera_capa23: S.prim.capa, ms_estable_capa23: S.est.capa, ms_primer_icono23: S.prim.icono, ms_estable_icono23: S.est.icono, ms_primer_icono_visible23: S.prim.vis,
    control_muestreo_2500: S.ctl, control_viejo: ctlViejo, control_resultado: ctlViejo.bien ? 'bien' : 'FALLA', control_viejo_nota: 'DIAGNOSTICO: no decide el resultado', primera_mayor_2500: S.prim.capa === null || S.prim.capa > 2500, lecturas: S.nlect, cierre_ms: S.tFin, max_hueco_entre_lecturas_ms: S.maxHueco, huecos_mayores_200ms: S.huecos.slice(0, 10), tareas_largas: S.LT.slice(0, 15), transiciones: S.tr.slice(0, 60),
    en_capa: S.tr.length ? S.tr[S.tr.length - 1].capa : null, faltan: info.falta, zoom: info.zoom, pantalla: info.pantalla, pedidos_trozos: pedidos.trozos, pedidos_datos: pedidos.datos});
  // (a) PLAZO EXPLÍCITO: lectura estable con los 23 en la capa, no nula y <= PLAZO_MS
  ok(S.est.capa !== null && S.est.capa <= PLAZO_MS, `PLAZO: lectura estable (3 seguidas) con los ${IDS.length} marcadores en la capa a ${S.est.capa === null ? 'NUNCA (nula)' : S.est.capa + ' ms'} desde map.setView (plazo ${PLAZO_MS} ms)` + (NEG ? ' [CONTROL NEGATIVO: se espera fallo]' : ''));
  const enMapa = await pg.evaluate(ids => ids.map(id => { const i = P.findIndex(p => p.id === id); const m = MK[i]; return {id, capa: cl.hasLayer(m), dom: !!(m && m._icon && m._icon.isConnected)}; }), IDS);
  ok(enMapa.every(x => x.capa), `los ${IDS.length} marcadores están en la capa del mapa`);
  // uno a uno: se centra el mapa en cada punto (zoom 13, sin agrupar) y se mira que su icono está pintado en pantalla
  const sinIcono = [];
  for (const id of IDS) {
    const d = D[id]; let dom = false;
    await pg.evaluate(d => { map.setView([d.la, d.lo], 13, {animate: false}); }, d);   // con llaves: si devuelve el mapa, Playwright tarda 30 s en serializarlo
    for (let k = 0; k < 20 && !dom; k++) { await pg.waitForTimeout(150); dom = await pg.evaluate(id => { const m = MK[P.findIndex(p => p.id === id)]; if (!(m && m._icon && m._icon.isConnected)) return false; const r = m._icon.getBoundingClientRect(); return r.width > 0 && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight; }, id); }
    if (!dom) sinIcono.push(id);
  }
  ok(!sinIcono.length, `centrando el mapa en cada punto (zoom 13), su icono está pintado en pantalla: ${IDS.length - sinIcono.length} de ${IDS.length}` + (sinIcono.length ? ' — FALTAN: ' + sinIcono.join(', ') : ''));
  // fichas
  const abre = async id => {
    await pg.evaluate(id => { fichaDe(P.find(p => p.id === id)); }, id);
    await pg.waitForFunction(id => { const p = P.find(x => x.id === id); return p.det !== false && !/Cargando descripción/.test(document.getElementById('fichaC0').textContent); }, id, {timeout: 60000}).catch(() => {});
    return pg.evaluate(() => { const c = document.getElementById('fichaC0'); return {txt: c.textContent, enl: [...c.querySelectorAll('a[href]')].map(a => a.href), oculta: document.getElementById('ficha').hidden}; });
  };
  const fMal = [];
  for (const z of ZONAS) {
    const f = await abre(z.id); const m = [];
    if (f.oculta) m.push('ficha oculta');
    if (!f.txt.includes(FRASE)) m.push('falta la frase de licencia');
    if (!f.enl.includes(z.pdf)) m.push('falta el enlace al PDF');
    if (!f.enl.includes('https://simplifica.madeira.gov.pt/services/8-25-101')) m.push('falta el enlace a Simplifica');
    if (!f.txt.includes('Zona natural / acampada')) m.push('tipo');
    if (/Área de autocaravanas/.test(f.txt)) m.push('sale como área de autocaravanas');
    if (!f.txt.includes('De pago')) m.push('pago');
    if (!f.txt.includes('consultada el 2026-12-17')) m.push('falta la fecha de consulta');
    if (!f.txt.includes('IFCN')) m.push('falta la fuente');
    if (m.length) fMal.push(z.n + ': ' + m.join(', '));
  }
  ok(!fMal.length, 'ficha de las 21 zonas: frase «…licencia obligatoria en Simplifica; 5 €/tienda/noche… no apta para pernocta en furgoneta», tipo, pago, fecha y enlaces al PDF del IFCN y a Simplifica' + (fMal.length ? ' — MAL: ' + fMal.join(' · ') : ''));
  const fs5 = await abre('P-IFCN-0005');
  ok(fs5.enl.includes('https://ifcn.madeira.gov.pt/pt/atividades-de-natureza/acampamentos/pernoita.html'), 'Casa do Sardinha: enlaza también la página del IFCN de la pernocta de Ponta de São Lourenço');
  for (const o of OTROS) { const f = await abre(o.id); ok(!f.oculta && f.enl.includes(o.enl) && o.txt.every(t => f.txt.includes(t)) && f.txt.includes('2026-12-17'), `ficha de ${o.id}: enlace a la fuente (${o.enl}), fecha y avisos (${o.txt.join(' · ')})`); }
  ok(!err.length, 'sin errores de JS' + (err.length ? ' — ' + err.slice(0, 5).join(' | ') : ''));
  await b.close();
}

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  try {
    if (!process.env.SOLO_MOVIL) await prueba('CARGA NORMAL (trozos/) · escritorio', {viewport: {width: 1366, height: 800}}, base + '/index.html', 'normal');
    await prueba('CARGA NORMAL (trozos/) · móvil', devices['Pixel 5'], base + '/index.html', 'normal');
    if (!process.env.SOLO_MOVIL) await prueba('MODO RESPALDO (?datos=datos.json) · escritorio', {viewport: {width: 1366, height: 800}}, base + '/index.html?datos=datos.json', 'respaldo');
    SIN_TROZOS = true;
    await prueba('MODO RESPALDO (trozos/ da 404 → datos.json entero) · móvil', devices['Pixel 5'], base + '/index.html', 'respaldo');
  } catch (e) { ok(false, 'la prueba se rompió: ' + (e && e.stack || e)); }
  await Promise.all(pend);
  if (process.env.J3_JSON) fs.writeFileSync(process.env.J3_JSON, JSON.stringify(J3));
  if (process.env.PASOS_JSON) fs.writeFileSync(process.env.PASOS_JSON, JSON.stringify(pasos));
  srv.close();
  console.log(res.join('\n'));
  console.log(mal ? `\nRESULTADO: ${mal} comprobación/es FALLAN` : '\nRESULTADO: todo bien');
  process.exit(mal ? 1 : 0);
})();
