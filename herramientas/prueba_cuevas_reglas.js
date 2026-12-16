#!/usr/bin/env node
/* Pruebas de las reglas de CUEVAS rediseñadas (auditoría 2026-12-15, rama cuevas-reglas-v3).
 * Usa el CÓDIGO REAL de app.js (cvAcc/cvSaca/cvP/cvTexto/sinInfo, extraídos tal cual) y FILAS REALES de trozos/.
 * Reglas probadas:
 *   - ACCESO = estado explícito verificado (cvac); cierres reales SIN GPS a la boca; horario/negación/reapertura SIN falso cierre.
 *   - INFO = campo numérico estructurado (_cde/_cpr/_cpz); la medida aparece en ficha y en el valor de filtro.
 *   - CIERRE y MEDIDA independientes; excepción C-DES visible.
 * Uso: node herramientas/prueba_cuevas_reglas.js
 */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8').split('\n');
const L = (a, b) => src.slice(a - 1, b).join('\n');   // líneas [a,b] (1-based, inclusive)

// Extrae el código REAL de app.js (helpers + bloque de reglas de cuevas + SI_RE/sinInfo).
const codigo = [L(196, 196), L(198, 198), L(282, 344), L(420, 420), L(424, 424)].join('\n');
const API = new Function(codigo + '\n;return {cvAcc,cvSaca,cvP,cvF,cvNum,cvTexto,sinInfo,SI_RE,num};')();
const { cvSaca, cvP, cvTexto, sinInfo, num } = API;

function cargaBase() {
  const f = fs.readdirSync(path.join(RAIZ, 'trozos')).find(n => /^base-.*\.json$/.test(n));
  return JSON.parse(fs.readFileSync(path.join(RAIZ, 'trozos', f), 'utf8')).c;
}
function cargaExtra(pref) {
  const f = fs.readdirSync(path.join(RAIZ, 'trozos')).find(n => new RegExp('^x-' + pref + '-').test(n));
  return JSON.parse(fs.readFileSync(path.join(RAIZ, 'trozos', f), 'utf8')).c;
}
const col = (c, k, i) => (c[k] || [])[i];
function punto(c, i) {
  return { t: 'c', id: col(c, 'id', i), n: col(c, 'nombre', i), nombre: col(c, 'nombre', i),
    restr: col(c, 'restr', i) || '', nd: col(c, 'nd', i) || '', de: '', desc: '', acceso: '', acc: [],
    nt: col(c, '_nt', i) || 0, topo: '', si: col(c, '_si', i), la: col(c, 'lat', i), lo: col(c, 'lon', i),
    mde: num(col(c, '_cde', i)), mpr: num(col(c, '_cpr', i)), mpz: num(col(c, '_cpz', i)), cae: col(c, 'cvac', i) || '',
    _cde: col(c, '_cde', i), _cpr: col(c, '_cpr', i), _cpz: col(c, '_cpz', i) };
}
function buscar(c, id) { const i = (c.id || []).indexOf(id); return i < 0 ? null : punto(c, i); }

// Reglas reales de la web (una línea de app.js):
const conGPS = p => !(p.t === 'c' && cvP(p).cc);                    // app.js línea 773 (cierre → sin GPS a la boca)
const visibleSoloDep = p => !(p.t === 'c' && cvP(p).cc);           // app.js filtro (cierre fuera de «Solo interés deportivo»)
const conInfo = p => !sinInfo(p, 'c');

const base = cargaBase(), wp = cargaExtra('C-WP'), pt = cargaExtra('C-PT');
const cdesId = (base.id || []).find(x => /^C-DES-/.test(x));

let ok = 0, ko = 0;
function t(nombre, cond) { if (cond) { ok++; console.log('  OK  ' + nombre); } else { ko++; console.log('  XX  ' + nombre); } }

console.log('== CIERRES REALES: aviso + SIN GPS a la boca ==');
const marsoulas = buscar(base, 'C-WP-0003');
t('Marsoulas (C-WP-0003) cierre confirmado y sin GPS', marsoulas && cvP(marsoulas).cc === 1 && !conGPS(marsoulas));
const trois = buscar(wp, 'C-WP-0004');
t('Trois-Frères (C-WP-0004) cierre confirmado y sin GPS', trois && cvP(trois).cc === 1 && !conGPS(trois));
const algar = buscar(base, 'C-PT-0001');
t('Algar do Carvão (C-PT-0001) cerrado (obras) + fecha/fuente + sin GPS', algar && cvP(algar).cc === 1 && !conGPS(algar) && /2026-11-01/.test(cvP(algar).ac.fecha) && /Montanheiros/.test(cvP(algar).ac.fuente));
const sv = buscar(base, 'C-PT-0004');
t('São Vicente (C-PT-0004) cerrado (VisitMadeira) + sin GPS', sv && cvP(sv).cc === 1 && !conGPS(sv) && /VisitMadeira/.test(cvP(sv).ac.fuente));

console.log('== VISITA GUIADA ≠ cierre (hay GPS, aviso de guiada) ==');
const gargas = buscar(base, 'C-WP-0001');
t('Gargas (C-WP-0001) guiada: NO cerrada y CON GPS', gargas && !cvP(gargas).cc && conGPS(gargas) && cvP(gargas).ac.estado === 'guiada');
const escoural = buscar(pt, 'C-PT-0005');
t('Escoural (C-PT-0005) guiada con reserva: NO cerrada, con GPS', escoural && !cvP(escoural).cc && conGPS(escoural) && cvP(escoural).ac.estado === 'guiada' && /DRC Alentejo/.test(cvTexto(cvP(escoural), true)));

console.log('== INFO por CAMPO NUMÉRICO ESTRUCTURADO (ficha + filtro), agnóstico al idioma ==');
const torres = buscar(base, 'C-PT-0002');
t('Gruta das Torres: _cde=3350 (campo), aparece en filtro (cvP.de) y en ficha', torres && torres._cde === 3350 && cvP(torres).de === 3350 && /3\.?350/.test(cvTexto(cvP(torres), true)) && conInfo(torres));
const carvao = buscar(base, 'C-PT-0003');
t('Gruta do Carvão: _cde=1650 (campo) en filtro y ficha; ya no «sin datos»', carvao && carvao._cde === 1650 && cvP(carvao).de === 1650 && conInfo(carvao));

console.log('== EXCEPCIÓN C-DES: visible (interés deportivo), sin medida ni permiso de entrada ==');
const cdes = cdesId ? buscar(base, cdesId) : null;
t('C-DES visible tras el rediseño (no «sin información»)', cdes && conInfo(cdes));
t('C-DES sin medida inventada ni cierre', cdes && cvP(cdes).de == null && cvP(cdes).pr == null && !cvP(cdes).cc);

console.log('== TEXTOS TRAMPA del auditor: NO deben producir cierre (tests negativos) ==');
t('«Visita guiada. Cerrada los lunes» (horario) → sin cierre', !cvSaca('Visita guiada. Cerrada los lunes', 'X', 0, 'Cerrada los lunes', null, null, null, '').cc);
t('«No está cerrada al público» (negación) → sin cierre', !cvSaca('No está cerrada al público', 'X', 0, 'No está cerrada al público', null, null, null, '').cc);
t('«Cerrada hasta 2022, actualmente abierta» (reapertura) → sin cierre', !cvSaca('Cerrada hasta 2022, actualmente abierta', 'X', 0, 'Cerrada hasta 2022, actualmente abierta', null, null, null, '').cc);
t('Cierre solo con estado EXPLÍCITO (cvac=cerrado) → sí cierra', cvSaca('texto cualquiera', 'X', 0, '', null, null, null, 'cerrado|2026|Fuente').cc === 1);

console.log('== INFO: cifras negadas/fechas NO cuentan; cifra real sí (respaldo texto) ==');
t('«sin datos de desarrollo» → sin medida', cvSaca('sin datos de desarrollo', 'X', 0, '', null, null, null, '').de == null);
t('«Catálogo de 2000» (fecha) → sin medida', cvSaca('Catálogo de 2000, n.º 70477', 'X', 0, '', null, null, null, '').de == null);
t('«Desarrollo 513 m» (cifra real) → de=513', cvSaca('Desarrollo 513 m', 'X', 0, '', null, null, null, '').de === 513);

console.log('== SEPARACIÓN cierre / medida (independientes) ==');
t('Algar: cerrado (acceso) PERO con medida (_cpr=90) → ambos ejes independientes', algar && cvP(algar).cc === 1 && algar._cpr === 90 && conInfo(algar));
t('Marsoulas: nd vacío y con medida, pero cerrado → fuera de «Solo interés deportivo»', marsoulas && !marsoulas.nd && !visibleSoloDep(marsoulas));

console.log('\nRESULTADO: ' + ok + '/' + (ok + ko) + (ko ? '  (' + ko + ' FALLOS)' : '  ✔'));
process.exit(ko ? 1 : 0);
