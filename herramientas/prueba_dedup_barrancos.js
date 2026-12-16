#!/usr/bin/env node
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
const antes = process.argv[2];
if (antes && fs.existsSync(antes)) {
  const b = lee(antes), Cb = Object.fromEntries(b.cols.map((c, i) => [c, i]));
  ok(JSON.stringify(b.cols) === JSON.stringify(d.cols), 'mismas columnas que main');
  ok(b.rows.length === d.rows.length, `mismo nº de filas que main (${b.rows.length} → ${d.rows.length})`);
  const bA = new Set(b.rows.filter(r => r[Cb.t] === 'b').map(r => r[Cb.id])), bD = new Set(d.rows.filter(r => r[C.t] === 'b').map(r => r[C.id]));
  const perd = [...bA].filter(x => !bD.has(x)), nuev = [...bD].filter(x => !bA.has(x));
  ok(perd.length === 0 && nuev.length === 0, 'ningún barranco perdido ni nuevo: ' + JSON.stringify({perd, nuev}));
  const ocA = new Set(b.rows.filter(r => r[Cb.t] === 'b' && oc(r, Cb)).map(r => r[Cb.id])), ocD = new Set(d.rows.filter(r => r[C.t] === 'b' && oc(r)).map(r => r[C.id]));
  // v3 (2026-12-16 23:09, criterios de Rafael): frente a la BASE (v2) solo cambian los grupos (a) del informe v3
  const inf = lee(path.join(RAIZ, 'propuestas', 'dedup-barrancos-v3-2026-12-16.json'));
  const miembros = new Set([].concat(...inf.a_mismo_casi_seguro.map(g => g.miembros.map(m => m.id))));
  const nuevosOc = [...ocD].filter(x => !ocA.has(x)), quitadosOc = [...ocA].filter(x => !ocD.has(x));
  ok(quitadosOc.length === 0, 'ningún barranco oculto en la base ha dejado de estarlo: ' + quitadosOc.slice(0, 5));
  ok(nuevosOc.length === inf.a_mismo_casi_seguro.length && nuevosOc.every(x => miembros.has(x)), `ocultos nuevos (${nuevosOc.length}) = grupos (a) (${inf.a_mismo_casi_seguro.length}) y todos son miembros de un grupo (a)`);
  const cambian = d.rows.filter((r, k) => JSON.stringify(r) !== JSON.stringify(b.rows[k])).map(r => r[C.id]);
  ok(cambian.every(x => miembros.has(x)) && cambian.length >= nuevosOc.length, `solo cambian miembros de grupos (a): ${cambian.length} filas`);
  ok(!cambian.includes('B-IB-0859') && !cambian.includes('B-IB-0860'), 'San Julián (B-IB-0859/0860) NO se vuelve a fusionar');
  for (const id of nuevosOc) { const r = fila(id), rb = b.rows.find(x => x[Cb.id] === id);
    ok(r[C.restr] === rb[Cb.restr] && r[C.lat] === rb[Cb.lat], id + ': fila conservada (restricciones/coords)'); }
} else { fallos++; console.log('  ✗ FALLO: falta datos de main para comparar (argumento 1)'); }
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
  const v1 = process.argv[3];
  if (v1 && fs.existsSync(v1)) {
    const dv1 = lee(v1);
    const tmp = fs.mkdtempSync('/tmp/trozos-v1-');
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
  console.log(`\nRESULTADO: ${oks} OK, ${fallos} FALLOS`);
  process.exit(fallos ? 1 : 0);
})();
