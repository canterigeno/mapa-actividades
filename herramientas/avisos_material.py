#!/usr/bin/env python3
"""Avisos de material (CanterMaps v3.54, 2026-12-10 23:53, chat CanterMaps avisos de material).

Revisa las fuentes OFICIALES de avisos de seguridad y retiradas de material de montaña y PROPONE
los enlaces nuevos en propuestas/avisos-material-nuevos.json («nuevos»). NO publica nada:
Rafael o un chat leen el comunicado oficial y, si procede, lo pasan a avisos-material.json
(resumen con palabras propias, sin inventar datos).

Fuentes:
  - las páginas índice de avisos de cada marca (avisos-material.json → «fuentes», las accesibles),
  - la API pública de retiradas de la CPSC (EE. UU.), filtrada por palabras de material de montaña.
Respeta robots.txt; no usa logins. Safety Gate (UE) solo funciona con JavaScript: se revisa a mano.

Uso:  python3 herramientas/avisos_material.py [--comprobar]   (--comprobar: no escribe nada)
Salida: «NUEVOS=N» en la última línea (y en $GITHUB_OUTPUT si existe).
"""
import datetime, html, json, os, re, sys, urllib.parse, urllib.request, urllib.robotparser

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, 'avisos-material.json')
PROP = os.path.join(RAIZ, 'propuestas', 'avisos-material-nuevos.json')
DESC = os.path.join(RAIZ, 'propuestas', 'avisos-material-descartados.json')   # lo quitado a mano al revisar (2026-12-13): no se vuelve a proponer
UA = 'CanterMapsAvisosMaterial/1.0 (+https://cantermaps.com; revisión semanal de avisos de seguridad)'
CLAVE_ENLACE = re.compile(r'recall|safety|security|alert|notice|rappel|richiamo|r%C3%BCckruf|rueckruf|ruckruf|retirada|aviso|warn|inspection|inspec', re.I)
CPSC_PAL = ['carabiner', 'harness', 'climbing', 'belay', 'avalanche', 'transceiver', 'crampon', 'ice axe', 'via ferrata',
            'lanyard', 'climbing rope', 'helmet climbing', 'descender', 'ascender', 'quickdraw', 'climbing protection']
CPSC_MARCAS = ['petzl', 'black diamond', 'edelrid', 'dmm', 'mammut', 'beal', 'camp', 'climbing technology', 'grivel', 'salewa',
               'wild country', 'ocun', 'singing rock', 'kong', 'austrialpin', 'fixe', 'faders', 'edelweiss', 'simond', 'decathlon',
               'ortovox', 'pieps', 'arva', 'metolius', 'trango', 'mad rock', 'sterling', 'bluewater', 'cypher']


def lee(url, tiempo=25):
    r = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en,es;q=0.8'})
    with urllib.request.urlopen(r, timeout=tiempo) as f:
        return f.read(3_000_000).decode('utf-8', 'replace')


_robots = {}
def permitido(url):
    p = urllib.parse.urlsplit(url); base = p.scheme + '://' + p.netloc
    if base not in _robots:
        rp = urllib.robotparser.RobotFileParser()
        try:
            rp.parse(lee(base + '/robots.txt', 15).splitlines())
        except Exception:
            rp = None   # sin robots.txt legible: se permite (norma habitual)
        _robots[base] = rp
    rp = _robots[base]
    return True if rp is None else rp.can_fetch(UA, url)


def enlaces(url, txt):
    for m in re.finditer(r'<a\b[^>]*href=["\']([^"\'#]+)["\'][^>]*>(.*?)</a>', txt, re.I | re.S):
        u = urllib.parse.urljoin(url, html.unescape(m.group(1)).strip())
        t = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', html.unescape(m.group(2)))).strip()
        if u.startswith('http') and (CLAVE_ENLACE.search(u) or CLAVE_ENLACE.search(t)):
            yield u.split('#')[0], t[:160]


def norm_u(u):
    p = urllib.parse.urlsplit(u.strip())
    return (p.netloc.lower().replace('www.', '') + re.sub(r'/(?:[a-z]{2}(?:[-_][a-z]{2})?)/', '/', p.path.rstrip('/').lower()))


def main():
    comprobar = '--comprobar' in sys.argv
    D = json.load(open(DATOS, encoding='utf-8'))
    P = json.load(open(PROP, encoding='utf-8')) if os.path.exists(PROP) else {'pendientes': [], 'nuevos': []}
    P.setdefault('nuevos', []); P.setdefault('descartados', [])
    conocidos = {norm_u(a['url']) for a in D['avisos']} | {norm_u(a.get('url_comprobar') or 'x') for a in D['avisos']}
    conocidos |= {norm_u(n['url']) for n in P['nuevos'] + P['descartados'] if n.get('url')}
    conocidos |= {norm_u(f['url']) for f in D.get('fuentes', []) if f.get('url')}
    if os.path.exists(DESC):   # 2026-12-13 12:20 (tarea avisos de material): lo ya revisado y quitado (ruido, ya publicado, fuera de alcance, publicado)
        for d in json.load(open(DESC, encoding='utf-8')).get('descartados', []):
            if d.get('url'): conocidos.add(norm_u(d['url']))
            for u in re.findall(r'https?://\S+', str(d.get('texto') or '')): conocidos.add(norm_u(u.rstrip(').,;')))
    for a in D['avisos']:   # también las páginas de origen de las fotos y del botón de foto
        for u in [(a.get('foto_boton') or {}).get('url')] + [f.get('url_origen') for f in a.get('fotos', [])]:
            if u: conocidos.add(norm_u(u))
    for s in P.get('pendientes', []):
        if isinstance(s, dict): s = ' '.join(str(v) for v in s.values())   # desde 2026-12-13 las dudas son objetos (marca, que, url, duda)
        for u in re.findall(r'https?://\S+', str(s)): conocidos.add(norm_u(u.rstrip(').,;')))
    hoy = datetime.date.today().isoformat(); nuevos = []; problemas = []

    def propone(marca, url, titulo, origen):
        k = norm_u(url)
        if k in conocidos: return
        conocidos.add(k); nuevos.append({'detectado': hoy, 'marca': marca, 'url': url, 'titulo': titulo, 'origen': origen, 'estado': 'por revisar'})

    for f in D.get('fuentes', []):
        url = f.get('url') or ''
        if not url.startswith('http') or f.get('accesible') is False: continue
        try:
            if not permitido(url): problemas.append(f"{f['marca']}: robots.txt no permite {url}"); continue
            txt = lee(url)
        except Exception as e:
            problemas.append(f"{f['marca']}: {url} → {e}"); continue
        base = urllib.parse.urlsplit(url).netloc.split('.')[-2] if '.' in urllib.parse.urlsplit(url).netloc else ''
        for u, t in enlaces(url, txt):
            if norm_u(u) == norm_u(url): continue
            if base and base not in urllib.parse.urlsplit(u).netloc and not u.lower().endswith('.pdf'): continue   # solo enlaces del propio sitio (o PDF)
            propone(f['marca'], u, t, 'índice de la marca')

    # CPSC (EE. UU.): API pública de retiradas, últimos 400 días
    desde = (datetime.date.today() - datetime.timedelta(days=400)).isoformat()
    for pal in CPSC_PAL:
        api = 'https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=' + desde + '&ProductName=' + urllib.parse.quote(pal)
        try:
            for r in json.loads(lee(api, 40)):
                tit = r.get('Title') or ''; txt = (tit + ' ' + json.dumps(r.get('Products', []))).lower()
                marca = next((m for m in CPSC_MARCAS if m in txt), '')
                if not marca and not re.search(r'climb|carabiner|harness|avalanche|crampon|ice ax|belay|ferrata', txt): continue
                propone(marca.title() or 'CPSC', r.get('URL') or '', tit[:160] + ' (' + (r.get('RecallDate') or '')[:10] + ')', 'CPSC')
        except Exception as e:
            problemas.append(f'CPSC «{pal}»: {e}')

    print(f'Fuentes con problemas: {len(problemas)}'); [print('  -', p) for p in problemas]
    for n in nuevos: print('NUEVO', n['marca'], n['url'], '·', n['titulo'])
    if not comprobar:
        P['nuevos'] = P['nuevos'] + nuevos; P['ultima_revision'] = hoy; P['problemas_ultima_revision'] = problemas
        json.dump(P, open(PROP, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'NUEVOS={len(nuevos)}')
    if os.environ.get('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'], 'a') as g: g.write(f'nuevos={len(nuevos)}\n')


if __name__ == '__main__':
    main()
