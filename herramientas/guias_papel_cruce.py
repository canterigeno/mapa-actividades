"""Guías en papel (guias-papel.json): une guías nuevas y cruza cada guía con las fichas del mapa.
- «ids»: sitios que la guía nombra (nombre del barranco/zona/sector o su municipio) dentro de sus provincias.
- «idsz»: guías de toda una provincia/comarca (o índice de toda la comunidad): todos los sitios de esa actividad allí;
  la ficha las enseña como «guía de la zona» (puede que no traiga ese sitio concreto).
- Homónimos lejanos y coincidencias demasiado genéricas → propuestas/guias-papel-propuestas.json (no se aplican).
Uso: python3 herramientas/guias_papel_cruce.py [guias-nuevas.json ...] [--cubre cubre.json ...]
Solo datos bibliográficos y la lista de lo que cubre cada guía (nada de su contenido)."""
import json, sys, os, math, collections, re
sys.path.insert(0, os.path.dirname(__file__))
import guias_sitios as GS
from guias_sitios import norm
R = GS.R
STOP = set('barranco barrancos barranc barrancs canon canones canyon canyons canyoning gorges gorge gorga torrent torrente torrents riu rio ribera garganta foz hoz de del la las el los l d les des du le lo y i et e escuela escola zona zones sector sectores sectors escalada escalade boulder bloque bloc pared parets paret cova cueva ferrata ferrada via vies ruisseau ravin arroyo rambla superior inferior integral alto alta baja bajo sup inf cresta crestas pico pic tuca tossal punta'.split())
def core(s): return ' '.join(w for w in norm(s).split() if w not in STOP)
PROV_ALIAS = {'alicante': 'alacant alicante', 'valencia': 'valencia', 'castellon': 'castello castellon', 'bizkaia': 'bizkaia vizcaya',
  'vizcaya': 'bizkaia vizcaya', 'gipuzkoa': 'gipuzkoa guipuzcoa', 'guipuzcoa': 'gipuzkoa guipuzcoa', 'alava': 'araba alava', 'araba': 'araba alava',
  'baleares': 'illes balears', 'illes balears': 'illes balears', 'a coruna': 'a coruna', 'la coruna': 'a coruna', 'la rioja': 'la rioja', 'rioja': 'la rioja',
  'las palmas': 'las palmas', 'santa cruz de tenerife': 'santa cruz de tenerife', 'girona': 'girona', 'gerona': 'girona', 'lleida': 'lleida', 'lerida': 'lleida'}
def prov_ok(g_provs, x):
    if not g_provs: return None   # sin provincia: solo coincidencia exacta y sin homónimos
    rn = norm(x['reg']); pa = x['pais']
    for p in g_provs:
        pn = norm(p)
        if pn in ('espana', 'spain'):
            if pa == 'España': return True
            continue
        if pn == 'andorra':
            if pa == 'Andorra': return True
            continue
        a = PROV_ALIAS.get(pn, pn)
        if rn and (rn == a or a in rn or (len(rn) > 3 and rn in a)): return True
        if pn == 'navarra' and 'navarra' in rn: return True
    return False
def clase(x):
    t = x['t']
    if t == 'b': return {'barrancos'}
    if t == 'zb': return {'bloque'}
    if t == 'z': return {'escalada', 'bloque'} if (x['src'] == 'z' and 'b' in (x.get('es') or '')) or x.get('es') == 'b' else {'escalada'}
    if t == 'f': return {'ferratas'}
    if t == 'c': return {'cuevas'}
    if t == 'm': return {'alpinismo', 'esqui'}
    if t == 'n': return {'raquetas', 'esqui'} if 'raq' in (x.get('es') or '') else {'esqui', 'raquetas'}
    return set()
def km(a, b): return 111 * math.hypot(a['la'] - b['la'], (a['lo'] - b['lo']) * math.cos(math.radians(a['la'])))
# Guías de toda una provincia/comunidad o comarca (además de las nuevas con «general»: true)
GEN = {  # id: (actividades, provincias o None = las de la guía, municipios o None)
  'navarra-velazquez-2022': ('escalada',), 'euskalarria-2': ('escalada',), 'cordillera-cantabrica-5750': ('escalada',), 'roca-verde-3a': ('escalada',),
  'rocha-nai-2': ('escalada',), 'rockfax-mallorca-2020': ('escalada',), 'escalada-tenerife-2': ('escalada',), 'gran-canaria-deportiva': ('escalada',),
  'cuenca-deportiva-5': ('escalada',), 'escalada-en-castellon': ('escalada',), 'granada-deportiva-2': ('escalada',), 'escaladas-en-alicante-2': ('escalada',),
  'guia-escalada-malaga': ('escalada',), 'escalar-en-cadiz': ('escalada',), 'lleida-climbs-4': ('escalada',), 'tarragona-climbs-3': ('escalada',),
  'zamora-escalada-roca': ('escalada',), 'costa-blanca-climbs-2': ('escalada',), 'boulder-asturias': ('bloque',), 'boulder-galicia-norte': ('bloque',),
  'escalada-navarra-guia-completa-2009': ('escalada',), 'guia-escalada-alava': ('escalada',), 'escalar-en-palencia': ('escalada',), 'salamanca-guia-escalada': ('escalada',),
  'escaladas-comunidad-madrid': ('escalada',), 'andalucia-deportiva-desnivel': ('escalada',), 'escalada-en-la-rioja-ii': ('escalada',), 'galicia-vertical': ('escalada',),
  'escalada-deportiva-zaragoza-prames': ('escalada',), 'tenerife-escalada-deportiva-turquesa': ('escalada',), 'catalunya-vertical': ('escalada',),
  # barrancos: guías de provincia/comunidad
  '40-barrancos-asturias': ('barrancos',), 'barrancos-andalucia-30': ('barrancos',), 'canones-andalucia-vol1': ('barrancos',), 'barrancos-lejano-oeste': ('barrancos',),
  'barrancos-euskal-herria-1': ('barrancos',), 'barrancos-euskal-herria-2': ('barrancos',), 'barrancs-pirineu-girona': ('barrancos',),
  'barrancos-cataluna-barrabes': ('barrancos',), 'barranquismo-en-cantabria': ('barrancos',), 'indice-barrancos-aragon': ('barrancos',),
  'barcelo-trias-illa-dels-torrents': ('barrancos',), 'descensos-barrancos-tenerife': ('barrancos',), 'barrancos-de-castellon': ('barrancos',),
  'ramblas-barrancos-teruel': ('barrancos',), 'cdsc64-gorges-canyons-pa-2022': ('barrancos',), 'pvc2-hautes-pyrenees': ('barrancos',), 'pvc3-ariege': ('barrancos',),
  'gomez-sierra-de-cuenca-1': ('barrancos',), 'liebana-descenso-barrancos': ('barrancos', None, 'Cabezón de Liébana|Camaleño|Cillorigo de Liébana|Pesaguero|Potes|Tresviso|Vega de Liébana|Peñarrubia'),
  'gredos-gargantas-barrancos': ('barrancos', ['Ávila', 'Cáceres', 'Toledo']),
  'barrancos-sistema-central': ('barrancos', ['Ávila', 'Cáceres', 'Madrid', 'Segovia', 'Guadalajara', 'Toledo', 'Salamanca']),
  'aran-barrancos': ('barrancos', None, "Naut Aran|Vielha e Mijaran|Bossòst|Les|Arres|Vilamòs|Canejan|Bausen|Es Bòrdes|Bossost"),
  'alt-urgell-barrancs-cavitats': ('barrancos', None, "La Seu d'Urgell|Organyà|Coll de Nargó|Montferrer i Castellbò|Les Valls de Valira|Alàs i Cerc|Cabó|Fígols i Alinyà|Oliana|Peramola|Josa i Tuixén|La Vansa i Fórnols|Ribera d'Urgellet|Arsèguel|Estamariu|Bassella|Pont de Bar|Les Valls d'Aguilar|Cava|El Pla de Sant Tirs|Seu d'Urgell, la|Valls de Valira, les"),
  'barrancos-ribagorza': ('barrancos', None, 'Benasque|Sahún|Castejón de Sos|Seira|Montanuy|Beranuy|Laspaúles|Bisaurri|Chía|Villanova|Sesué|Foradada del Toscar|Graus|Campo|Bonansa|Valle de Lierp|Sopeira|Arén|Isábena|Perarrúa|Puente de Montañana|Torre la Ribera|Veracruz|Capella|Santaliestra y San Quílez|El Pont de Suert|Vilaller|La Vall de Boí|Tremp|Sarroca de Bellera|Senterada|Pont de Suert, el|Vall de Boí, la'),
  'barrancos-benasque': ('barrancos', None, 'Benasque|Sahún|Castejón de Sos|Seira|Montanuy|Bisaurri|Chía|Villanova|Sesué|Laspaúles|Plan|San Juan de Plan|Gistaín'),
  'canones-barrancos-val-de-chistau': ('barrancos', None, 'Plan|San Juan de Plan|Gistaín|Saravillo'),
  'senderos-agua-rio-ara': ('barrancos', None, 'Torla-Ordesa|Broto|Fiscal|Boltaña|Fanlo'), 'senderos-agua-alto-gallego': ('barrancos', None, 'Sallent de Gállego|Panticosa|Biescas|Yésero|Hoz de Jaca|Sabiñánigo|Caldearenas'),
  'barranquismo-ainsa-alrededores': ('barrancos', None, 'Aínsa-Sobrarbe|Boltaña|Labuerda|Puértolas|Fanlo|Tella-Sin|Bielsa|Laspuña|Palo|La Fueva'),
}
for gid, pv in (('millors-ferrades-catalunya', None), ('ferratas-pirineo-prepirineo', None), ('ferratas-pirineos-lectio', None), ('ferratas-levante', None),
                ('vies-ferrades-catalunya-1', None), ('vies-ferrades-catalunya-2-arago-oriental', None), ('ferratas-de-pirineos-grandes-espacios', None)):
    GEN[gid] = ('ferratas',)
GUARA_MUN = 'Bierge|Adahuesca|Colungo|Alquézar|Casbas de Huesca|Loporzano|Nueno|Bárcabo|Sabiñánigo|Boltaña|Huesca|Igriés|Arguis|Abiego|Santa María de Dulcis|Aínsa-Sobrarbe|Caldearenas'
for gid in ('barrancos-guara-salamero', 'canyonisme-guara', 'gomez-tejero-sierra-de-guara', 'guara-total', 'biarge-salamero-canyons-guara-fr', 'biarge-salamero-huesca-sierras', 'rousseau-guara-40-descentes'):
    GEN[gid] = ('barrancos', None, GUARA_MUN)

def main(args):
    S = os.path.join(R, 'guias-papel.json'); doc = json.load(open(S, encoding='utf-8')); G = doc['guias']
    nuevas, cubres, modo = [], [], 'n'
    for a in args:
        if a == '--cubre': modo = 'c'; continue
        (nuevas if modo == 'n' else cubres).extend(json.load(open(a, encoding='utf-8')))
    isb = {re.sub(r'\D', '', g.get('isbn') or ''): g for g in G if g.get('isbn')}; ids = {g['id'] for g in G}
    tit = {norm(g['titulo']) for g in G}; añadidas = collections.Counter()
    for g in nuevas:
        k = re.sub(r'\D', '', g.get('isbn') or '')
        if (k and k in isb) or g['id'] in ids or norm(g['titulo']) in tit: continue
        acts = list(dict.fromkeys(g.get('actividades') or []))
        if 'boulder' in (g.get('estilos') or []) and 'bloque' not in acts: acts.append('bloque')
        if acts == ['bloque'] and 'deportiva' in (g.get('estilos') or []): acts.insert(0, 'escalada')
        h = {'id': g['id'], 'titulo': g['titulo'], 'autores': g.get('autores') or [], 'editorial': g.get('editorial') or '', 'anio': g.get('anio') or '',
             'isbn': g.get('isbn') or '', 'actividades': acts, 'cubre': g.get('cubre') or [], 'provincias': g.get('provincias') or [],
             'donde': [d for d in (g.get('donde') or []) if d.get('u', '').startswith('http')], 'fuentes': g.get('fuentes') or [], 'verificado': bool(g.get('verificado')), 'ids': []}
        if g.get('estilos'): h['estilos'] = g['estilos']
        if g.get('general'): GEN.setdefault(h['id'], (acts[0],))
        G.append(h); ids.add(h['id']); tit.add(norm(h['titulo'])); añadidas.update(acts[:1])
        if k: isb[k] = h
    for c in cubres:
        g = isb.get(re.sub(r'\D', '', c.get('isbn') or ''))
        if not g: continue
        for t in c.get('cubre') or []:
            if t not in g['cubre']: g['cubre'].append(t)
        for f in c.get('fuentes') or []:
            if f not in g.setdefault('fuentes', []): g['fuentes'].append(f)
    sit = GS.sitios(); por = collections.defaultdict(list)
    for x in sit:
        x['c'] = core(x['n']); x['cl'] = clase(x); x['mn'] = norm(x['mun'])
    prop = []
    for g in G:
        acts = set(g.get('actividades') or [])
        if 'esqui' in acts: acts.add('raquetas')
        cand = [x for x in sit if x['cl'] & acts]
        gp = g.get('provincias') or []
        enp = [x for x in cand if prov_ok(gp, x)] if gp else cand
        old = set(g.get('ids') or []); nuevos = set()
        for t in g.get('cubre') or []:
            tc = core(t); tn = norm(t)
            if len(tc) < 4: continue
            m, mun = [], []
            for x in enp:
                if not x['c']: continue
                if x['c'] == tc or (len(tc) >= 6 and f' {tc} ' in f" {x['c']} ") or (len(x['c']) >= 6 and f" {x['c']} " in f' {tc} '): m.append(x)
                elif x['mn'] and (x['mn'] == tn or x['mn'] == tc) and x['t'] in ('b', 'z', 'zb'): mun.append(x)
            if not gp: m = [x for x in m if x['c'] == tc]
            if m:
                lejos = max(km(a, b) for a in m for b in m) if len(m) > 1 else 0
                if lejos > 40:
                    prop.append({'guia': g['id'], 'termino': t, 'motivo': 'homónimos lejanos o coincidencia demasiado genérica', 'filas': [[x['id'], x['n'], x['reg'], x['mun']] for x in m[:12]]})
                else: nuevos.update(x['id'] for x in m)
            nuevos.update(x['id'] for x in mun)
        g['ids'] = sorted(old | nuevos)
        gz = GEN.get(g['id'])
        if gz:
            ac = {gz[0]}; pv = gz[1] if len(gz) > 1 and gz[1] else gp; mus = {norm(s) for s in gz[2].split('|')} if len(gz) > 2 and gz[2] else None
            if any(norm(p) in ('espana', 'spain') for p in pv): pv = []
            if pv or mus:
                z = [x['id'] for x in sit if x['cl'] & ac and prov_ok(pv or gp, x) and (mus is None or x['mn'] in mus) and x['id'] not in nuevos and x['id'] not in old]
                g['idsz'] = sorted(set(z))
        elif 'idsz' in g: del g['idsz']
    # resumen
    cub = set(); cubz = set()
    for g in G: cub.update(g['ids']); cubz.update(g.get('idsz', []))
    def cuenta(f):
        xs = [x for x in sit if f(x) and x['pais'] in ('España', 'Andorra')]
        a = sum(1 for x in xs if x['id'] in cub); b = sum(1 for x in xs if x['id'] not in cub and x['id'] in cubz)
        return len(xs), a, b, [x for x in xs if x['id'] not in cub and x['id'] not in cubz]
    res = {}
    for nom, f in (('barrancos', lambda x: x['t'] == 'b'), ('escalada', lambda x: x['t'] in ('z', 'zb')), ('ferratas', lambda x: x['t'] == 'f'), ('cuevas', lambda x: x['t'] == 'c')):
        n, a, b, sin = cuenta(f); res[nom] = {'total': n, 'por_nombre': a, 'guia_de_zona': b, 'sin_guia': len(sin)}
        if nom in ('escalada', 'barrancos'):
            prop.append({'tipo': f'{nom}-sin-guia', 'motivo': f'{nom} de España/Andorra sin guía en papel conocida (ni por nombre ni de su provincia/comarca); no se inventa ninguna',
                         'por_provincia': dict(collections.Counter(x['reg'] or '?' for x in sin).most_common()),
                         'filas': [[x['id'], x['n'], x['reg'], x['mun']] for x in sorted(sin, key=lambda x: (x['reg'], x['n']))]})
    print(json.dumps(res, ensure_ascii=False), 'añadidas', dict(añadidas), 'total', len(G))
    pos = {x['id']: x for x in sit}; pts = {}
    for g in G:
        a = [[round(pos[i]['la'], 4), round(pos[i]['lo'], 4), pos[i]['n'][:60]] for i in g['ids'] if i in pos and pos[i]['la'] is not None]
        z = [pos[i] for i in g.get('idsz', []) if i in pos and pos[i]['la'] is not None]
        e = {'p': a}
        if z: e['z'] = [round(min(x['la'] for x in z), 3), round(min(x['lo'] for x in z), 3), round(max(x['la'] for x in z), 3), round(max(x['lo'] for x in z), 3), len(z)]
        if a or z: pts[g['id']] = e
    doc['_pts'] = pts
    return doc, prop, res, añadidas
if __name__ == '__main__':
    doc, prop, res, añ = main(sys.argv[1:])
    import datetime
    if os.environ.get('ESCRIBE'):
        doc['version'] = os.environ['ESCRIBE']
        doc['nota'] = doc['nota'].split(' «idsz»')[0] + ' «idsz»: guías de toda una provincia, comarca o comunidad (o índices completos): la ficha las enseña aparte como «guía de la zona» porque puede que no traigan ese sitio concreto. Cruce con herramientas/guias_papel_cruce.py.'
        pts = doc.pop('_pts'); json.dump({'version': doc['version'], 'nota': 'Puntos de las fichas que cubre cada guía (p: [lat, lon, nombre] por nombre; z: [lat0, lon0, lat1, lon1, n] recuadro de las de provincia/comarca) para «Ver en el mapa».', 'guias': pts},
                  open(os.path.join(R, 'guias-papel-puntos.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        json.dump(doc, open(os.path.join(R, 'guias-papel.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        P = os.path.join(R, 'propuestas/guias-papel-propuestas.json'); pd = json.load(open(P, encoding='utf-8'))
        viejas = [p for p in pd['propuestas'] if not str(p.get('tipo', '')).endswith('-sin-guia') and not p.get('auto2')]
        for p in prop: p['auto2'] = 1
        pd['propuestas'] = viejas + prop; pd['version'] = os.environ['ESCRIBE']; pd['resumen'] = res
        json.dump(pd, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
