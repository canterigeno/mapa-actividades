#!/usr/bin/env python3
"""E-114 v3.14 (Rafael 2026-12-08 15:27): ARREGLO AUTOMÁTICO DE ENLACES de las fichas, a partir de incidencias.csv del verificador.
Orden aprobado: (1) solo se toca si falla DOS pasadas seguidas (en el csv: nueva == False); (2) enlace que funcione: si la web
REDIRIGE, la dirección nueva; (2b) la misma información en otra web → NO es automático (lo hace una IA aparte); (3) si no, la copia
del Internet Archive; (4) si tampoco hay, se marca «enlace roto». Nunca se oculta el punto. Salida: enlaces-fuente.json
{viejo: [nuevo o '', tipo]} con tipo 'nueva' | 'archivo' | 'roto'; la web reescribe los enlaces de la ficha al abrirla."""
import csv, json, sys, re, time, datetime, os, urllib.request, urllib.parse
ent, sal = sys.argv[1], sys.argv[2]
UA = {'User-Agent': 'CanterMaps-verificador/1.0 (+https://cantermaps.com)'}
def archivo(u):
    try:
        q = 'https://archive.org/wayback/available?url=' + urllib.parse.quote(u, safe='')
        j = json.load(urllib.request.urlopen(urllib.request.Request(q, headers=UA), timeout=30))
        s = (j.get('archived_snapshots') or {}).get('closest') or {}
        return s.get('url', '').replace('http://web.archive.org', 'https://web.archive.org') if s.get('available') and str(s.get('status')) == '200' else ''
    except Exception: return None   # error de red: no se decide nada esta vez
try: viejo = json.load(open(sal, encoding='utf-8')).get('enlaces', {})
except Exception: viejo = {}
E, n = {}, {'nueva': 0, 'archivo': 0, 'roto': 0, 'quitar': 0}
# v3.17 (piloto 1): una redirección a OTRO dominio NO se sigue salvo que el par esté validado en dominios-ok.txt
# (dominios de campings caducados llevaban a webs de apuestas). Si no está validado → «quitar» (la ficha muestra el texto sin enlace).
def base(u):
    h = urllib.parse.urlsplit(u).netloc.lower().split(':')[0].split('.')
    return '.'.join(h[-3:]) if len(h) >= 3 and h[-2] in ('com', 'co', 'org', 'gob', 'gov', 'net', 'edu') else '.'.join(h[-2:])
OK = set()
try:
    for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dominios-ok.txt'), encoding='utf-8'):
        p = l.split('#')[0].split()
        if len(p) == 2: OK.add((p[0], p[1]))
except OSError: pass
for r in csv.DictReader(open(ent, encoding='utf-8')):
    if r['fuente'] != 'web': continue
    u, inc = r['referencia'], r['incidencia']
    m = re.search(r'redirige a (?:otra web: )?(https?://\S+)', inc)
    if m:
        if base(u) != base(m.group(1)) and (base(u), base(m.group(1))) not in OK: E[u] = ['', 'quitar']; n['quitar'] += 1; continue
        p = urllib.parse.urlsplit(m.group(1)).path.strip('/')
        if p and not re.fullmatch(r'(es|en|fr|de|it|ca|eu|pt)(/index\.\w+)?', p): E[u] = [m.group(1), 'nueva']; n['nueva'] += 1   # a la portada: no es «la misma página»
        continue
    if inc.startswith('enlace muerto') and r['nueva'] == 'False':   # segunda pasada seguida
        if u in viejo and viejo[u][1] in ('archivo', 'roto'): E[u] = viejo[u]; n[viejo[u][1]] += 1; continue
        a = archivo(u); time.sleep(1)
        if a is None: continue
        E[u] = [a, 'archivo'] if a else ['', 'roto']; n['archivo' if a else 'roto'] += 1
json.dump({'fecha': datetime.date.today().isoformat(), 'enlaces': E}, open(sal, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(n)
