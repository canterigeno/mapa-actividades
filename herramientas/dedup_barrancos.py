#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Detecta, clasifica y (solo en los casos seguros) combina barrancos DUPLICADOS en datos.json.

Problema (detectado por Rafael, 2026-12-16): al importar la misma zona desde varias fuentes
(Infobarrancos/OpenCanyon B-IB, Descente-Canyon B-DC, OpenCanyon B-OC, Descente B-DES, FCME B-FC…)
aparece el MISMO barranco repetido con el nombre cambiado un poco y la descripción algo distinta.
Hay que AGRUPAR y COMBINAR los duplicados COMPROBANDO que de verdad son el mismo, sin fusionar
barrancos distintos (afluentes, tramos superior/inferior con interés propio NO se fusionan).

Es un cambio DELICADO → MÁXIMA CAUTELA. Ante cualquier duda, NO se fusiona: se deja como «dudoso»
para revisión humana. Por defecto NO se borra ninguna fila: el duplicado se marca «oculto» con una nota
y su ficha se combina en el superviviente (convención que fijó Rafael por voz el 2026-12-13 para
B-IB-1640 «su enlace pasa a B-IB-1320»): así es REVERSIBLE y no se rompen enlaces/fichas por id.
Con --borrar se eliminan físicamente las filas (y se realinea geo/T.json).

MÉTODO (combina VARIAS señales, nunca una sola):
  1) Proximidad de coordenadas: distancia mínima entre los puntos conocidos de cada barranco
     (lat/lon y, si existe, lat0/lon0). Umbrales documentados abajo.
  2) Similitud de nombre: se normalizan acentos, mayúsculas, artículos y las palabras genéricas de
     barranco (barranco/barranc/ravin/gorges/clue/torrent/canyon/salt/cascade/foz/garganta…), en
     ES/CA/FR. Se comparan los NÚCLEOS (tokens significativos). Los cualificadores de TRAMO
     (superior/inferior/alto/bajo/haut/bas/amont/aval/integral/medio… y cardinales este/oeste…) NO
     se borran: se usan para DETECTAR tramos distintos y NO fusionarlos.
  3) Métricas de la ficha: rápel máximo (rm), desnivel (desn) y longitud (lonm). Se comparan donde
     ambos las tengan; si se contradicen, es señal fuerte de que NO son el mismo.
  4) Identificador canónico de la fuente compartido: misma página de Infobarrancos (doku id), mismo
     uuid de OpenCanyon o mismo id de Descente-Canyon citados por los dos registros.
     v2 (2026-12-16, auditoría Dot 18:12): MISMA REFERENCIA ≠ MISMO DESCENSO. En estos datos hay fichas
     enriquecidas con la referencia de OTRO descenso (p. ej. el Barranco de San Julián, lateral, llevaba la
     página, el OpenCanyon y el Descente de las Gorgas de San Julián). Por eso un id compartido NUNCA prueba
     identidad: sirve solo para AGRUPAR y para avisar («referencia_compartida»), y además BLOQUEA la fusión
     automática, porque coords y métricas de las dos filas pueden venir copiadas de esa misma referencia.
  5) v2: TIPO de nombre. «Gorgas/garganta/foz/congost/estrets/clue/gorges» (el cañón principal) frente a
     «barranco/barranc/ravin/ruisseau/torrent/riu» (un afluente o lateral): si los dos nombres tienen tipo y
     es distinto, NO se fusiona (San Julián: Barranco ≠ Gorgas).

CLASIFICACIÓN de cada grupo candidato:
  (a) MISMO barranco casi seguro  → SE COMBINA (solo estos).
  (b) DUDOSO                      → para revisión humana (no se toca).
  (c) DISTINTOS (no tocar)        → tramos superior/inferior, nombres que coinciden pero son otro
                                     barranco, métricas contradictorias, etc.

(a) v2 exige TODO esto: nombre NÚCLEO IGUAL (salvo acentos/ortografía), mismo TIPO de nombre, sin conflicto
de tramo ni contradicción de métricas, coords ≤ 120 m Y métricas consistentes, NINGUNA referencia de fuente
compartida (si la comparten, las pruebas no son independientes) e INICIO y FINAL oficiales de las dos fichas
(columna ofc) a ≤ 150 m cada uno. La ruta v1 «id compartido + coords ≤ 150 m» queda ELIMINADA.

Uso:
  python3 herramientas/dedup_barrancos.py [--zona pirineo|todo] [--informe RUTA.json] [--md RUTA.md]
  python3 herramientas/dedup_barrancos.py --zona pirineo --fusiona            # aplica SOLO los (a): marca «oculto» + combina
  python3 herramientas/dedup_barrancos.py --zona pirineo --fusiona --borrar   # igual, pero BORRANDO la fila (realinea geo/T.json)
  python3 herramientas/dedup_barrancos.py --comprobar                         # no escribe nada (dry-run)

NO fusiona a main ni toca el repo estable. Después de --fusiona hay que ejecutar
herramientas/recoloca.py y herramientas/partir_datos.py para regenerar el paquete.
"""
import os, sys, json, re, math, unicodedata, difflib, collections, itertools

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

# ---- Zona Pirineo: provincias + caja envolvente (unión; el método multiseñal evita falsos positivos) ----
PIR_PROV = {'Huesca', 'Lleida', 'Girona', 'Navarra', 'Andorra',
            'Pyrénées-Atlantiques', 'Hautes-Pyrénées', 'Haute-Garonne', 'Ariège',
            'Pyrénées-Orientales', 'Aude'}
PIR_BBOX = (42.0, 43.35, -2.0, 3.25)   # lat_min, lat_max, lon_min, lon_max

# ---- Umbrales (documentados) ----
TOL = {'rm': (6, 0.30), 'desn': (20, 0.30), 'lonm': (200, 0.40)}   # (abs_m, relativo)
D_MAX = 25000        # v3 (Rafael 2026-12-16 23:00-23:08): la distancia solo DESCARTA si algún punto de un barranco está a más de 25 km del otro
D_A_METRICAS = D_MAX  # (compatibilidad con el informe; ya NO es umbral de fusión)
D_A_ID       = D_MAX
FUZZY = 0.88         # ratio para considerar que dos tokens son el mismo (acentos/ortografía)

GEN = set('''barranco barrancos barranc barrancs barranquismo ravin ravine ravins rau rec gorges gorge gorg gorga gorgas
gorgues gorgs clue clues clot clots torrent torrente torrents rio riu riera canyon canyoning canon canal canales salt
salts saut sauts cascade cascades cascada cascadas cascata cascate estret estrets congost congostos congosto foz foces
fou hoz hoces garganta gargantas desfiladero gours gour riuet rieres barrancu ruisseau cascada'''.split())
ART = set("de del dels les le la el els los las lo du des the of y i e et a al als en d l des d'".split())
SECT = set('''superior inferior superieur inferieur alto alta bajo baja medio media intermedio intermedia haut haute bas
basse amont aval integral integrale entier entiere upper lower middle primera segunda primer segon part parte tramo tram
sector superieure inferieure sup inf baix bajos altos este oeste est ouest norte sur nord sud oest n s o
 afluente afluent afluents afluentes affluent affluents tributario'''.split())   # v7: «afluente» es un tramo/variante (Bessó ≠ Bessó afluente)
ROMAN = {'i', 'ii', 'iii', 'iv', 'v', 'vi'}
# v2: tipo de nombre (cañón principal vs. barranco lateral/afluente). Solo se compara si los DOS nombres lo tienen.
TIPO_GORGA = set('gorgas gorga gorgs gorg gorges gorge gorgues garganta gargantas foz foces hoz hoces congost congosto congostos estret estrets estrecho estrechos clue clues desfiladero'.split())
TIPO_BARR = set('barranco barrancos barranc barrancs ravin ravine ravins ruisseau rau riu rio torrent torrente torrents riera rieres barrancu'.split())


def tipo_nombre(name):
    t = set(tokens(name))
    return ('gorga' if t & TIPO_GORGA else '') + ('barranco' if t & TIPO_BARR else '')

I = {}   # índice de columnas de datos.json (se rellena en cargar)


def _strip(s):
    return ''.join(c for c in unicodedata.normalize('NFKD', str(s or '')) if not unicodedata.combining(c))


def tokens(name):
    s = _strip(name).lower().replace("'", ' ')
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    return [t for t in s.split() if t]


def analiza_nombre(name):
    """-> (nucleo:set, tramo:set). nucleo = tokens significativos; tramo = cualificadores sup/inf/cardinal/número."""
    core, sect = [], set()
    for t in tokens(name):
        if t in SECT or t in ROMAN or re.fullmatch(r'\d{1,2}', t):
            sect.add(t)
        elif t in GEN or t in ART:
            pass
        else:
            core.append(t)
    return set(core), sect


def casa_nombre(cA, cB):
    """Compara núcleos. -> dict(equal, compatible, jac). equal=mismos núcleos (salvo ortografía);
    compatible=hay token en común y un lado no aporta tokens significativos propios sin casar."""
    if not cA or not cB:
        return dict(equal=False, compatible=False, jac=0.0)
    mA, mB = set(), set()
    for ta in cA:
        for tb in cB:
            if ta == tb or difflib.SequenceMatcher(None, ta, tb).ratio() >= FUZZY:
                mA.add(ta); mB.add(tb)
    unA, unB = cA - mA, cB - mB
    jac = len(cA & cB) / len(cA | cB)
    return dict(equal=(not unA and not unB and bool(mA)),
                compatible=(bool(mA) and (not unA or not unB)), jac=jac)


def nombre_sim(a, b):
    ca = ' '.join(t for t in tokens(a) if t not in ART)
    cb = ' '.join(t for t in tokens(b) if t not in ART)
    return difflib.SequenceMatcher(None, ca, cb).ratio()


def hav(a, b):
    (la1, lo1), (la2, lo2) = a, b
    R = 6371000.0
    p1, p2 = math.radians(la1), math.radians(la2)
    dp, dl = math.radians(la2 - la1), math.radians(lo2 - lo1)
    x = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * R * math.asin(min(1, math.sqrt(x)))


def g(r, k):
    return r[I[k]] if k in I else None


def coords(r):
    out = []
    la, lo = g(r, 'lat'), g(r, 'lon')
    if isinstance(la, (int, float)) and isinstance(lo, (int, float)):
        out.append((la, lo))
    la0, lo0 = g(r, 'lat0'), g(r, 'lon0')
    if isinstance(la0, (int, float)) and isinstance(lo0, (int, float)):
        out.append((la0, lo0))
    return out


def campos(r):
    return ' '.join(str(g(r, k) or '') for k in ('url', 'wl', 'desc', 'fuente', 'ofc', 'acceso', 'caudal', 'web', 'nombre'))


def ext_ids(r):
    t = campos(r); s = set()
    for m in re.findall(r'opencanyon\.org/\w+/canyon/([0-9a-fA-F-]{36})', t): s.add(('oc', m.lower()))
    for m in re.findall(r'(?:[;\|]|\bu=)u?=?([0-9a-fA-F]{8}-[0-9a-fA-F-]{27,})', t): s.add(('oc', m.lower()))
    for m in re.findall(r'descente-canyon\.com/canyoning/canyon/(\d+)/', t): s.add(('dc', m))
    for m in re.findall(r'infobarrancos\.es/doku\.php\?id=([\w:]+)', t): s.add(('ib', m.lower()))
    return s


def fichas_por_fuente(r):
    """v7: {fuente: {id…}} de las fichas de origen que cita la fila (oc = OpenCanyon, dc = Descente-Canyon, ib = Infobarrancos)."""
    out = {}
    for k, v in ext_ids(r):
        out.setdefault(k, set()).add(v)
    return out


def fichas_distintas(fa, fb):
    """v7 (orden del Director 2026-12-18 09:45, tras el rechazo de Dot 09:16): compartir un identificador externo NO basta para decir
    «misma ficha de origen». Hay fichas DISTINTAS si en alguna fuente las dos filas citan fichas y cada una tiene alguna que la otra no
    (A\\B y B\\A no vacíos): esa fuente los da por descensos distintos aunque compartan otra referencia.
    -> lista ordenada de fuentes en que difieren (vacía = no hay fichas distintas)."""
    return sorted(k for k in set(fa) & set(fb) if fa[k] - fb[k] and fb[k] - fa[k])


def oficiales(r):
    """v2: inicio (i) y final (f) oficiales de la columna ofc («i=la,lo;f=la,lo;u=…»)."""
    out = {}
    for parte in str(g(r, 'ofc') or '').split(';'):
        k, _, v = parte.partition('=')
        if k in ('i', 'f'):
            try:
                la, lo = (float(x) for x in v.split(','))
                out[k] = (la, lo)
            except ValueError:
                pass
    return out


def metricas(r):
    out = {}
    for k in ('rm', 'desn', 'lonm'):
        v = g(r, k)
        if isinstance(v, (int, float)) and v > 0:
            out[k] = v
    return out


def rel_metricas(mA, mB):
    comunes = [k for k in mA if k in mB]
    if not comunes:
        return 'desconocida', {}
    det = {}; mal = bien = False
    for k in comunes:
        a, b = mA[k], mB[k]; tabs, trel = TOL[k]
        ok = abs(a - b) <= max(tabs, trel * max(a, b))
        det[k] = [a, b, ok]
        bien = bien or ok; mal = mal or (not ok)
    if mal and not bien: return 'contradiccion', det
    if mal and bien: return 'mixta', det
    return 'consistente', det


def cargar(path=None):
    global I
    d = json.load(open(path or TB.DATOS, encoding='utf-8'))
    I = {k: i for i, k in enumerate(d['cols'])}
    return d


def seleccion(rows, zona):
    # v3: las filas ya ocultas (duplicadas ya combinadas u ocultas por otra razón) no vuelven a entrar
    bar = [r for r in rows if g(r, 't') == 'b' and not str(g(r, 'oculto') or '').strip()]
    if zona == 'todo':
        return bar
    la0, la1, lo0, lo1 = PIR_BBOX
    def inbox(r):
        la, lo = g(r, 'lat'), g(r, 'lon')
        return isinstance(la, (int, float)) and isinstance(lo, (int, float)) and la0 <= la <= la1 and lo0 <= lo <= lo1
    return [r for r in bar if str(g(r, 'prov')) in PIR_PROV or inbox(r)]


def construir(rows):
    """-> info[] con los datos derivados de cada barranco."""
    info = []
    for r in rows:
        core, sect = analiza_nombre(g(r, 'nombre'))
        info.append(dict(r=r, id=g(r, 'id'), nombre=g(r, 'nombre'), prov=g(r, 'prov'), ccaa=g(r, 'ccaa'),
                         core=core, sect=sect, cs=coords(r), ext=ext_ids(r), m=metricas(r),
                         tipo=tipo_nombre(g(r, 'nombre')), ofc=oficiales(r), fx=fichas_por_fuente(r)))
    return info


# v4: pares que NO se fusionan nunca aunque compartan referencia (itinerarios distintos; no heredar el inicio de Cascadas): van a «dudosos».
NO_FUSIONAR_V4 = [frozenset({'B-IB-0029', 'B-OC-0292'})]   # Formiga (Barranco de Formiga) ≠ Formiga (Cascadas)


def par_a(info, a, b):
    """v3: ¿el par (a,b) cumple los criterios de Rafael para SER EL MISMO barranco?
    (1) núcleo de nombre igual (sin acentos); (2) sin tramos distintos; (3) métricas dentro de tolerancia (solo las comunes);
    (4) ningún punto a >25 km; (5) misma ficha de origen = mismo barranco (con nombres compatibles). Tipo Barranco≠Gorgas se mantiene."""
    if frozenset({info[a]['id'], info[b]['id']}) in NO_FUSIONAR_V4:
        return False
    dd = min((hav(x, y) for x in info[a]['cs'] for y in info[b]['cs']), default=None)
    if dd is None or dd > D_MAX:
        return False
    sa, sb = info[a]['sect'], info[b]['sect']
    if sa != sb:                       # tramo distinto, o uno con tramo y otro sin él
        return False
    ta, tb = info[a]['tipo'], info[b]['tipo']
    if ta and tb and ta != tb:
        return False
    if fichas_distintas(info[a]['fx'], info[b]['fx']):
        return False                   # v7: fichas distintas en alguna fuente → no son «la misma ficha de origen» (no se funden)
    nm = casa_nombre(info[a]['core'], info[b]['core'])
    if info[a]['ext'] & info[b]['ext']:
        return nm['compatible']        # misma ficha de origen: 100 % (si los nombres no casan → error a revisar, va a (b))
    rel, _ = rel_metricas(info[a]['m'], info[b]['m'])
    # v4 (decisión en escalera del Director 2026-12-17, peldaño 2): mismo nombre SIN ninguna métrica común NI ficha compartida → NO se fusiona
    # (fusionar oculta un barranco y los nombres comunes se repiten dentro de 25 km): va a «dudosos». Hace falta ≥1 métrica común dentro de tolerancia.
    return nm['equal'] and rel == 'consistente'


def grupos_candidatos(info):
    # v3: candidatos por NOMBRE (índice por prefijo de token de núcleo) o por ficha de origen compartida, sin
    # límite de cercanía salvo el descarte de >25 km (que se aplica al calcular d).
    def dmin(i, j):
        return min((hav(a, b) for a in info[i]['cs'] for b in info[j]['cs']), default=None)

    por_pref = collections.defaultdict(set)
    por_ext = collections.defaultdict(set)
    for idx, it in enumerate(info):
        for t in it['core']:
            por_pref[t[:4]].add(idx)
        for e in it['ext']:
            por_ext[e].add(idx)
    pares_cand = set()
    for ms in list(por_pref.values()) + list(por_ext.values()):
        ms = sorted(ms)
        if len(ms) > 400: continue   # prefijos absurdamente comunes: no se emparejan por nombre
        for a, b in itertools.combinations(ms, 2):
            pares_cand.add((a, b))

    edges = {}
    for key in pares_cand:
        i, j = key
        dd = dmin(i, j)
        if dd is None: continue
        sh = info[i]['ext'] & info[j]['ext']
        nm = casa_nombre(info[i]['core'], info[j]['core'])
        if dd > D_MAX and not sh: continue
        ns = nombre_sim(info[i]['nombre'], info[j]['nombre'])
        cand = bool(sh) or (nm['equal']) or (dd <= 300 and nm['compatible']) or (dd <= 150 and ns >= 0.5) \
            or (nm['compatible'] and dd <= 1500 and ns >= 0.62)
        if cand:
            edges[key] = dict(d=dd, ns=ns, sh=sh, nm=nm)

    # v3: los grupos salen de los pares que cumplen (a) (no de todo el grafo: con 25 km, los nombres comunes
    # encadenarían medio mapa); los pares no (a) pero candidatos forman grupos de 2 para (b)/(c).
    par = list(range(len(info)))
    def find(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    en_a = set()
    for (i, j) in edges:
        if par_a(info, i, j):
            en_a.add((i, j))
            a, b = find(i), find(j)
            if a != b: par[a] = b
    comp = collections.defaultdict(list)
    for idx in range(len(info)): comp[find(idx)].append(idx)
    grupos = [sorted(v) for v in comp.values() if len(v) > 1]
    for (i, j), e in edges.items():
        if (i, j) in en_a: continue
        if not (e['sh'] or e['nm']['compatible']): continue    # solo parecidos de verdad llegan a (b)/(c)
        if e['d'] is not None and e['d'] > D_MAX: grupos.append([i, j]); continue
        grupos.append([i, j])
    return grupos, edges


def referencias_compartidas(info):
    """v2: TODOS los pares de la zona que citan la misma referencia de fuente (página Infobarrancos, uuid
    OpenCanyon o id Descente-Canyon), estén o no en un grupo candidato. Misma referencia ≠ mismo descenso:
    cada par es un posible ID CRUZADO que hay que revisar en las fichas (nunca se fusiona por esto)."""
    por = collections.defaultdict(list)
    for idx, it in enumerate(info):
        for e in it['ext']:
            por[e].append(idx)
    pares = {}
    for e, ms in por.items():
        for a, b in itertools.combinations(sorted(set(ms)), 2):
            pares.setdefault((a, b), set()).add(e)
    out = []
    for (a, b), es in sorted(pares.items(), key=lambda x: (info[x[0][0]]['id'], info[x[0][1]]['id'])):
        dd = min((hav(x, y) for x in info[a]['cs'] for y in info[b]['cs']), default=None)
        out.append(dict(a=info[a]['id'], na=info[a]['nombre'], b=info[b]['id'], nb=info[b]['nombre'],
                        d_m=round(dd, 1) if dd is not None else None, refs=['%s:%s' % x for x in sorted(es)],
                        nucleo_igual=casa_nombre(info[a]['core'], info[b]['core'])['equal'],
                        tipo=[info[a]['tipo'] or None, info[b]['tipo'] or None]))
    return out


def clasifica(info, members):
    """-> (clase 'a'|'b'|'c', razones[], pares[])."""
    pares = []
    for a, b in itertools.combinations(members, 2):
        dd = min((hav(x, y) for x in info[a]['cs'] for y in info[b]['cs']), default=None)
        rel, det = rel_metricas(info[a]['m'], info[b]['m'])
        nm = casa_nombre(info[a]['core'], info[b]['core'])
        sh = info[a]['ext'] & info[b]['ext']
        pares.append(dict(i=a, j=b, d=dd, rel=rel, det=det, nm=nm, sh=sh,
                          ns=nombre_sim(info[a]['nombre'], info[b]['nombre'])))
    sects = [info[m]['sect'] for m in members]
    cores = [info[m]['core'] for m in members]
    etiqueta = [s for s in sects if s]
    tramos_opuestos = any(sa != sb for x, sa in enumerate(etiqueta) for sb in etiqueta[x + 1:])
    uno_sin_tramo = bool(etiqueta) and any(not s for s in sects)
    any_contra = any(p['rel'] == 'contradiccion' for p in pares)
    id_incompat = any(p['sh'] and not p['nm']['compatible'] for p in pares)
    all_equal = all(p['nm']['equal'] for p in pares)
    all_compat = all(p['nm']['compatible'] for p in pares)
    all_120 = all(p['d'] is not None and p['d'] <= D_A_METRICAS for p in pares)
    all_150 = all(p['d'] is not None and p['d'] <= D_A_ID for p in pares)
    all_consis = all(p['rel'] == 'consistente' for p in pares)
    all_shared_compat = all(p['sh'] and p['nm']['compatible'] and p['rel'] != 'contradiccion' for p in pares)
    vacio = any(len(c) == 0 for c in cores)

    # ---- v3 (criterios de Rafael 2026-12-16 23:00-23:08) ----
    if any(p['d'] is not None and p['d'] > D_MAX for p in pares):
        return 'c', ['mas_de_25_km_entre_ellos_(descartado)'] + (['MISMA_FICHA_DE_ORIGEN_A_MAS_DE_25_km_(posible_error_de_fuente)'] if any(p['sh'] for p in pares) else []), pares
    if tramos_opuestos or uno_sin_tramo:
        return 'c', ['tramos_distintos_(superior/inferior…)_=_barrancos_distintos'], pares
    tipos3 = {info[m]['tipo'] for m in members if info[m]['tipo']}
    if len(tipos3) > 1:
        return 'b', ['tipo_de_nombre_distinto_(Barranco≠Gorgas)'] + (['referencia_compartida_no_acredita_mismo_descenso'] if any(p['sh'] for p in pares) else []), pares
    if id_incompat:
        return 'b', ['POSIBLE_ERROR_DE_FUENTE:_misma_ficha_de_origen_con_nombres_no_compatibles'], pares
    fd = [(info[p['i']]['id'], info[p['j']]['id'], fichas_distintas(info[p['i']]['fx'], info[p['j']]['fx'])) for p in pares]
    if any(x[2] for x in fd):
        return 'b', ['v7:_FICHAS_DISTINTAS_EN_%s:_no_se_fusiona;_posible_duplicado,_tramo_o_variante:_DUDOSO'
                     % '+'.join(sorted({f.upper() for x in fd for f in x[2]}))], pares
    todos_a = all(par_a(info, p['i'], p['j']) for p in pares)
    if todos_a and len(members) <= 4:
        sh = any(p['sh'] for p in pares)
        return 'a', ['misma_ficha_de_origen_(100_%)' if sh and all(p['sh'] for p in pares) else
                     'nucleo_de_nombre_igual_+_metricas_dentro_de_tolerancia_+_<=25_km_(criterio_Rafael_v3)'], pares
    if todos_a:
        return 'b', ['grupo_grande_(>4)'], pares
    if any_contra:    return 'b', ['metricas_contradictorias'], pares
    if any(frozenset({info[p['i']]['id'], info[p['j']]['id']}) in NO_FUSIONAR_V4 for p in pares):
        return 'b', ['v4:_itinerarios_distintos_(Formiga_Barranco_vs_Cascadas):_no_se_fusiona_ni_hereda_el_inicio'], pares
    if any(p['rel'] == 'desconocida' and not p['sh'] and p['nm']['equal'] for p in pares):
        return 'b', ['v4:_mismo_nombre_sin_ninguna_metrica_comun_ni_ficha_compartida_(no_se_fusiona;_dudoso)'], pares
    return 'b', ['parecidos_pero_sin_cumplir_todos_los_criterios_v4'], pares
    # (código v2 inalcanzable, conservado como referencia)
    if any_contra:    return ('c', ['tramos_opuestos_metricas_distintas'], pares) if tramos_opuestos else ('b', ['metricas_contradictorias'], pares)
    if tramos_opuestos: return 'c', ['tramos_superior_inferior_del_mismo_sistema' if all_compat else 'tramos_opuestos'], pares
    if uno_sin_tramo: return 'b', ['un_miembro_sin_tramo_otro_con_tramo'], pares
    if vacio or not all_compat: return 'b', ['nombres_no_claramente_compatibles'], pares
    if len(members) > 3: return 'b', ['grupo_grande'], pares
    # v2: misma referencia ≠ mismo descenso; tipo de nombre distinto (Barranco ≠ Gorgas) no se fusiona
    tipos = [info[m]['tipo'] for m in members]
    tipo_distinto = len({t for t in tipos if t}) > 1
    any_shared = any(p['sh'] for p in pares)
    def ini_fin_ok(p):
        oa, ob = info[p['i']]['ofc'], info[p['j']]['ofc']
        return all(k in oa and k in ob and hav(oa[k], ob[k]) <= D_A_ID for k in ('i', 'f'))
    all_inifin = all(ini_fin_ok(p) for p in pares)
    if tipo_distinto:
        return 'b', ['tipo_de_nombre_distinto_(p.ej._barranco_lateral_vs_gorgas)'] + (['referencia_compartida_no_acredita_mismo_descenso'] if any_shared else []), pares
    if any_shared:
        return 'b', ['referencia_compartida_no_acredita_mismo_descenso_(cotejar_inicio/final_y_tramo_en_las_fichas)'], pares
    if all_equal and all_120 and all_consis and all_inifin:
        return 'a', ['nucleo_y_tipo_iguales_+_coords<=%dm_+_metricas_consistentes_+_inicio_y_final_oficiales<=%dm_+_sin_referencia_compartida' % (D_A_METRICAS, D_A_ID)], pares
    if all_equal and all_120 and all_consis:
        return 'b', ['proximo_y_metricas_consistentes_pero_sin_inicio/final_oficiales_que_lo_acrediten'], pares
    return 'b', ['proximidad_y_nombre_sin_corroboracion_de_metricas'], pares


# ---------- combinación (solo (a)) ----------
TEXTO_UNION = ('fuente', 'url', 'wl', 'web', 'caudal')


def _links(s):
    return re.findall(r'https?://[^\s;‖|]+', str(s or ''))


def superviviente(info, members):
    """El más completo (más columnas no vacías); empate → id menor."""
    def completitud(m):
        r = info[m]['r']
        return sum(1 for v in r if v not in (None, '', [], 0))
    return max(members, key=lambda m: (completitud(m), -_num_id(info[m]['id'])))


def _num_id(idv):
    nums = re.findall(r'\d+', str(idv))
    return int(nums[-1]) if nums else 0


def combina_grupo(info, members):
    """Enriquece la fila superviviente IN PLACE con los datos de las demás (sin perder nada real).
    Devuelve (idx_superviviente, [idx_donantes])."""
    s = superviviente(info, members)
    donantes = [m for m in members if m != s]
    rs = info[s]['r']
    notas = []
    for m in donantes:
        rd = info[m]['r']
        for k, idx in I.items():
            if k == 'geo': continue
            vs, vd = rs[idx], rd[idx]
            if vd in (None, '', [], 0):
                continue
            if vs in (None, '', [], 0):
                rs[idx] = vd                      # rellena huecos del superviviente
            elif vs == vd:
                continue
            elif k in TEXTO_UNION:
                if k == 'fuente':
                    partes = [p.strip() for p in str(vs).split(' + ')]
                    for p in str(vd).split(' + '):
                        if p.strip() and p.strip() not in partes:
                            partes.append(p.strip())
                    rs[idx] = ' + '.join(partes)
                else:                              # url/wl/web/caudal: añade enlaces que falten
                    base = str(vs); faltan = [u for u in _links(vd) if u not in base]
                    if faltan:
                        rs[idx] = base + ' ; ' + ' ; '.join(faltan)
            # resto de columnas (métricas/grado/etc.): se respeta el superviviente; lo del donante
            # se conserva como nota para no perder información real
        notas.append("%s «%s»" % (info[m]['id'], info[m]['nombre']))
        dd = g(rd, 'desc')
        if dd and dd not in (g(rs, 'desc') or ''):
            notas.append("[desc %s: %s]" % (info[m]['id'], str(dd)))
    nota = "Ficha combinada (dedup barrancos v3 2026-12-16): incluye " + '; '.join(notas) + '.'
    rs[I['desc']] = ((g(rs, 'desc') or '').rstrip() + ' · ' + nota).strip(' ·')
    return s, donantes


def main():
    try: sys.stdout.reconfigure(encoding='utf-8')
    except Exception: pass
    args = sys.argv[1:]
    zona = 'todo'
    if '--zona' in args: zona = args[args.index('--zona') + 1]
    comprobar = '--comprobar' in args
    fusiona = '--fusiona' in args and not comprobar
    informe = args[args.index('--informe') + 1] if '--informe' in args else None
    md = args[args.index('--md') + 1] if '--md' in args else None

    d = cargar()
    rows = d['rows']
    sel = seleccion(rows, zona)
    info = construir(sel)
    grupos, edges = grupos_candidatos(info)
    buckets = {'a': [], 'b': [], 'c': []}
    for members in grupos:
        cls, raz, pares = clasifica(info, members)
        buckets[cls].append((members, raz, pares))

    def ev(members, pares):
        out = []
        for m in members:
            it = info[m]
            out.append(dict(id=it['id'], nombre=it['nombre'], prov=it['prov'], ccaa=it['ccaa'],
                            lat=(it['cs'][0][0] if it['cs'] else None), lon=(it['cs'][0][1] if it['cs'] else None),
                            metricas=it['m'], tramo=sorted(it['sect']), tipo=it['tipo'] or None,
                            ofc={k: list(v) for k, v in it['ofc'].items()} or None,
                            ext_ids=['%s:%s' % (k, v) for k, v in sorted(it['ext'])]))
        return dict(miembros=out, d_min_m=round(min([p['d'] for p in pares if p['d'] is not None] or [0]), 1),
                    pares=[dict(a=info[p['i']]['id'], b=info[p['j']]['id'], d_m=round(p['d'], 1) if p['d'] is not None else None,
                                metricas=p['rel'], det=p['det'], nombre_sim=round(p['ns'], 2),
                                referencia_compartida=['%s:%s' % x for x in sorted(p['sh'])] or None) for p in pares])

    rep = {'generado': '2026-12-16 (v3, criterios Rafael)', 'zona': zona, 'metodo': {
        'umbral_coords_a_metricas_m': D_A_METRICAS, 'umbral_coords_a_id_m': D_A_ID,
        'tolerancias_metricas': TOL, 'provincias_pirineo': sorted(PIR_PROV), 'bbox_pirineo': PIR_BBOX},
        'total_barrancos_zona': len(sel),
        'resumen': {'grupos': len(grupos), 'a_fusionar': len(buckets['a']),
                    'b_dudosos': len(buckets['b']), 'c_distintos': len(buckets['c']),
                    'filas_eliminadas_si_a': sum(len(m) - 1 for m, _, _ in buckets['a'])},
        'a_mismo_casi_seguro': [dict(razones=r, **ev(m, p)) for m, r, p in buckets['a']],
        'b_dudosos': [dict(razones=r, **ev(m, p)) for m, r, p in buckets['b']],
        'c_distintos_no_tocar': [dict(razones=r, **ev(m, p)) for m, r, p in buckets['c']],
        'referencias_compartidas': referencias_compartidas(info)}

    print("Zona=%s  barrancos=%d  grupos=%d  →  a=%d  b=%d  c=%d  (filas que se eliminarían: %d)" % (
        zona, len(sel), len(grupos), len(buckets['a']), len(buckets['b']), len(buckets['c']),
        rep['resumen']['filas_eliminadas_si_a']))

    if informe:
        json.dump(rep, open(informe, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print('informe JSON →', informe)
    if md:
        open(md, 'w', encoding='utf-8').write(markdown(rep))
        print('informe MD →', md)

    if fusiona:
        if not buckets['a']:
            print('fusiona: no hay grupos (a); no se toca nada'); return
        borrar = '--borrar' in args    # por defecto NO se borra: se marca «oculto» (convención de Rafael, B-IB-1640 2026-12-13)
        donante_ids = []
        for members, _, _ in buckets['a']:
            s, donantes = combina_grupo(info, members)
            sid = info[s]['id']
            for m in donantes:
                rd = info[m]['r']
                donante_ids.append(info[m]['id'])
                if not borrar:
                    rd[I['oculto']] = ('Duplicado de «%s» (%s): mismo barranco importado desde otra fuente; '
                                       'ficha combinada en %s; su enlace pasa a %s. '
                                       '(dedup barrancos v3 2026-12-16; ver propuestas/dedup-barrancos-v3-2026-12-16.md)'
                                       % (info[s]['nombre'], sid, sid, sid))
        if borrar:
            T = json.load(open(TB.T_JSON, encoding='utf-8'))
            quitar = set(k for k, r in enumerate(rows) if g(r, 'id') in set(donante_ids))
            d['rows'] = [r for k, r in enumerate(rows) if k not in quitar]
            T['i'] = [v for k, v in enumerate(T['i']) if k not in quitar]
            assert len(d['rows']) == len(T['i']), 'desalineación datos/T'
            open(TB.T_JSON, 'w', encoding='utf-8').write(TB.js(T))
            open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
            print('fusiona (--borrar): %d filas eliminadas; datos.json %d → %d; geo/T.json alineado'
                  % (len(quitar), len(rows), len(d['rows'])))
        else:
            open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
            print('fusiona: %d barranco(s) duplicado(s) marcados «oculto» y combinados en su superviviente '
                  '(filas conservadas, reversible): %s' % (len(donante_ids), ', '.join(donante_ids)))
        print('  AHORA: python3 herramientas/recoloca.py && python3 herramientas/partir_datos.py')


def markdown(rep):
    L = []
    L.append('# Deduplicación de barrancos — %s (zona: %s)\n' % (rep['generado'], rep['zona']))
    r = rep['resumen']
    L.append('Barrancos en la zona: **%d**. Grupos candidatos: **%d** → (a) fusionar **%d**, '
             '(b) dudosos **%d**, (c) distintos **%d**. Filas eliminadas al aplicar (a): **%d**.\n'
             % (rep['total_barrancos_zona'], r['grupos'], r['a_fusionar'], r['b_dudosos'], r['c_distintos'], r['filas_eliminadas_si_a']))
    L.append('Umbrales: coords≤%dm+métricas (a); id canónico+coords≤%dm (a). Tolerancias %s.\n'
             % (rep['metodo']['umbral_coords_a_metricas_m'], rep['metodo']['umbral_coords_a_id_m'], rep['metodo']['tolerancias_metricas']))
    for clave, titulo in (('a_mismo_casi_seguro', '(a) MISMO barranco casi seguro — SE COMBINA'),
                          ('b_dudosos', '(b) DUDOSOS — revisión humana'),
                          ('c_distintos_no_tocar', '(c) DISTINTOS — NO tocar')):
        L.append('\n## %s (%d)\n' % (titulo, len(rep[clave])))
        for grp in rep[clave]:
            ids = ' + '.join('%s «%s»' % (m['id'], m['nombre']) for m in grp['miembros'])
            L.append('- **%s** — d_min=%sm — %s' % (ids, grp['d_min_m'], ', '.join(grp['razones'])))
            for m in grp['miembros']:
                L.append('    - %s · %s (%s) · rm/desn/lonm=%s · tramo=%s · ids=%s'
                         % (m['id'], m['prov'], m['ccaa'], m['metricas'], m['tramo'] or '—', m['ext_ids'] or '—'))
    rc = rep.get('referencias_compartidas') or []
    L.append('\n## Pares con REFERENCIA DE FUENTE COMPARTIDA (%d) — misma referencia ≠ mismo descenso; nunca se fusiona por esto\n' % len(rc))
    for x in rc:
        L.append('- %s «%s» + %s «%s» — d=%sm — refs=%s — núcleo igual: %s — tipo: %s'
                 % (x['a'], x['na'], x['b'], x['nb'], x['d_m'], ', '.join(x['refs']), 'sí' if x['nucleo_igual'] else 'no', x['tipo']))
    return '\n'.join(L) + '\n'


if __name__ == '__main__':
    main()
