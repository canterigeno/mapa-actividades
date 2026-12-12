#!/usr/bin/env python3
"""Enlaces públicos de las fichas de Infobarrancos, por orden de Rafael 12-12-2026.

Solo consulta las fichas que ya enlaza datos.json; no visita Wikiloc, iframes,
imágenes ni descargas. Guarda enlaces y procedencia, no copia las reseñas.
Reanudable. Consulta secuencial, con 2 s de descanso entre peticiones.
Un bloqueo 401/403/429 o indisponibilidad 503 interrumpe el rastreo.
"""
import concurrent.futures as cf
import datetime
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
import time
import urllib.error
import urllib.parse as up
import urllib.request as ur

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'propuestas/wikiloc-rastreo/ib.jsonl'
sys.path.insert(0, str(ROOT / 'herramientas'))
from wikiloc_enlaces import ruta

def fuente_id(url):
    try:
        x = up.urlsplit(html.unescape(url).strip().rstrip('.,)'))
        if x.hostname not in ('www.docuwiki.infobarrancos.es', 'docuwiki.infobarrancos.es'):
            return None
        k = up.parse_qs(x.query).get('id', [''])[0].strip(':')
        return k if k.startswith('barrancos:') and len(k.split(':')) >= 3 else None
    except ValueError:
        return None

def indices(d):
    I = {k: i for i, k in enumerate(d['cols'])}
    por = {}
    for r in d['rows']:
        if r[I['t']] != 'b' or r[I['oculto']]:
            continue
        s = ' '.join(str(r[I[k]] or '') for k in ('url', 'desc', 'topo', 'acceso'))
        for u in re.findall(r'https?://[^\s;|‖<>]+', s):
            k = fuente_id(u)
            if k:
                por.setdefault(k, set()).add(r[I['id']])
    return por

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.section = ''
        self.heading = None
        self.text = []
        self.links = []
        self.title = ''
        self.depth = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if re.fullmatch('h[1-6]', tag):
            self.heading = tag
            self.text = []
        if tag == 'a' and a.get('href'):
            u = ruta(a['href'])
            if u:
                self.links.append({'url': u, 'pag': self.url, 'ctx': self.section, 'original': a['href']})
    def handle_data(self, s):
        if self.heading:
            self.text.append(s)
    def handle_endtag(self, tag):
        if tag == self.heading:
            self.section = ' '.join(''.join(self.text).split())
            if tag == 'h1':
                self.title = self.section
            self.heading = None

def fetch(k):
    u = 'https://www.docuwiki.infobarrancos.es/doku.php?' + up.urlencode({'id': k}, safe=':')
    res = {'k': k, 'pags': [u], 'fecha': datetime.datetime.now(datetime.timezone.utc).isoformat(), 'wl': [], 'err': None}
    try:
        req = ur.Request(u, headers={'User-Agent': 'ChatGPT-User (CanterMaps; public source links; github.com/canterigeno)'})
        with ur.urlopen(req, timeout=30) as f:
            res['status'] = f.status
            res['final'] = f.url
            s = f.read(2_000_000).decode('utf-8', 'replace')
        start = re.search(r'<h1\b', s, re.I)
        if not start:
            raise ValueError('Sin título de ficha; no se integra')
        s = s[start.start():].split('<!-- wikipage stop -->')[0]
        p = Links(); p.url = u; p.feed(s)
        res['titulo'] = p.title
        seen = set()
        for w in p.links:
            # El mapa incrustado no se lee; sus enlaces duplicados tampoco.
            m = re.search(r'(?:[?&]id=|[-/])(\d{3,})(?:/?$|&)', w['url'])
            ident = m.group(1) if m else w['url']
            if ident in seen:
                continue
            seen.add(ident)
            res['wl'].append(w)
        if re.search(r'(no existe|does not exist|not found)', p.title, re.I):
            raise ValueError('Ficha inexistente')
    except urllib.error.HTTPError as e:
        res['status'] = e.code
        res['err'] = str(e)
    except Exception as e:
        res['err'] = str(e)
    return res

def main():
    d = json.loads((ROOT / 'datos.json').read_text(encoding='utf-8'))
    por = indices(d)
    done = set()
    if OUT.exists():
        for line in OUT.read_text(encoding='utf-8').splitlines():
            x = json.loads(line)
            if not x.get('err'):
                done.add(x['k'])
    todo = [k for k in por if k not in done]
    print(json.dumps({'fichas': len(por), 'ya_consultadas': len(done), 'pendientes': len(todo)}), flush=True)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with OUT.open('a', encoding='utf-8') as out, cf.ThreadPoolExecutor(1) as ex:
        pending = set()
        n = len(done); found = errors = 0
        def save(f):
            nonlocal n, found, errors
            x = f.result()
            x['ids'] = sorted(por[x['k']])
            out.write(json.dumps(x, ensure_ascii=False) + '\n'); out.flush()
            n += 1; found += bool(x['wl']); errors += bool(x['err'])
            if n % 25 == 0:
                print(json.dumps({'consultadas': n, 'total': len(por), 'con_enlaces_nuevas': found, 'errores_nuevos': errors}), flush=True)
            if x.get('status') in (401, 403, 429, 503):
                raise RuntimeError('Acceso restringido o servidor indisponible: se detiene sin eludirlo')
        for k in todo:
            if len(pending) >= 1:
                finished, pending = cf.wait(pending, return_when=cf.FIRST_COMPLETED)
                for f in finished: save(f)
            # Espera también tras acabar la petición anterior, no solo desde su inicio.
            time.sleep(2.05)
            pending.add(ex.submit(fetch, k))
        for f in cf.as_completed(pending): save(f)
    print('FIN', n, flush=True)

if __name__ == '__main__':
    main()
