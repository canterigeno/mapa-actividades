#!/usr/bin/env node
// J3 (2026-12-18): repite N veces (40 por defecto) la prueba de Madeira SOLO en los dos modos MÓVIL EMULADO (Pixel 5 de Playwright, NO teléfono físico),
// con espera por CONDICIÓN (marcadores en la capa estables, tope 15 s) en vez de los 2,5 s fijos. Cada pasada = proceso nuevo de node.
// Guarda en herramientas/evidencias/j3_movil/pasada_NN.json: resultado, tiempo hasta cumplirse la condición, IDs que faltan, zoom, tamaño de pantalla,
// peticiones de trozos y de datos por modo, y comprobaciones fallidas. Uso: node herramientas/repite_j3_movil.js [N] [carpeta]
'use strict';
const {spawnSync} = require('child_process'), fs = require('fs'), path = require('path');
const N = +process.argv[2] || 40, DIR = path.join(__dirname, 'evidencias', process.argv[3] || 'j3_movil');
fs.mkdirSync(DIR, {recursive: true});
const madrid = d => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'medium'}).format(d);
let falla = 0; const ms = [], filas = [];
for (let i = 1; i <= N; i++) {
  const nn = String(i).padStart(2, '0'), ev = path.join(DIR, `pasada_${nn}_evidencias`), pj = path.join(DIR, `.p${nn}.json`), jj = path.join(DIR, `.j${nn}.json`);
  const t0 = new Date();
  const r = spawnSync(process.execPath, [path.join(__dirname, 'prueba_pernocta_madeira_j3.js')], {env: Object.assign({}, process.env, {EVID: ev, PASOS_JSON: pj, J3_JSON: jj, SOLO_MOVIL: '1'}), encoding: 'utf8', maxBuffer: 64 << 20});
  const t1 = new Date(); let pasos = [], j3 = [];
  try { pasos = JSON.parse(fs.readFileSync(pj, 'utf8')); fs.unlinkSync(pj); } catch (e) {}
  try { j3 = JSON.parse(fs.readFileSync(jj, 'utf8')); fs.unlinkSync(jj); } catch (e) {}
  const fallos = pasos.filter(p => !p.ok).map(p => p.modo + ' :: ' + p.txt);
  const bien = r.status === 0 && j3.length === 2 && !fallos.length;
  if (!bien) falla++;
  j3.forEach(x => ms.push(x.ms_hasta_condicion));
  fs.writeFileSync(path.join(DIR, `pasada_${nn}.json`), JSON.stringify({pasada: i, inicio_madrid: madrid(t0), duracion_s: +((t1 - t0) / 1000).toFixed(1), codigo_salida: r.status, resultado: bien ? 'OK' : 'FALLA', espera: j3, fallos, evidencias: fs.existsSync(ev) ? fs.readdirSync(ev) : [], stderr: (r.stderr || '').slice(0, 500)}, null, 1));
  filas.push(`| ${i} | ${madrid(t0)} | ${j3.map(x => x.ms_hasta_condicion + ' ms (' + x.en_capa + '/23)').join(' · ')} | ${bien ? 'OK' : 'FALLA'} |`);
  console.log(`pasada ${nn}/${N} ${bien ? 'OK' : 'FALLA'} ${j3.map(x => x.ms_hasta_condicion).join('/')} ms`);
}
ms.sort((a, b) => a - b);
const q = p => ms[Math.min(ms.length - 1, Math.floor(p * ms.length))];
fs.writeFileSync(path.join(DIR, 'RESUMEN.md'), `# J3 móvil EMULADO (Pixel 5), espera por condición (tope 15 s): ${N} pasadas (${madrid(new Date())} Madrid)\n\nTiempo hasta cumplirse la condición (ms): mín ${ms[0]}, mediana ${q(0.5)}, p90 ${q(0.9)}, máx ${ms[ms.length - 1]}; las que pasan de 2500 ms: ${ms.filter(x => x > 2500).length} de ${ms.length}.\n\n| nº | inicio | espera por modo | resultado |\n|---|---|---|---|\n${filas.join('\n')}\n\n**${N - falla} de ${N} pasadas bien; ${falla} con fallo.**\n`);
console.log(`${N - falla} de ${N} bien; ${falla} con fallo; esperas ms: mín ${ms[0]} med ${q(0.5)} p90 ${q(0.9)} máx ${ms[ms.length - 1]}; >2500 ms: ${ms.filter(x => x > 2500).length}/${ms.length}`);
