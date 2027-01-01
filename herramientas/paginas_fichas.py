#!/usr/bin/env python3
"""Páginas estáticas por ficha para buscadores (orden de Rafael 2026-12-14 09:41/09:43/10:00, siguiendo el «Estudio SEO fichas
CanterMaps — 2026-12-14»). SOLO PRUEBAS.

  python3 herramientas/paginas_fichas.py [--tipos b,f] [--max N] [--salida DIR] [--base URL] [--sin-escribir]

Qué hace
  · Lee datos.json (+ geo/T.json y geo/lugares-admin.json para el municipio) y calcula, para TODAS las filas (también
    cuevas, pernocta, refugios… aunque hoy no se les genere página), una PUNTUACIÓN de contenido propio y un NIVEL:
        A = indexable (página completa + sitemap), B = existe pero noindex (solo si ya se publicó antes y ha bajado del umbral),
        C = sin página.  Se recalcula en cada ejecución: lo que supera el umbral pasa solo a A; lo que baja vuelve a noindex.
  · Genera /{tipo}/{nombre-municipio}/index.html para el nivel A de los tipos pedidos (--tipos; fase 1: b = barrancos),
    páginas índice /barrancos/, /barrancos/{provincia}/ y /barrancos/{provincia}/{municipio}/, el índice de sitemaps
    (sitemap.xml → sitemap-base.xml, sitemap-barrancos.xml…) con lastmod REAL (hash del contenido de cada ficha) y SIN
    changefreq/priority, y el informe de la publicación (paginas/informe-indexacion.json).
  · paginas/slugs.json = tabla id → slug CONGELADA: un slug ya escrito NO se cambia nunca (GitHub Pages no hace 301).
  · paginas/estado.json = hash y lastmod de cada página publicada (para lastmod real y para saber qué bajó a noindex).
Reglas: si un dato no está claro, no se pone; lo deducido/estimado se rotula; nada de textos ajenos (solo datos con palabras
propias + fuente con enlace y licencia); sin JavaScript en las fichas; un solo H1.
"""
import argparse, datetime, hashlib, html, json, math, os, re, sys, unicodedata

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RAIZ, 'herramientas'))
import tabla

UMBRAL_DATOS = 3          # nº mínimo de datos técnicos propios para el nivel A (propuesta del estudio; se ajusta con Search Console)
TIPOS = {  # t → (carpeta de la ficha, carpeta de índices, nombre singular, plural, artículo del título)
    'b': ('barranco', 'barrancos', 'Barranco', 'Barrancos'),
    'f': ('via-ferrata', 'ferratas', 'Vía ferrata', 'Vías ferratas'),
}
GENERICOS = ('barranco', 'barranc', 'barranquet', 'rio', 'rambla', 'hoz', 'canon', 'canal', 'garganta', 'torrent', 'torrente',
             'arroyo', 'cañada', 'canada', 'foz', 'gorg', 'gorga', 'gorgo', 'rio', 'riu', 'cañon', 'barranca', 'barrancs')


def slugify(s):
    s = unicodedata.normalize('NFKD', str(s or '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s)).strip('-')


def loc(u, base):
    return '@/' + u[len(base) + 1:] if u.startswith(base + '/') else u


def esc(s):
    return html.escape(str(s if s is not None else ''), quote=True)


def num(v):
    try:
        f = float(str(v).replace(',', '.'))
        return f
    except (TypeError, ValueError):
        return None


def mins(v):
    f = num(v)
    if f is None or f <= 0: return ''
    m = int(round(f)); h, mm = divmod(m, 60)
    return (f'{h} h {mm:02d} min' if h and mm else f'{h} h' if h else f'{mm} min')


def km(a, b, c, d):
    R = 6371.0088; p = math.pi / 180
    x = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 2 * R * math.asin(math.sqrt(x))


def fuente_parking(fu):
    """('tag', 'nombre de la fuente', url|'') a partir de ps_fu/pi_fu."""
    fu = (fu or '').strip(); tag = 'fuente'
    m = re.match(r'^\[(deducido|sin asignar|por altitud)[^\]]*\]\s*', fu, re.I)
    if m:
        tag = {'deducido': 'deducido', 'sin asignar': 'sin asignar', 'por altitud': 'por altitud'}[m.group(1).lower()]
        fu = fu[m.end():]
    url = ''
    mu = re.search(r'(https?://\S+)', fu)
    if mu: url = mu.group(1).rstrip('.,;)');
    nom = re.split(r'\s*[·\[(]\s*', fu, 1)[0].strip()
    nom = re.sub(r'\s*https?://\S+', '', nom).strip(' ·')
    return tag, nom, url


ETIQ = {'fuente': 'dato de la fuente', 'deducido': 'posible (deducido, sin verificar)',
        'sin asignar': 'sin asignar (no se sabe si es el superior o el inferior)', 'por altitud': 'asignado por altitud (estimado)'}
DCT = {1: 'demasiada agua, impracticable', 2: 'caudal muy alto', 3: 'caudal alto', 4: 'caudal correcto',
       5: 'poca agua (un hilo)', 6: 'seco'}
MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']


def fecha_es(iso):
    m = re.match(r'(\d{4})-(\d\d)-(\d\d)', iso or '')
    return f'{int(m.group(3))} de {MESES[int(m.group(2)) - 1]} de {m.group(1)}' if m else ''


class Ficha:
    """Una fila de datos.json con lo necesario para la página."""
    def __init__(self, g, mun, prov_geo, estado):
        self.g = g; self.id = g['id']; self.t = g['t']
        self.nombre = (g['nombre'] or '').strip()
        self.mun = mun or ''                       # municipio de la tabla (nunca deducido)
        self.prov = (g.get('prov') or prov_geo or '').strip()
        self.ccaa = (g.get('ccaa') or '').strip()
        self.lat, self.lon = num(g['lat']), num(g['lon'])
        self.estado = estado
        self.apx = bool(g.get('apx')); self.oculto = bool(g.get('oculto'))
        self.parkings = []                          # [(rótulo, lat, lon, alt, tag, nombre fuente, url)]
        for rot, p in (('Parking superior (salida hacia el barranco)', 'ps'), ('Parking inferior (final del barranco)', 'pi')):
            la, lo = num(g.get(p + '_lat')), num(g.get(p + '_lon'))
            if la is not None and lo is not None and (la or lo):
                tag, nom, url = fuente_parking(g.get(p + '_fu'))
                self.parkings.append((rot, la, lo, num(g.get(p + '_z')), tag, nom, url))
        self.datos = self._datos()
        self.puntos = len(self.datos) + sum(1 for k in self.parkings if k[4] != 'sin asignar') + (1 if self.obs() else 0)

    def obs(self):
        o = (self.estado.get('b', {}).get(self.id) or {}).get('o') or []
        o = [x for x in o if isinstance(x, list) and len(x) >= 2 and x[1] in DCT]
        return o[0] if o else None

    def _datos(self):
        g = self.g; d = []
        if g.get('C'): d.append(('Cotación', g['C'] + (f' (V{g["V"]} A{g["A"]})' if g.get('V') and g.get('A') else '')))
        if g.get('K'): d.append(('Grado de la vía ferrata', g['K']))
        if num(g.get('rm')): d.append(('Rápel máximo', f'{int(num(g["rm"]))} m'))
        if num(g.get('lonm')): d.append(('Longitud equipada', f'{int(num(g["lonm"]))} m'))
        if num(g.get('desn')): d.append(('Desnivel', f'{int(num(g["desn"]))} m'))
        for k, e in (('ta', 'Aproximación'), ('td', 'Descenso' if self.t == 'b' else 'Recorrido'), ('tr', 'Retorno')):
            if mins(g.get(k)): d.append((e, mins(g[k])))
        if g.get('epoca'): d.append(('Época recomendada', g['epoca']))
        if (g.get('comb') or '').strip(): d.append(('Combinación de coches', g['comb'].strip()))
        return d

    @property
    def nivel(self):
        """A indexable · B no indexable pero existe si ya se publicó · C sin página (según la regla del estudio, 5.1)."""
        if self.t not in ('b', 'f') or self.oculto or self.apx or self.lat is None: return 'C'
        tec = sum(1 for k, _ in self.datos if k != 'Combinación de coches')
        buenos = [p for p in self.parkings if p[4] != 'sin asignar']
        # 2026-12-14: el parking solo es requisito en BARRANCOS (ahí el coche-enlace y la aproximación son parte esencial de la ficha).
        # En VÍAS FERRATAS no hay coche-enlace y rara vez tenemos parking en la fuente (solo 10 de 361); una ferrata con datos técnicos
        # propios suficientes (grado K, desnivel, longitud, aproximación/recorrido/retorno) ya es una página completa y útil. Antes el
        # «and buenos» dejaba en B 217 ferratas con tec>=UMBRAL pero sin parking. NO se baja UMBRAL_DATOS: el listón de datos propios se mantiene.
        if tec >= UMBRAL_DATOS and (buenos or self.t == 'f'): return 'A'
        return 'B'


def correcciones():
    """La misma lista que usa la app (correcciones.js): las páginas estáticas no pasan por normal()."""
    C = {}
    for l in open(os.path.join(RAIZ, 'correcciones.js'), encoding='utf-8'):
        l = l.strip().rstrip(',')
        if l.startswith('{"id"'): c = json.loads(l); C[c['id']] = c
    return C


def carga():
    d = json.load(open(tabla.DATOS, encoding='utf-8'))
    cols = d['cols']
    T = json.load(open(tabla.T_JSON, encoding='utf-8'))['i']
    geo = tabla.Geo()
    try: estado = json.load(open(os.path.join(RAIZ, 'estado-barrancos.json'), encoding='utf-8'))
    except OSError: estado = {}
    C = correcciones()
    fichas = []
    for pos, r in enumerate(d['rows']):
        g = dict(zip(cols, r))
        for q in C.get(g['id'], {}).get('quita', []):
            for k in ('lat', 'lon', 'fu', 'd', 'z'): g.pop(f'{q}_{k}', None)
        n = geo.nombre(T[pos]) if pos < len(T) else None
        mun = n[2] if n and len(n) >= 3 else ''
        fichas.append(Ficha(g, mun, '', estado))
    return d, fichas


def asigna_slugs(fichas, tab):
    """Tabla id → slug CONGELADA: solo se añaden los que faltan; los ya escritos no se tocan."""
    usados = {(f.t, s) for f in fichas for s in [tab.get(f.id)] if s}
    usados_tipo = {}
    for i, s in tab.items(): usados_tipo.setdefault(i, s)
    ocupado = set(tab.values())
    for f in fichas:
        if f.id in tab or f.nivel not in ('A', 'B'): continue
        nom = f.nombre
        base = re.sub(r'^(barranco|barranc|vía ferrata|via ferrata|ferrata)\s+(de\s+(la|las|los|el)\s+|del\s+|de\s+|dels?\s+|d\')?', '', nom, flags=re.I) or nom
        lugar = f.mun or f.prov
        cand = [slugify(f'{base} {lugar}'), slugify(f'{base} {lugar} {f.prov}'), slugify(f'{base} {lugar} {f.id}')]
        for c in cand:
            c = c[:90].strip('-')
            if c and (f.t, c) not in {(TIPOS[f.t][0], x) for x in []} and (TIPOS[f.t][0] + '/' + c) not in ocupado:
                tab[f.id] = TIPOS[f.t][0] + '/' + c; ocupado.add(tab[f.id]); break
    return tab


def titulo(f, corto=False):
    tp = TIPOS[f.t][2]
    nom = f.nombre
    prim = slugify(nom).split('-')[0] if nom else ''
    pre = '' if (prim in GENERICOS or nom.lower().startswith(('vía ferrata', 'via ferrata', 'ferrata'))) else tp + ' '
    lugar = ', '.join(x for x in (f.mun, f.prov) if x)
    if corto: lugar = f.mun or f.prov
    if f.t == 'f' and f.g.get('K'): lugar += (' ' if lugar else '') + f.g['K']
    tail = 'parking, tiempos y mapa' if f.parkings else 'tiempos y mapa'
    return f'{pre}{nom} ({lugar}): {tail} | CanterMaps'


def h1(f):
    tp = TIPOS[f.t][2]; nom = f.nombre
    prim = slugify(nom).split('-')[0] if nom else ''
    pre = '' if (prim in GENERICOS or nom.lower().startswith(('vía ferrata', 'via ferrata', 'ferrata'))) else tp + ' '
    return f'{pre}{nom} — {f.mun or f.prov}' + (f' ({f.prov})' if f.mun and f.prov else '')



def ntp(f, tp):
    """v2 (chat principal 2026-12-14): no repetir el tipo si el nombre ya empieza por él («Barranco Barranco de …»)."""
    n = f.nombre
    if n.lower().startswith((tp.lower(), 'barranc', 'vía ferrata', 'via ferrata', 'ferrata', 'cueva', 'refugi', 'sima', 'cova', 'avenc', 'grotte')):
        return n
    return f'{tp} {n}'


def frase(f):
    """Frase-resumen con VARIANTES para que las fichas no sean idénticas salvo el nombre (se elige por hash del id)."""
    k = int(hashlib.md5(f.id.encode()).hexdigest(), 16)
    tp = TIPOS[f.t][2].lower()
    d = dict(f.datos); lug = f.mun or f.prov
    partes = []
    if 'Cotación' in d: partes.append(f'cotación {d["Cotación"].split(" (")[0]}')
    if 'Rápel máximo' in d: partes.append(f'rápel máximo de {d["Rápel máximo"]}')
    if 'Grado de la vía ferrata' in d: partes.append(f'grado {d["Grado de la vía ferrata"]}')
    if 'Longitud equipada' in d: partes.append(f'{d["Longitud equipada"]} equipados')
    if 'Descenso' in d: partes.append(f'descenso de unos {d["Descenso"]}')
    if 'Recorrido' in d: partes.append(f'recorrido de unos {d["Recorrido"]}')
    cola = ', '.join(partes)
    var = [f'{ntp(f, tp.capitalize())} en {lug}' + (f' ({f.prov})' if f.mun and f.prov else '') + (f': {cola}.' if cola else '.'),
           f'Ficha de {ntp(f, tp)}, en {lug}' + (f' ({f.prov})' if f.mun and f.prov else '') + (f'. Datos propios: {cola}.' if cola else '.'),
           f'{f.nombre} es un {tp} de {lug}' + (f', provincia de {f.prov}' if f.mun and f.prov else '') + (f' ({cola}).' if cola else '.')]
    s = var[k % 3]
    pk = [p for p in f.parkings if p[4] != 'sin asignar']
    if pk: s += ' Incluye ' + ('parking superior e inferior' if len(pk) > 1 else 'parking') + ' con coordenadas GPS' + (' y combinación de coches' if d.get('Combinación de coches') else '') + '.'
    return s


def desc_meta(f):
    d = dict(f.datos); tp = TIPOS[f.t][2]
    s = f'{ntp(f, tp)} en {f.mun or f.prov}' + (f' ({f.prov})' if f.mun and f.prov else '') + '.'
    if 'Cotación' in d: s += f' Cotación {d["Cotación"].split(" (")[0]}.'
    if 'Grado de la vía ferrata' in d: s += f' Grado {d["Grado de la vía ferrata"]}.'
    if 'Rápel máximo' in d: s += f' Rápel máx. {d["Rápel máximo"]}.'
    t = d.get('Descenso') or d.get('Recorrido')
    if t: s += f' {"Descenso" if "Descenso" in d else "Recorrido"} {t}.'
    pk = [p for p in f.parkings if p[4] != 'sin asignar']
    if len(pk) > 1: s += ' Parking superior e inferior con GPS'
    elif pk: s += ' Parking con GPS'
    if pk and d.get('Combinación de coches'): s += ', combinación de coches'
    if pk: s += ' y mapa.'
    return s[:300]


CSS = """:root{color-scheme:light dark}body{font:16px/1.55 system-ui,Segoe UI,Roboto,sans-serif;margin:0;color:#1d2a20;background:#f7f8f4}
@media (prefers-color-scheme:dark){body{color:#e5ece6;background:#141a16}a{color:#8fd0a0}.card{background:#1d251f!important}th{background:#243027!important}}
main{max-width:46rem;margin:0 auto;padding:1rem}header.top{background:#1f6b3a;color:#fff;padding:.6rem 1rem}header.top a{color:#fff;text-decoration:none;font-weight:700}
nav.mig{font-size:.85rem;margin:.2rem 0 .8rem}h1{font-size:1.6rem;line-height:1.2;margin:.3rem 0}h2{font-size:1.2rem;margin:1.4rem 0 .4rem;border-bottom:1px solid #8884}
.btn{display:inline-block;background:#1f6b3a;color:#fff!important;padding:.8rem 1.2rem;border-radius:.6rem;font-weight:700;text-decoration:none;margin:.6rem 0;font-size:1.05rem}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:.35rem .5rem;border-bottom:1px solid #8883;vertical-align:top}th{width:40%;background:#eaf0e6}
.card{background:#fff;border:1px solid #8883;border-radius:.6rem;padding:.7rem .9rem;margin:.5rem 0}.et{font-size:.82rem;opacity:.8}.aviso{border-left:4px solid #d98b00;padding-left:.7rem}
footer{font-size:.85rem;opacity:.85;max-width:46rem;margin:1rem auto;padding:0 1rem 2rem}ul.l{padding-left:1.1rem}ul.l li{margin:.15rem 0}
"""


def gmaps(la, lo): return f'https://www.google.com/maps?q={la:.6f},{lo:.6f}'


def pagina_ficha(f, base, slug, vecinas, ruta_idx, noindex=False):
    tipo_dir, idx_dir, sing, plur = TIPOS[f.t]
    url = f'{base}/{slug}/'
    prov_s = slugify(f.prov); mun_s = slugify(f.mun)
    migas = [('Inicio', base + '/'), (plur, f'{base}/{idx_dir}/')]
    if f.prov: migas.append((f.prov, f'{base}/{idx_dir}/{prov_s}/'))
    if f.mun and f.prov: migas.append((f.mun, f'{base}/{idx_dir}/{prov_s}/{mun_s}/'))
    migas.append((f.nombre, url))
    d = dict(f.datos)
    L = []
    L.append('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">')
    L.append(f'<title>{esc(titulo(f) if len(titulo(f)) <= 80 else titulo(f, True))}</title>')
    L.append(f'<meta name="description" content="{esc(desc_meta(f))}">')
    L.append(f'<meta name="robots" content="{"noindex, follow" if (noindex or "github.io" in base) else "index, follow"}">')   # v2: la web de PRUEBAS (github.io) nunca se indexa: solo la estable (cantermaps.com)
    L.append(f'<link rel="canonical" href="{esc(url)}">')
    L.append(f'<meta property="og:title" content="{esc(titulo(f))}"><meta property="og:type" content="article"><meta property="og:url" content="{esc(url)}">')
    L.append(f'<link rel="icon" href="@/favicon.svg"><link rel="stylesheet" href="@/fichas.css">')
    # JSON-LD
    bc = {'@context': 'https://schema.org', '@type': 'BreadcrumbList',
          'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(migas)]}
    ta = {'@context': 'https://schema.org', '@type': 'TouristAttraction', 'name': f.nombre, 'url': url,
          'description': frase(f), 'isAccessibleForFree': True}
    if f.mun or f.prov:
        ta['containedInPlace'] = {'@type': 'AdministrativeArea', 'name': ', '.join(x for x in (f.mun, f.prov) if x)}
    if not f.apx and f.lat is not None: ta['geo'] = {'@type': 'GeoCoordinates', 'latitude': f.lat, 'longitude': f.lon}
    ap = [{'@type': 'PropertyValue', 'name': k, 'value': v} for k, v in f.datos if k in ('Cotación', 'Rápel máximo', 'Aproximación', 'Descenso', 'Recorrido', 'Retorno', 'Grado de la vía ferrata')]
    if ap: ta['additionalProperty'] = ap
    for x in (bc, ta):
        L.append('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>')
    L.append('</head><body><header class="top"><a href="@/">CanterMaps</a> · mapa de barrancos, ferratas y cuevas</header><main>')
    L.append('<nav class="mig" aria-label="Migas">' + ' › '.join(f'<a href="{esc(loc(u, base))}">{esc(n)}</a>' if i < len(migas) - 1 else esc(n) for i, (n, u) in enumerate(migas)) + '</nav>')
    L.append(f'<h1>{esc(h1(f))}</h1><p>{esc(frase(f))}</p>')
    L.append(f'<p><a class="btn" href="@/?id={esc(f.id)}">Abrir en el mapa</a></p>')
    if f.datos:
        L.append('<h2>Ficha técnica</h2><table>' + ''.join(f'<tr><th>{esc(k)}</th><td>{esc(v)}</td></tr>' for k, v in f.datos if k != 'Combinación de coches') + '</table>')
    if f.parkings:
        L.append(f'<h2>Dónde aparcar en {esc(h1(f).split(" — ")[0][0].lower() + h1(f).split(" — ")[0][1:] if False else h1(f).split(" — ")[0])}</h2>')
        for rot, la, lo, z, tag, nom, u in f.parkings:
            L.append('<div class="card"><b>' + esc(rot) + '</b><br>'
                     + f'Coordenadas: <code>{la:.6f}, {lo:.6f}</code>' + (f' · altitud {int(z)} m' if z else '')
                     + f' · <a href="{esc(gmaps(la, lo))}" rel="noopener nofollow">cómo llegar</a><br>'
                     + f'<span class="et">Fiabilidad: {esc(ETIQ[tag])}' + (f' · fuente: {esc(nom)}' if nom else '') + '</span>'
                     + (f' <a class="et" href="{esc(u)}" rel="noopener nofollow">ver fuente</a>' if u else '') + '</div>')
        if len(f.parkings) == 2:
            a, b = f.parkings[0], f.parkings[1]
            L.append(f'<p class="et">Distancia en línea recta entre los dos parkings (calculada): {km(a[1], a[2], b[1], b[2]):.1f} km.</p>')
        if any(p[4] != 'fuente' for p in f.parkings):
            L.append('<p class="aviso">Algún parking es una estimación o está sin asignar: compruébalo sobre el terreno antes de dejar el coche.</p>')
    comb = d.get('Combinación de coches')
    if comb:
        L.append('<h2>Combinación de coches</h2><p>' + ('Según la fuente, no hace falta combinar coches.' if comb.strip().lower() == 'no' else f'Según la fuente: {esc(comb)}.') + '</p>')
    tiempos = [(k, v) for k, v in f.datos if k in ('Aproximación', 'Descenso', 'Recorrido', 'Retorno')]
    if tiempos:
        L.append('<h2>Tiempos: aproximación, descenso y retorno</h2><ul class="l">' + ''.join(f'<li><b>{esc(k)}:</b> {esc(v)}</li>' for k, v in tiempos) + '</ul>'
                 '<p class="et">Tiempos de las fuentes, orientativos; dependen del grupo y del caudal.</p>')
    o = f.obs()
    if o:
        antiguo = (datetime.date.today() - datetime.date.fromisoformat(o[0][:10])).days > 730
        L.append('<h2>Estado reciente</h2><p>Última observación de caudal registrada: <b>' + esc(DCT[o[1]]) + '</b> (' + esc(fecha_es(o[0])) + ')'
                 + (' — <b>dato antiguo</b>, no lo uses para decidir' if antiguo else '')
                 + '. Fuente: Descente-Canyon. Compruébalo siempre el mismo día.</p>')
    if (f.g.get('restr') or '').strip():
        L.append('<h2>Avisos y regulación</h2><div class="card aviso">' + esc(f.g['restr'].strip()[:1500]) + '</div>')
    if vecinas:
        L.append(f'<h2>{esc(plur)} cerca de aquí</h2><ul class="l">' + ''.join(f'<li><a href="@/{esc(s)}/">{esc(n)}</a> · a {k:.0f} km</li>' for s, n, k in vecinas) + '</ul>')
    fu = (f.g.get('fuente') or '').strip()
    L.append('<h2>Fuentes y licencias</h2><p class="et">' + (esc(fu[:400]) if fu else 'Ver el mapa.') + '</p>'
             '<p class="et">Datos reunidos y reescritos por CanterMaps; las licencias de cada fuente se detallan en <a href="@/condiciones.html">condiciones</a>. '
             'Si algún dato está mal o falta, díselo a la comunidad desde el mapa («Proponer / editar»).</p>')
    L.append('</main><footer>CanterMaps · <a href="@/">Abrir el mapa</a> · <a href="@/' + idx_dir + '/">Todos los ' + esc(plur.lower()) + '</a></footer></body></html>')
    return '\n'.join(L)


def pagina_indice(titulo_h, desc, url, migas, cuerpo, base):
    bc = {'@context': 'https://schema.org', '@type': 'BreadcrumbList',
          'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': u} for i, (n, u) in enumerate(migas)]}
    return ('<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{esc(titulo_h)} | CanterMaps</title><meta name="description" content="{esc(desc)}"><meta name="robots" content="' + ("noindex, follow" if "github.io" in base else "index, follow") + '">'
            f'<link rel="canonical" href="{esc(url)}"><link rel="icon" href="@/favicon.svg"><link rel="stylesheet" href="@/fichas.css">'
            '<script type="application/ld+json">' + json.dumps(bc, ensure_ascii=False, separators=(',', ':')) + '</script></head><body>'
            '<header class="top"><a href="@/">CanterMaps</a> · mapa de barrancos, ferratas y cuevas</header><main>'
            '<nav class="mig">' + ' › '.join(f'<a href="{esc(loc(u, base))}">{esc(n)}</a>' if i < len(migas) - 1 else esc(n) for i, (n, u) in enumerate(migas)) + '</nav>'
            f'<h1>{esc(titulo_h)}</h1>{cuerpo}<p><a class="btn" href="@/">Abrir el mapa</a></p></main>'
            '<footer>CanterMaps · <a href="@/">Abrir el mapa</a></footer></body></html>')


RAIZ_SAL = RAIZ


def escribe(ruta, txt, sin):
    if sin: return
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    if '@/' in txt:
        prof = len(os.path.relpath(os.path.dirname(ruta), RAIZ_SAL).replace('\\', '/').strip('.').strip('/').split('/')) if os.path.dirname(ruta) != RAIZ_SAL else 0
        txt = txt.replace('@/', '../' * prof)
    open(ruta, 'w', encoding='utf-8', newline='\n').write(txt)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tipos', default='b'); ap.add_argument('--max', type=int, default=300)
    ap.add_argument('--salida', default=RAIZ); ap.add_argument('--base', default='https://cantermaps.com')
    ap.add_argument('--sin-escribir', action='store_true')
    a = ap.parse_args()
    global RAIZ_SAL; RAIZ_SAL = os.path.abspath(a.salida)
    tipos = [t for t in a.tipos.split(',') if t in TIPOS]
    base = a.base.rstrip('/'); hoy = datetime.date.today().isoformat()
    pdir = os.path.join(RAIZ, 'paginas'); os.makedirs(pdir, exist_ok=True)
    rutaS, rutaE = os.path.join(pdir, 'slugs.json'), os.path.join(pdir, 'estado.json')
    tab = json.load(open(rutaS, encoding='utf-8')) if os.path.exists(rutaS) else {}
    est = json.load(open(rutaE, encoding='utf-8')) if os.path.exists(rutaE) else {}
    d, fichas = carga()

    # 1) puntuación y nivel de TODAS las filas de datos.json (el informe cuenta también cuevas, pernocta…; datos-extra = cuevas ocultas = C)
    cuenta = {}
    for f in fichas:
        k = (f.t, f.nivel); cuenta[k] = cuenta.get(k, 0) + 1

    # 2) qué páginas: nivel A de los tipos pedidos (hasta --max, las de más puntos primero, pero las YA publicadas se mantienen siempre)
    previas = {i for i, e in est.items() if e.get('pub')}
    cand = [f for f in fichas if f.t in tipos and f.nivel == 'A']
    cand.sort(key=lambda f: (-(f.puntos), f.id))
    elegidas = [f for f in cand if f.id in previas]
    for f in cand:
        if f.id not in previas and len([x for x in elegidas if x.t == f.t]) < a.max: elegidas.append(f)
    ids_el = {f.id for f in elegidas}
    # las publicadas antes que ya no son A → noindex (y fuera del sitemap)
    bajan = [f for f in fichas if f.id in previas and f.id not in ids_el and f.t in tipos and f.nivel != 'A']
    sin_nivel_a = [f for f in fichas if f.id in previas and f.nivel == 'A' and f.id not in ids_el]
    elegidas += sin_nivel_a
    tab = asigna_slugs(elegidas + bajan, tab)
    # 3) escribir fichas
    cambios = {'nuevas': 0, 'cambiadas': 0, 'sin_cambios': 0, 'a_noindex': 0, 'vuelven_a_index': 0}
    por_tipo = {t: [] for t in tipos}
    pos_dir = {}
    for f in elegidas: por_tipo[f.t].append(f)
    # carpeta de la ficha → vecinas (mismo tipo, publicadas, por distancia)
    for t in tipos:
        L = por_tipo[t]
        for f in L:
            near = sorted(((km(f.lat, f.lon, g.lat, g.lon), g) for g in L if g.id != f.id and g.lat is not None), key=lambda x: x[0])[:6]
            vec = [(tab[g.id], g.nombre, k) for k, g in near if k <= 60 and g.id in tab]
            slug = tab[f.id]
            txt = pagina_ficha(f, base, slug, vec, None)
            h = hashlib.sha256(txt.encode()).hexdigest()[:16]
            e = est.get(f.id) or {}
            if e.get('h') == h and e.get('pub') and not e.get('noindex'):
                cambios['sin_cambios'] += 1; lm = e['lm']
            else:
                if not e.get('pub'): cambios['nuevas'] += 1
                else:
                    cambios['cambiadas'] += 1
                    if e.get('noindex'): cambios['vuelven_a_index'] += 1
                lm = hoy
            est[f.id] = {'h': h, 'lm': lm, 'pub': True, 'noindex': False, 'slug': slug, 't': t}
            escribe(os.path.join(a.salida, slug, 'index.html'), txt, a.sin_escribir)
    for f in bajan:
        slug = tab[f.id]
        txt = pagina_ficha(f, base, slug, [], None, noindex=True)
        est[f.id] = {'h': hashlib.sha256(txt.encode()).hexdigest()[:16], 'lm': hoy, 'pub': True, 'noindex': True, 'slug': slug, 't': f.t}
        cambios['a_noindex'] += 1
        escribe(os.path.join(a.salida, slug, 'index.html'), txt, a.sin_escribir)

    # 4) índices por tipo / provincia / municipio
    n_idx = 0
    sitemaps = {}
    for t in tipos:
        tipo_dir, idx_dir, sing, plur = TIPOS[t]
        L = [f for f in por_tipo[t]]
        por_prov = {}
        for f in L: por_prov.setdefault(f.prov or 'Sin provincia', []).append(f)
        lis = lambda fs: '<ul class="l">' + ''.join(
            f'<li><a href="@/{esc(tab[f.id])}/">{esc(f.nombre)}</a>' + (f' — {esc(f.mun)}' if f.mun else '')
            + (f' · {esc(dict(f.datos)["Cotación"].split(" (")[0])}' if 'Cotación' in dict(f.datos) else (f' · {esc(dict(f.datos)["Grado de la vía ferrata"])}' if 'Grado de la vía ferrata' in dict(f.datos) else ''))
            + (f' · rápel máx. {esc(dict(f.datos)["Rápel máximo"])}' if 'Rápel máximo' in dict(f.datos) else '') + '</li>'
            for f in sorted(fs, key=lambda x: slugify(x.nombre))) + '</ul>'
        conPark = sum(1 for f in L if any(p[4] == 'fuente' for p in f.parkings))
        cuerpo = (f'<p>{len(L)} {plur.lower()} con ficha propia en CanterMaps, de {len(por_prov)} provincias; {conPark} de ellos con parking tomado directamente '
                  'de una fuente. Cada ficha reúne cotación, tiempos, parkings con coordenadas y combinación de coches, con la fiabilidad de cada dato.</p><h2>Por provincia</h2><ul class="l">'
                  + ''.join(f'<li><a href="@/{idx_dir}/{slugify(p)}/">{esc(p)}</a> ({len(v)})</li>' for p, v in sorted(por_prov.items())) + '</ul>')
        escribe(os.path.join(a.salida, idx_dir, 'index.html'), pagina_indice(f'{plur} en España: parking, tiempos y mapa', f'{len(L)} {plur.lower()} con parking, tiempos, combinación de coches y mapa, por provincia.',
                f'{base}/{idx_dir}/', [('Inicio', base + '/'), (plur, f'{base}/{idx_dir}/')], cuerpo, base), a.sin_escribir); n_idx += 1
        urls = [(f'{base}/{idx_dir}/', hoy)]
        for p, v in sorted(por_prov.items()):
            ps = slugify(p); pm = {}
            for f in v: pm.setdefault(f.mun or '', []).append(f)
            cuerpo = (f'<p>{len(v)} {plur.lower()} en {esc(p)}.</p>' + (('<h2>Por municipio</h2><ul class="l">' + ''.join(
                f'<li><a href="@/{idx_dir}/{ps}/{slugify(m)}/">{esc(m)}</a> ({len(x)})</li>' for m, x in sorted(pm.items()) if m) + '</ul>') if len(pm) > 1 else '') + '<h2>Lista</h2>' + lis(v))
            escribe(os.path.join(a.salida, idx_dir, ps, 'index.html'), pagina_indice(f'{plur} en {p}', f'{len(v)} {plur.lower()} en {p} con parking, tiempos y mapa.',
                    f'{base}/{idx_dir}/{ps}/', [('Inicio', base + '/'), (plur, f'{base}/{idx_dir}/'), (p, f'{base}/{idx_dir}/{ps}/')], cuerpo, base), a.sin_escribir); n_idx += 1
            urls.append((f'{base}/{idx_dir}/{ps}/', hoy))
            for m, x in pm.items():
                if not m: continue
                ms = slugify(m)
                escribe(os.path.join(a.salida, idx_dir, ps, ms, 'index.html'), pagina_indice(f'{plur} en {m} ({p})', f'{len(x)} {plur.lower()} en {m}, {p}.',
                        f'{base}/{idx_dir}/{ps}/{ms}/', [('Inicio', base + '/'), (plur, f'{base}/{idx_dir}/'), (p, f'{base}/{idx_dir}/{ps}/'), (m, f'{base}/{idx_dir}/{ps}/{ms}/')], lis(x), base), a.sin_escribir); n_idx += 1
                urls.append((f'{base}/{idx_dir}/{ps}/{ms}/', hoy))
        sitemaps[idx_dir] = urls + [(f'{base}/{tab[f.id]}/', est[f.id]['lm']) for f in L if not est[f.id].get('noindex')]
    # 5) sitemaps (índice + base + uno por tipo), sin changefreq ni priority
    def sm(urls):
        return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + ''.join(f'  <url><loc>{esc(u)}</loc><lastmod>{lm}</lastmod></url>\n' for u, lm in urls) + '</urlset>\n')
    escribe(os.path.join(a.salida, 'sitemap-base.xml'), sm([(base + '/', '2026-12-07'), (base + '/condiciones.html', '2026-12-07')]), a.sin_escribir)
    for k, u in sitemaps.items():
        escribe(os.path.join(a.salida, f'sitemap-{k}.xml'), sm(u), a.sin_escribir)
    lm_g = {k: max(lm for _, lm in u) for k, u in sitemaps.items()}
    escribe(os.path.join(a.salida, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + f'  <sitemap><loc>{base}/sitemap-base.xml</loc><lastmod>2026-12-07</lastmod></sitemap>\n'
            + ''.join(f'  <sitemap><loc>{base}/sitemap-{k}.xml</loc><lastmod>{lm_g[k]}</lastmod></sitemap>\n' for k in sitemaps) + '</sitemapindex>\n', a.sin_escribir)
    escribe(os.path.join(a.salida, 'fichas.css'), CSS, a.sin_escribir)
    # 6) informe de la publicación
    niv = {}
    for (t, n), c in cuenta.items(): niv.setdefault(t, {})[n] = c
    inf = {'fecha': hoy, 'umbral_datos_tecnicos': UMBRAL_DATOS, 'niveles_por_tipo_en_datos_json': niv,
           'paginas_generadas': {t: len(por_tipo[t]) for t in tipos}, 'paginas_indice': n_idx, 'cambios': cambios,
           'a_noindex': [f.id for f in bajan], 'nota': 'datos-extra/ (cuevas ocultas) = nivel C, sin página.'}
    if not a.sin_escribir:
        json.dump(tab, open(rutaS, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=0, sort_keys=True)
        json.dump(est, open(rutaE, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
        json.dump(inf, open(os.path.join(pdir, 'informe-indexacion.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, indent=1)
    print(json.dumps(inf, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
