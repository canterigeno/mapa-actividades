#!/usr/bin/env node
/* Pruebas de las reglas de CUEVAS rediseñadas (auditoría 2026-12-15/16, ramas cuevas-reglas-v3 / v3b).
 * Usa el CÓDIGO REAL de app.js (cvMide/cvAcc/cvSaca/cvP/cvTexto/sinInfo/fichaEnlaces extraídos tal cual) y FILAS REALES de trozos/.
 * Reglas probadas:
 *   - ACCESO = estado EXPLÍCITO verificado (cvac): cierres reales SIN GPS; estacional ≠ cierre permanente; horario/negación/reapertura SIN falso cierre.
 *   - INFO = campo numérico estructurado (_cde/_cpr/_cpz); respaldo de texto UNIFICADO con el generador (cvMide == cuevas_metricas.extrae_texto).
 *   - Enlace a la fuente oficial del estado de acceso visible en la ficha de cueva (9 fichas FR+PT).
 *   - CIERRE y MEDIDA independientes; excepción C-DES visible.
 * v3c: además, MODO RESPALDO (datos.json completo, m_de/m_pr/m_pz) frente a MODO BLOQUES (trozos/) en todas las cuevas, hidratación de
 *   detalle, extractor «cifra completa o nada» (JS = Python) y enlaces directos de la fuente del estado de acceso.
 * Uso: node herramientas/prueba_cuevas_reglas.js
 */
const fs = require('fs'), path = require('path');
const RAIZ = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8').split('\n');
const L = (a, b) => src.slice(a - 1, b).join('\n');   // líneas [a,b] (1-based, inclusive)

// Código REAL de app.js, extraído por NOMBRE de declaración (v3c: ya no por números de línea, que se desfasan con cada cambio).
// decl(n) = la declaración de nivel superior que define n, hasta la siguiente línea de nivel superior (las llaves de cierre «}» van dentro).
function decl(n) {
  const re = new RegExp('^(?:function ' + n + '\\(|(?:const|var|let) (?:[\\w$]+ = [^;]*?, )*' + n + ' =)');
  const i = src.findIndex(l => re.test(l)); if (i < 0) throw new Error('No encuentro la declaración de ' + n + ' en app.js');
  let j = i + 1; while (j < src.length && !/^[A-Za-z\/]/.test(src[j])) j++;
  return src.slice(i, j).join('\n');
}
// Bloque de reglas de CUEVAS completo (de const CVN hasta antes de cvRango) + cvTexto + sinInfo + normal + enl/fichaEnlaces y sus auxiliares.
const iCV = src.findIndex(l => /^const CVN = /.test(l)), fCV = src.findIndex(l => /^function cvRango\(/.test(l));
const codigo = [decl('esc'), decl('num'), src.slice(iCV, fCV).join('\n'), decl('cvTexto'), decl('sinInfo'), decl('normal'), decl('enl'),
  decl('fichaEnlaces'), decl('wlOk'), decl('pkDedRe'), decl('pkSARe'), decl('OFC_K'), decl('ofcDe')].join('\n');
const API = new Function(codigo + '\n;return {cvMide,cvAcc,cvSaca,cvP,cvF,cvNum,cvEst,cvTexto,sinInfo,normal,fichaEnlaces,num};')();
const { cvMide, cvSaca, cvP, cvTexto, sinInfo, normal, fichaEnlaces, num } = API;

const dir = path.join(RAIZ, 'trozos');
const cargaC = re => JSON.parse(fs.readFileSync(path.join(dir, fs.readdirSync(dir).find(n => re.test(n))), 'utf8')).c;
const base = cargaC(/^base-.*\.json$/), wp = base, pt = cargaC(/^x-C-PT-/);
const col = (c, k, i) => (c[k] || [])[i];
function punto(c, i) {
  return { t: 'c', id: col(c, 'id', i), n: col(c, 'nombre', i), nombre: col(c, 'nombre', i),
    restr: col(c, 'restr', i) || '', nd: col(c, 'nd', i) || '', de: '', desc: '', acceso: '', acc: [], topo: [],
    nt: col(c, '_nt', i) || 0, si: col(c, '_si', i), la: col(c, 'lat', i), lo: col(c, 'lon', i), web: '',
    mde: num(col(c, '_cde', i)), mpr: num(col(c, '_cpr', i)), mpz: num(col(c, '_cpz', i)), cae: col(c, 'cvac', i) || '',
    _cde: col(c, '_cde', i), _cpr: col(c, '_cpr', i), _cpz: col(c, '_cpz', i), det: true };
}
const buscar = (c, id) => { const i = (c.id || []).indexOf(id); return i < 0 ? null : punto(c, i); };
// v3d (decisión de Rafael 2026-12-17 12:19): un cierre NUNCA oculta un sitio: la cueva cerrada conserva GPS (con aviso de cerrada, fuente y fecha).
const conGPS = p => p.la != null && p.lo != null && isFinite(p.la) && isFinite(p.lo);
const conInfo = p => !sinInfo(p, 'c');
const mkTxt = s => ({ t: 'c', id: 'X', nombre: 'X', desc: s, acceso: '', restr: '', topo: '' });

let ok = 0, ko = 0;
const t = (nombre, cond) => { if (cond) { ok++; console.log('  OK  ' + nombre); } else { ko++; console.log('  XX  ' + nombre); } };

console.log('== CIERRES REALES: aviso + SIN GPS a la boca ==');
const marsoulas = buscar(base, 'C-WP-0003'), trois = buscar(wp, 'C-WP-0004'), algar = buscar(base, 'C-PT-0001'), sv = buscar(base, 'C-PT-0004');
t('Marsoulas (C-WP-0003) cerrado, CON GPS y aviso', cvP(marsoulas).cc === 1 && conGPS(marsoulas));
t('Trois-Frères (C-WP-0004) cerrado, CON GPS y aviso', cvP(trois).cc === 1 && conGPS(trois));
t('Algar do Carvão (C-PT-0001) cerrado + fecha/fuente + CON GPS', cvP(algar).cc === 1 && conGPS(algar) && /2026-11-01/.test(cvP(algar).ac.fecha) && /Montanheiros/.test(cvP(algar).ac.fuente));
t('São Vicente (C-PT-0004) cerrado (VisitMadeira) + CON GPS', cvP(sv).cc === 1 && conGPS(sv) && /VisitMadeira/.test(cvP(sv).ac.fuente));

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
t('Marsoulas: nd vacío + con medida, cerrado → SIGUE en «Solo interés deportivo» (v3d: el cierre no oculta)', !marsoulas.nd && cvP(marsoulas).cc === 1);

// ======================= v3c (reauditoría 2026-12-16 13:43) =======================
// MODO RESPALDO = carga completa (sin índice de bloques o con ?datos=): filas de datos.json / datos-extra tal cual (m_de/m_pr/m_pz,
// sin _cde/_cpr/_cpz/_si/_nt) pasadas por normal() REAL. MODO BLOQUES = trozos/ (base + x-*) con los campos precalculados.
const filaObj = (cols, r) => { const o = {}; cols.forEach((k, i) => { if (r[i] != null) o[k] = r[i]; }); return o; };
const DATOS = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos.json'), 'utf8'));
const RESP = new Map();   // id → objeto de fila completa (datos.json + datos-extra/)
for (const r of DATOS.rows) { const o = filaObj(DATOS.cols, r); if (o.t === 'cueva' || o.t === 'c') RESP.set(o.id, o); }
for (const f of fs.readdirSync(path.join(RAIZ, 'datos-extra')).filter(n => /^C-.*\.json$/.test(n))) {
  const j = JSON.parse(fs.readFileSync(path.join(RAIZ, 'datos-extra', f), 'utf8'));
  for (const r of j.rows) { const o = filaObj(j.cols, r); if (o.t === 'cueva' || o.t === 'c') RESP.set(o.id, o); } }
// Bloques: base + todos los x-*: id → fila por columnas (con gi) para comparar con el respaldo.
const BLQ = new Map(), BASEGI = new Map();
for (const f of fs.readdirSync(dir).filter(n => /^(base|x)-.*\.json$/.test(n))) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), c = j.c; let gi = -1;
  for (let i = 0; i < j.n; i++) { gi += j.gi[i]; const o = {}; for (const k in c) if (c[k][i] != null) o[k] = c[k][i];
    if (o.t === 'cueva' || o.t === 'c') BLQ.set(o.id, o); if (/^base-/.test(f)) BASEGI.set(gi, o); } }
const IX = JSON.parse(fs.readFileSync(path.join(dir, 'indice.json'), 'utf8'));
function detalleDe(id) {   // fila de detalle (trozo dNN) de un punto de la base, por su gi
  for (const [gi, o] of BASEGI) if (o.id === id) for (const e of IX.detalle) if (gi >= e.desde && gi < e.hasta) {
    const j = JSON.parse(fs.readFileSync(path.join(dir, e.f), 'utf8')), r = j.rows.find(x => x[0] === gi);
    return r ? filaObj(j.cols, r) : null; }
  return null;
}
const visibleDefecto = q => !q.si && !q.nd && !cvP(q).cc;   // ajustes por defecto: sin «Cuevas sin información» ni «Solo interés deportivo» desmarcado

console.log('== v3c BLOQUEANTE: Gruta das Torres en MODO RESPALDO (datos.json completo, m_de) ==');
const torresR = RESP.get('C-PT-0002'), qR = normal(Object.assign({}, torresR));
t('Fila completa de Torres trae m_de=5150 y NO trae _cde/_si (es el respaldo de verdad)', +torresR.m_de === 5150 && torresR._cde == null && torresR._si == null);
t('Respaldo: normal() → mde=5150, si=false', qR.mde === 5150 && qR.si === false);
t('Respaldo: cvP.de=5150 dentro de 5.000–5.200 y FUERA de 3.300–3.400', cvP(qR).de === 5150 && !(cvP(qR).de >= 3300 && cvP(qR).de <= 3400));
t('Respaldo: Torres visible con ajustes por defecto', visibleDefecto(qR));
console.log('== v3c: reproducción del auditor (base+detalle, _cde→m_de, sin _cde/_cpr/_cpz/_si/_nt) ==');
const bT = BLQ.get('C-PT-0002'), dT = detalleDe('C-PT-0002');
const recon = Object.assign({}, bT, dT || {}); recon.m_de = recon._cde; for (const k of ['_cde', '_cpr', '_cpz', '_si', '_nt']) delete recon[k];
const qA = normal(recon);
t('Reconstruida: mde=5150, de=5150, si=false (antes mde=null, de=null, si=true)', qA.mde === 5150 && cvP(qA).de === 5150 && qA.si === false);
console.log('== v3c: HIDRATACIÓN de detalle (como detalleAplica: base + fila de detalle, sin _si/_nt) ==');
const hid = Object.assign({}, bT, dT || {}); delete hid._si; delete hid._nt; const qH = normal(hid);
t('Hidratada: detalle presente, mde=5150, si=false, visible', !!dT && qH.mde === 5150 && qH.si === false && visibleDefecto(qH));
console.log('== v3c: Torres en MODO BLOQUES (base) ==');
const qB = normal(Object.assign({}, bT));
t('Bloques: normal(base) → mde=5150, si=false, visible, en 5.000–5.200', qB.mde === 5150 && qB.si === false && visibleDefecto(qB) && cvP(qB).de >= 5000 && cvP(qB).de <= 5200);

console.log('== v3c: COHERENCIA bloques ↔ respaldo en TODAS las cuevas ==');
let nC = 0, dSi = 0, dDe = 0, ej = [];
for (const [id, o] of RESP) { const b = BLQ.get(id); if (!b) continue; nC++;
  const q = normal(Object.assign({}, o)), siB = !!b._si, c = cvP(q);
  if (q.si !== siB) { dSi++; if (ej.length < 5) ej.push(id + ' si ' + q.si + '≠' + siB); }
  for (const k of ['de', 'pr', 'pz']) { const vb = b['_c' + k] != null ? +b['_c' + k] : null;   // valor que consume el filtro en cada modo
    if ((c[k] ?? null) !== vb) { dDe++; if (ej.length < 8 || process.env.TODO) ej.push(id + ' ' + k + ' ' + c[k] + '≠' + vb); } } }
t('Cuevas comparadas = todas las de bloques (' + nC + ' de ' + BLQ.size + ')', nC === BLQ.size && nC > 70000);
t('«sin información» idéntico en respaldo y bloques (0 divergencias)', dSi === 0);
t('Medida que usa el filtro (de/pr/pz) idéntica en respaldo y bloques (0 divergencias)', dDe === 0);
if (ej.length) console.log('     ejemplos: ' + ej.join(' · '));

console.log('== v3c: SIN REGRESIÓN en respaldo — 4 cierres, Bédeilhac estacional, 1.713 C-DES ==');
const cierres = ['C-WP-0003', 'C-WP-0004', 'C-PT-0001', 'C-PT-0004'].map(id => normal(Object.assign({}, RESP.get(id))));
t('Respaldo: los 4 cierres con estado explícito y CON GPS', cierres.every(q => cvP(q).cc === 1 && conGPS(q)));
t('Bloques: exactamente 4 cuevas con cierre confirmado (cvac=cerrado)', [...BLQ.values()].filter(o => /^cerrado\|/.test(o.cvac || '')).length === 4);
const bedR = normal(Object.assign({}, RESP.get('C-WP-0002')));
t('Respaldo: Bédeilhac estacional (no cierre permanente) y con GPS', cvP(bedR).ac.estado === 'estacional' && !cvP(bedR).cc && conGPS(bedR));
const cdesR = [...RESP.values()].filter(o => /^C-DES-/.test(o.id));
t('Respaldo: 1.713 C-DES y todas visibles (si=false)', cdesR.length === 1713 && cdesR.every(o => normal(Object.assign({}, o)).si === false));
const cdesB = [...BLQ.values()].filter(o => /^C-DES-/.test(o.id));
t('Bloques: 1.713 C-DES, todas _si=0 y sin medida inventada', cdesB.length === 1713 && cdesB.every(o => !o._si && o._cde == null && o._cpr == null && o._cpz == null));

console.log('== v3c: EXTRACTOR — cifra completa o nada (JS = Python) ==');
const casos = [['10.5 m de desarrollo', {de: 10.5}], ['Desnivel: +30/-50 m', {pr: 80}], ['Desnivel: +30/−50 m', {pr: 80}],
  ['Longitud total ~5.150 m', {de: 5150}], ['Desarrollo 134 m. Desnivel -14 m.', {de: 134, pr: 14}], ['Desarrollo 300 m. Profundidad 0 m.', {de: 300}],
  ['desarrollo 86 m y desnivel 46 m.   Sima El Paúl', {de: 86, pr: 46}], ['Desarrollo: 2,5 km', {}], ['Profundidad 12,5 m', {pr: 12.5}],
  ['Sima de -27 m', {}], ['Desarrollo: no consta (2026)', {}], ['Desarrollo: 0 m (desconocido)', {}], ['1 200 m de développement', {de: 1200}]];
const py = JSON.parse(require('child_process').execFileSync(process.env.PYTHON || 'python3', ['-c',
  'import sys,json;sys.path.insert(0,sys.argv[1]);import cuevas_metricas as C;print(json.dumps([C.extrae_texto(x) for x in json.loads(sys.argv[2])]))',
  path.join(RAIZ, 'herramientas'), JSON.stringify(casos.map(c => c[0]))]).toString());
casos.forEach(([txt, esp], i) => { const m = cvMide(txt), e = {de: esp.de ?? null, pr: esp.pr ?? null, pz: esp.pz ?? null};
  const ok1 = ['de', 'pr', 'pz'].every(k => (m[k] ?? null) === e[k] && (py[i][k] ?? null) === e[k]);
  t('«' + txt + '» → ' + JSON.stringify(e) + ' en cvMide y Python', ok1); });
const ei = normal(Object.assign({}, RESP.get('C-EI-00001')));
t('Motivo nd («no llega a … 50 m de desnivel») NO cuenta como medida (C-EI-00001: pr=null, de=37)', /50 m de desnivel/.test(ei.nd) && cvP(ei).pr == null && cvP(ei).de === 37);
const gcp = normal(Object.assign({}, RESP.get('C-GC-04481')));
t('Nombre «Puits 6 m …» cuenta igual que en el generador (C-GC-04481: pz=6 en respaldo y bloques)', cvP(gcp).pz === 6 && BLQ.get('C-GC-04481')._cpz === 6);
t('cvSaca da el MISMO desnivel mixto que cvMide (80)', cvSaca('Desnivel: +30/-50 m', 'X', 0, '', null, null, null, '').pr === 80 && cvMide('Desnivel: +30/-50 m').pr === 80);
t('«10.5 m de desarrollo» NO da 5 en cvSaca', cvSaca('10.5 m de desarrollo', 'X', 0, '', null, null, null, '').de === 10.5);

console.log('== v3c: ENLACES DIRECTOS de la fuente del estado de acceso ==');
const URLS = {'C-PT-0001': 'https://www.montanheiros.com/algarcarvao/', 'C-PT-0004': 'https://visitmadeira.com/pt/onde-ir/madeira/costa-norte/sao-vicente/grutas-de-sao-vicente/',
  'C-WP-0003': 'https://cagiregaronnesalat.fr/communes/marsoulas/', 'C-PT-0003': 'https://grutadocarvao.pt/pt/terms',
  'C-PT-0005': 'https://www.patrimoniocultural.gov.pt/patrimonio-cultural-material/sitios-arqueologicos-pt/'};
for (const id in URLS) { const qb = normal(Object.assign({}, BLQ.get(id))), qr = normal(Object.assign({}, RESP.get(id)));
  t(id + ' enlace directo en bloques y respaldo, pulsable en la ficha', cvP(qb).ac.url === URLS[id] && cvP(qr).ac.url === URLS[id] && fichaEnlaces(qb).includes('href="' + URLS[id] + '"')); }
const carv = cvP(normal(Object.assign({}, BLQ.get('C-PT-0003'))));
t('Carvão: condiciones con reserva y aforo documentados (sin cifra inventada)', carv.ac.estado === 'guiada' && /reserva/.test(carv.ac.fecha) && /aforo limitado por horario/.test(carv.ac.fecha) && /no publicado/.test(carv.ac.fecha));

console.log('\nRESULTADO: ' + ok + '/' + (ok + ko) + (ko ? '  (' + ko + ' FALLOS)' : '  OK'));
// ======================= v3d (decisión de Rafael 2026-12-17 12:19: un cierre nunca oculta un sitio) =======================
console.log('== v3d: el cierre no oculta (código REAL de app.js) ==');
const APP = src.join('\n');
t('app.js: ningún filtro de «Solo interés deportivo» excluye cuevas por cierre (mapa)', !/cvP\(p\)\.cc && \$\('soloDep'\)\.checked/.test(APP));
t('app.js: ningún filtro de «Solo interés deportivo» excluye cuevas por cierre (buscador)', !/\$\('soloDep'\)\.checked && cvP\(P\[e\.i\]\)\.cc/.test(APP));
t('app.js: la ficha de cueva cerrada lleva aviso Y enlace GPS', /\(p\.t === 'c' && cvP\(p\)\.cc\) \? ` · <span class="cerrada">[^`]*<\/span>` : ''\) \+ ` · <a href="https:\/\/www\.google\.com\/maps\/dir\//.test(APP) && !/No se da navegación a la boca/.test(APP));

process.exit(ko ? 1 : 0);
