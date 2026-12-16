#!/usr/bin/env node
/* Pruebas de las reglas de CUEVAS rediseñadas (auditoría 2026-12-15/16, ramas cuevas-reglas-v3 / v3b).
 * Usa el CÓDIGO REAL de app.js (cvMide/cvAcc/cvSaca/cvP/cvTexto/sinInfo/fichaEnlaces extraídos tal cual) y FILAS REALES de trozos/.
 * Reglas probadas:
 *   - ACCESO = estado EXPLÍCITO verificado (cvac): cierres reales SIN GPS; estacional ≠ cierre permanente; horario/negación/reapertura SIN falso cierre.
 *   - INFO = campo numérico estructurado (_cde/_cpr/_cpz); respaldo de texto UNIFICADO con el generador (cvMide == cuevas_metricas.extrae_texto).
 *   - Enlace a la fuente oficial del estado de acceso visible en la ficha de cueva (9 fichas FR+PT).
 *   - CIERRE y MEDIDA independientes; excepción C-DES visible.
 * Uso: node herramientas/prueba_cuevas_reglas.js
 */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8').split('\n');
const L = (a, b) => src.slice(a - 1, b).join('\n');   // líneas [a,b] (1-based, inclusive)

// Código REAL de app.js: helpers + bloque de reglas de cuevas (CVN..cvTexto) + SI_RE + sinInfo + enl/fichaEnlaces.
const codigo = [L(196, 196), L(198, 198), L(287, 365), L(441, 441), L(445, 447), L(464, 476)].join('\n');
const API = new Function(codigo + '\n;return {cvMide,cvAcc,cvSaca,cvP,cvF,cvNum,cvTexto,sinInfo,fichaEnlaces,num};')();
const { cvMide, cvSaca, cvP, cvTexto, sinInfo, fichaEnlaces, num } = API;

const dir = path.join(RAIZ, 'trozos');
const cargaC = re => JSON.parse(fs.readFileSync(path.join(dir, fs.readdirSync(dir).find(n => re.test(n))), 'utf8')).c;
const base = cargaC(/^base-.*\.json$/), wp = cargaC(/^x-C-WP-/), pt = cargaC(/^x-C-PT-/);
const col = (c, k, i) => (c[k] || [])[i];
function punto(c, i) {
  return { t: 'c', id: col(c, 'id', i), n: col(c, 'nombre', i), nombre: col(c, 'nombre', i),
    restr: col(c, 'restr', i) || '', nd: col(c, 'nd', i) || '', de: '', desc: '', acceso: '', acc: [], topo: [],
    nt: col(c, '_nt', i) || 0, si: col(c, '_si', i), la: col(c, 'lat', i), lo: col(c, 'lon', i), web: '',
    mde: num(col(c, '_cde', i)), mpr: num(col(c, '_cpr', i)), mpz: num(col(c, '_cpz', i)), cae: col(c, 'cvac', i) || '',
    _cde: col(c, '_cde', i), _cpr: col(c, '_cpr', i), _cpz: col(c, '_cpz', i), det: true };
}
const buscar = (c, id) => { const i = (c.id || []).indexOf(id); return i < 0 ? null : punto(c, i); };
const conGPS = p => !(p.t === 'c' && cvP(p).cc);
const conInfo = p => !sinInfo(p, 'c');
const mkTxt = s => ({ t: 'c', id: 'X', nombre: 'X', desc: s, acceso: '', restr: '', topo: '' });

let ok = 0, ko = 0;
const t = (nombre, cond) => { if (cond) { ok++; console.log('  OK  ' + nombre); } else { ko++; console.log('  XX  ' + nombre); } };

console.log('== CIERRES REALES: aviso + SIN GPS a la boca ==');
const marsoulas = buscar(base, 'C-WP-0003'), trois = buscar(wp, 'C-WP-0004'), algar = buscar(base, 'C-PT-0001'), sv = buscar(base, 'C-PT-0004');
t('Marsoulas (C-WP-0003) cerrado y sin GPS', cvP(marsoulas).cc === 1 && !conGPS(marsoulas));
t('Trois-Frères (C-WP-0004) cerrado y sin GPS', cvP(trois).cc === 1 && !conGPS(trois));
t('Algar do Carvão (C-PT-0001) cerrado + fecha/fuente + sin GPS', cvP(algar).cc === 1 && !conGPS(algar) && /2026-11-01/.test(cvP(algar).ac.fecha) && /Montanheiros/.test(cvP(algar).ac.fuente));
t('São Vicente (C-PT-0004) cerrado (VisitMadeira) + sin GPS', cvP(sv).cc === 1 && !conGPS(sv) && /VisitMadeira/.test(cvP(sv).ac.fuente));

console.log('== P1.2 Bédeilhac: cierre ESTACIONAL, NO permanente ni entrada libre ==');
const bedeilhac = buscar(base, 'C-WP-0002');
t('Bédeilhac (C-WP-0002) estado estacional', cvP(bedeilhac).ac.estado === 'estacional');
t('Bédeilhac NO es cierre confirmado permanente (cc falso) y conserva GPS', !cvP(bedeilhac).cc && conGPS(bedeilhac));
t('Bédeilhac ficha dice «cierre estacional» (temporada)', /estacional/.test(cvTexto(cvP(bedeilhac), true)));

console.log('== P1.1 Gruta das Torres: desarrollo TOTAL con fuente (~5.150 m) en campo estructurado ==');
const torres = buscar(base, 'C-PT-0002');
t('Torres _cde=5150 (campo estructurado)', torres._cde === 5150);
t('Torres valor de filtro cvP.de=5150 (cae en el rango 5000–5200)', cvP(torres).de === 5150 && cvP(torres).de >= 5000 && cvP(torres).de <= 5200);
t('Torres medida visible en ficha (5.150 m)', /5\.?150/.test(cvTexto(cvP(torres), true)) && conInfo(torres));
const carvao = buscar(base, 'C-PT-0003');
t('Gruta do Carvão _cde=1650 en filtro y ficha', carvao._cde === 1650 && cvP(carvao).de === 1650 && conInfo(carvao));

console.log('== P1.3 Enlace a la FUENTE OFICIAL del estado de acceso, VISIBLE en la ficha de cueva ==');
const nueve = [['C-WP-0001', buscar(base, 'C-WP-0001')], ['C-WP-0002', bedeilhac], ['C-WP-0003', marsoulas], ['C-WP-0004', trois],
               ['C-PT-0001', algar], ['C-PT-0002', torres], ['C-PT-0003', carvao], ['C-PT-0004', sv], ['C-PT-0005', buscar(pt, 'C-PT-0005')]];
for (const [id, p] of nueve) {
  const url = cvP(p).ac && cvP(p).ac.url, html = fichaEnlaces(p);
  t(id + ' tiene url de acceso y sale como enlace pulsable en la ficha', !!url && html.includes('href="' + url) && /Estado de acceso/.test(html));
}

console.log('== EXCEPCIÓN C-DES: visible, sin medida ni permiso de entrada ==');
const cdesId = (base.id || []).find(x => /^C-DES-/.test(x)), cdes = cdesId ? buscar(base, cdesId) : null;
t('C-DES visible (no «sin información»)', cdes && conInfo(cdes));
t('C-DES sin medida inventada ni cierre', cdes && cvP(cdes).de == null && cvP(cdes).pr == null && !cvP(cdes).cc);

console.log('== TEXTOS TRAMPA del auditor (tests negativos de ACCESO) ==');
t('«Visita guiada. Cerrada los lunes» (horario) → sin cierre', !cvSaca('Visita guiada. Cerrada los lunes', 'X', 0, 'Cerrada los lunes', null, null, null, '').cc);
t('«No está cerrada al público» (negación) → sin cierre', !cvSaca('No está cerrada al público', 'X', 0, 'No está cerrada al público', null, null, null, '').cc);
t('«Cerrada hasta 2022, actualmente abierta» (reapertura) → sin cierre', !cvSaca('Cerrada hasta 2022, actualmente abierta', 'X', 0, '', null, null, null, '').cc);
t('Cierre solo con estado EXPLÍCITO (cvac=cerrado) → sí cierra', cvSaca('texto', 'X', 0, '', null, null, null, 'cerrado|2026|F|https://f').cc === 1);

console.log('== P2 MEDIDA: criterio unificado cliente↔generador (tests negativos y positivos) ==');
t('«Desarrollo: no consta (2026)» → sin info (NO informada)', sinInfo(mkTxt('Desarrollo: no consta (2026)'), 'c') === true);
t('«Desarrollo: 0 m (desconocido)» → de=null (cero desconocido no es medida)', cvSaca('Desarrollo: 0 m (desconocido)', 'X', 0, '', null, null, null, '').de == null);
t('«1 200 m de développement» (miles con espacio) → de=1200 y con info', cvSaca('1 200 m de développement', 'X', 0, '', null, null, null, '').de === 1200 && !sinInfo(mkTxt('1 200 m de développement'), 'c'));
t('«5150 m de desenvolvimento» → de=5150 (no null) y con info', cvSaca('5150 m de desenvolvimento', 'X', 0, '', null, null, null, '').de === 5150 && !sinInfo(mkTxt('5150 m de desenvolvimento'), 'c'));
t('«Desarrollo 513 m» (cifra real) → de=513', cvSaca('Desarrollo 513 m', 'X', 0, '', null, null, null, '').de === 513);
t('«Catálogo de 2000» (fecha) → sin medida', cvSaca('Catálogo de 2000, n.º 70477', 'X', 0, '', null, null, null, '').de == null);

console.log('== SEPARACIÓN cierre / medida (independientes) ==');
t('Algar: cerrado PERO con medida (_cpr=90) → ejes independientes', cvP(algar).cc === 1 && algar._cpr === 90 && conInfo(algar));
t('Marsoulas: nd vacío + con medida, pero cerrado → fuera de «Solo interés deportivo»', !marsoulas.nd && cvP(marsoulas).cc === 1);

console.log('\nRESULTADO: ' + ok + '/' + (ok + ko) + (ko ? '  (' + ko + ' FALLOS)' : '  OK'));
process.exit(ko ? 1 : 0);
