#!/usr/bin/env python3
"""E-114 v3.14 (Rafael 2026-12-08 15:27): ARREGLO AUTOMÁTICO DE ENLACES de las fichas, a partir de incidencias.csv del verificador.
Orden aprobado: (1) solo se toca si falla DOS pasadas seguidas (en el csv: nueva == False); (2) enlace que funcione: si la web
REDIRIGE, la dirección nueva; (2b) la misma información en otra web → NO es automático (lo hace una IA aparte); (3) si no, la copia
del Internet Archive; (4) si tampoco hay, se marca «enlace roto». Nunca se oculta el punto. Salida: enlaces-fuente.json
{viejo: [nuevo o '', tipo]} con tipo 'nueva' | 'archivo' | 'roto'; la web reescribe los enlaces de la ficha al abrirla."""
import csv, json, sys, re, time, datetime, urllib.request, urllib.parse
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
E, n = {}, {'nueva': 0, 'archivo': 0, 'roto': 0}
for r in csv.DictReader(open(ent, encoding='utf-8')):
    if r['fuente'] != 'web': continue
    u, inc = r['referencia'], r['incidencia']
    m = re.search(r'redirige a (?:otra web: )?(https?://\S+)', inc)
    if m:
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
