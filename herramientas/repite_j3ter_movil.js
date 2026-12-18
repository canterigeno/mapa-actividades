#!/usr/bin/env node
// J3-ter (2026-12-18): serie con PLAZO EXPLÍCITO (prueba_pernocta_madeira_j3ter.js). Cada pasada FALLA si en algún modo la lectura estable de la capa (ms_estable_capa23) es nula o > 15 000 ms,
// o si falta algún modo; el código de salida del script es 1 si alguna pasada falla. Guarda evidencia de CADA pasada (pasada_NN.json con todas las comprobaciones, aprobadas y no) y RESUMEN.md.
// (J3-bis: control de la carrera de la prueba de Madeira.) Repite N veces (40 por defecto) la prueba SOLO en los dos modos MÓVIL EMULADO
// (Pixel 5 de Playwright, NO teléfono físico). En CADA pasada y modo anota (instante 0 = justo antes de map.setView, reloj de la página):
//   · ms hasta la PRIMERA lectura con los 23 marcadores en la capa, y ms hasta la lectura ESTABLE (3 seguidas);
//   · lo mismo para el ICONO (conectado al DOM) por separado de la capa;
//   · el CONTROL: lectura exacta de la prueba vieja a los 2,5 s fijos (bien / FALLA) en la misma pasada.
// Guarda herramientas/evidencias/j3ter_movil/pasada_NN.json y RESUMEN.md. Uso: node herramientas/repite_j3ter_movil.js [N] [carpeta]
'use strict';
const {spawnSync} = require('child_process'), fs = require('fs'), path = require('path');
const N = +process.argv[2] || 40, DIR = path.join(__dirname, 'evidencias', process.argv[3] || 'j3ter_movil');
fs.mkdirSync(DIR, {recursive: true});
const madrid = d => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'medium'}).format(d);
let falla = 0; const filas = [], reg = [];
for (let i = 1; i <= N; i++) {
  const nn = String(i).padStart(2, '0'), ev = path.join(DIR, `pasada_${nn}_evidencias`), pj = path.join(DIR, `.p${nn}.json`), jj = path.join(DIR, `.j${nn}.json`);
  const t0 = new Date();
  const r = spawnSync(process.execPath, [path.join(__dirname, 'prueba_pernocta_madeira_j3ter.js')], {env: Object.assign({}, process.env, {EVID: ev, PASOS_JSON: pj, J3_JSON: jj, SOLO_MOVIL: '1'}), encoding: 'utf8', maxBuffer: 64 << 20});
  const t1 = new Date(); let pasos = [], j3 = [];
  try { pasos = JSON.parse(fs.readFileSync(pj, 'utf8')); fs.unlinkSync(pj); } catch (e) {}
  try { j3 = JSON.parse(fs.readFileSync(jj, 'utf8')); fs.unlinkSync(jj); } catch (e) {}
  const fallos = pasos.filter(p => !p.ok).map(p => p.modo + ' :: ' + p.txt);
  const plazoMal = j3.filter(x => !(typeof x.ms_estable_capa23 === 'number' && x.ms_estable_capa23 <= 15000)).map(x => x.modo + ' :: ms_estable_capa23=' + x.ms_estable_capa23);
  const bien = r.status === 0 && j3.length === 2 && !fallos.length && !plazoMal.length;   // el plazo se comprueba AQUÍ además de dentro de la prueba
  if (!bien) falla++;
  j3.forEach(x => reg.push(Object.assign({pasada: i}, x)));
  fs.writeFileSync(path.join(DIR, `pasada_${nn}.json`), JSON.stringify({pasada: i, inicio_madrid: madrid(t0), duracion_s: +((t1 - t0) / 1000).toFixed(1), codigo_salida: r.status, resultado: bien ? 'OK' : 'FALLA', espera: j3, plazo_incumplido: plazoMal, comprobaciones: pasos, fallos, evidencias: fs.existsSync(ev) ? fs.readdirSync(ev) : [], stderr: (r.stderr || '').slice(0, 500)}, null, 1));
  filas.push(`| ${i} | ${j3.map(x => `1ª capa ${x.ms_primera_capa23} · estable ${x.ms_estable_capa23} · 1er icono ${x.ms_primer_icono23} · est. icono ${x.ms_estable_icono23} · control ${x.control_resultado} (${x.control_viejo.n}/23)`).join('<br>')} | ${bien ? 'OK' : 'FALLA'} |`);
  console.log(`pasada ${nn}/${N} ${bien ? 'OK' : 'FALLA'} ` + j3.map(x => `${x.ms_primera_capa23}/${x.ms_estable_capa23} ctl=${x.control_resultado}`).join(' | '));
}
const num = a => a.filter(x => typeof x === 'number').sort((a, b) => a - b);
const q = (a, p) => a.length ? a[Math.min(a.length - 1, Math.floor(p * a.length))] : 'n/d';
const est = (nombre, a) => { a = num(a); return `| ${nombre} | ${a.length} | ${q(a, 0)} | ${q(a, 0.5)} | ${q(a, 0.9)} | ${a.length ? a[a.length - 1] : 'n/d'} | ${a.filter(x => x > 2500).length} |`; };
const ctlFalla = reg.filter(x => x.control_resultado !== 'bien'), prim25 = reg.filter(x => x.primera_mayor_2500);
const coin = reg.filter(x => (x.control_resultado !== 'bien') === (x.primera_mayor_2500));
const tabla = `| medida (ms desde map.setView) | n | mín | mediana | p90 | máx | > 2500 |\n|---|---|---|---|---|---|---|\n` + [est('MOMENTO REAL de la lectura del control (la prueba vieja pide leer a los 2,5 s, pero lee cuando la página queda libre)', reg.map(x => x.control_viejo.t_ini_ms)), est('hueco máximo entre lecturas del muestreador (página ocupada, sin poder leer)', reg.map(x => x.max_hueco_entre_lecturas_ms)), est('1ª lectura con 23 en la CAPA', reg.map(x => x.ms_primera_capa23)), est('lectura ESTABLE (3 seguidas) en la capa', reg.map(x => x.ms_estable_capa23)), est('1er ICONO 23 conectados', reg.map(x => x.ms_primer_icono23)), est('ICONO estable (3 seguidas)', reg.map(x => x.ms_estable_icono23)), est('1er ICONO 23 visibles en pantalla', reg.map(x => x.ms_primer_icono_visible23))].join('\n');
fs.writeFileSync(path.join(DIR, 'RESUMEN.md'), `# J3-ter móvil EMULADO (Pixel 5): control de la carrera de la prueba, ${N} pasadas (${madrid(new Date())} Madrid)\n\nInstante 0 = justo antes de map.setView (reloj de la página). Control = lectura exacta de la prueba vieja a los 2,5 s fijos, en la misma pasada.\n\n${tabla}\n\nControl a 2,5 s: ${reg.length - ctlFalla.length} bien, ${ctlFalla.length} FALLAN de ${reg.length} (pasada×modo). «Primera lectura > 2500 ms»: ${prim25.length} de ${reg.length}. Coinciden (control falla ⇔ primera lectura > 2500): ${coin.length} de ${reg.length}.\n\n| nº | por modo (carga normal · respaldo) | resultado |\n|---|---|---|\n${filas.join('\n')}\n\n**${N - falla} de ${N} pasadas sin fallo de comprobación; ${falla} con fallo.**\n`);
console.log(tabla);
process.exitCode = falla ? 1 : 0;   // J3-ter: el fallo de cualquier pasada se propaga al código de salida
 console.log(`control a 2,5 s: ${reg.length - ctlFalla.length} bien, ${ctlFalla.length} falla de ${reg.length}; primera>2500: ${prim25.length}; coinciden ${coin.length}/${reg.length}`);
