#!/usr/bin/env node
// CanterMaps v3.71 (2026-12-11, tarea en la nube ALUDES CADUCADOS): PRUEBA con RELOJ SIMULADO de la vigencia de los boletines de aludes.
// Comprueba que un boletín caducado NUNCA sale como actual (selector, ficha, capa, botón ❄️ y filtro), con la vista ABIERTA cuando vence,
// al pasar la medianoche y SIN RED (paquete guardado por el service worker), en móvil y en escritorio, y que no hay errores JS.
//
// Uso:  node herramientas/prueba_aludes_vigencia.js [--paquete ruta/aludes-hoy.json] [--caso viejo|nuevo]
//   --paquete  paquete de aludes que se sirve en lugar del del repo (por defecto, el del repo).
//   --caso viejo: paquete fijo del 11/12 (auditoría 19:18): ES-AR-18 vence a las 17:00 Madrid y no hay otro vigente después.
//   --caso nuevo: paquete con «desde» (v3.71): a las 17:00:01 manda el boletín del 12/12; vence el 12/12 a las 17:00.
// Necesita Playwright (en la nube ya está). Sale con código 1 si algo falla. No toca nada fuera de la carpeta.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const {chromium, devices} = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const CASO = arg('--caso') || 'viejo';
// J4-3: el caso «viejo» exige el paquete FIJO del 11/12 (referencia/); con el paquete vivo del repo el reloj simulado queda ANTES de su 'generado' y fallan 18 comprobaciones sin que haya fallo real.
const PAQ = arg('--paquete') || path.join(__dirname, 'referencia', CASO === 'nuevo' ? 'aludes-hoy-20261212-0743.json' : 'aludes-hoy-20261211-1422.json');
const LA = 42.6215, LO = 0.5994;   // dentro de la microzona ES-AR-18 (Centro de Aludes de Aragón)
const MAD = s => new Date(s);       // horas con su desfase de Madrid (diciembre: +01:00)
const T = CASO === 'nuevo'
  ? [['antes de vencer (12/12 16:59:59)', '2026-12-12T16:59:59+01:00', true], ['1 s después (12/12 17:00:01)', '2026-12-12T17:00:01+01:00', false],
     ['12/12 19:12', '2026-12-12T19:12:00+01:00', false], ['00:01 del día siguiente (13/12)', '2026-12-13T00:01:00+01:00', false]]
  : [['antes de vencer (11/12 16:59:59)', '2026-12-11T16:59:59+01:00', true], ['1 s después (11/12 17:00:01)', '2026-12-11T17:00:01+01:00', false],
     ['11/12 19:12', '2026-12-11T19:12:00+01:00', false], ['00:01 del día siguiente (12/12)', '2026-12-12T00:01:00+01:00', false]];
const TIPOS = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.webp': 'image/webp'};
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  let f = path.join(RAIZ, p); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  if (PAQ && /\/aludes-hoy\.json$/.test(p)) f = path.resolve(PAQ);
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, {'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache'}); r.end(b); });
});
const res = []; let mal = 0;
const ok = (c, txt) => { res.push((c ? '  ✔ ' : '  ✘ ') + txt); if (!c) mal++; };

async function prueba(nombre, ctxOpc, base) {
  res.push(`\n== ${nombre} (caso ${CASO}) ==`);
  const b = await chromium.launch(); const ctx = await b.newContext(ctxOpc); const pg = await ctx.newPage(); const err = [];
  pg.on('pageerror', e => err.push('pageerror: ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|ERR_INTERNET_DISCONNECTED|tile|teselas/i.test(m.text())) err.push('console: ' + m.text()); });
  await pg.clock.install({time: new Date(MAD(T[0][1]) - 90e3)});   // arranca 90 s antes y luego se PARA el reloj en la primera hora
  await pg.goto(base + '/index.html?pruebas', {waitUntil: 'domcontentloaded'});
  await pg.waitForFunction(() => window.cmAludes && window.cmAludes.peligro && typeof map !== 'undefined', null, {timeout: 30000});
  await pg.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready).catch(() => {});
  await pg.evaluate(() => window.cmAludes.carga());
  // vista: esquí de travesía (para el ❄️), mapa en ES-AR-18, capa puesta, ficha de una ruta con orientación N abierta
  await pg.evaluate(([la, lo]) => {
    const c = document.querySelector('input.act[value="e"]'); if (c && !c.checked) { c.checked = true; c.dispatchEvent(new Event('change', {bubbles: true})); }
    map.setView([la, lo], 11, {animate: false}); window.cmAludes.capa(true);
    const d = document.createElement('div'); d.id = 'pruebaFicha'; d.style.cssText = 'position:fixed;left:0;bottom:0;z-index:9999;background:#fff;max-height:40vh;overflow:auto;width:100%';
    d.innerHTML = window.cmAludes.ficha(la, lo, 'ES', {or: ['N'], am: 2600}); document.body.append(d);
    document.documentElement.dataset.prueba = '1';
  }, [LA, LO]);
  await pg.waitForTimeout(1500);
  await pg.clock.pauseAt(new Date(+MAD(T[0][1]) - 1500));
  for (let i = 0; i < T.length; i++) {
    const [et, hora, vigEsperado] = T[i];
    const ya = await pg.evaluate(() => Date.now()), dt = +MAD(hora) - 1500 - ya;
    if (dt > 0) await pg.clock.fastForward(dt);   // SIN recargar: la vista sigue abierta cuando vence
    await pg.clock.runFor(1500);                  // deja correr los temporizadores (repintado) hasta la hora exacta
    await pg.waitForTimeout(600);
    const st = await pg.evaluate(([la, lo]) => {
      const e = window.cmAludes.estado(la, lo), f = document.querySelector('#pruebaFicha .almc'), nb = document.querySelector('.nbB'), ns = document.querySelector('.nbS'), ly = document.querySelector('.almLey');
      map.fire('click', {latlng: L.latLng(la, lo)});
      return {e, ahora: new Date().toISOString(), ficha: f ? f.innerText : '', nb: nb ? nb.textContent : null, nbT: nb ? nb.title : '', nbS: ns && !ns.hidden ? ns.textContent : '',
        ley: ly ? ly.textContent : '', pel: window.cmAludes.peligro(la, lo), ev: window.cmAludes.evalua(la, lo, ['N'], 2600), hay: window.cmAludes.hayBoletin()};
    }, [LA, LO]);
    await pg.clock.runFor(300); await pg.waitForTimeout(300);
    const pop = await pg.evaluate(() => { const p = document.querySelector('.leaflet-popup-content .almpop'); return p ? p.innerText : ''; });
    res.push(` · ${et} — reloj de la página ${st.ahora}`);
    if (vigEsperado) {
      ok(!!st.e.vigente, `selector: vigente (${st.e.vigente ? 'nivel ' + st.e.vigente.n + ' de ' + st.e.vigente.src + ', hasta ' + st.e.vigente.hasta : 'NINGUNO'})`);
      ok(/Vigente ahora/.test(st.ficha) && !/Sin boletín vigente/.test(st.ficha), 'ficha: «Vigente ahora»');
      ok(/Vigente ahora/.test(pop), 'capa (globo al tocar la zona): «Vigente ahora»');
    } else {
      ok(!st.e.vigente, `selector: NADA vigente (${st.e.vigente ? 'devolvió nivel ' + st.e.vigente.n + ' de ' + st.e.vigente.src : 'ok'}); último: ${st.e.ultimo ? st.e.ultimo.src + ' ' + st.e.ultimo.d + ' hasta ' + st.e.ultimo.hasta : '—'}`);
      ok(/Sin boletín vigente/.test(st.ficha) && /caducado|sin vigencia acreditada/.test(st.ficha) && !/Vigente ahora/.test(st.ficha), 'ficha: «Sin boletín vigente — último: …, caducado» y nada «Vigente ahora»');
      ok(/Sin boletín vigente/.test(pop) && !/Vigente ahora/.test(pop), 'capa (globo al tocar la zona): «Sin boletín vigente», sin nivel actual');
      ok(/sin boletín vigente/i.test(st.ley), 'capa (leyenda): cuenta las microzonas sin boletín vigente');
      ok(st.pel === null, 'filtro «Evitar orientaciones»: sin boletín vigente en la ruta (peligro = null)');
      ok(!st.ev.ok && /no tiene boletín vigente/.test(st.ev.motivo || '') && /ruta no evaluada/.test(st.ficha), `ficha de ruta: «ruta no evaluada» (${st.ev.motivo || ''})`);
    }
    ok(st.nb != null, `botón ❄️: «${st.nb}» · etiqueta «${st.nbS}» · ${st.nbT}`);
    if (!vigEsperado) ok(!/❄[1-5]/.test(st.nb) || /vigente ahora/.test(st.nbT), 'botón ❄️: no enseña un nivel caducado (solo vigentes)');
  }
  // SIN RED: recargar con el paquete del service worker, a la última hora
  await pg.clock.resume(); await ctx.setOffline(true);
  await pg.reload({waitUntil: 'domcontentloaded'}).catch(e => err.push('recarga sin red: ' + e.message));
  const off = await pg.waitForFunction(() => window.cmAludes && window.cmAludes.peligro, null, {timeout: 20000}).then(() => true).catch(() => false);
  if (off) {
    await pg.evaluate(() => window.cmAludes.carga()); await pg.waitForTimeout(800);
    const so = await pg.evaluate(([la, lo]) => ({e: window.cmAludes.estado(la, lo), gen: window.cmAludes.gen()}), [LA, LO]);
    res.push(' · SIN RED (recarga a la última hora, paquete del service worker)');
    ok(!!so.gen, `paquete cargado sin red (${so.gen})`);
    ok(!so.e.vigente, `selector sin red: nada vigente (último: ${so.e.ultimo ? so.e.ultimo.src + ' hasta ' + so.e.ultimo.hasta : '—'})`);
  } else ok(false, 'sin red: la página no arrancó (¿service worker sin instalar?)');
  ok(err.length === 0, 'sin errores JS' + (err.length ? ': ' + err.slice(0, 5).join(' | ') : ''));
  await b.close();
}
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  try {
    await prueba('MÓVIL (Pixel 7)', {...devices['Pixel 7'], serviceWorkers: 'allow'}, base);
    await prueba('ESCRITORIO (1366×800)', {viewport: {width: 1366, height: 800}, serviceWorkers: 'allow'}, base);
  } catch (e) { res.push('✘ La prueba se rompió: ' + (e && e.stack || e)); mal++; }
  srv.close(); console.log(res.join('\n')); console.log(`\nRESULTADO: ${mal ? mal + ' FALLO(S)' : 'TODO BIEN'}`); process.exit(mal ? 1 : 0);
})();
