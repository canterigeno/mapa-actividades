#!/usr/bin/env python3
"""VERIFICADOR COMÚN de CanterMaps (E-114, Rafael 2026-12-08 00:18).

Un MOTOR común + un ADAPTADOR por fuente. En cada pasada:
  1. Carga TODOS los puntos del mapa (España, fuera de España y capas aparte) y saca de cada uno sus referencias a fuentes
     (id de OpenStreetMap, de Wikidata, de Camptocamp, de OpenCanyon, enlaces web...).
  2. Cada adaptador lee su fuente por lotes (lo más completo que la fuente permita) y devuelve lo que ve de cada referencia.
  3. Compara punto a punto: existe / enlace vivo, nombre, coordenadas, estado (cerrado, prohibido, en desuso...).
  4. Guarda la foto de esta pasada (estado.json.gz) para que la siguiente solo avise de lo que CAMBIE.
  5. Escribe el informe: resumen.md (para leer) e incidencias.csv (todo el detalle, para cualquier IA o una hoja de cálculo).

Niveles: rojo (urgente: cierre/prohibición/desuso/pernocta desaparecida), naranja (revisar: no existe, enlace muerto,
movido > 200 m), blanco (menor: nombre distinto, enlace que redirige dentro de la misma web).
Reglas contra el ruido: la PRIMERA pasada es la línea base (no alerta); un enlace o un «no existe» tiene que fallar DOS
pasadas seguidas; los errores de red/servidor (5xx, tiempo agotado) nunca cuentan como fallo.

Dónde corre: GitHub Actions cada semana (--modo nube) y el PC agente para las webs que bloquean servidores (--modo pc).
Uso: python3 verificador/verifica.py --modo nube|pc|todo [--max N] [--solo ADAPTADOR] [--estado DIR] [--salida DIR]
"""
import argparse, csv, datetime, glob, gzip, json, math, os, re, sys, time, unicodedata
import concurrent.futures as cf
import urllib.request, urllib.parse, urllib.error

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = 'CanterMaps-verificador/1.0 (+https://cantermaps.com; mapa libre sin publicidad)'
# Webs que bloquean IPs de servidores: solo se comprueban desde el PC agente (conexión de casa).
SOLO_PC = {'deandar.com', 'park4night.com', 'es.wikiloc.com', 'wikiloc.com'}
MOVIDO_M = 200
# Enlaces web: tope de cuerpo leído (evita quedarse colgado leyendo respuestas enormes o que llegan goteando)
TOPE_WEB_BYTES = 10_000_000
# Enlaces web: red de seguridad de tiempo total (el job de Actions corta a 285 min; paramos antes con margen)
TOPE_WEB_MIN = 255
# Enlaces web: si una web da este nº de fallos de red/servidor seguidos, se da por caída y se salta el resto esta pasada
WEB_HOST_MUERTO = 5

# ---------------------------------------------------------------- utilidades
def host(u):
    try: return re.sub(r'^www\.', '', urllib.parse.urlsplit(u).hostname or '')
    except Exception: return ''
def norm(s):
    s = unicodedata.normalize('NFKD', str(s or '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()
VACIAS = set('de du des la le les el los las del l d the of a al y et e i di da do das dos'.split())
def parecido(a, b):
    a, b = set(norm(a).split()) - VACIAS, set(norm(b).split()) - VACIAS
    if not a or not b or a <= b or b <= a: return 1.0   # uno contiene al otro: es el mismo
    return len(a & b) / len(a | b)
def metros(la1, lo1, la2, lo2):
    r = math.pi / 180; x = (lo2 - lo1) * r * math.cos((la1 + la2) / 2 * r); y = (la2 - la1) * r
    return 6371000 * math.hypot(x, y)
def pide(url, datos=None, timeout=40, intentos=2, tope=None):
    for i in range(intentos):
        try:
            rq = urllib.request.Request(url, data=datos, headers={'User-Agent': UA, 'Accept-Language': 'es,en;q=0.8'})
            with urllib.request.urlopen(rq, timeout=timeout) as r: return r.status, r.read(tope), r.geturl()
        except urllib.error.HTTPError as e:
            if e.code < 500 or i == intentos - 1: return e.code, b'', url
        except Exception:
            if i == intentos - 1: return None, b'', url
        time.sleep(3 * (i + 1))
    return None, b'', url

# ---------------------------------------------------------------- 1. puntos y sus referencias
RE_OSM_URL = re.compile(r'openstreetmap\.org/(node|way|relation)/(\d+)')
RE_OSM_ID = re.compile(r'^([nwr])(\d+)$')
RE_WD = re.compile(r'wikidata\.org/wiki/(Q\d+)')
RE_C2C = re.compile(r'camptocamp\.org/(waypoints|routes)/(\d+)')
def refs_de_urls(texto):
    out = []
    for u in re.findall(r'https?://[^\s;,|‖]+', str(texto or '')):
        m = RE_OSM_URL.search(u)
        if m: out.append(('osm', m.group(1)[0] + m.group(2))); continue
        m = RE_WD.search(u)
        if m: out.append(('wikidata', m.group(1))); continue
        m = RE_C2C.search(u)
        if m: out.append(('c2c', m.group(1)[0] + m.group(2))); continue
        u = u.rstrip('.')
        while u.endswith(')') and u.count(')') > u.count('('): u = u[:-1]   # v3.14: no cortar «…_(Cartagena)» de Wikipedia
        out.append(('web', u.rstrip('.')))
    return out
def carga_puntos():
    P = []
    def pon(pid, capa, t, n, la, lo, refs, extra=None):
        if refs: P.append({'id': pid, 'capa': capa, 't': t, 'n': n or '', 'la': la, 'lo': lo, 'refs': list(dict.fromkeys(refs)), 'x': extra or {}})
    # v3.36: la tabla de España es datos.json + datos-extra/*.json (cuevas ocultas por defecto; ver herramientas/tabla.py)
    for fd in [os.path.join(RAIZ, 'datos.json')] + sorted(f for f in glob.glob(os.path.join(RAIZ, 'datos-extra', '*.json')) if not f.endswith('indice.json')):
        d = json.load(open(fd, encoding='utf-8')); I = {k: i for i, k in enumerate(d['cols'])}
        for r in d['rows']:
            if r[I['lat']] in (None, ''): continue
            refs = refs_de_urls(r[I['url']] if 'url' in I else '')
            pon(r[I['id']], 'espana', r[I['t']], r[I['nombre']], float(r[I['lat']]), float(r[I['lon']]), refs, {'restr': (r[I['restr']] if 'restr' in I else '') or '', 'fuente': (r[I['fuente']] if 'fuente' in I else '') or ''})
    for f in sorted(glob.glob(os.path.join(RAIZ, 'eu', '[a-z]', '*.json'))):
        for r in json.load(open(f, encoding='utf-8')).get('rows', []):
            m = RE_OSM_ID.match(str(r[4] or ''))
            if m: pon('eu:' + r[4], 'fuera', r[2], r[3], r[0], r[1], [('osm', r[4])])
    for f in [os.path.join(RAIZ, 'escalada.json')] + sorted(glob.glob(os.path.join(RAIZ, 'escalada-eu', '*.json'))):
        for r in json.load(open(f, encoding='utf-8')).get('rows', []):
            refs = [('osm', x) for x in str(r[2] or '').split(';') if RE_OSM_ID.match(x)] + refs_de_urls(' '.join(str(c) for c in r if isinstance(c, str) and c.startswith('http')))
            pon('esc:' + str(r[2]), 'escalada', 'e', r[3], r[0], r[1], refs)
    for r in json.load(open(os.path.join(RAIZ, 'invierno.json'), encoding='utf-8'))['rows']:
        pon('inv:' + str(r[2]), 'invierno', 'i', r[3], r[0], r[1], [('osm', x) for x in str(r[2] or '').split(';') if RE_OSM_ID.match(x)])
    for r in json.load(open(os.path.join(RAIZ, 'cc-by-sa', 'escuelas-camptocamp.json'), encoding='utf-8'))['rows']:
        if str(r[2]).startswith('c'): pon('c2c:' + r[2], 'camptocamp', 'e', r[3], r[0], r[1], [('c2c', 'w' + r[2][1:])])
    for f in sorted(glob.glob(os.path.join(RAIZ, 'cc-by-sa', 'eu-m-*.json'))):
        for r in json.load(open(f, encoding='utf-8')).get('rows', []):
            pon('c2cr:' + str(r[2]), 'camptocamp', 'm', r[3], r[0], r[1], [('c2c', 'r' + str(r[2]))])
    for r in json.load(open(os.path.join(RAIZ, 'cc-by-nc-sa', 'barrancos-opencanyon.json'), encoding='utf-8'))['rows']:
        pon('oc:' + r[2], 'opencanyon', 'b', r[3], r[0], r[1], [('web', 'https://www.opencanyon.org/es/canyon/' + r[2])])
    return P

# ---------------------------------------------------------------- 2. adaptadores
# Cada adaptador: claves -> {clave: obs}. obs = {'ok': True|False|None, 'n':..., 'la':..., 'lo':..., 'estado': str, 'final': url, 'cod': http}
#   ok=None: no se pudo saber (red, 5xx, bloqueo) -> nunca cuenta como fallo.
ESTADO_OSM = ('disused:', 'abandoned:', 'demolished:', 'razed:', 'was:', 'removed:')
def osm_estado(tags):
    e = []
    if any(k.startswith(ESTADO_OSM) for k in tags): e.append('en desuso/abandonado (etiquetas OSM)')
    if tags.get('access') in ('no', 'private'): e.append('acceso ' + tags['access'])
    if tags.get('opening_hours') == 'closed' or tags.get('disused') == 'yes': e.append('cerrado')
    return '; '.join(e)
def ad_osm(claves, log):
    obs = {}; lotes = {'n': [], 'w': [], 'r': []}
    for k in claves: lotes[k[0]].append(k[1:])
    TIPO = {'n': 'node', 'w': 'way', 'r': 'relation'}
    via_overpass = True
    for t, ids in lotes.items():
        for i in range(0, len(ids), 2000 if via_overpass else 500):
            trozo = ids[i:i + (2000 if via_overpass else 500)]; vistos = {}
            if via_overpass:
                q = f'[out:json][timeout:180];{TIPO[t]}(id:{",".join(trozo)});out tags center;'
                cod, b, _ = pide('https://overpass-api.de/api/interpreter', urllib.parse.urlencode({'data': q}).encode(), timeout=240)
                if cod != 200: via_overpass = False; log(f'Overpass no responde ({cod}): sigo con la API de OSM');
                else:
                    for e in json.loads(b)['elements']: vistos[e['id']] = e
                    time.sleep(2)
            if not via_overpass:
                vistos = {}
                for j in range(0, len(trozo), 500):
                    sub = trozo[j:j + 500]; tt = TIPO[t] + 's'
                    cod, b, _ = pide(f'https://api.openstreetmap.org/api/0.6/{tt}.json?{tt}={",".join(sub)}', timeout=120)
                    if cod == 200:
                        for e in json.loads(b)['elements']: vistos[e['id']] = e
                    elif cod in (404, 410) and len(sub) == 1: pass
                    elif cod is None or cod >= 500: [obs.__setitem__(t + x, {'ok': None}) for x in sub]; continue
                    time.sleep(1)
            if (i // max(1, len(trozo))) % 20 == 0: log(f'  OSM {TIPO[t]}: {i + len(trozo)} de {len(ids)}')
            for x in trozo:
                if t + x in obs: continue
                e = vistos.get(int(x))
                if not e: obs[t + x] = {'ok': False, 'estado': 'no existe en OSM (borrado o fusionado)'}; continue
                if e.get('visible') is False: obs[t + x] = {'ok': False, 'estado': 'borrado en OSM'}; continue
                tags = e.get('tags', {}); c = e.get('center') or ({'lat': e['lat'], 'lon': e['lon']} if 'lat' in e else None)
                obs[t + x] = {'ok': True, 'n': tags.get('name', ''), 'la': c and c['lat'], 'lo': c and c['lon'], 'estado': osm_estado(tags)}
        log(f'OSM {TIPO[t]}: {len(ids)} comprobados')
    return obs
def ad_wikidata(claves, log):
    obs = {}
    for i in range(0, len(claves), 50):
        sub = claves[i:i + 50]
        cod, b, _ = pide('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels|claims&languages=es|en|fr|ca|eu|gl&ids=' + '|'.join(sub))
        if cod != 200: [obs.__setitem__(q, {'ok': None}) for q in sub]; continue
        ent = json.loads(b).get('entities', {})
        for q in sub:
            e = ent.get(q, {})
            if 'missing' in e or not e: obs[q] = {'ok': False, 'estado': 'no existe en Wikidata'}; continue
            if 'redirects' in e or e.get('id') != q: obs[q] = {'ok': True, 'estado': '', 'aviso': 'redirige a ' + str(e.get('id'))}
            lab = next((e['labels'][l]['value'] for l in ('es', 'en', 'fr', 'ca', 'eu', 'gl') if l in e.get('labels', {})), '')
            co = None
            try: co = e['claims']['P625'][0]['mainsnak']['datavalue']['value']
            except Exception: pass
            fin = 'P576' in e.get('claims', {}) or 'P3999' in e.get('claims', {})   # fecha de disolución / de cierre
            obs.setdefault(q, {'ok': True}).update({'n': lab, 'la': co and co['latitude'], 'lo': co and co['longitude'], 'estado': 'cerrado/disuelto (Wikidata)' if fin else ''})
        time.sleep(0.5)
    log(f'Wikidata: {len(claves)} comprobados'); return obs
def ad_c2c(claves, log):
    def uno(k):
        tipo = 'waypoints' if k[0] == 'w' else 'routes'
        cod, b, _ = pide(f'https://api.camptocamp.org/{tipo}/{k[1:]}', timeout=30)
        if cod == 200:
            j = json.loads(b); lo = j.get('locales') or [{}]
            l0 = next((l for l in lo if l.get('lang') == 'es'), lo[0]); tit = ((l0.get('title_prefix') or '') + ' ' + (l0.get('title') or '')).strip()
            g = None
            try:
                x, y = json.loads(j['geometry']['geom'])['coordinates'][:2]; lon = x / 6378137 * 180 / math.pi
                lat = (2 * math.atan(math.exp(y / 6378137)) - math.pi / 2) * 180 / math.pi; g = (lat, lon)
            except Exception: pass
            return k, {'ok': True, 'n': tit or '', 'la': g and g[0], 'lo': g and g[1], 'estado': 'redirigida/fusionada' if j.get('redirects_to') else ''}
        if cod in (404, 410): return k, {'ok': False, 'estado': f'no existe en Camptocamp (HTTP {cod})'}
        return k, {'ok': None}
    obs = {}
    with cf.ThreadPoolExecutor(4) as ex:
        for k, o in ex.map(uno, claves): obs[k] = o
    log(f'Camptocamp: {len(claves)} comprobados'); return obs
def ad_web(claves, log, modo):
    """Enlaces web genéricos: vivo/muerto y redirecciones. Pocas peticiones a la vez por web, para no molestar."""
    obs, por_host = {}, {}
    for u in claves:
        h = host(u)
        if (h in SOLO_PC) != (modo == 'pc') and modo != 'todo': continue
        por_host.setdefault(h, []).append(u)
    tope_t = time.time() + TOPE_WEB_MIN * 60   # red de seguridad: nunca pasar del tope de tiempo del job
    def de_un_host(lista):
        out = {}; seguidos_mal = 0; muerto = False
        for u in lista:
            # un host caído o el tope de tiempo: el resto de esta web queda «sin revisar» (ok=None), no se borra nada
            if muerto or time.time() > tope_t:
                out[u] = {'ok': None, 'cod': None}; continue
            cod, b, fin = pide(u, timeout=30, tope=TOPE_WEB_BYTES)   # 30 s de socket (connect y lectura); holgado, no agresivo
            if cod in (404, 410):
                out[u] = {'ok': False, 'cod': cod, 'estado': f'enlace muerto (HTTP {cod})'}; seguidos_mal = 0
            elif cod in (403, 429):   # la web responde pero bloquea: no cuenta como caída
                out[u] = {'ok': None, 'cod': cod}; seguidos_mal = 0
            elif cod is None or cod >= 500:   # red/servidor sin respuesta útil: puede ser la web caída
                out[u] = {'ok': None, 'cod': cod}; seguidos_mal += 1
                if seguidos_mal >= WEB_HOST_MUERTO:
                    muerto = True; log(f'  web: {host(u) or "?"} no responde ({seguidos_mal} seguidas); salto el resto de esa web esta pasada')
                continue   # sin espera: no tiene sentido ser educado con una web caída
            else:
                o = {'ok': True, 'cod': cod, 'final': fin}
                if host(u) == 'deandar.com': o['estado'] = estado_deandar(b)
                out[u] = o; seguidos_mal = 0
            time.sleep(1.0)
        return out
    with cf.ThreadPoolExecutor(12) as ex:
        for r in ex.map(de_un_host, por_host.values()): obs.update(r)
    log(f'Enlaces web: {len(obs)} comprobados en {len(por_host)} webs; sin respuesta o bloqueados: {sum(1 for v in obs.values() if v.get("ok") is None)}'); return obs
def estado_deandar(b):
    t = re.sub(r'<[^>]+>', ' ', b.decode('utf-8', 'ignore')); t = re.sub(r'\s+', ' ', t)
    m = re.search(r'Estado(?: de la vía)?\s*:?\s*(Abierta|Cerrada|Precauci[oó]n|Desmontada|En obras|Prohibid[ao])', t, re.I)
    return ('Deandar: ' + m.group(1).capitalize()) if m else ''

def mismo_url(a, b):
    f = lambda u: re.sub(r'^https?://(www\.)?', '', u.strip().lower()).rstrip('/')
    return f(a) == f(b)
def misma_web(a, b):
    base = lambda h: re.sub(r'\.blogspot\.[a-z.]+$', '.blogspot', h.lower())
    return base(host(a)) == base(host(b))
# ---------------------------------------------------------------- 3. comparar, 4. foto, 5. informe
def compara(p, ref, o):
    """Devuelve [(nivel, clave_de_incidencia, texto)]. clave estable para comparar entre pasadas."""
    out = []; ad, k = ref
    if o is None or o.get('ok') is None: return out
    if o['ok'] is False:
        nivel = 'rojo' if p['t'] == 'p' and ad in ('osm', 'wikidata') else 'naranja'   # una web caída de un camping no prueba que haya cerrado
        out.append((nivel, f'{ad}:{k}:noexiste', o.get('estado', 'no existe')))
        return out
    est = o.get('estado') or ''
    if est and not (ad == 'web' and host(k) == 'deandar.com' and 'Abierta' in est):
        out.append(('rojo', f'{ad}:{k}:estado:{norm(est)}', est))
    if o.get('la') is not None and p['la'] is not None and ad in ('osm', 'wikidata', 'c2c'):
        d = metros(p['la'], p['lo'], float(o['la']), float(o['lo']))
        if d > (1500 if k[0] == 'r' and ad == 'c2c' else MOVIDO_M): out.append(('naranja', f'{ad}:{k}:movido', f'la fuente lo sitúa a {d:.0f} m'))
    if o.get('n') and p['n'] and parecido(p['n'], o['n']) < 0.34:
        out.append(('blanco', f'{ad}:{k}:nombre:{norm(o["n"])}', f'nombre en la fuente: «{o["n"]}»'))
    if ad == 'web' and o.get('final') and mismo_url(o['final'], k): pass   # solo http→https, www o «/» final: no es nada
    elif ad == 'web' and o.get('final') and misma_web(o['final'], k):
        out.append(('blanco', f'web:{k}:redirige', f'redirige a {o["final"]} (arreglable solo)'))
    elif ad == 'web' and o.get('final') and host(o['final']):
        out.append(('naranja', f'web:{k}:otraweb', f'redirige a otra web: {o["final"]}'))
    return out

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--modo', default='nube', choices=['nube', 'pc', 'todo'])
    ap.add_argument('--max', type=int, default=0, help='máximo de referencias por adaptador (pruebas)')
    ap.add_argument('--solo', default=''); ap.add_argument('--estado', default=os.path.join(RAIZ, 'verificador', 'estado'))
    ap.add_argument('--salida', default=os.path.join(RAIZ, 'verificador', 'informe'))
    ap.add_argument('--rota', type=int, default=4, help='OSM: comprueba 1/N de los elementos cada pasada (rotando por semana)')
    a = ap.parse_args(); os.makedirs(a.estado, exist_ok=True); os.makedirs(a.salida, exist_ok=True)
    TAG = a.modo + ('-' + a.solo if a.solo else '')   # 2026-12-08: una parte por adaptador, cada una con su foto e informe
    t0 = time.time(); ahora = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1))).strftime('%Y-%m-%d %H:%M')
    LOG = []
    def log(s): LOG.append(s); print(s, flush=True)
    P = carga_puntos(); log(f'{len(P)} puntos con referencias a fuentes')
    claves = {}
    for p in P:
        for ad, k in p['refs']: claves.setdefault(ad, set()).add(k)
    obs = {}
    for ad, ks in sorted(claves.items()):
        if a.solo and ad != a.solo: continue
        ks = sorted(ks)[:a.max] if a.max else sorted(ks)
        if ad == 'osm' and a.rota > 1 and not a.max:   # 1/N por pasada: cada elemento se revisa cada N semanas
            import zlib; sem = datetime.date.today().isocalendar()[1] % a.rota
            ks = [k for k in ks if zlib.crc32(k.encode()) % a.rota == sem]; log(f'OSM: esta pasada revisa la parte {sem + 1} de {a.rota} ({len(ks)} elementos)')
        if ad == 'web': r = ad_web(ks, log, a.modo)
        elif a.modo == 'pc': continue   # desde el PC solo las webs que bloquean servidores
        elif ad == 'osm': r = ad_osm(ks, log)
        elif ad == 'wikidata': r = ad_wikidata(ks, log)
        elif ad == 'c2c': r = ad_c2c(ks, log)
        else: continue
        obs.update({(ad, k): v for k, v in r.items()})
    # foto anterior
    fe = os.path.join(a.estado, f'estado-{TAG}.json.gz')
    antes = json.load(gzip.open(fe, 'rt', encoding='utf-8')) if os.path.exists(fe) else None
    base = antes is None
    prev_inc = (antes or {}).get('incidencias', {}); prev_fallos = (antes or {}).get('fallos', {})
    if a.solo: prev_inc = {c: v for c, v in prev_inc.items() if v['fuente'] == a.solo}
    inc, fallos = {}, {}
    for p in P:
        for ref in p['refs']:
            if ref not in obs: continue
            for nivel, clave, texto in compara(p, ref, obs[ref]):
                if clave.endswith(':noexiste'):
                    fallos[clave] = prev_fallos.get(clave, 0) + 1
                    if fallos[clave] < 2 and not base: continue   # tiene que fallar dos pasadas seguidas
                inc[clave + '|' + p['id']] = {'nivel': nivel, 'id': p['id'], 'capa': p['capa'], 'tipo': p['t'], 'nombre': p['n'], 'lat': p['la'], 'lon': p['lo'],
                                              'fuente': ref[0], 'referencia': ref[1], 'incidencia': texto, 'nueva': base or (clave + '|' + p['id']) not in prev_inc}
    # las comprobadas sin respuesta (ok=None) conservan lo que había, para no «arreglarse» solas por un fallo de red
    for c, v in prev_inc.items():
        ad, k = v['fuente'], v['referencia']
        if c not in inc and ((ad, k) not in obs or obs[(ad, k)].get('ok') is None): v = dict(v, nueva=False); inc[c] = v   # sin revisar esta vez: se conserva
    resueltas = [v for c, v in prev_inc.items() if c not in inc and (v['fuente'], v['referencia']) in obs]
    json.dump({'fecha': ahora, 'modo': a.modo, 'incidencias': inc, 'fallos': fallos}, gzip.open(fe, 'wt', encoding='utf-8'), ensure_ascii=False)
    # informe
    ORD = {'rojo': 0, 'naranja': 1, 'blanco': 2}; filas = sorted(inc.values(), key=lambda v: (ORD[v['nivel']], v['fuente'], v['id']))
    with open(os.path.join(a.salida, f'incidencias-{TAG}.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=['nivel', 'nueva', 'fuente', 'referencia', 'id', 'capa', 'tipo', 'nombre', 'lat', 'lon', 'incidencia']); w.writeheader(); w.writerows(filas)
    nuevas = [v for v in filas if v['nueva']]; sin = sum(1 for v in obs.values() if v.get('ok') is None)
    from collections import Counter
    grp = Counter((v['nivel'], v['fuente'], re.sub(r'\(HTTP \d+\)|«.*»|\d+ m|https?://\S+', '', v['incidencia']).strip()) for v in (filas if base else nuevas))
    L = [f'# Verificador CanterMaps — {ahora} ({TAG})', '',
         ('**PASADA INICIAL (línea base): no se manda ninguna alerta.** Todo lo que no cuadra hoy queda en incidencias para revisarlo por tandas; '
          'desde la próxima pasada solo se avisará de lo que cambie.') if base else f'Nuevas desde la pasada anterior ({antes["fecha"]}): **{len(nuevas)}** · resueltas: {len(resueltas)}',
         '', f'- Puntos comprobados: {len(P)} · referencias leídas: {len(obs)} · sin respuesta (no cuentan): {sin} · duración: {(time.time() - t0) / 60:.0f} min',
         f'- Incidencias abiertas: 🔴 {sum(v["nivel"] == "rojo" for v in filas)} · 🟠 {sum(v["nivel"] == "naranja" for v in filas)} · ⚪ {sum(v["nivel"] == "blanco" for v in filas)}', '',
         '## Por fuente y tipo' + ('' if base else ' (solo nuevas)'), '']
    for (niv, fu, txt), n in sorted(grp.items(), key=lambda x: (ORD[x[0][0]], -x[1])):
        L.append(f'- {"🔴" if niv == "rojo" else "🟠" if niv == "naranja" else "⚪"} {fu}: {n} × {txt}')
    urg = [v for v in nuevas if v['nivel'] == 'rojo'] if not base else []
    if urg:
        L += ['', '## 🔴 Urgente (nuevo)', ''] + [f'- {v["nombre"]} ({v["id"]}): {v["incidencia"]} — {v["fuente"]} {v["referencia"]}' for v in urg[:100]]
    L += ['', f'Detalle completo: incidencias-{TAG}.csv (una fila por incidencia; columna «nueva»).', '', '## Registro', ''] + ['- ' + x for x in LOG]
    open(os.path.join(a.salida, f'resumen-{TAG}.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    json.dump({'fecha': ahora, 'modo': a.modo, 'base': base, 'urgentes': len(urg), 'nuevas': len(nuevas), 'abiertas': len(filas)},
              open(os.path.join(a.salida, f'ultimo-{TAG}.json'), 'w'), ensure_ascii=False)
    print('\n'.join(L[:12]))

if __name__ == '__main__':
    main()
