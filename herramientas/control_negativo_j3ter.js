#!/usr/bin/env node
// J3-ter (2026-12-18): CONTROL NEGATIVO de la prueba de Madeira con plazo. Provoca a propósito un caso LENTO (CONTROL_NEG=1: la página queda bloqueada
// 15 500 ms justo tras map.setView) en los dos modos móviles emulados (Pixel 5) y comprueba que la prueba (prueba_pernocta_madeira_j3ter.js):
//   · FALLA (código de salida 1) y la comprobación que falla es la del PLAZO, en cada uno de los dos modos;
//   · aun así los 23 marcadores acaban en la capa (la comprobación «están en la capa del mapa» sale bien y en_capa = 23);
//   · el control viejo de los 2,5 s da «bien» (por eso era insuficiente: no mira el plazo).
// Sale con código 0 SOLO si todo eso ocurre (el control «funciona»: detecta lo lento). Guarda herramientas/evidencias/j3ter_control_negativo/RESULTADO.json.
// Uso: node herramientas/control_negativo_j3ter.js
'use strict';
const {spawnSync} = require('child_process'), fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'evidencias', 'j3ter_control_negativo'); fs.mkdirSync(DIR, {recursive: true});
const pj = path.join(DIR, '.pasos.json'), jj = path.join(DIR, '.j3.json');
const r = spawnSync(process.execPath, [path.join(__dirname, 'prueba_pernocta_madeira_j3ter.js')], {env: Object.assign({}, process.env, {CONTROL_NEG: '1', SOLO_MOVIL: '1', PASOS_JSON: pj, J3_JSON: jj, EVID: path.join(DIR, 'evidencias_fallo')}), encoding: 'utf8', maxBuffer: 64 << 20});
let pasos = [], j3 = [];
try { pasos = JSON.parse(fs.readFileSync(pj, 'utf8')); fs.unlinkSync(pj); } catch (e) {}
try { j3 = JSON.parse(fs.readFileSync(jj, 'utf8')); fs.unlinkSync(jj); } catch (e) {}
const prob = [];
if (r.status !== 1) prob.push('la prueba NO devolvió fallo (código ' + r.status + '): el control negativo no detecta lo lento');
if (j3.length !== 2) prob.push('no hay 2 registros de modo (' + j3.length + ')');
for (const x of j3) {
  const f = pasos.filter(p => p.modo === x.modo && !p.ok);
  if (!f.some(p => /PLAZO/.test(p.txt))) prob.push(x.modo + ': no falla la comprobación del PLAZO');
  if (!pasos.some(p => p.modo === x.modo && p.ok && /marcadores están en la capa del mapa/.test(p.txt)) || x.en_capa !== 23) prob.push(x.modo + ': no acaba con los 23 en la capa (en_capa=' + x.en_capa + ')');
  if (x.control_resultado !== 'bien') prob.push(x.modo + ': el control viejo de 2,5 s no da «bien» (' + x.control_resultado + '); se esperaba que lo diera, que es lo que lo hace insuficiente');
  if (x.ms_estable_capa23 !== null && x.ms_estable_capa23 <= 15000) prob.push(x.modo + ': ms_estable_capa23=' + x.ms_estable_capa23 + ' dentro de plazo (el caso lento no fue lento)');
}
const out = {control_negativo: true, codigo_salida_prueba: r.status, modos: j3.map(x => ({modo: x.modo, ms_primera_capa23: x.ms_primera_capa23, ms_estable_capa23: x.ms_estable_capa23, plazo_cumplido: x.plazo_cumplido, en_capa: x.en_capa, control_viejo_2500: x.control_resultado})), comprobaciones_fallidas: pasos.filter(p => !p.ok).map(p => p.modo + ' :: ' + p.txt), problemas: prob, resultado: prob.length ? 'FALLA (el control negativo no hace lo esperado)' : 'OK (la prueba con plazo detecta el caso lento aunque acabe con 23 puntos)'};
fs.writeFileSync(path.join(DIR, 'RESULTADO.json'), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
process.exit(prob.length ? 1 : 0);
