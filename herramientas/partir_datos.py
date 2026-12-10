#!/usr/bin/env python3
"""Parte datos.json en trozos para que la web arranque rápido en el móvil (CanterMaps, rama partir-datos, 2026-12-10).

datos.json SIGUE SIENDO LA ÚNICA FUENTE: los agentes lo editan como siempre y este script (o el workflow
.github/workflows/trozos.yml en cada push a main) regenera la carpeta trozos/. No se edita nada a mano en trozos/.

  trozos/indice.json       pequeño, sin hash: versión, licencias, nombre de la base y de cada trozo de detalle.
  trozos/base-<hash>.json  lo necesario para PINTAR, FILTRAR y BUSCAR (sin las filas ocultas), por columnas:
                           {"n", "gi": saltos de posición, "c": {columna: [valores]}}. Se baja al arrancar.
  trozos/dNN-<hash>.json   el detalle de las fichas (descripción, enlaces, fuentes, topografías…) por tramos de
                           posición (gi): se baja en segundo plano, o antes si se abre la ficha de un punto de ese tramo.

Cada fila lleva en la 1.ª columna su posición gi en datos.json: geo/T.json (municipio de cada fila POR POSICIÓN)
sigue valiendo tal cual. Los nombres llevan hash del contenido: si un tramo no cambia, el móvil no lo vuelve a bajar.
Columnas nuevas de datos.json que este script no conozca van al detalle (y se avisa), así nada se pierde.

Uso: python3 herramientas/partir_datos.py [--comprobar]   (--comprobar: no escribe; falla si trozos/ no está al día)
"""
import hashlib, json, os, re, sys, glob

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS, SALIDA, APP = os.path.join(RAIZ, 'datos.json'), os.path.join(RAIZ, 'trozos'), os.path.join(RAIZ, 'app.js')
FILAS_TROZO = 2000
# Lo que la web necesita al arrancar (marcadores, iconos, filtros, buscador, contadores). desc solo en pernocta: calidad() la usa para el color.
BASE = ['id', 't', 'nombre', 'zona', 'lat', 'lon', 'plat', 'plon', 'lv', 'V', 'A', 'C', 'K', 'ta', 'td', 'tr', 'comb', 'pt', 'pg',
        'prov', 'ccaa', 'ps_lat', 'ps_lon', 'pi_lat', 'pi_lon', 'rm', 'nd', 'restr', 'pnota']
DETALLE = ['desc', 'url', 'caudal', 'fuente', 'pfu', 'ps_fu', 'pi_fu', 'topo', 'acceso', 'epoca']
NO_WEB = ['oculto', 'color', 'fija', 'posm']   # la web no los usa (oculto: esas filas ni se publican en los trozos)
PERNOCTA = ('p', 'pernocta')


def si_re():
    """La MISMA expresión que app.js (const SI_RE = /…/i) para «sin información»: se lee de app.js para no desincronizarse."""
    m = re.search(r'const SI_RE = /(.+?)/([a-z]*);', open(APP, encoding='utf-8').read())
    if not m: sys.exit('No encuentro «const SI_RE = /…/» en app.js')
    return re.compile(m.group(1), re.I if 'i' in m.group(2) else 0)


def js(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def h(texto):
    return hashlib.sha1(texto.encode('utf-8')).hexdigest()[:10]


def genera():
    crudo = open(DATOS, 'rb').read()
    d = json.loads(crudo)
    cols, rows = d['cols'], d['rows']
    I = {k: i for i, k in enumerate(cols)}
    for k in ('id', 't', 'lat', 'lon'):
        if k not in I: sys.exit(f'datos.json sin la columna {k}')
    nuevas = [k for k in cols if k not in BASE + DETALLE + NO_WEB]
    if nuevas: print('⚠ columnas nuevas en datos.json (van al detalle; si la web las necesita al arrancar, añádelas a BASE):', nuevas)
    base_c = [k for k in BASE if k in I]
    det_c = [k for k in DETALLE if k in I] + nuevas
    SI = si_re()
    g = lambda r, k: r[I[k]] if k in I else None
    base_rows, det_rows = [], {}
    for gi, r in enumerate(rows):
        if k_oc := g(r, 'oculto'):
            continue
        t = g(r, 't')
        fila = [gi] + [r[I[k]] for k in base_c]
        topo = str(g(r, 'topo') or '')
        # sinInfo() de app.js: cueva sin topo y sin desarrollo/profundidad… en descripción, acceso, restricciones ni nombre
        tt = {'cueva': 'c'}.get(t, t)
        si = 1 if tt == 'c' and not topo.strip() and not SI.search(' '.join(str(g(r, k) or '') for k in ('desc', 'acceso', 'restr', 'nombre'))) else 0
        nt = sum(1 for x in topo.split(' ‖ ') if len(x.split('|')) >= 3 and re.match(r'https?:', x.split('|')[2]))   # = enl(topo).length
        fila += [r[I['desc']] if t in PERNOCTA and 'desc' in I else None, si, nt]
        base_rows.append(fila)
        dr = [gi] + [r[I[k]] for k in det_c]
        while len(dr) > 1 and dr[-1] in (None, ''): dr.pop()
        if len(dr) > 1: det_rows.setdefault(gi // FILAS_TROZO, []).append(dr)
    T = os.path.join(RAIZ, 'geo', 'T.json')
    nT = len(json.load(open(T, encoding='utf-8'))['i']) if os.path.exists(T) else None
    if nT is not None and nT != len(rows):
        print(f'⚠ geo/T.json tiene {nT} filas y datos.json {len(rows)}: el municipio de las filas que falten no saldrá hasta regenerarlo')
    archivos = {}
    # Base POR COLUMNAS (comprime ~20 % mejor que por filas) y gi como saltos desde la fila anterior (casi todo 1).
    bcols = base_c + ['desc', '_si', '_nt']
    gis = [f[0] for f in base_rows]
    base_txt = js({'n': len(base_rows), 'gi': [b - a for a, b in zip([-1] + gis, gis)],
                   'c': {k: [f[i + 1] for f in base_rows] for i, k in enumerate(bcols)}})
    nb = f'base-{h(base_txt)}.json'; archivos[nb] = base_txt
    detalle = []
    for k in sorted(det_rows):
        txt = js({'cols': ['gi'] + det_c, 'rows': det_rows[k]})
        n = f'd{k:02d}-{h(txt)}.json'; archivos[n] = txt
        detalle.append({'f': n, 'desde': k * FILAS_TROZO, 'hasta': (k + 1) * FILAS_TROZO})
    indice = {'v': 1, 'n': len(rows), 'visibles': len(base_rows), 'fuente_sha1': hashlib.sha1(crudo).hexdigest(),
              'version': d.get('version', ''), 'generado': d.get('generado', ''), 'licencias': d.get('licencias', ''),
              'filas_trozo': FILAS_TROZO, 'base': nb, 'detalle': detalle}
    archivos['indice.json'] = json.dumps(indice, ensure_ascii=False, separators=(',', ':'))
    return archivos


def main():
    archivos = genera()
    comprobar = '--comprobar' in sys.argv
    ya = {os.path.basename(p) for p in glob.glob(os.path.join(SALIDA, '*.json'))}
    cambia = [n for n, t in archivos.items() if n not in ya or open(os.path.join(SALIDA, n), encoding='utf-8').read() != t]
    sobra = sorted(ya - set(archivos))
    if comprobar:
        if cambia or sobra: sys.exit(f'trozos/ NO está al día con datos.json: {len(cambia)} por escribir, {len(sobra)} por borrar')
        print('trozos/ al día'); return
    os.makedirs(SALIDA, exist_ok=True)
    for n in cambia:
        with open(os.path.join(SALIDA, n), 'w', encoding='utf-8') as f: f.write(archivos[n])
    for n in sobra: os.remove(os.path.join(SALIDA, n))
    tam = sum(len(t.encode()) for n, t in archivos.items())
    print(f'trozos/: {len(archivos)} archivos ({tam / 1e6:.1f} MB sin comprimir); {len(cambia)} escritos, {len(sobra)} borrados')


if __name__ == '__main__':
    main()
