#!/usr/bin/env node
// J2-bis (2026-12-18): repite N veces (por defecto 20) la SESIÓN ENTERA de prueba_pernocta_madeira.js (carga inicial, controles y ficha,
// en sus cuatro modos: normal escritorio, normal móvil, respaldo ?datos=datos.json y respaldo con trozos/ en 404) y deja UN registro
// numerado por pasada en herramientas/evidencias/madeira_20_pasadas/pasada_NN.json con: hora de inicio y fin (Madrid), duración, y por
// cada modo el resultado de cada comprobación. Cada pasada es un proceso nuevo de node, con servidor en un puerto nuevo y navegadores nuevos.
// Si una comprobación falla: caso, modo y evidencia (captura .png, consola y red .json) en pasada_NN_evidencias/.
// Uso: node herramientas/repite_sesion_madeira.js [N]      (sale con 1 si alguna pasada falla)
'use strict';
const {spawnSync} = require('child_process'), fs = require('fs'), path = require('path');
const N = +process.argv[2] || 20;
const DIR = path.join(__dirname, 'evidencias', process.argv[3] || 'madeira_20_pasadas');
fs.mkdirSync(DIR, {recursive: true});
const madrid = d => new Intl.DateTimeFormat('sv-SE', {timeZone: 'Europe/Madrid', dateStyle: 'short', timeStyle: 'medium'}).format(d);
const resumen = []; let falla = 0;
for (let i = 1; i <= N; i++) {
  const nn = String(i).padStart(2, '0');
  const ev = path.join(DIR, `pasada_${nn}_evidencias`), pj = path.join(DIR, `.pasos_${nn}.json`);
  const t0 = new Date();
  const r = spawnSync(process.execPath, [path.join(__dirname, 'prueba_pernocta_madeira.js')],
    {env: Object.assign({}, process.env, {EVID: ev, PASOS_JSON: pj}), encoding: 'utf8', maxBuffer: 64 << 20});
  const t1 = new Date();
  let pasos = []; try { pasos = JSON.parse(fs.readFileSync(pj, 'utf8')); fs.unlinkSync(pj); } catch (e) {}
  const modos = {};
  for (const p of pasos) (modos[p.modo] = modos[p.modo] || {comprobaciones: 0, ok: 0, fallos: []}), modos[p.modo].comprobaciones++, p.ok ? modos[p.modo].ok++ : modos[p.modo].fallos.push(p.txt);
  const ms = {}; for (const [k, v] of Object.entries(modos)) ms[k] = {resultado: v.fallos.length ? 'FALLA' : 'OK', comprobaciones: v.comprobaciones, ok: v.ok, fallos: v.fallos};
  const completa = Object.keys(ms).length === 4 && r.status !== null;
  const bien = completa && r.status === 0 && Object.values(ms).every(m => m.resultado === 'OK');
  if (!bien) falla++;
  const reg = {pasada: i, de: N, inicio_madrid: madrid(t0), fin_madrid: madrid(t1), inicio_iso: t0.toISOString(), duracion_s: +((t1 - t0) / 1000).toFixed(1),
    codigo_salida: r.status, resultado: bien ? 'OK' : 'FALLA', modos: ms,
    evidencias: fs.existsSync(ev) ? fs.readdirSync(ev) : [], salida_final: (r.stdout || '').split('\n').slice(-3).join('\n').trim(), stderr: (r.stderr || '').slice(0, 800)};
  fs.writeFileSync(path.join(DIR, `pasada_${nn}.json`), JSON.stringify(reg, null, 1));
  resumen.push(`| ${i} | ${reg.inicio_madrid} | ${reg.duracion_s} s | ${Object.entries(ms).map(([k, v]) => k.split(' ·')[0].slice(0, 28) + (k.includes('móvil') ? ' (móvil)' : '') + ': ' + v.resultado).join('; ')} | ${reg.resultado} |`);
  console.log(`pasada ${nn}/${N} ${reg.inicio_madrid} ${reg.duracion_s}s ${reg.resultado}`);
}
fs.writeFileSync(path.join(DIR, 'RESUMEN.md'), `# Madeira / pernocta: ${N} pasadas de la sesión entera (${madrid(new Date())} Madrid)\n\n| nº | inicio (Madrid) | duración | modos | resultado |\n|---|---|---|---|---|\n${resumen.join('\n')}\n\n**${N - falla} de ${N} pasadas bien; ${falla} con fallo.**\n`);
console.log(`${N - falla} de ${N} bien; ${falla} con fallo`);
process.exit(falla ? 1 : 0);
