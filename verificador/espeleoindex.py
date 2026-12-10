#!/usr/bin/env python3
"""SINCRONIZA las cavidades de Cataluña con Espeleoíndex (CanterMaps E-114; permiso de Espeleoíndex por correo, 2026-12).

Espeleoíndex pide sincronizar periódicamente desde https://espeleoindex.com/cavitats.json (nom, tipo, recorregut, desnivell,
lat, long, url…). Este script:
  1. Baja cavitats.json (o lo lee de --json).
  2. Actualiza en datos.json las cavidades que ya están (id C-EI-NNNNN = id de Espeleoíndex): nombre, zona, coordenadas,
     descripción breve redactada por el mapa, enlace a la ficha y aviso de «sin interés deportivo» (nd).
     No toca lo que ponen otros (restricciones, topografía, oculto, parkings…) ni las coordenadas de un punto con «fija».
  3. Añade las nuevas (y oculta como «Duplicado de la cavidad de Espeleoíndex» la cueva de OSM/Wikidata que ya hubiera en el
     mismo sitio con nombre parecido, como en la v1.97).
  4. Si existe verificador/espeleoindex-aprox.json (lo hace espeleoindex_aprox.py leyendo las fichas despacio), pone al
     principio de la descripción «Coordenadas aproximadas (según Espeleoíndex).» en las que su ficha dice
     «Coordenades aproximades»; nada más de la ficha.
  Las que desaparecen de Espeleoíndex NO se borran: se listan en el resumen para revisarlas a mano.
De Espeleoíndex solo se usan datos técnicos breves (CC BY-NC 4.0); fotos, topografías y textos: solo el enlace a su ficha.

Uso: python3 verificador/espeleoindex.py [--json cavitats.json] [--aprox verificador/espeleoindex-aprox.json] [--seco]
"""
import argparse, datetime, json, math, os, re, sys, unicodedata, urllib.request

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://espeleoindex.com/cavitats.json'
UA = 'CanterMaps (cantermaps.com)'
APROX = 'Coordenadas aproximadas (según Espeleoíndex).'
LIT = {'Calcàries': 'calizas', 'Gresos': 'areniscas', 'Conglomerats': 'conglomerados', 'Guixos': 'yesos', 'Dolomies': 'dolomías',
       'Granits': 'granito', 'Travertins': 'travertinos', 'Marbres': 'mármoles', 'Argiles': 'arcillas', 'Margues': 'margas',
       'Basalt': 'basalto', 'Pissarres': 'pizarras', 'Esquists': 'esquistos', 'Sorres': 'arenas', 'Sals': 'sales'}
FUENTE = 'Espeleoíndex (espeleoindex.com; datos técnicos CC BY-NC 4.0)'

def miles(n):
    n = int(n or 0); return ('-' if n < 0 else '') + f'{abs(n):,}'.replace(',', '.')
def descripcion(x):
    t = 'Sima' if x.get('tipo') == 'Avenc' else 'Cueva'
    rec, des = int(x.get('recorregut') or 0), int(x.get('desnivell') or 0)
    if not rec and not des: s = f'{t} sin medidas en el catálogo'
    elif not rec: s = f'{t} de {miles(des)} m de desnivel'
    else: s = f'{t} de {miles(rec)} m de recorrido' + (f' y {miles(des)} m de desnivel' if des else '')
    s += f" en {x.get('municipi') or '?'} ({x.get('comarca') or '?'})."
    if x.get('altMar'): s += f" Boca a {miles(x['altMar'])} m de altitud."
    if x.get('litologia'): s += f" Roca: {LIT.get(x['litologia'], x['litologia'].lower())}."
    u = ', '.join(v for v in (x.get('unitat'), x.get('granunitat')) if v)
    if u: s += f' Unidad: {u}.'
    return s + ' Datos breves de Espeleoíndex (CC BY-NC 4.0); topografía, fotos y descripción completa solo en su ficha.'
def nd(x):
    rec, des = int(x.get('recorregut') or 0), int(x.get('desnivell') or 0)
    if rec <= 100 and des <= 50:
        return f'Espeleoíndex: {rec} m de recorrido y {des} m de desnivel (no llega a 100 m de desarrollo ni a 50 m de desnivel)'
    return ''
def norm(s):
    s = unicodedata.normalize('NFKD', str(s or '')).encode('ascii', 'ignore').decode().lower()
    return set(re.sub(r'[^a-z0-9]+', ' ', s).split()) - VACIAS
VACIAS = set('de du des la le les el los las del l d dels s sa ses es en i y a al cova coves cueva cuevas avenc avencs sima simas '
             'forat balma balmes abric abrics cau pou bufador surgencia font'.split())
def parecido(a, b):
    a, b = norm(a), norm(b)
    if not a or not b: return 0.0
    if a <= b or b <= a:
        # «Avenc Petit de Sant Roc» no es «Avenc de Sant Roc»: lo que sobra no puede distinguir una cavidad de otra
        if any(w in DISTINGUE or w.isdigit() for w in a ^ b): return 0.0
        return 1.0
    return len(a & b) / len(a | b)
DISTINGUE = set('petit petita petits gran gros grossa nou nova vell vella superior inferior alt alta baix baixa sud nord est oest ii iii iv bis'.split())
def metros(la1, lo1, la2, lo2):
    r = math.pi / 180; x = (lo2 - lo1) * r * math.cos((la1 + la2) / 2 * r); y = (la2 - la1) * r
    return 6371000 * math.hypot(x, y)

def amplia_T(rows, I, n0):
    """geo/T.json lleva el municipio de cada fila de datos.json POR POSICIÓN: se alarga con el de las filas nuevas.
    Municipio = el de la cavidad de Espeleoíndex más cercana del mismo municipio (según Espeleoíndex); si no hay, el del
    municipio de ese nombre en Cataluña (geo/lugares-admin.json); si tampoco, el del punto más cercano del mapa."""
    ruta = os.path.join(RAIZ, 'geo', 'T.json')
    if not os.path.exists(ruta): return
    T = json.load(open(ruta, encoding='utf-8')); Ti = T['i']
    if len(Ti) != n0: print(f'⚠ geo/T.json tiene {len(Ti)} filas y datos.json tenía {n0}: no se toca (regenerarlo)'); return
    L = json.load(open(os.path.join(RAIZ, 'geo', 'lugares-admin.json'), encoding='utf-8'))
    cat = {i for i, r in enumerate(L['regiones']) if r[1] in ('Barcelona', 'Girona', 'Lleida', 'Tarragona')}
    nombre = {}
    for g, m in enumerate(L['municipios']):
        if m[0] in cat: nombre.setdefault(re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFKD', m[1]).encode('ascii', 'ignore').decode().lower()).strip(), []).append(g)
    def clave(z):   # «Morera de Montsant, La (Priorat)» → «la morera de montsant»
        m = re.match(r'(.*) \(', z or ''); z = m.group(1) if m else (z or '')
        m = re.match(r'(.*), (La|El|Les|Els|L\'|Sa|Es|Ses)$', z); z = (m.group(2) + ' ' + m.group(1)) if m else z
        return re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFKD', z).encode('ascii', 'ignore').decode().lower()).strip()
    viejas = [(float(r[I['lat']]), float(r[I['lon']]), Ti[j], r[I['zona']], str(r[I['id']]).startswith('C-EI-'))
              for j, r in enumerate(rows[:n0]) if r[I['lat']] not in (None, '') and Ti[j] is not None]
    for r in rows[n0:]:
        la, lo, z, g = float(r[I['lat']]), float(r[I['lon']]), r[I['zona']], None
        mismos = [(metros(la, lo, a, b), t) for a, b, t, zz, ei in viejas if ei and zz == z and abs(a - la) < 0.3 and abs(b - lo) < 0.4]
        if mismos: g = min(mismos)[1]
        elif len(nombre.get(clave(z), [])) == 1: g = nombre[clave(z)][0]
        else:
            cerca = [(metros(la, lo, a, b), t) for a, b, t, zz, ei in viejas if abs(a - la) < 0.1 and abs(b - lo) < 0.14]
            g = min(cerca)[1] if cerca else None
        Ti.append(g)
    with open(ruta, 'w', encoding='utf-8') as f: f.write(json.dumps(T, separators=(',', ':')))
    print(f'geo/T.json: {len(rows) - n0} filas nuevas con municipio')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--json'); ap.add_argument('--aprox', default=os.path.join(RAIZ, 'verificador', 'espeleoindex-aprox.json'))
    ap.add_argument('--datos', default=os.path.join(RAIZ, 'datos.json')); ap.add_argument('--seco', action='store_true')
    a = ap.parse_args()
    if a.json: L = json.load(open(a.json, encoding='utf-8'))
    else:
        rq = urllib.request.Request(URL, headers={'User-Agent': UA, 'Accept': 'application/json'})
        with urllib.request.urlopen(rq, timeout=120) as r: L = json.loads(r.read().decode('utf-8'))
    if not isinstance(L, list) or len(L) < 1000:
        sys.exit(f'cavitats.json raro ({type(L).__name__}, {len(L) if hasattr(L, "__len__") else "?"} elementos): no se toca nada')
    EI = {int(x['id']): x for x in L if x.get('id') is not None and x.get('lat') not in (None, '') and x.get('long') not in (None, '')}
    aprox = {}
    if a.aprox and os.path.exists(a.aprox):
        aprox = {int(k): v for k, v in json.load(open(a.aprox, encoding='utf-8')).get('cavitats', {}).items()}

    d = json.load(open(a.datos, encoding='utf-8')); C = d['cols']; I = {k: i for i, k in enumerate(C)}
    rows = d['rows']
    nuestras = {}; ultimo = -1
    for j, r in enumerate(rows):
        if str(r[I['id']]).startswith('C-EI-'): nuestras[int(r[I['id']][5:])] = r; ultimo = j
    # v3.39: las cuevas ocultas por defecto están en datos-extra/ (herramientas/tabla.py): también se actualizan; las que cambien
    # se añaden al final de datos.json con el MISMO id y herramientas/recoloca.py (workflow «Trozos de datos») las devuelve allí.
    sys.path.insert(0, os.path.join(RAIZ, 'herramientas')); import tabla as TB
    EXTRA = [(f, firma) for f, firma in TB.extra_como_datos(C) if str(f[I['id']]).startswith(('C-EI-', 'C-OSM', 'C-WD'))]
    for f, _ in EXTRA:
        if str(f[I['id']]).startswith('C-EI-') and int(f[I['id']][5:]) not in nuestras: nuestras[int(f[I['id']][5:])] = f
    # provincia de las nuevas: la de su municipio (o comarca) en las que ya están
    pm, pc = {}, {}
    for n, r in nuestras.items():
        x = EI.get(n)
        if x and r[I['prov']]:
            pm.setdefault(x.get('municipi'), {}).setdefault(r[I['prov']], 0); pm[x.get('municipi')][r[I['prov']]] += 1
            pc.setdefault(x.get('comarca'), {}).setdefault(r[I['prov']], 0); pc[x.get('comarca')][r[I['prov']]] += 1
    def prov(x):
        for m in (pm.get(x.get('municipi')), pc.get(x.get('comarca'))):
            if m: return max(m, key=m.get)
        return ''

    def aplica(r, x, nueva):
        cambios = []
        url = x.get('url') or ''
        val = {'nombre': x.get('nomDisplay') or x.get('nom') or '', 'zona': f"{x.get('municipi') or '?'} ({x.get('comarca') or '?'})",
               'desc': descripcion(x), 'url': url, 'acceso': f'Espeleoíndex|Ficha de Espeleoíndex|{url}' if url else '', 'nd': nd(x)}
        ap_ = aprox.get(int(x['id']))
        if ap_ and ap_.get('aprox'): val['desc'] = APROX + ' ' + val['desc']
        if nueva or not r[I['fija']]:
            la, lo = round(float(x['lat']), 6), round(float(x['long']), 6)
            if r[I['lat']] in (None, '') or abs(float(r[I['lat']]) - la) > 1e-6 or abs(float(r[I['lon']]) - lo) > 1e-6:
                if not nueva: cambios.append(f"coordenadas ({metros(float(r[I['lat']]), float(r[I['lon']]), la, lo):.0f} m)")
                r[I['lat']], r[I['lon']] = la, lo
        for k, v in val.items():
            if (r[I[k]] or '') != v:
                if not nueva: cambios.append(k)
                r[I[k]] = v
        return cambios

    act, nuevas, ocultadas, aprox_n = {}, [], [], 0
    for n, x in sorted(EI.items()):
        if n in nuestras:
            c = aplica(nuestras[n], x, False)
            if c: act[n] = c
        else:
            r = ['' for _ in C]
            for k in ('plat', 'plon', 'ta', 'td', 'tr', 'rm'): r[I[k]] = None
            r[I['id']] = f'C-EI-{n:05d}'; r[I['t']] = 'c'; r[I['fuente']] = FUENTE; r[I['color']] = 'gris'
            r[I['prov']] = prov(x); r[I['ccaa']] = 'Cataluña'
            aplica(r, x, True); nuevas.append(r)
        if aprox.get(n, {}).get('aprox'): aprox_n += 1
    # duplicados de OSM/Wikidata junto a las nuevas
    hoy = datetime.date.today().isoformat()
    for r in nuevas:
        la, lo = r[I['lat']], r[I['lon']]
        for o in rows + [f for f, _ in EXTRA]:
            if o[I['t']] != 'c' or str(o[I['id']]).startswith('C-EI-') or o[I['oculto']] or o[I['lat']] in (None, ''): continue
            if not str(o[I['id']]).startswith(('C-OSM', 'C-WD')): continue
            if abs(o[I['lat']] - la) > 0.003 or abs(o[I['lon']] - lo) > 0.004: continue
            m = metros(la, lo, o[I['lat']], o[I['lon']])
            if m < 25 or (m < 250 and parecido(r[I['nombre']], o[I['nombre']]) >= 0.5):
                antes = o[I['nd']] or ''
                o[I['oculto']] = (f"Duplicado de la cavidad de Espeleoíndex «{r[I['nombre']]}» ({r[I['id']]}), que la sustituye "
                                  f"(espeleoindex.py, {hoy})" + (f'; antes: {antes}' if antes else ''))
                ocultadas.append((o[I['id']], o[I['nombre']], r[I['id']], round(m)))
    desaparecidas = sorted(set(nuestras) - set(EI))

    print(f'Espeleoíndex: {len(EI)} cavidades en cavitats.json; en el mapa {len(nuestras)}.')
    print(f'  actualizadas: {len(act)}  ·  nuevas: {len(nuevas)}  ·  duplicados de OSM/Wikidata ocultados: {len(ocultadas)}  ·  '
          f'con coordenadas aproximadas: {aprox_n}  ·  ya no están en Espeleoíndex (no se borran): {len(desaparecidas)}')
    from collections import Counter
    print('  campos cambiados:', dict(Counter(c.split(' ')[0] for v in act.values() for c in v)))
    for n in desaparecidas[:50]: print(f'  ⚠ ya no está en Espeleoíndex: C-EI-{n:05d} {nuestras[n][I["nombre"]]}')
    for o in ocultadas[:20]: print('  oculto por duplicado:', o)
    if not act and not nuevas and not ocultadas:
        print('Sin cambios.'); return
    if a.seco: print('(--seco: no se escribe)'); return
    # Las nuevas van AL FINAL: geo/T.json (municipio de cada punto para el filtro de lugar) va por posición de fila.
    rows.extend(nuevas)
    amplia_T(rows, I, len(rows) - len(nuevas))
    vuelven = [f for f, firma in EXTRA if TB.js(f) != firma]   # filas de datos-extra/ cambiadas: al final, con su lugar en geo/T.json
    if vuelven:
        G = TB.Geo(); rt = os.path.join(RAIZ, 'geo', 'T.json'); T = json.load(open(rt, encoding='utf-8')) if os.path.exists(rt) else None
        if T is not None and len(T['i']) == len(rows): T['i'] += [G.indice(f[-1]) for f in vuelven]; open(rt, 'w', encoding='utf-8').write(TB.js(T))
        rows.extend(f[:-1] for f in vuelven); print(f'  {len(vuelven)} filas de datos-extra/ actualizadas (van al final de datos.json; recoloca.py las devuelve)')
    m = re.match(r'tabla v(\d+)', d['version']); nv = int(m.group(1)) + 1 if m else 0
    from zoneinfo import ZoneInfo
    hora = datetime.datetime.now(ZoneInfo('Europe/Madrid')).strftime('%Y-%m-%d %H:%M')
    partes = [f'{len(nuevas)} cavidades nuevas', f'{len(act)} actualizadas']
    if ocultadas: partes.append(f'{len(ocultadas)} duplicados de OSM/Wikidata ocultados')
    if aprox_n: partes.append(f'{aprox_n} con «Coordenadas aproximadas (según Espeleoíndex)»')
    d['version'] = f"tabla v{nv} ({hora}, verificador/espeleoindex.py: sincronización con Espeleoíndex — {', '.join(partes)}) · antes: " + d['version']
    with open(a.datos, 'w', encoding='utf-8') as f: f.write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    print('datos.json escrito:', d['version'][:200])

if __name__ == '__main__':
    main()
