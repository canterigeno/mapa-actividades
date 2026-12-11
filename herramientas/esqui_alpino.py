#!/usr/bin/env python3
"""v3.70 (Rafael 2026-12-11 18:04, tarea en la nube «esquí alpino»): tipo nuevo ESQUÍ ALPINO (t = 'u') en datos.json.

Fuente: propuestas/esqui-alpino-fuente.json = estaciones de OpenSkiMap (https://openskimap.org, datos de OpenStreetMap, ODbL)
de España, Andorra y el Pirineo francés (FR-64, 65, 31, 09, 11, 66), con pistas de descenso (piste:type=downhill), estado
«operating» o sin estado y fuente OpenStreetMap; municipio por Nominatim (OSM). Overpass no respondía desde la nube el
2026-12-11 (overpass-api.de cortaba la conexión; kumi y private.coffee sin base de datos; mail.ru 504).
Un punto por estación: San Isidro (3 sectores en OSM) se junta en uno; «Canaro» se deja fuera (mismo skimap.org 1808 y
misma web que GrandValira: sector de GrandValira). Nada inventado: lo que no está, vacío.
Es idempotente: quita las filas U-OSM-* (y su lugar en geo/T.json) antes de añadir.
Uso: python3 herramientas/esqui_alpino.py [--comprobar]
"""
import json, math, os, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(R, *a)
sys.path.insert(0, P('herramientas')); import tabla as TB
FECHA = '2026-12-11'
comprobar = '--comprobar' in sys.argv

F = json.load(open(P('propuestas/esqui-alpino-fuente.json'), encoding='utf-8'))
D = json.load(open(P('datos.json'), encoding='utf-8')); C = D['cols']; I = {k: i for i, k in enumerate(C)}
GT = json.load(open(P('geo/T.json'), encoding='utf-8'))
assert len(GT['i']) == len(D['rows'])
keep = [k for k, r in enumerate(D['rows']) if not str(r[I['id']]).startswith('U-OSM-')]
rows = [D['rows'][k] for k in keep]; gi = [GT['i'][k] for k in keep]
print('filas', len(D['rows']), '→ sin esquí alpino', len(rows))
G = TB.Geo()

PROV = {'ES-GI': ('Girona', 'Cataluña'), 'ES-B': ('Barcelona', 'Cataluña'), 'ES-L': ('Lleida', 'Cataluña'),
        'ES-HU': ('Huesca', 'Aragón'), 'ES-TE': ('Teruel', 'Aragón'), 'ES-SG': ('Segovia', 'Castilla y León'),
        'ES-SO': ('Soria', 'Castilla y León'), 'ES-SA': ('Salamanca', 'Castilla y León'), 'ES-LE': ('León', 'Castilla y León'),
        'ES-S': ('Cantabria', 'Cantabria'), 'ES-O': ('Asturias', 'Asturias'), 'ES-GR': ('Granada', 'Andalucía'),
        'ES-M': ('Madrid', 'Madrid'), 'ES-LO': ('La Rioja', 'La Rioja'), 'ES-OR': ('Ourense', 'Galicia'),
        'FR-64': ('Pyrénées-Atlantiques', 'Francia'), 'FR-65': ('Hautes-Pyrénées', 'Francia'), 'FR-66': ('Pyrénées-Orientales', 'Francia'),
        'FR-09': ('Ariège', 'Francia'), 'FR-31': ('Haute-Garonne', 'Francia'), 'FR-11': ('Aude', 'Francia')}
AD = {'AD-02': 'Canillo', 'AD-03': 'Encamp', 'AD-04': 'La Massana', 'AD-05': 'Ordino', 'AD-06': 'Sant Julià de Lòria',
      'AD-07': 'Andorra la Vella', 'AD-08': 'Escaldes-Engordany'}
ISO3 = {'ES': 'ESP', 'FR': 'FRA', 'AD': 'AND'}
# Webs que OpenSkiMap da pero NO son de la estación (comprobado a mano 2026-12-11): fuera, el campo queda vacío.
WEB_MAL = {'La Molina': 'masella.com', 'El Morredero': 'nevasport.com'}
DIF = [('novice', 'verdes'), ('easy', 'azules'), ('intermediate', 'rojas'), ('advanced', 'negras'), ('expert', 'negras'),
       ('freeride', 'freeride / itinerario')]
SECTORES = 'Estación Invernal y de Montaña San Isidro'
FUERA = {'Canaro'}

def fold(t):
    import unicodedata
    return ''.join(c for c in unicodedata.normalize('NFD', str(t).lower()) if unicodedata.category(c) != 'Mn')
def m(x): return f'{round(x):,}'.replace(',', '.')
def km(x): return (f'{x:.1f}' if x < 10 else f'{x:.0f}').replace('.', ',')

def stats(est):
    """Suma de pistas de descenso por color, remontes y cotas de una o varias áreas (sectores)."""
    col, n, L, lifts, lo, hi = {}, 0, 0.0, 0, None, None
    for e in est:
        s = e['p'].get('statistics') or {}
        dh = (((s.get('runs') or {}).get('byActivity') or {}).get('downhill') or {}).get('byDifficulty') or {}
        for k, v in dh.items():
            c = dict(DIF).get(k, 'sin dificultad en OSM')
            a = col.setdefault(c, [0, 0.0]); a[0] += v.get('count') or 0; a[1] += v.get('lengthInKm') or 0
            n += v.get('count') or 0; L += v.get('lengthInKm') or 0
            if v.get('minElevation') is not None: lo = v['minElevation'] if lo is None else min(lo, v['minElevation'])
            if v.get('maxElevation') is not None: hi = v['maxElevation'] if hi is None else max(hi, v['maxElevation'])
        for v in ((s.get('lifts') or {}).get('byType') or {}).values(): lifts += v.get('count') or 0
    return col, n, L, lifts, lo, hi

# agrupar sectores
grupos, vistos = [], {}
for e in F['estaciones']:
    nm = e['p']['name'].strip()
    if nm in FUERA: continue
    clave = SECTORES if nm.startswith(SECTORES) else nm
    if clave in vistos: grupos[vistos[clave]][1].append(e)
    else: vistos[clave] = len(grupos); grupos.append((clave, [e]))

# esquí nórdico ya en el mapa (para citarlo en la ficha, sin duplicar puntos)
NORD = [r for r in rows if r[I['t']] == 'n']
def dist(a, b, c, d):
    x = math.radians(d - b) * math.cos(math.radians((a + c) / 2)); y = math.radians(c - a); return 6371 * math.hypot(x, y)

nuevas, nuevos_g, informe = [], [], []
k = 0
for nombre, est in sorted(grupos, key=lambda g: g[0].lower()):
    col, n, L, lifts, lo, hi = stats(est)
    if n == 0: informe.append(f'FUERA (sin pistas de descenso en OSM): {nombre}'); continue
    k += 1
    princ = max(est, key=lambda e: len(e['p'].get('websites') or []))   # el sector con web (San Isidro: Cebolledo)
    lon, lat = princ['g']['coordinates']
    la, lo_ = round(lat, 5), round(lon, 5)
    pl = [x for e in est for x in e['p'].get('places') or []]
    cc = [x['iso3166_1Alpha2'] for x in pl]
    nomi = princ.get('nominatim') or {}; ad = nomi.get('address') or {}
    pais = (ad.get('country_code') or (cc[0] if cc else '')).upper()
    r2 = ad.get('ISO3166-2-lvl6') or next((x.get('iso3166_2') for x in pl if x.get('iso3166_2') and x['iso3166_1Alpha2'] == pais), None)
    mun = nomi.get('name') if nomi.get('addresstype') not in (None, 'country', 'state', 'province', 'county') else None
    if pais == 'AD':
        parr = AD.get(next((x.get('iso3166_2') for x in pl if x.get('iso3166_2') in AD), None)) if not mun else mun
        prov, ccaa = 'Andorra', 'Andorra'; geo = ['AND', parr, parr] if parr else None
        zona = f'{parr} (Andorra)' if parr else 'Andorra'
    else:
        prov, ccaa = PROV.get(r2, ('', ''))
        geo = [ISO3.get(pais, ''), prov, mun] if mun else ([ISO3.get(pais, ''), prov] if prov else None)
        zona = f'{mun} ({prov})' if mun and prov else (prov or '')
    g = G.indice(geo) if geo else None
    if (g is None or g < 0) and geo and len(geo) > 2:   # «la Vall de Boí» / «Aísa»: mismo nombre sin mayúsculas ni acentos, en la misma región
        ri = G.reg_k.get(tuple(geo[:2]))
        cand = [i for i, mu in enumerate(G.L['municipios']) if mu[0] == ri and fold(mu[1]) == fold(geo[2])] if ri is not None else []
        g = cand[0] if len(cand) == 1 else G.indice(geo[:2])
    # web
    webs = [w for e in est for w in (e['p'].get('websites') or [])]
    webs = [w for w in webs if not any(nombre.startswith(a) and b in w for a, b in WEB_MAL.items())]
    web = webs[0] if webs else ''
    osm = [s['id'] for e in est for s in e['p'].get('sources') or [] if s['type'] == 'openstreetmap']
    url = ' ; '.join(['https://www.openstreetmap.org/' + i for i in osm] + ([web] if web else []))
    # texto
    orden = ['verdes', 'azules', 'rojas', 'negras', 'freeride / itinerario', 'sin dificultad en OSM']
    partes = [f'{c} {col[c][0]} ({km(col[c][1])} km)' for c in orden if c in col and col[c][0]]
    Ct = f'{n} pistas de descenso ({km(L)} km): ' + ', '.join(partes)
    if lifts: Ct += f' · {lifts} remontes'
    if lo is not None and hi is not None: Ct += f' · cotas de las pistas {m(lo)}–{m(hi)} m'
    cerca = sorted((dist(la, lo_, r[I['lat']], r[I['lon']]), r[I['nombre']]) for r in NORD)
    cerca = [x for x in cerca if x[0] <= 3]
    desc = ('Estación de esquí alpino. Pistas y remontes de OpenStreetMap (piste:type=downhill; colores según piste:difficulty: '
            'novice = verde, easy = azul, intermediate = roja, advanced/expert = negra), contados por OpenSkiMap '
            f'(descarga {FECHA}); las cotas las calcula OpenSkiMap con un modelo de elevación. Puede faltar alguna pista si no está en OpenStreetMap. '
            + (f'Sectores juntados en un punto: {", ".join(e["p"]["name"] for e in est)}. ' if len(est) > 1 else '')
            + (f'Esquí nórdico cerca, en el mapa como estación de nórdico: {"; ".join(x[1] for x in cerca[:2])}. ' if cerca else '')
            + 'Comprueba apertura, nieve y precios en la web de la estación antes de ir.')
    fila = [None] * len(C)
    for c, v in {'id': f'U-OSM-{k:04d}', 't': 'u', 'nombre': nombre, 'zona': zona, 'lat': la, 'lon': lo_,
                 'V': round(L, 1), 'A': round(hi) if hi is not None else None, 'C': Ct, 'epoca': 'invierno, según nieve',
                 'desc': desc, 'url': url,
                 'fuente': f'© colaboradores de OpenStreetMap (ODbL), vía OpenSkiMap ({FECHA}); municipio: Nominatim (OSM)',
                 'color': 'alpino', 'prov': prov, 'ccaa': ccaa}.items():
        fila[I[c]] = v
    nuevas.append(fila); nuevos_g.append(g)
    informe.append(f'{fila[0]} {nombre} · {zona} · {Ct} · web {web or "—"} · geo {geo} → {g}')

print('\n'.join(informe)); print('estaciones:', len(nuevas), '· sin municipio en geo:', sum(1 for g in nuevos_g if g is None))
if comprobar: sys.exit(0)
D['rows'] = rows + nuevas; GT['i'] = gi + nuevos_g
ant = D['version']
D['version'] = (f'tabla v166 ({FECHA} 18:50, tarea en la nube esquí alpino: tipo nuevo ESQUÍ ALPINO (t = u), {len(nuevas)} estaciones '
                 'de España, Andorra y el Pirineo francés de OpenStreetMap vía OpenSkiMap (ODbL)) · antes: ' + ant)
if 'Esquí alpino' not in D['licencias']:
    D['licencias'] += (' · Esquí alpino: estaciones, pistas y remontes © colaboradores de OpenStreetMap (ODbL), contados por OpenSkiMap '
                       f'(openskimap.org, {FECHA}); municipio de Nominatim (OSM).')
open(P('datos.json'), 'w', encoding='utf-8').write(TB.js(D) if False else json.dumps(D, ensure_ascii=False, separators=(',', ':')))
json.dump(GT, open(P('geo/T.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('escrito')
