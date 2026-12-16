#!/usr/bin/env node
/* Pruebas (Node, sin desplegar) de la deduplicación de barrancos del 2026-12-16.
 * El duplicado B-IB-0859 se marca «oculto» y se combina en B-IB-0860 (NO se borra la fila:
 * convención de Rafael, B-IB-1640 2026-12-13). Verifica, con los datos REALES del repo, que:
 *  1) datos.json y geo/T.json siguen alineados por posición (misma longitud; nada se reindexa).
 *  2) Respecto al estado anterior, NINGÚN barranco se pierde de datos.json, y el único barranco
 *     que pasa a «oculto» (desaparece del mapa) es B-IB-0859; ningún otro distinto se oculta.
 *  3) El superviviente B-IB-0860 (visible) conserva todas las fuentes/licencias, el enlace ropewiki,
 *     el nombre alternativo «Gorgas de San Julián» y la descripción del Observatorio; B-IB-0859 queda
 *     oculto con nota de duplicado que apunta a B-IB-0860.
 *  4) El paquete servido (trozos/) está regenerado desde el datos.json actual (fuente_sha1 coincide),
 *     el trozo base parsea, B-IB-0859 NO aparece servido y el resto de barrancos visibles sí.
 * Uso: node herramientas/prueba_dedup_barrancos.js [ruta_datos_anterior.json]
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const RAIZ = path.resolve(__dirname, '..');
let fallos = 0, oks = 0;
const ok = (c, m) => { if (c) { oks++; } else { fallos++; console.log('  ✗ FALLO:', m); } };

const datosRaw = fs.readFileSync(path.join(RAIZ, 'datos.json'));
const d = JSON.parse(datosRaw);
const T = JSON.parse(fs.readFileSync(path.join(RAIZ, 'geo', 'T.json')));
const C = Object.fromEntries(d.cols.map((c, i) => [c, i]));
const barr = d.rows.filter(r => r[C.t] === 'b');
const idsAhora = new Set(d.rows.map(r => r[C.id]));
const barrIds = new Set(barr.map(r => r[C.id]));

console.log('datos.json: %d filas, %d barrancos; geo/T.json: %d', d.rows.length, barr.length, T.i.length);

// 1) alineación
ok(d.rows.length === T.i.length, `desalineación datos(${d.rows.length}) vs T(${T.i.length})`);

const ocultoDe = r => { const v = r[C.oculto]; return v !== null && v !== undefined && String(v).trim() !== ''; };
const barrOcultoAhora = new Set(barr.filter(ocultoDe).map(r => r[C.id]));

// 2) comparación con estado anterior
const antes = process.argv[2];
if (antes && fs.existsSync(antes)) {
  const b = JSON.parse(fs.readFileSync(antes));
  const Cb = Object.fromEntries(b.cols.map((c, i) => [c, i]));
  const barrAntes = new Set(b.rows.filter(r => r[Cb.t] === 'b').map(r => r[Cb.id]));
  const ocultoAntes = new Set(b.rows.filter(r => r[Cb.t] === 'b' && r[Cb.oculto] != null && String(r[Cb.oculto]).trim() !== '').map(r => r[Cb.id]));
  const perdidos = [...barrAntes].filter(x => !barrIds.has(x));
  const nuevos = [...barrIds].filter(x => !barrAntes.has(x));
  const nuevosOcultos = [...barrOcultoAhora].filter(x => !ocultoAntes.has(x));
  console.log('barrancos antes:%d después:%d | perdidos:%j nuevos:%j | nuevos ocultos:%j', barrAntes.size, barrIds.size, perdidos, nuevos, nuevosOcultos);
  ok(perdidos.length === 0, 'ningún barranco debe desaparecer de datos.json (se oculta, no se borra): ' + JSON.stringify(perdidos));
  ok(nuevos.length === 0, 'no debe aparecer ningún barranco nuevo: ' + JSON.stringify(nuevos));
  ok(barrIds.size === barrAntes.size, 'el total de barrancos en datos.json no debe cambiar');
  ok(nuevosOcultos.length === 1 && nuevosOcultos[0] === 'B-IB-0859', 'solo B-IB-0859 debe pasar a oculto; pasaron: ' + JSON.stringify(nuevosOcultos));
} else {
  console.log('(sin snapshot anterior; me salto la comparación 2)');
}

// 3) superviviente y duplicado oculto
const sj = d.rows.find(r => r[C.id] === 'B-IB-0860');
const dup = d.rows.find(r => r[C.id] === 'B-IB-0859');
ok(!!sj, 'B-IB-0860 (superviviente) debe existir');
ok(!!dup, 'B-IB-0859 (duplicado) debe seguir en datos.json');
ok(!!dup && ocultoDe(dup), 'B-IB-0859 debe quedar marcado oculto');
ok(!!dup && /[Dd]uplicado/.test(String(dup[C.oculto])) && String(dup[C.oculto]).includes('B-IB-0860'), 'la nota oculto de B-IB-0859 debe indicar duplicado y apuntar a B-IB-0860');
ok(!!sj && !ocultoDe(sj), 'B-IB-0860 (superviviente) NO debe estar oculto');
if (sj) {
  const f = String(sj[C.fuente] || ''), u = String(sj[C.url] || ''), ds = String(sj[C.desc] || '');
  for (const src of ['Infobarrancos', 'Descente-Canyon', 'OpenCanyon', 'Observatorio de la Montaña de Aragón'])
    ok(f.includes(src), 'fuente debe conservar «' + src + '»');
  ok(u.includes('ropewiki'), 'url debe conservar el enlace ropewiki de B-IB-0859');
  ok(ds.includes('Gorgas de San'), 'desc debe conservar el nombre alternativo «Gorgas de San Julián»');
  ok(/530|Venia/.test(ds), 'desc debe conservar la descripción del Observatorio (530 m / río Venia)');
}

// 4) paquete servido
const ix = JSON.parse(fs.readFileSync(path.join(RAIZ, 'trozos', 'indice.json')));
// fuente_sha1 = sha1( datos.json + cada datos-extra/*.json, en orden, como en partir_datos.py )
const sha = crypto.createHash('sha1'); sha.update(datosRaw);
const exDir = path.join(RAIZ, 'datos-extra');
const exFiles = fs.readdirSync(exDir).filter(f => f.endsWith('.json') && f !== 'indice.json').sort();
for (const f of exFiles) sha.update(fs.readFileSync(path.join(exDir, f)));
const sha1 = sha.digest('hex');
ok(ix.fuente_sha1 === sha1, `trozos/indice.json fuente_sha1 (${ix.fuente_sha1}) debe coincidir con sha1(datos.json+extras)=${sha1}`);

// base es UN fichero en formato por columnas {n, gi:[deltas], c:{col:[valores]}}
const basePath = path.join(RAIZ, 'trozos', ix.base);
ok(fs.existsSync(basePath), 'trozo base no existe: ' + ix.base);
const base = JSON.parse(fs.readFileSync(basePath));
const idsServidos = new Set((base.c && base.c.id) ? base.c.id.filter(x => typeof x === 'string') : []);
console.log('trozo base %s: %d filas servidas, %d barrancos servidos', ix.base, base.n, [...idsServidos].filter(x => x.startsWith('B-')).length);
ok(base.n > 0 && idsServidos.size > 0, 'el trozo base debe tener filas con id');
ok(!idsServidos.has('B-IB-0859'), 'B-IB-0859 (oculto) no debe aparecer en el paquete servido');
ok(idsServidos.has('B-IB-0860'), 'B-IB-0860 debe aparecer en el paquete servido');
// todo barranco NO oculto de datos.json debe estar servido
const faltan = [...barrIds].filter(x => !barrOcultoAhora.has(x) && !idsServidos.has(x));
ok(faltan.length === 0, 'todo barranco visible debe estar servido; faltan: ' + faltan.slice(0, 5).join(',') + (faltan.length > 5 ? '…(' + faltan.length + ')' : ''));

console.log(`\nRESULTADO: ${oks} OK, ${fallos} FALLOS`);
process.exit(fallos ? 1 : 0);
