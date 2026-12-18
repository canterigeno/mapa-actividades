#!/usr/bin/env node
/* J3-ter (2026-12-18, piloto 1): VERSIÓN PARA LA JUNTA de prueba_dedup_barrancos.js (la original se conserva sin tocar).
 * Cambios respecto a la original (solo la forma de comparar; ninguna comprobación se quita ni se afloja):
 *  1) la base (main de PRUEBAS 652f49df, M4-v9 8e944b12 y 96ad499) se lee de git; no hace falta pasar archivos. Uso: node herramientas/prueba_dedup_barrancos_junta.js
 *     (opcional: argumento 1 = datos.json de la base, argumento 2 = el de 96ad499; JUNTA_BASE=<commit> cambia la base; PYTHON=<ruta> si python3 no está en el PATH).
 *  2) los datos se comparan POR ID y por nombre de columna (no fila a fila): la junta añade filas y columnas (cie, cvac, m_*) de otras ramas; las columnas
 *     de main son prefijo de las de la junta; no falta ningún id de main; los barrancos nuevos son exactamente los 42 de Azores v4 (4e504eefa);
 *     y TODOS los barrancos de main están en la junta igual que en M4-v9 (8e944b12): la junta no cambia ningún barranco fuera de M4-v9.
 *  3) (u) gpsPuntos: la referencia de Azores v4 va DENTRO de herramientas/referencia/ (con su SHA-256) y ya no se lee de G:\; la junta debe diferir de ella
 *     solo en el bloque de ferratas v4.24 (+ la línea «que»).
 *  4) el entorno simulado de fichaParkings incluye pkNotaF (nota de parking de ferratas que añade la junta).
 */
/* Pruebas (Node, sin desplegar) de la DEDUPLICACIÓN DE BARRANCOS v3 (sobre la base v2: argumento 1 = datos.json de la rama dedup-barrancos-pirineo-v2) (2026-12-16, corrige la auditoría de Dot de las 18:12).
 * Código REAL (funciones de app.js extraídas tal cual y ejecutadas en un vm con DOM simulado) + datos REALES del repo.
 *  A) Datos: datos.json alineado con geo/T.json; frente a main NINGÚN barranco perdido ni nuevo ni ocultado; solo cambian
 *     B-IB-0859 y B-IB-0860; San Julián separado (Gorgas visible con sus fuentes; lateral sin referencias de las Gorgas);
 *     restricciones y parkings conservados; tramos superior/inferior y demás filas idénticas a main.
 *  B) Paquete: trozos/ regenerado (fuente_sha1), todo barranco visible servido, indice.alias = misma regla que app.js.
 *  C) Enlaces (abreDesdeEnlace REAL) en los DOS modos —con carga por bloques (trozos) y sin ella (datos.json entero)—:
 *     enlaces actuales (B-IB-0859, B-IB-0860), enlaces previos a fichas ocultadas por duplicadas (B-IB-1640 → B-IB-1320;
 *     cueva C-WD-2605 → C-EI-04941, que está en los trozos de cuevas ocultas y obliga a pasar por extraCarga) y el ESCENARIO v1
 *     (datos de 96ad499, con B-IB-0859 oculto): ?id=B-IB-0859 debe abrir B-IB-0860, no «ya no está en el mapa».
 * Uso: node herramientas/prueba_dedup_barrancos.js <datos_main.json> [<datos_v1_96ad499.json>]
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm'), cp = require('child_process');
const RAIZ = path.resolve(__dirname, '..');
process.env.PYTHONIOENCODING = 'utf-8'; process.env.PYTHONUTF8 = '1';   // los .py imprimen «⚠»: sin esto, python de Windows se rompe con cp1252
let fallos = 0, oks = 0;
const ok = (c, m) => { if (c) oks++; else { fallos++; console.log('  ✗ FALLO:', m); } };
const lee = f => JSON.parse(fs.readFileSync(f));
const datosRaw = fs.readFileSync(path.join(RAIZ, 'datos.json'));
const d = JSON.parse(datosRaw), C = Object.fromEntries(d.cols.map((c, i) => [c, i]));
const T = lee(path.join(RAIZ, 'geo', 'T.json'));
const fila = id => d.rows.find(r => r[C.id] === id);
const oc = (r, Cx = C) => r[Cx.oculto] != null && String(r[Cx.oculto]).trim() !== '';

// ---------- A) datos ----------
ok(d.rows.length === T.i.length, `desalineación datos(${d.rows.length}) vs T(${T.i.length})`);
const git = (...a) => cp.execFileSync('git', ['-C', RAIZ, ...a], {maxBuffer: 1 << 30});
const BASE = process.env.JUNTA_BASE || '652f49df', M4V9 = '8e944b12', AZV4 = '4e504eefa', V1 = '96ad499';
const datosGit = rev => JSON.parse(git('show', rev + ':datos.json').toString());
const antes = process.argv[2];
{
  const b = antes && fs.existsSync(antes) ? lee(antes) : datosGit(BASE), Cb = Object.fromEntries(b.cols.map((c, i) => [c, i]));
  const idsB = new Map(b.rows.map(r => [r[Cb.id], r])), idsD = new Map(d.rows.map(r => [r[C.id], r]));
  ok(JSON.stringify(b.cols) === JSON.stringify(d.cols.slice(0, b.cols.length)), `las columnas de main son prefijo de las de la junta (la junta añade: ${d.cols.slice(b.cols.length).join(', ')})`);
  ok(idsB.size === b.rows.length && idsD.size === d.rows.length, 'sin ids repetidos ni en main ni en la junta');
  ok([...idsB.keys()].every(id => idsD.has(id)), 'ningún id de main falta en la junta (' + b.rows.length + ' de main, ' + d.rows.length + ' en la junta)');
  const nuevosIds = [...idsD.keys()].filter(id => !idsB.has(id));
  ok(d.rows.length - b.rows.length === nuevosIds.length, `filas nuevas por id: ${nuevosIds.length}`);
  { const az = datosGit(AZV4), Ca = Object.fromEntries(az.cols.map((c, i) => [c, i])), azB = new Set(az.rows.filter(r => r[Ca.t] === 'b').map(r => r[Ca.id])), m4 = datosGit(M4V9), Cm = Object.fromEntries(m4.cols.map((c, i) => [c, i]));
    const nb = nuevosIds.filter(id => idsD.get(id)[C.t] === 'b'), nbEsp = [...azB].filter(id => !idsB.has(id));
    ok(nb.length === 42 && nb.length === nbEsp.length && nb.every(id => azB.has(id)) && nbEsp.every(id => nb.includes(id)), `barrancos nuevos de la junta = los de Azores v4 (4e504eefa): ${nb.length} de ${nbEsp.length} esperados`);
    const igual = (rowD, rowX, CX) => b.cols.every(c => JSON.stringify(rowD[C[c]]) === JSON.stringify(rowX[CX[c]]));
    const m4Mal = [...idsB.keys()].filter(id => idsB.get(id)[Cb.t] === 'b').filter(id => { const rm = m4.rows.find(r => r[Cm.id] === id); return !rm || !igual(idsD.get(id), rm, Cm); });
    ok(m4Mal.length === 0, `todos los barrancos de main están en la junta IGUALES a M4-v9 (8e944b12), columna a columna: ${m4Mal.length} distintos ${m4Mal.slice(0, 5)}`);
    var V9 = new Set([...idsB.keys()].filter(id => idsB.get(id)[Cb.t] === 'b').filter(id => { const rm = m4.rows.find(r => r[Cm.id] === id); return !igual(idsB.get(id), rm, Cm) ? true : false; })); }
  const bA = new Set(b.rows.filter(r => r[Cb.t] === 'b').map(r => r[Cb.id])), bD = new Set(d.rows.filter(r => r[C.t] === 'b').map(r => r[C.id]));
  const perd = [...bA].filter(x => !bD.has(x)), nuev = [...bD].filter(x => !bA.has(x));
  ok(perd.length === 0 && nuev.length === 42 && nuev.every(x => /^B-DC-/.test(x)), 'ningún barranco perdido; nuevos = solo los 42 de Azores (B-DC-): ' + JSON.stringify({perd, nuevos: nuev.length}));
  const ocA = new Set(b.rows.filter(r => r[Cb.t] === 'b' && oc(r, Cb)).map(r => r[Cb.id])), ocD = new Set(d.rows.filter(r => r[C.t] === 'b' && oc(r)).map(r => r[C.id]));
  // v3 (2026-12-16 23:09, criterios de Rafael): frente a la BASE (v2) solo cambian los grupos (a) del informe v4
  const inf = lee(path.join(RAIZ, 'propuestas', 'dedup-barrancos-v7-2026-12-18.json'));   // v7: 6 fusiones
  const miembros = new Set([].concat(...inf.a_mismo_casi_seguro.map(g => g.miembros.map(m => m.id))));
  const nuevosOc = [...ocD].filter(x => !ocA.has(x)), quitadosOc = [...ocA].filter(x => !ocD.has(x));
  ok(quitadosOc.length === 0, 'ningún barranco oculto en la base ha dejado de estarlo: ' + quitadosOc.slice(0, 5));
  ok(nuevosOc.length === inf.a_mismo_casi_seguro.length && nuevosOc.every(x => miembros.has(x)), `ocultos nuevos (${nuevosOc.length}) = grupos (a) (${inf.a_mismo_casi_seguro.length}) y todos son miembros de un grupo (a)`);
  const cambian = d.rows.filter(r => r[C.t] === 'b' && idsB.has(r[C.id]) && !b.cols.every(c => JSON.stringify(r[C[c]]) === JSON.stringify(idsB.get(r[C.id])[Cb[c]]))).map(r => r[C.id]);   // POR ID, solo barrancos de main y columnas de main
  // v5 (2026-12-17): además de los grupos (a), solo las filas tocadas por herramientas/dedup_v5_correcciones.py (Chorreones Inferior, Zalama y supervivientes con segundo punto)
  const V5 = new Set(['B-IB-1635', 'B-IB-1466', 'B-IB-1468', 'B-IB-1766', 'B-IB-1777', 'B-IB-1802', 'B-OC-0102', 'B-IB-1952', 'B-OC-0157', 'B-IB-1047', 'B-IB-1048', 'B-IB-0340', 'B-IB-1130', 'B-IB-0878', 'B-OC-0030', 'B-IB-1491', 'B-OC-0108']);   // v5 + v6 + v7 (las 4 fusiones rechazadas por la regla nueva llevan aviso recíproco) (las 3 fusiones deshechas llevan aviso recíproco)
  ok(cambian.every(x => miembros.has(x) || V5.has(x) || V9.has(x)) && cambian.length >= nuevosOc.length, `solo cambian (barrancos de main, por id) miembros de grupos (a), las filas de la v5 y las ${V9.size} que cambia M4-v9: ${cambian.length} filas`);
  ok(!oc(fila('B-IB-0859')) && !oc(fila('B-IB-0860')), 'San Julián (B-IB-0859/0860) NO se vuelve a fusionar: las dos visibles (la separación de San Julián viene de la cadena de M4, no está en el main de PRUEBAS 652f49df; ahí cambian, y son IGUALES a M4-v9 8e944b12)');
  for (const id of nuevosOc) { const r = fila(id), rb = b.rows.find(x => x[Cb.id] === id);
    ok(r[C.restr] === rb[Cb.restr] && r[C.lat] === rb[Cb.lat], id + ': fila conservada (restricciones/coords)'); }
}
// ---------- A2) v5 (2026-12-17): regresión (a)–(i) del cotejo M11 ----------
{ const vis = id => { const r = fila(id); return !!r && !oc(r); }, txt = (id, k) => String(fila(id)[C[k]] || '');
  const f = id => fila(id);
  // (a) Loma de Güerga: oculto, canónico visible con TODOS los enlaces y el pin de la fila oculta como segundo punto con aviso
  ok(f('B-IB-0878') && vis('B-IB-0878') && vis('B-OC-0030'), '(a) v7: B-IB-0878 y B-OC-0030 SEPARADAS y visibles (OpenCanyon da dos fichas distintas)');
  ok(/f5cc0b84/.test(txt('B-OC-0030', 'url')) && !/90d05a43/.test(txt('B-OC-0030', 'url')) && /90d05a43/.test(txt('B-IB-0878', 'url') + txt('B-IB-0878', 'fuente') + txt('B-IB-0878', 'desc') + txt('B-IB-0878', 'acceso')) === true, '(a) v7: cada ficha conserva solo sus enlaces');
  // (b) Chorreones
  ok(vis('B-IB-1030') && vis('B-IB-1635'), '(b) Chorreones y Chorreones Inferior visibles');
  ok(!/446cf0cd/.test(txt('B-IB-1635', 'url') + txt('B-IB-1635', 'ofc')) && /320c23bf/.test(txt('B-IB-1635', 'url')), '(b) B-IB-1635 sin 446cf0cd en url ni ofc y con 320c23bf');
  ok(/446cf0cd/.test(txt('B-IB-1030', 'url')) && /446cf0cd/.test(txt('B-IB-1030', 'ofc')), '(b) B-IB-1030 conserva su 446cf0cd');
  ok(/⚠ Aviso.*446cf0cd/.test(txt('B-IB-1635', 'desc')) && /sin contrastar/.test(txt('B-IB-1635', 'acceso')), '(b) B-IB-1635 avisa de que el inicio/fin viene de la ficha del otro tramo');
  // (d) Zalama: visibles, pin sin tocar y aviso de coordenada compartida
  ok(vis('B-IB-1466') && vis('B-IB-1468'), '(d) Zalama 1 e Ilsos del Zalama visibles');
  ok(f('B-IB-1466')[C.lat] === 43.15667 && f('B-IB-1468')[C.lat] === 43.15667 && /misma coordenada/.test(txt('B-IB-1466', 'desc')) && /misma coordenada/.test(txt('B-IB-1468', 'desc')), '(d) Zalama: coordenada intacta + aviso en las dos fichas');
  // (e) fusiones con pin lejano: siguen fusionadas, el pin del ocultado va como segundo punto con aviso
  for (const [oc_, sup, km_] of [['B-FC-0012', 'B-IB-0146', '4,0 km']]) {   // v7: Loma de Güerga ya no se funde
    const ro = f(oc_), la = ro[C.lat].toFixed(5), lo = ro[C.lon].toFixed(5);
    ok(oc(ro) && vis(sup), `(e) ${oc_} sigue oculto y ${sup} visible`);
    ok(txt(sup, 'acceso').includes('Coordenada de otra fuente, sin contrastar') && txt(sup, 'acceso').includes(`(${la}, ${lo})`) && txt(sup, 'acceso').includes(`q=${ro[C.lat].toFixed(6)},${ro[C.lon].toFixed(6)}`), `(e) ${sup}: el pin de ${oc_} (${la}, ${lo}) está como segundo punto «sin contrastar»`);
    ok(txt(sup, 'desc').includes('⚠ Aviso') && txt(sup, 'desc').includes(km_), `(e) ${sup}: aviso en la descripción con la distancia (${km_})`); }
  // (f) Teixeira
  ok(oc(f('B-IB-0724')) && vis('B-OC-0002') && Math.abs(f('B-OC-0002')[C.ps_lat] - 40.8071) < 0.001 && Math.abs(f('B-OC-0002')[C.ps_lon] + 8.2384) < 0.001 && /pa=/.test(txt('B-OC-0002', 'ofc')) && /pb=/.test(txt('B-OC-0002', 'ofc')), '(f) Teixeira: B-IB-0724 oculto; B-OC-0002 con ps cerca de 40,8071/-8,2384 y pa/pb oficiales');
  // (g) no fusionados
  ok(['B-IB-0029', 'B-DC-0017', 'B-OC-0292', 'B-IB-0064', 'B-DC-0031', 'B-IB-0859', 'B-IB-0860'].every(vis), '(g) Formiga (3 fichas), Mirabal/Miraval y San Julián visibles y NO fusionados');
  // (h)+(i) ningún id de OpenCanyon compartido por dos fichas visibles salvo los pares revisados (Formiga, Galamus/Coumo Daniel, Montagnette/Oô)
  const por = {}; for (const r of d.rows) { if (r[C.t] !== 'b' || oc(r)) continue;
    for (const m of String(r[C.url] || '').toLowerCase().matchAll(/opencanyon\.org\/\w+\/canyon\/([0-9a-f-]{36})/g)) (por[m[1]] = por[m[1]] || new Set()).add(r[C.id]); }
  const compart = Object.entries(por).filter(([, v]) => v.size > 1).map(([k, v]) => k.slice(0, 8) + ':' + [...v].sort().join('+')).sort();
  ok(JSON.stringify(compart) === JSON.stringify(['b2c27b09:B-IB-0676+B-OC-0427', 'ba5450fd:B-DC-0017+B-IB-0029', 'fed1ac9b:B-IB-0749+B-OC-0428']), '(h)(i) OpenCanyon compartido por fichas visibles = solo los 3 pares revisados: ' + compart.join(' | '));
  // informe v5: B-DC-0017 una sola vez por clase
  const inf5 = lee(path.join(RAIZ, 'propuestas', 'dedup-barrancos-v6-2026-12-18.json'));
  for (const k of ['a_mismo_casi_seguro', 'b_dudosos', 'c_distintos_no_tocar']) ok(inf5[k].filter(gr => gr.miembros.some(m => m.id === 'B-DC-0017')).length <= 1, `informe v5: B-DC-0017 sale una sola vez en ${k}`);
}
const g = fila('B-IB-0859'), l = fila('B-IB-0860');
ok(g && !oc(g), 'B-IB-0859 «Gorgas de San Julián» VISIBLE (fusión v1 deshecha)');
ok(l && !oc(l), 'B-IB-0860 visible');
ok(g && /san_julian(?!2)/.test(g[C.url]) && /f681fda9/.test(g[C.url]) && /21538/.test(g[C.url]), 'Gorgas conserva sus referencias (Infobarrancos san_julian, OpenCanyon f681fda9, Descente 21538)');
ok(l && !/f681fda9|21538|san_julian(?!2)/.test([l[C.url], l[C.wl], l[C.ofc], l[C.acceso], l[C.fuente]].join(' ')), 'el lateral ya NO lleva referencias de las Gorgas');
ok(l && /san_julian2/.test(l[C.url]) && /lateral de las Gorgas/.test(l[C.nombre]) && /INICIO:.*FIN:/.test(l[C.desc]), 'lateral: ficha propia san_julian2, nombre distinto e inicio/fin documentados');
ok(l && l[C.rm] === 55 && g[C.rm] === 18, 'rápel máximo por descenso: lateral 55 m (Infobarrancos/guara.info), Gorgas 18 m (OpenCanyon)');
ok(g && /i=42\.28210,-0\.45632;f=42\.27790,-0\.45830/.test(g[C.ofc] || ''), 'Gorgas conserva inicio/fin oficiales de OpenCanyon');

// ---------- B) paquete ----------
const ix = lee(path.join(RAIZ, 'trozos', 'indice.json'));
const sha = crypto.createHash('sha1'); sha.update(datosRaw);
const tabla = cp.execFileSync(process.env.PYTHON || 'python3', ['-c', 'import sys,json;sys.path.insert(0,"herramientas");import tabla as TB;print(json.dumps([p for p,n in TB.extras()]))'], {cwd: RAIZ}).toString();
for (const f of JSON.parse(tabla)) sha.update(fs.readFileSync(f));
ok(ix.fuente_sha1 === sha.digest('hex'), 'trozos/indice.json regenerado desde el datos.json actual (fuente_sha1)');
const base = lee(path.join(RAIZ, 'trozos', ix.base)), servidos = new Set(base.c.id);
const faltan = d.rows.filter(r => r[C.t] === 'b' && !oc(r) && r[C.lat] != null && !servidos.has(r[C.id])).map(r => r[C.id]);
ok(faltan.length === 0, 'todo barranco visible está servido en la base; faltan: ' + faltan.slice(0, 5));
ok(servidos.has('B-IB-0859') && servidos.has('B-IB-0860'), 'B-IB-0859 y B-IB-0860 servidos');
ok(ix.alias && ix.alias['B-IB-1640'] === 'B-IB-1320', 'indice.alias: B-IB-1640 → B-IB-1320');

// ---------- C) código real de app.js ----------
const APP = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
function fuente(nombre) {   // texto de «function nombre(...) {...}» con llaves emparejadas (ignora cadenas/regex sencillas)
  const i = APP.indexOf('function ' + nombre + '('); if (i < 0) throw new Error('no está ' + nombre);
  let k = APP.indexOf('{', i), n = 0, q = null;
  for (; k < APP.length; k++) { const c = APP[k];
    if (q) { if (c === '\\') k++; else if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') q = c; else if (c === '{') n++; else if (c === '}' && --n === 0) break; }
  return APP.slice(i, k + 1);
}
const linea = re => { const m = APP.split('\n').find(x => re.test(x)); if (!m) throw new Error('sin línea ' + re); return m; };
const COD = [linea(/^const VUELTA_K = /), linea(/^let ALIAS = \{\};/), linea(/^const ALIAS_RE1 = /), fuente('aliasDeFilas'), fuente('idCanonico'), fuente('puntoPorId'),
  fuente('filasColumnas'), fuente('abreDesdeEnlace'), fuente('vuelveDeGps')].join('\n');
const ASIG = linea(/ALIAS = Object\.assign\(aliasDeFilas\(filas\)/).trim();   // la línea REAL de arranca()
ok(/puntoPorId\(id\)/.test(fuente('abreDesdeEnlace')), 'abreDesdeEnlace resuelve por puntoPorId (alias)');

function entorno(filas, info, extra) {   // extra: filas de los trozos x-… (cuevas ocultas por defecto) que trae extraCarga()
  const log = {ficha: null, estado: []};
  const ctx = {console, URLSearchParams, Promise, Object, String, JSON, Set, Map, Math, Event: function () {},
    location: {search: '', pathname: '/', hash: ''}, history: {replaceState() {}}, localStorage: {getItem: () => null, removeItem() {}, setItem() {}},
    document: {querySelector: () => null}, $: () => ({classList: {contains: () => false}}), ponModo() {},
    setTimeout: f => f(), map: {invalidateSize() {}, setView() {}, getZoom: () => 10}, selMk: {}, abreLL: () => Promise.resolve(false),
    estado: t => log.estado.push(t), fichaDe: p => { log.ficha = p; }, ENLACE_HECHO: false, P: [], filas, info, log,
    EXTRA: {hecho: !extra}, extraHay: null, extraCarga: null};
  vm.createContext(ctx);
  vm.runInContext(COD + '\n' + ASIG + '\n' +
    'const mini = o => ({id: o.id, t: o.t, n: o.nombre || "", la: o.lat, lo: o.lon});\n' +
    'P = filas.filter(o => !o.oculto).map(mini).filter(p => p.la != null && p.lo != null);\n' +
    'extraHay = () => !EXTRA.hecho; extraCarga = () => { EXTRA.hecho = true; P.push(...__extra.map(mini)); return Promise.resolve(true); };', Object.assign(ctx, {__extra: extra || []}));
  return ctx;
}
async function abre(ctx, id) { ctx.ENLACE_HECHO = false; ctx.log.ficha = null; ctx.log.estado = []; ctx.location.search = '?id=' + id;
  vm.runInContext('abreDesdeEnlace()', ctx); await new Promise(r => setImmediate(r)); await new Promise(r => setImmediate(r));
  return {id: ctx.log.ficha && ctx.log.ficha.id, falla: ctx.log.estado.some(t => /ya no está en el mapa/.test(t))}; }
const deFilas = (cols, rows) => rows.map((r, gi) => Object.assign(Object.fromEntries(cols.map((k, i) => [k, r[i]])), {_gi: gi}));
function modoTrozos(ixx, baseDir) {   // P desde la base y las x-… REALES, con filasColumnas() REAL de app.js
  const c = {}; vm.createContext(c); vm.runInContext(fuente('filasColumnas'), c);
  const fb = c.filasColumnas(lee(path.join(baseDir, ixx.base)));
  const fx = [].concat(...(ixx.extra || []).map(t => c.filasColumnas(lee(path.join(baseDir, t.f)), t.g0)));
  return entorno(fb, ixx, fx);
}
function modoEntero(datos) {   // ?datos= / sin trozos: datos.json entero, como cargar()
  return entorno(deFilas(datos.cols, datos.rows), datos, null);
}
const CASOS = [['B-IB-0859', 'B-IB-0859', 'enlace actual Gorgas'], ['B-IB-0860', 'B-IB-0860', 'enlace actual lateral'],
  ['B-IB-1640', 'B-IB-1320', 'enlace PREVIO a duplicado ocultado (alias)'], ['C-WD-2605', 'C-EI-04941', 'enlace previo a cueva duplicada (alias + extraCarga)'],
  ['B-NO-EXISTE-9999', null, 'id inexistente → aviso «ya no está»']];
async function prueba(nombre, ctx, casos) {
  for (const [id, quiere, txt] of casos) { const r = await abre(ctx, id);
    ok(r.id === quiere && (quiere ? !r.falla : r.falla), `[${nombre}] ?id=${id} (${txt}) → ${r.id || 'nada'}${r.falla ? ' + «ya no está»' : ''}; se esperaba ${quiere || 'aviso'}`); }
}
(async () => {
  // parity: alias de indice.json (Python) == aliasDeFilas() de app.js sobre las filas ocultas de datos.json + datos-extra
  { const todas = [deFilas(d.cols, d.rows)];
    for (const f of JSON.parse(tabla)) { const x = lee(f); todas.push(deFilas(x.cols, x.rows)); }
    const ctx = entorno([].concat(...todas), {}, null); const js = vm.runInContext('ALIAS', ctx);
    const pub = new Set([].concat(...todas).filter(o => !o.oculto).map(o => o.id));
    const fin = k => vm.runInContext(`idCanonico(${JSON.stringify(k)})`, ctx);
    const esperado = Object.fromEntries(Object.keys(js).sort().map(k => [k, fin(k)]).filter(([, v]) => pub.has(v)));
    ok(JSON.stringify(esperado) === JSON.stringify(ix.alias), `alias Python (${Object.keys(ix.alias).length}) = regla JS (${Object.keys(esperado).length})`); }
  // v3: TODOS los barrancos ocultados por la v3 abren su canónico (alias) en ambos modos y nunca «ya no está»
  const donV3 = d.rows.filter(r => r[C.t] === 'b' && /dedup barrancos v3/.test(String(r[C.oculto] || ''))).map(r => r[C.id]);
  ok(donV3.length > 0, `hay barrancos ocultados por la v3 (${donV3.length})`);
  ok(donV3.every(x => ix.alias[x] && ix.alias[x] !== x), 'indice.alias contiene los ' + donV3.length + ' ocultados por la v3: faltan ' + donV3.filter(x => !ix.alias[x]).slice(0, 5));
  const CV3 = donV3.map(x => [x, ix.alias[x], 'v3: duplicado ocultado → canónico']);
  await prueba('v3 con trozos', modoTrozos(ix, path.join(RAIZ, 'trozos')), CV3);
  await prueba('v3 datos.json entero', modoEntero(d), CV3);
  await prueba('v2 con trozos', modoTrozos(ix, path.join(RAIZ, 'trozos')), CASOS);
  // sin trozos solo se lee datos.json (las cuevas de datos-extra/ no están en ese modo, ya antes de v2): el caso de cueva no aplica
  await prueba('v2 datos.json entero', modoEntero(d), CASOS.filter(c => !c[0].startsWith('C-WD')));
  { const ctx = modoTrozos(ix, path.join(RAIZ, 'trozos'));   // volver del GPS con un id viejo
    ctx.localStorage.getItem = () => JSON.stringify({t: Date.now(), id: 'B-IB-1640'}); ctx.ENLACE_HECHO = false; ctx.location.search = ''; ctx.log.ficha = null;
    vm.runInContext('abreDesdeEnlace()', ctx); ok(ctx.log.ficha && ctx.log.ficha.id === 'B-IB-1320', 'vuelveDeGps con id previo B-IB-1640 abre B-IB-1320'); }
  // escenario v1 (96ad499: B-IB-0859 oculto como duplicado): con el código v2 el enlace previo abre la canónica en los dos modos
  const v1 = process.argv[3] || (() => { const f = path.join(require('os').tmpdir(), 'datos_96ad499.json'); fs.writeFileSync(f, git('show', V1 + ':datos.json')); return f; })();
  if (v1 && fs.existsSync(v1)) {
    const dv1 = lee(v1);
    const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'trozos-v1-'));
    const py = `import sys,json,os;sys.path.insert(0,"herramientas");import tabla as TB;TB.DATOS=${JSON.stringify(path.resolve(v1))};import partir_datos as PD;PD.TB.DATOS=TB.DATOS
a=PD.genera()
for n,t in a.items(): open(os.path.join(${JSON.stringify(tmp)},n),'w',encoding='utf-8').write(t)`;
    cp.execFileSync(process.env.PYTHON || 'python3', ['-c', py], {cwd: RAIZ, stdio: ['ignore', 'ignore', 'inherit']});
    const ix1 = lee(path.join(tmp, 'indice.json'));
    ok(ix1.alias['B-IB-0859'] === 'B-IB-0860', 'escenario v1: indice.alias B-IB-0859 → B-IB-0860');
    const C1 = [['B-IB-0859', 'B-IB-0860', 'escenario v1: enlace previo a la ficha ocultada'], ['B-IB-0860', 'B-IB-0860', 'escenario v1: enlace actual']];
    await prueba('v1 con trozos', modoTrozos(ix1, tmp), C1);
    await prueba('v1 datos.json entero', modoEntero(dv1), C1);
    fs.rmSync(tmp, {recursive: true, force: true});
  } else { fallos++; console.log('  ✗ FALLO: falta el datos.json de 96ad499 (argumento 2) para el escenario v1'); }

  // ---------- v6 (2026-12-18, Dot 08:15): regresión ----------
  { const vis = id => { const r = fila(id); return !!r && !oc(r); }, txt = (id, k) => String(fila(id)[C[k]] || '');
    // (j) Goteras/Gotera, Angostura y Palos Blancos: SEPARADAS (las seis visibles), sin alias entre ellas, dudosas con aviso recíproco
    for (const [a, b] of [['B-IB-1766', 'B-IB-1777'], ['B-IB-1802', 'B-OC-0102'], ['B-IB-1952', 'B-OC-0157']]) {
      ok(vis(a) && vis(b), `(j) ${a} y ${b} visibles (fichas separadas)`);
      ok(!ix.alias[a] && !ix.alias[b], `(j) ${a} y ${b} sin alias (no hay fusión)`);
      for (const [x, y] of [[a, b], [b, a]]) {
        ok(/DUDOSO/.test(txt(x, 'desc')) && txt(x, 'desc').includes(y), `(j) ${x}: aviso de posible duplicado con ${y}`);
        ok(!/Ficha combinada/.test(txt(x, 'desc')) && !/Coordenada de otra fuente/.test(txt(x, 'acceso')), `(j) ${x}: sin restos de la fusión`); } }
    ok(txt('B-IB-1766', 'url').includes('docuwiki.infobarrancos.es/doku.php?id=barrancos:canarias:goteras') && !/barrancos:canarias:gotera ;/.test(txt('B-IB-1766', 'url')), '(j) Goteras conserva solo su enlace');
    // (k) revisión de TODAS las fusiones: toda fila oculta por la dedup (v3) tiene referencia compartida con su canónico (misma ficha de origen) o es la orden de voz B-IB-1640
    const ocultasV3 = d.rows.filter(r => r[C.t] === 'b' && /dedup barrancos v3/.test(String(r[C.oculto] || ''))).map(r => r[C.id]);
    ok(ocultasV3.length === 6, `(k) v7: 6 fusiones por dedup v3 (misma ficha de origen y sin fichas distintas en ninguna fuente): ${ocultasV3.length}`);
    // (l) Cañada del Royo: el inicio antiguo (zona alternativa) se distingue del inicio propio
    ok(/OpenCanyon \(ficha antigua dff65959, zona alternativa/.test(txt('B-IB-0146', 'acceso')) && /Inicio del barranco \(40\.40167, -2\.21694\)/.test(txt('B-IB-0146', 'acceso')), '(l) Cañada del Royo: inicio propio y «ficha antigua, zona alternativa» distinguidos');
    // (m) gpsPuntos (código REAL de app.js): Chorreones Inferior NO sale con «inicio/final del barranco» sino con la nota del tramo superior
    const cx = {}; vm.createContext(cx);
    cx.ir = (la, lo) => `https://g/?q=${la},${lo}`; cx.GPSI = '';
    for (const n of ['enl', 'gpsDeEnlace', 'gpsPuntos']) vm.runInContext(fuente(n), cx);
    const pk = id => { const r = fila(id); return {t: 'b', id, ofc: null, acc: cx.enl(r[C.acceso])}; };
    const h = cx.gpsPuntos(pk('B-IB-1635'));
    ok(/GPS al inicio del tramo superior/.test(h) && /GPS al final del tramo superior/.test(h), '(m) Chorreones Inferior: botones «al inicio/final del tramo superior»');
    ok(!/GPS al inicio del barranco|GPS al final del barranco/.test(h), '(m) Chorreones Inferior: ningún botón «inicio/final del barranco»');
    ok((h.match(/coordenada del tramo superior, sin verificar para este tramo/g) || []).length === 2, '(m) nota «coordenada del tramo superior, sin verificar para este tramo» junto a cada botón');
    const h2 = cx.gpsPuntos({t: 'b', id: 'X', ofc: null, acc: cx.enl('OpenCanyon|Inicio del barranco (42.1, -0.1)|https://www.google.com/maps?q=42.1,-0.1 ‖ OpenCanyon|Fin del barranco (42.2, -0.2)|https://www.google.com/maps?q=42.2,-0.2')});
    ok(/GPS al inicio del barranco/.test(h2) && /GPS al final del barranco/.test(h2) && !/sin verificar/.test(h2), '(m) ficha normal: botones «inicio/final del barranco» sin nota (no cambia)');
    // (n) otras fichas con el mismo patrón (procedencia dudosa en un enlace «Inicio/Fin»): solo B-IB-1635
    const raros = d.rows.filter(r => r[C.t] === 'b' && !oc(r) && cx.enl(r[C.acceso]).some(x => /sin contrastar|otro tramo|tramo (superior|inferior|medio)|zona alternativa/i.test(x.fu) && /inicio|\bfin(al)?\b/i.test(x.t))).map(r => r[C.id]).sort();
    ok(JSON.stringify(raros) === JSON.stringify(['B-IB-0146', 'B-IB-1635']), '(n) fichas con enlace Inicio/Fin de procedencia dudosa = B-IB-0146 (zona alternativa, con ofc) y B-IB-1635 (desde v8 ya no B-IB-1047: su enlace es el de su propia ficha): ' + raros.join(','));
    // (o) contador del informe v6: grupos = a + b + c
    const inf5 = lee(path.join(RAIZ, 'propuestas', 'dedup-barrancos-v6-2026-12-18.json')); const r6 = inf5.resumen; ok(r6.grupos === r6.a_fusionar + r6.b_dudosos + r6.c_distintos && r6.a_fusionar === inf5.a_mismo_casi_seguro.length && r6.b_dudosos === inf5.b_dudosos.length && r6.c_distintos === inf5.c_distintos_no_tocar.length, '(o) informe v6: contador de grupos regenerado (' + JSON.stringify(r6) + ')'); }
  // ---------- v7 (2026-12-18, Director 09:45 tras Dot 09:16): regresión ----------
  { const vis = id => { const r = fila(id); return !!r && !oc(r); }, txt = (id, k) => String(fila(id)[C[k]] || '');
    const PARES7 = [['B-IB-1047', 'B-IB-1048'], ['B-IB-0340', 'B-IB-1130'], ['B-IB-0878', 'B-OC-0030'], ['B-IB-1491', 'B-OC-0108']];
    // (p) las 4 parejas que la regla nueva rechaza: fichas separadas, visibles, sin alias, aviso recíproco DUDOSO, sin restos de la fusión
    for (const [a, b] of PARES7) {
      ok(vis(a) && vis(b), `(p) ${a} y ${b} visibles (fichas separadas)`);
      ok(!ix.alias[a] && !ix.alias[b], `(p) ${a} y ${b} sin alias en el índice (sin redirección)`);
      for (const [x, y] of [[a, b], [b, a]]) {
        ok(/Posible duplicado, tramo o variante: DUDOSO/.test(txt(x, 'desc')) && txt(x, 'desc').includes(y), `(p) ${x}: aviso recíproco «posible duplicado, tramo o variante: DUDOSO» con ${y}`);
        ok(!/Ficha combinada/.test(txt(x, 'desc')) && !/Coordenada de otra fuente/.test(txt(x, 'acceso')) && !/^Duplicado/.test(txt(x, 'oculto')), `(p) ${x}: sin restos de la fusión`);
        const la = fila(x)[C.lat], lo = fila(x)[C.lon];
        ok(typeof la === 'number' && typeof lo === 'number', `(p) ${x}: pin propio (${la}, ${lo})`); }
      ok(fila(a)[C.lat] !== fila(b)[C.lat] || fila(a)[C.lon] !== fila(b)[C.lon], `(p) ${a} y ${b}: pin propio distinto`); }
    // (q) Bessó: ningún «Inicio del barranco» repetido en la ficha (código REAL de app.js)
    const cx = {}; vm.createContext(cx); cx.ir = (la, lo) => `https://g/?q=${la},${lo}`; cx.GPSI = '';
    for (const n of ['enl', 'gpsDeEnlace', 'gpsPuntos']) vm.runInContext(fuente(n), cx);
    { const e = cx.enl(txt('B-IB-1047', 'acceso')); const ini = e.filter(x => /Inicio del barranco/.test(x.t));
      ok(ini.length === 1, '(q) Bessó (v8): un solo enlace de inicio, el de su propia ficha (c6fabbcb): ' + ini.map(x => x.fu).join(' / '));
      const h = cx.gpsPuntos({t: 'b', id: 'B-IB-1047', ofc: null, acc: e}); ok(h.length > 0 && !/undefined/.test(h), '(q) Bessó: gpsPuntos genera los botones de GPS'); }
    // (u) v9: gpsPuntos IDÉNTICA a la de Compartida\gpsPuntos-azores-v4.js (piloto 1) y rótulo propio en el parking del afluente de Bessó
    { const refF = path.join(__dirname, 'referencia', 'gpsPuntos-azores-v4.js'), fnC = fs.readFileSync(refF, 'utf8').replace(/\s+$/, '');
      ok(crypto.createHash('sha256').update(fs.readFileSync(refF)).digest('hex') === '28a3db4d2bdef122f7592cce8a31663cddae1ce8ccde8f6e0aa7f36215ca6158', '(u) herramientas/referencia/gpsPuntos-azores-v4.js con el SHA-256 declarado de Azores v4');
      { const L1 = fnC.split(/\r?\n/), L2 = fuente('gpsPuntos').split(/\r?\n/), s1 = new Set(L1), s2 = new Set(L2);
        const quitadas = L1.filter(l => !s2.has(l)), nuevas = L2.filter(l => !s1.has(l));
        ok(quitadas.length === 1 && /const que = p\.t === 'f' \|\| p\.t === 'r'/.test(quitadas[0]), '(u) la junta solo QUITA de gpsPuntos de Azores v4 la línea «que» de ferratas: ' + quitadas.length + ' línea(s)');
        ok(nuevas.length > 0 && /if \(p\.t === 'f'\)/.test(nuevas[0]) && nuevas.some(l => /ferrataGps\(p\)/.test(l)) && nuevas.some(l => /const que = p\.t === 'r' \? gpsQue/.test(l)) && nuevas.every(l => /ferrata|ferrataGps|cieAviso|const (fe|aviso|da|txt)|return aviso|if \(p\.t === 'f'\)|const que = p\.t === 'r'|^\s*$/.test(l)), '(u) la junta solo AÑADE a gpsPuntos de Azores v4 el bloque de ferratas v4.24 (' + nuevas.length + ' líneas)'); }
      const e4 = (fu, t) => cx.enl('OpenCanyon' + (fu ? ' (' + fu + ')' : '') + '|' + (t || 'Inicio del barranco') + ' (42.1, -0.1)|https://www.google.com/maps?q=42.1,-0.1');
      const g4 = fu => cx.gpsPuntos({t: 'b', id: 'X', ofc: null, acc: e4(fu)});
      ok(/GPS al inicio del barranco/.test(g4('')) && !/sin /.test(g4('')), '(u) sin marca: rótulo normal');
      ok(/GPS orientativo · inicio sin comprobar/.test(g4('inicio sin comprobar: OpenCanyon lo situa a unos 80 m')) && !/otra ficha/.test(g4('inicio sin comprobar: OpenCanyon lo situa a unos 80 m')), '(u) «inicio sin comprobar» -> GPS orientativo, sin «otra ficha»');
      ok(/GPS alternativo al inicio/.test(g4('zona alternativa')) && !/de otra ficha/.test(g4('zona alternativa')), '(u) «zona alternativa» -> GPS alternativo, ya no «de otra ficha»');
      ok(/GPS al inicio de otra ficha/.test(g4('sin contrastar: mismo punto')) && /GPS al inicio del tramo inferior/.test(g4('tramo inferior')), '(u) «sin contrastar» y «tramo inferior» conservan su rótulo de otra ficha/tramo');
      // fichaParkings REAL con los datos reales de Bessó (B-IB-1047) y del afluente (B-IB-1048)
      const cp2 = {}; vm.createContext(cp2); Object.assign(cp2, {ir: (la, lo) => `https://g/?q=${la},${lo}`, GPSI: '', MIOS: {}, PK: {s: {t: 'Parking de arriba', ic: 'P↑', col: '#000', sub: 'inicio'}, i: {t: 'Parking de abajo', ic: 'P↓', col: '#000', sub: 'salida'}}, PK_PIE: {}, PKDED_COL: '#e', pkDedRe: /^\s*\[deducido[^\]]*\]/i, pkSARe: /^$/, esc: x => String(x),
        encA: (...a) => a.join('|'), pkSA: () => false, fichaOfc: () => '', apxLinea: () => '', gpsPuntos: () => '', marcaIF: () => '', nomPk: () => 'parking', pkNotaF: () => '', yaPropuesto: () => false, pkCoincide: () => false, pkDedTxt: () => ''});
      vm.runInContext(/const pkUno = [^\n]*/.exec(fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8'))[0], cp2);
      for (const n of ['origen', 'fichaParkings']) vm.runInContext(fuente(n), cp2);
      const fp = id => { const r = fila(id); return cp2.fichaParkings({t: 'b', id, comb: '', ps: {la: r[C.ps_lat], lo: r[C.ps_lon], fu: r[C.ps_fu]}, pi: null}); };
      const f1 = fp('B-IB-1047'), f2 = fp('B-IB-1048');
      ok(/GPS al parking del afluente · sin comprobar para este tramo<\/a>/.test(f1) && /q=38\.428382,-0\.715908/.test(f1), '(u) Bessó: el botón «GPS al parking» dice en su propio rótulo «del afluente · sin comprobar para este tramo» y conserva el destino 38.428382,-0.715908');
      ok(/GPS al parking<\/a>/.test(f2) && !/afluente · sin comprobar/.test(f2) && /q=38\.428382,-0\.715909/.test(f2), '(u) afluente B-IB-1048: botón «GPS al parking» normal (es su propio parking), mismo destino');
      const otros = d.rows.filter(r => r[C.t] === 'b' && !oc(r) && /afluente/i.test(String(r[C.ps_fu])) && /sin comprobar para este tramo/i.test(String(r[C.ps_fu]))).map(r => r[C.id]);
      ok(JSON.stringify(otros) === JSON.stringify(['B-IB-1047']), '(u) el rótulo nuevo solo afecta a B-IB-1047: ' + otros.join(',')); }
    // (r) identificación y ficha completa de las 8 con trozos y con datos.json entero (cada id abre su propia ficha)
    const C7 = PARES7.flat().map(x => [x, x, 'v7: ' + x + ' abre su propia ficha']);
    await prueba('v7 con trozos', modoTrozos(ix, path.join(RAIZ, 'trozos')), C7);
    await prueba('v7 datos.json entero', modoEntero(d), C7);
    // (s) la regla: las 4 parejas tienen fichas distintas o tramo distinto en el informe; las 6 fusiones conservadas, ninguna
    const inf7 = lee(path.join(RAIZ, 'propuestas', 'dedup-barrancos-v7-2026-12-18.json')); const r7 = inf7.resumen;
    ok(r7.a_fusionar === 6 && inf7.a_mismo_casi_seguro.every(g => !g.fichas_distintas_en.length), '(s) informe v7: 6 fusiones, ninguna con fichas distintas en alguna fuente');
    ok(r7.grupos === r7.a_fusionar + r7.b_dudosos + r7.c_distintos, '(s) informe v7: grupos = a + b + c = ' + r7.grupos);
    const sep = new Set([...inf7.b_dudosos, ...inf7.c_distintos_no_tocar].map(g => g.miembros.map(m => m.id).sort().join('+')));
    ok(PARES7.every(pr => sep.has(pr.slice().sort().join('+'))), '(s) las 4 parejas figuran como dudosos/distintos, no como fusiones'); }

  // ---------- v8 (2026-12-18, Director 11:45 tras Dot 11:17): Bessó y su afluente, cada ficha de OpenCanyon con su fila ----------
  { const row = id => d.rows.find(r => r[C.id] === id), of = id => Object.fromEntries(String(row(id)[C.ofc] || '').split(';').filter(Boolean).map(t => t.split('=')));
    const U1 = 'c6fabbcb-18ed-4f08-aa3f-7ac90b96966e', U2 = '568a7e9f-6745-4b42-9a89-931f22abfeca', ll = s => (s || '').split(',').map(Number);
    const o1 = of('B-IB-1047'), o2 = of('B-IB-1048');
    ok(o1.u === U1 && o2.u === U2, '(t) ficha de origen principal: Bessó B-IB-1047 = c6fabbcb «Bessó»; afluente B-IB-1048 = 568a7e9f «Bessos (Tributary) / Afluente»');
    ok(o1.i === '38.44690,-0.72050' && !o1.pu && !o1.pa && !o1.pb, '(t) Bessó: inicio oficial 38.4469,-0.7205 (el de SU ficha) y ningún parking oficial atribuido: ' + row('B-IB-1047')[C.ofc]);
    ok(o2.i === '38.44398,-0.71836' && o2.pu === '38.42838,-0.71591', '(t) afluente: inicio 38.44398,-0.71836 y parking de SU ficha: ' + row('B-IB-1048')[C.ofc]);
    ok(!String(row('B-IB-1047')[C.url]).includes(U2) && String(row('B-IB-1048')[C.url]).includes(U2) && !String(row('B-IB-1048')[C.url]).includes(U1), '(t) los enlaces de OpenCanyon van cada uno en su fila');
    ok(Math.abs(row('B-IB-1047')[C.lat] - 38.4469) < 1e-6 && Math.abs(row('B-IB-1047')[C.lon] + 0.7205) < 1e-6, '(t) el pin de Bessó ya no es el punto del afluente');
    ok(row('B-IB-1048')[C.lat] === 38.4394 && row('B-IB-1048')[C.lon] === -0.7197, '(t) el pin del afluente (Infobarrancos) se conserva: nada se quita');
    ok(/AFLUENTE/.test(String(row('B-IB-1047')[C.ps_fu])) && /SIN COMPROBAR/.test(String(row('B-IB-1047')[C.ps_fu])) && row('B-IB-1047')[C.ps_lat] != null, '(t) Bessó conserva el parking del afluente rotulado «sin comprobar» con su fuente');
    // botones GPS reales (código de app.js) con el acceso de cada fila: la coordenada de destino es la de SU ficha
    const cx = {}; vm.createContext(cx); cx.ir = (la, lo) => `https://g/?q=${la},${lo}`; cx.GPSI = '';
    for (const n of ['enl', 'gpsDeEnlace', 'gpsPuntos']) vm.runInContext(fuente(n), cx);
    const gps = id => cx.gpsPuntos({t: 'b', id, ofc: null, acc: cx.enl(String(row(id)[C.acceso] || ''))});
    const h1 = gps('B-IB-1047'), h2 = gps('B-IB-1048');
    ok(/q=38\.4469,-0\.7205/.test(h1) && !/38\.44398/.test(h1) && !/undefined/.test(h1), '(t) botón GPS de Bessó -> 38.4469,-0.7205 (no el punto del afluente)');
    ok(/q=38\.44397\d*,-0\.71836/.test(h2) && !/38\.4469/.test(h2) && !/undefined/.test(h2), '(t) botón GPS del afluente -> 38.44398,-0.71836 (no el de Bessó)');
    ok(!/de otra ficha/.test(h1) && !/de otra ficha/.test(h2), '(t) ninguno de los dos botones dice «de otra ficha» (cada uno lleva lo de su fuente)');
    // controles: Xallas/Olimpo, Chorreones, Cañada del Royo y Loma/Caleyu no cambian respecto a v7
    const v7 = id => JSON.parse(require('child_process').execFileSync('git', ['-C', RAIZ, 'show', 'a7288175e:datos.json'], {maxBuffer: 1 << 30}).toString()).rows.find(r => r[C.id] === id);
    const base7 = JSON.parse(require('child_process').execFileSync('git', ['-C', RAIZ, 'show', 'a7288175e:datos.json'], {maxBuffer: 1 << 30}).toString());
    const C7 = Object.fromEntries(base7.cols.map((c, i) => [c, i])), M7 = new Map(base7.rows.map(x => [x[C7.id], x])), mismo7 = (q, r) => base7.cols.every(c => JSON.stringify(q[C7[c]]) === JSON.stringify(r[C[c]]));   // POR ID y por columna de v7
    const cambiaron = d.rows.filter(r => r[C.t] === 'b' && M7.has(r[C.id]) && !mismo7(M7.get(r[C.id]), r)).map(r => r[C.id]).sort();
    ok(JSON.stringify(cambiaron) === JSON.stringify(['B-IB-1047', 'B-IB-1048']), '(t) respecto a v7 solo cambian 2 filas: ' + cambiaron.join(','));
    ok(['B-IB-0340', 'B-IB-1130', 'B-IB-0878', 'B-OC-0030', 'B-IB-1491', 'B-OC-0108', 'B-IB-1030', 'B-IB-1635', 'B-IB-0146'].every(id => mismo7(M7.get(id), row(id))), '(t) controles Xallas/Olimpo, Loma, Caleyu, Chorreones y Cañada del Royo idénticos a v7'); }

  console.log(`\nRESULTADO: ${oks} OK, ${fallos} FALLOS`);
  process.exit(fallos ? 1 : 0);
})();
