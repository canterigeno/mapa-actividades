# J5 (2026-12-19): construye paises.js (polígonos de los países visibles + rejilla) a partir de Natural Earth 10m (dominio público).
import json, sys, math
from shapely.geometry import shape, box, mapping
from shapely.ops import unary_union
from shapely.prepared import prep
VIS = {'ESP': 'ES', 'PRT': 'PT', 'FRA': 'FR'}
g = json.load(open('ne/paises10.geojson', encoding='utf-8'))
partes = []
for f in g['features']:
    a = f['properties']['ADM0_A3']
    if a not in VIS: continue
    s = shape(f['geometry'])
    for q in (s.geoms if s.geom_type == 'MultiPolygon' else [s]):
        c = q.representative_point()
        if a == 'FRA' and not (c.y > 40 and c.x > -6 and c.x < 10): continue   # sin ultramar (Guayana, Antillas, Reunión, Mayotte): solo Francia europea + Córcega
        partes.append((a, q))
V0 = unary_union([q for a, q in partes])
otros = []
for f in g['features']:
    a = f['properties']['ADM0_A3']
    sh = shape(f['geometry'])
    if a in VIS:
        # partes descartadas (ultramar) no importan; las europeas ya están en V0
        continue
    if sh.bounds[2] < -33 or sh.bounds[0] > 12 or sh.bounds[3] < 26 or sh.bounds[1] > 52: continue
    otros.append(sh)
O = unary_union(otros)
BUF = 0.03   # ≈3 km: costa y mar cercano cuentan como del país; el límite con otro país lo marca Natural Earth
V = V0.buffer(BUF).difference(O.buffer(0))
V = unary_union([V0, V])
TOL = float(sys.argv[1]) if len(sys.argv) > 1 else 0.002
Vs = V.simplify(TOL, preserve_topology=True)
polys = list(Vs.geoms) if Vs.geom_type == 'MultiPolygon' else [Vs]
print('partes', len(polys), 'vertices', sum(len(p.exterior.coords) + sum(len(i.coords) for i in p.interiors) for p in polys))
PA = prep(Vs)
LA0, LA1, LO0, LO1, ST = 27.0, 51.4, -32.0, 10.0, 0.05
ny, nx = int(round((LA1 - LA0) / ST)), int(round((LO1 - LO0) / ST))
rows = []
bb = Vs.bounds
for j in range(ny):
    la = LA0 + j * ST; fila = []
    for i in range(nx):
        lo = LO0 + i * ST
        b = box(lo, la, lo + ST, la + ST)
        if not PA.intersects(b): fila.append('0')
        elif PA.contains(b): fila.append('1')
        else: fila.append('2')
    rows.append(''.join(fila))
def rle(s):
    out = []; i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]: j += 1
        out.append('abc'[int(s[i])] + str(j - i)); i = j
    return ''.join(out)
grid = [rle(r) for r in rows]
def anillo(r): return [round(v, 3) for xy in r.coords for v in (xy[1], xy[0])]   # lat,lon
pp = []
for p in polys:
    mnx, mny, mxx, mxy = p.bounds
    pp.append({'b': [round(mny, 3), round(mnx, 3), round(mxy, 3), round(mxx, 3)], 'e': anillo(p.exterior), 'h': [anillo(i) for i in p.interiors]})
D = {'v': 1, 'paises': ['ES', 'PT', 'FR'], 'fuente': 'Natural Earth 10m admin-0 (dominio público); ES con Canarias/Baleares/Ceuta/Melilla, PT con Azores/Madeira, FR europea con Córcega (sin ultramar); Andorra, Gibraltar y Mónaco fuera', 'tol': TOL,
     'rej': [LA0, LO0, ST, ny, nx], 'g': grid, 'p': pp}
import os
if os.path.exists('excep.json'):
    ex = json.load(open('excep.json', encoding='utf-8')); D['mo'] = ex['mostrar']; D['oc'] = ex['ocultar']   # dudosos de frontera: forzar mostrar / ocultar por coordenada (lat,lon a 4 decimales) según el índice geo/
js = '// J5 (2026-12-19): países visibles (ES, PT, FR). Generado por herramientas/paises_visibles.py; NO editar a mano.\nwindow.PAISV = ' + json.dumps(D, separators=(',', ':')) + ';\n'
open('paises.js', 'w', encoding='utf-8').write(js)
print('bytes', len(js), 'celdas borde', sum(r.count('2') for r in rows))
