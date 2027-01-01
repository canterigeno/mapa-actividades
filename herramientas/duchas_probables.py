#!/usr/bin/env python3
"""v3.68 (Rafael 2026-12-11 13:20): DUCHAS PROBABLES en capas.json (España).

«Hay que poner los campings y los polideportivos: esos dos sitios casi siempre tienen ducha.»
Añade filas 'h' con ex de 17 elementos:
  [precioOSM, caliente, horario, acceso, tipo · sitio, operador, código, precio (real o ≈ESTIMADO), fuente, url, cerca,
   teléfono, texto del enlace, motivo, 'P' probable | 'S' consta que tiene ducha, temporada, fecha]
códigos: c camping · p polideportivo/pabellón/piscina cubierta · v piscina de verano · s spa/balneario · f gimnasio ·
         g gasolinera/área de camioneros · o otro sitio con shower=* en OSM
Fuentes: campings de datos.json (OSM + registros oficiales) y OpenStreetMap (Overpass, JSON de teselas en un directorio).
Es idempotente: quita las filas con ex[14] in ('P','S') antes de añadir (y su municipio en geo/X.json).
Uso: python3 herramientas/duchas_probables.py DIR_TESELAS_OSM [--comprobar]
Campings de fuera de España: no van aquí, los genera app.js (duEU) desde eu/c/.
"""
import json, sys, glob, math, re, os

FECHA = '2026-12-11'
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(R, *a)
comprobar = '--comprobar' in sys.argv
dirosm = [a for a in sys.argv[1:] if not a.startswith('--')]
dirosm = dirosm[0] if dirosm else None

C = json.load(open(P('capas.json'), encoding='utf-8'))
GX = json.load(open(P('geo/X.json'), encoding='utf-8'))
assert len(GX['i']) == len(C['rows'])
keep = [k for k, r in enumerate(C['rows']) if not (r[2] == 'h' and r[8] and len(r[8]) > 14 and r[8][14] in ('P', 'S'))]
rows = [C['rows'][k] for k in keep]; gi = [GX['i'][k] for k in keep]
print('filas antes', len(C['rows']), '· sin probables', len(rows))

# rejilla para vecinos
def celda(la, lo): return (int(la * 100), int(lo * 100))   # ~1 km
def dist(a, b, c, d):
    x = math.radians(d - b) * math.cos(math.radians((a + c) / 2)); y = math.radians(c - a); return 6371000 * math.hypot(x, y)
class Rej:
    def __init__(s): s.g = {}
    def add(s, la, lo, v): s.g.setdefault(celda(la, lo), []).append((la, lo, v))
    def cerca(s, la, lo, m):
        a, b = celda(la, lo); out = []
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                for p in s.g.get((a + i, b + j), []):
                    d = dist(la, lo, p[0], p[1])
                    if d <= m: out.append((d, p[2]))
        return sorted(out, key=lambda t: t[0])
DU = Rej(); TODO = Rej()
for k, r in enumerate(rows):
    TODO.add(r[0], r[1], k)
    if r[2] == 'h' and not (r[8] and r[8][6] == 'y'): DU.add(r[0], r[1], k)
def vecino(la, lo):   # provincia y municipio del punto de capas más cercano (≤ 25 km)
    for m in (1500, 6000, 25000):
        a, b = celda(la, lo); best = None; rad = int(m / 1000) + 1
        for i in range(-rad, rad + 1):
            for j in range(-rad, rad + 1):
                for p in TODO.g.get((a + i, b + j), []):
                    d = dist(la, lo, p[0], p[1])
                    if best is None or d < best[0]: best = (d, p[2])
        if best and best[0] <= m: return rows[best[1]][7], gi[best[1]]
    return None, None

nuevas = []   # (fila, geo)
NUEVA = Rej()
def ocupado(la, lo, m=120): return bool(DU.cerca(la, lo, m) or NUEVA.cerca(la, lo, m))
def mete(la, lo, n, osm, pg, ex, prov=None, geo=None):
    if prov is None: prov, geo = vecino(la, lo)
    if prov is None: return False
    nuevas.append(([round(la, 6), round(lo, 6), 'h', n, osm, '', pg, prov, ex], geo)); NUEVA.add(la, lo, len(nuevas)); return True
def EX(tipo, op, cod, precio, fuente, url, tel, enl, motivo, flag, temp, horario='', cal='', acc=''):
    return ['', cal, horario, acc, tipo, op, cod, precio, fuente, url, '', tel, enl, motivo, flag, temp, FECHA]

# ---------- 1) campings de la tabla de España ----------
D = json.load(open(P('datos.json'), encoding='utf-8')); I = {c: i for i, c in enumerate(D['cols'])}
T = json.load(open(P('geo/T.json'), encoding='utf-8')); Ti = T['i'] if isinstance(T, dict) else T
PV = {s: i for i, s in enumerate(C['prov'])}
NOCAMP = re.compile(r'bivouac|vivac|bivac|acampada libre|zona de acampada|campamento juvenil', re.I)
OCULTAS = set(re.findall(r'"id": "(P-[A-Z]+-\d+)", "pon": \{"oculto"', open(P('correcciones.js'), encoding='utf-8').read()))
ncamp = 0; nc_dup = 0
for pos, r in enumerate(D['rows']):
    if r[I['t']] != 'p' or r[I['pt']] != 'camping' or r[I['oculto']] or r[I['id']] in OCULTAS: continue
    n = r[I['nombre']] or 'Camping'; de = str(r[I['desc']] or '')
    if NOCAMP.search(n) or re.search(r'ducha(s)?:? no\b|sin ducha', de, re.I): continue
    la, lo = r[I['lat']], r[I['lon']]
    if ocupado(la, lo, 200): nc_dup += 1; continue
    pv = PV.get('%s|%s' % (r[I['prov']], r[I['ccaa']])); geo = Ti[pos] if pos < len(Ti) else None
    if pv is None: pv, geo2 = vecino(la, lo); geo = geo if geo is not None else geo2
    si = re.search(r'ducha s[ií]', de, re.I)
    temp = 'Todo el año (según el registro oficial)' if re.search(r'abierto todo el año', de) else 'Consulta fechas: muchos campings cierran en invierno'
    ex = EX('camping', '', 'c', '≈3–8 € sin pernoctar (ESTIMADO)',
            'Campings de CanterMaps (OSM y registros oficiales)', r[I['url']] or '', '', 'Web del camping' if r[I['url']] else '',
            'OpenStreetMap dice que el camping tiene ducha' if si else '', 'P', temp,
            cal='s' if re.search(r'agua calie', de, re.I) else '')
    if mete(la, lo, n, '', '?', ex, pv, geo): ncamp += 1
# Camping Canfranc (Rafael 2026-12-11: 42.74397,-0.48086). En la tabla, el registro oficial «Canfranc, 2.ª, 90 plazas» quedó en el punto del área de Canfranc-Estación.
if not ocupado(42.74397, -0.48086, 200):
    mete(42.74397, -0.48086, 'Camping Canfranc', '', '?', EX('camping (ducha probable) · Camping Canfranc (Canfranc)', '', 'c',
         '≈3–8 € sin pernoctar (ESTIMADO; pregunta en recepción)', 'Posición: Rafael (2026-12-11); Registro de campings de Aragón: «Canfranc», 2.ª categoría, 90 plazas (CA-HUESCA-04-021)',
         '', '', '', 'Camping de 2.ª categoría del registro oficial de Aragón: lo normal es que tenga duchas con agua caliente', 'P', 'Consulta fechas'))
    ncamp += 1
print('campings', ncamp, '(ya tenían ducha cerca:', nc_dup, ')')

# ---------- 2) OpenStreetMap ----------
cuenta = {}
if dirosm:
    E = {}
    for f in sorted(glob.glob(os.path.join(dirosm, 't_*.json')) + glob.glob(os.path.join(dirosm, 'b_*.json'))):
        try: els = json.load(open(f))['elements']
        except Exception: continue
        for e in els: E[e['type'][0] + str(e['id'])] = e
    print('elementos OSM', len(E))
    CT = json.load(open(P('geo/contornos-sat.json'), encoding='utf-8')); POL = CT['es'] + CT.get('ic', [])
    BB = [(min(q[0] for q in pl), max(q[0] for q in pl), min(q[1] for q in pl), max(q[1] for q in pl)) for pl in POL]
    def en_es(la, lo):   # contorno de España (Natural Earth, geo/contornos-sat.json; con Canarias)
        for pl, bb in zip(POL, BB):
            if not (bb[0] <= la <= bb[1] and bb[2] <= lo <= bb[3]): continue
            d = False; j = len(pl) - 1
            for i in range(len(pl)):
                yi, xi = pl[i]; yj, xj = pl[j]
                if (yi > la) != (yj > la) and lo < (xj - xi) * (la - yi) / (yj - yi) + xi: d = not d
                j = i
            if d: return True
        return False
    NOSP = re.compile(r'^(golf|shooting|equestrian|motocross|motor|karting|model_aerodrome|paintball|airsoft|horse_racing|racquet|bowls|billiards|chess|darts|bowling|10pin)$')
    NOPOL = re.compile(r'yoga|pilates|zumba|danza|baile|ballet|gu[ií]as|escuela de (monta|esqu|surf|vela)|academia|fisioterap|osteopat|crossfit kids', re.I)
    PRIV = re.compile(r'urbanizaci|comunidad de propietarios|residencial|privad|hotel|chalet|apartament|camping', re.I)
    def clase(t):
        L = t.get('leisure', ''); A = t.get('amenity', '')
        if A == 'public_bath' or L == 'spa' or A == 'spa' or t.get('resort') == 'spa': return 's'
        if L == 'fitness_centre': return 'f'
        if L == 'swimming_pool': return 'pc' if t.get('covered') in ('yes', 'roof') or t.get('indoor') == 'yes' or t.get('location') == 'indoor' else 'pv'
        if L in ('sports_centre', 'sports_hall') or t.get('building') == 'sports_hall' or (A == 'community_centre' and t.get('sport')):
            nm = t.get('name', '')
            if re.search(r'climatizad|cubiert|coberta|estalvi', nm, re.I): return 'pc'
            if t.get('sport') == 'swimming' or re.search(r'^piscin', nm, re.I): return 'pv'   # piscina municipal al aire libre (sports_centre de verano)
            return 'p'
        if t.get('shower'): return 'g' if A == 'fuel' or t.get('highway') in ('services', 'rest_area') or A == 'truck_stop' else 'o'
        return None
    ORD = {'p': 0, 'pc': 1, 'pv': 2, 's': 3, 'f': 4, 'g': 5, 'o': 6}
    L2 = []
    for k, e in E.items():
        t = e.get('tags', {}); c = clase(t)
        if not c: continue
        sh = t.get('shower', '')
        if sh == 'no' or t.get('access') in ('private', 'no'): continue
        if t.get('disused') or t.get('abandoned') or t.get('disused:leisure') : continue
        if c == 'p' and NOSP.match(t.get('sport', '').split(';')[0]): continue
        if c == 'p' and (NOPOL.search(t.get('name', '')) or t.get('shop') or t.get('office') or t.get('craft')): continue   # academias, guías, yoga… (no son polideportivos)
        if c == 'f' and NOPOL.search(t.get('name', '')): continue
        if c in ('pc', 'pv') and t.get('leisure') == 'swimming_pool':
            nm = t.get('name', '')
            if PRIV.search(nm) or t.get('access') == 'customers' and not re.search(r'municip|piscina', nm, re.I): continue
            if not (t.get('access') in ('yes', 'public', 'permissive') or re.search(r'municip|polideport|piscina|piscines|igerileku|ciudad deportiva|complejo deportivo', nm, re.I)): continue
            if t.get('tourism') or t.get('camp_site'): continue
        if c in ('o', 'g') and (t.get('tourism') in ('camp_site', 'caravan_site')): continue   # campings: ya van arriba
        c0 = e.get('center', e)
        if 'lat' not in c0 or not en_es(c0['lat'], c0['lon']): continue
        L2.append((ORD[c], 0 if t.get('name') else 1, k, c, c0['lat'], c0['lon'], t))
    L2.sort(key=lambda x: (x[0], x[1], x[2]))
    for _, _n, k, c, la, lo, t in L2:
        if ocupado(la, lo, 150 if c in ('p', 'pc', 'pv') else 120): continue
        sh = t.get('shower', ''); conSh = bool(sh)
        nm = t.get('name') or {'p': 'Polideportivo / pabellón', 'pc': 'Piscina cubierta', 'pv': 'Piscina de verano', 's': 'Spa / balneario', 'f': 'Gimnasio', 'g': 'Gasolinera / área de servicio', 'o': 'Sitio con ducha'}[c]
        lugar = t.get('addr:city') or t.get('addr:municipality') or ''
        url = t.get('website') or t.get('contact:website') or t.get('url') or ''
        tel = t.get('phone') or t.get('contact:phone') or ''
        op = t.get('operator', '')
        pub = bool(re.search(r'ayunt|ajunt|concello|udal|municip|diputaci|gobierno|generalitat|xunta|junta|patronato|consell|cabildo', op + ' ' + nm, re.I))
        fee = t.get('fee', ''); charge = t.get('charge', '')
        pg = 'g' if fee == 'no' else 'p' if fee == 'yes' or charge else '?'
        seas = t.get('seasonal', '')
        if c == 'p':
            tipo, cod = 'polideportivo / pabellón' + (' municipal' if pub else '') + '', 'p'
            precio = '≈2–6 € entrada de un día (ESTIMADO)'
            mot = ''
            temp = ''
        elif c == 'pc':
            tipo, cod = 'piscina cubierta', 'p'
            precio = '≈3–7 € entrada (ESTIMADO)'; mot = ''; temp = 'Todo el año (cubierta)'
        elif c == 'pv':
            tipo, cod = 'piscina de verano (aire libre)', 'v'
            precio = '≈2–6 € entrada (ESTIMADO)'; mot = ''; temp = 'Solo verano (más o menos de junio a septiembre)'
        elif c == 's':
            tipo, cod = 'spa / balneario', 's'
            precio = '≈15–40 € (ESTIMADO)'; mot = ''; temp = ''
        elif c == 'f':
            tipo, cod = 'gimnasio', 'f'
            precio = '≈5–15 € pase de día, si lo hay (ESTIMADO)'; mot = ''; temp = ''
        elif c == 'g':
            tipo, cod = 'gasolinera / área de camioneros con ducha', 'g'
            precio = '≈2–5 € (ESTIMADO; pregunta en la tienda)'; mot = 'OpenStreetMap la marca con ducha (shower=' + sh + ')'; temp = ''
        else:
            tipo, cod = 'sitio con ducha según OpenStreetMap', 'o'
            precio = '≈ pregunta en el sitio (sin dato)'; mot = 'OpenStreetMap lo marca con ducha (shower=' + sh + ')'; temp = ''
        if conSh and c not in ('g', 'o'): mot = 'OpenStreetMap dice que tiene ducha (shower=' + sh + ')'
        if seas: temp = (temp + ' · ' if temp else '') + 'OSM: «' + seas + '»'
        if charge: precio = charge + ' (OpenStreetMap)'
        flag = 'S' if c in ('g', 'o') else 'P'
        ex = EX(tipo + (' · ' + lugar if lugar else ''), op, cod, precio, 'OpenStreetMap', url, tel, 'Web del sitio' if url else '', mot, flag, temp,
                horario=t.get('opening_hours', ''), cal='s' if re.search(r'hot|warm', sh) else '', acc=t.get('access', ''))
        osm = k
        if mete(la, lo, nm, osm, pg, ex): cuenta[c] = cuenta.get(c, 0) + 1
print('OSM añadidas por clase', cuenta)

# ---------- 3) guardar ----------
rows += [n[0] for n in nuevas]; gi += [n[1] for n in nuevas]
nh = sum(1 for r in rows if r[2] == 'h')
print('nuevas', len(nuevas), '· filas', len(rows), '· duchas', nh)
if comprobar: sys.exit()
C['rows'] = rows; GX['i'] = gi
C['cuentas']['h'] = nh
C['clases']['h'] = 'ducha (OpenStreetMap, Repsol, polideportivos y, desde v3.68, duchas probables: campings, polideportivos, piscinas, spas, gimnasios)'
tag = ' · v3.68 (2026-12-11, duchas probables: campings de la tabla y polideportivos/pabellones, piscinas, spas, gimnasios y sitios con shower=* de OpenStreetMap a ' + FECHA + ')'
if 'v3.68' not in C['version']: C['version'] += tag
lic = ' Duchas probables (v3.68): OpenStreetMap (ODbL), Overpass ' + FECHA + '; precios con «≈» son ESTIMACIONES.'
if 'Duchas probables (v3.68)' not in C['licencias']: C['licencias'] += lic
json.dump(C, open(P('capas.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump(GX, open(P('geo/X.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
json.dump({'fecha': FECHA, 'campings': ncamp, 'osm': cuenta, 'total': len(nuevas)}, open(os.path.join(R, 'propuestas', 'duchas-probables-resumen.json'), 'w'), ensure_ascii=False, indent=1)
print('guardado')
