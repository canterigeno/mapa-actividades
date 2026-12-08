#!/usr/bin/env python3
"""E-114 v3.13: de incidencias.csv del verificador saca avisos-fuente.json para la web (Rafael 2026-12-08: NUNCA se oculta nada;
siempre se dice lo que marca la fuente). Clave = referencia OSM (n/w/r + número) y, si la hay, el id del punto de España."""
import csv, json, sys, re, datetime
ent, sal = sys.argv[1], sys.argv[2]
TXT = [('acceso private', 'acceso privado'), ('acceso no', 'acceso prohibido'), ('en desuso/abandonado (etiquetas OSM)', 'en desuso o abandonado'),
       ('no existe en OSM (borrado o fusionado)', 'ya no aparece en OpenStreetMap'), ('borrado en OSM', 'ya no aparece en OpenStreetMap'), ('cerrado', 'cerrado')]
def es(t):
    out = []
    for p in [x.strip() for x in t.split(';')]:
        for a, b in TXT:
            if p.startswith(a): out.append(b); break
    return ', '.join(dict.fromkeys(out))
A = {}
for r in csv.DictReader(open(ent, encoding='utf-8')):
    if r['fuente'] != 'osm' or r['nivel'] not in ('rojo', 'naranja'): continue
    t = es(r['incidencia'])
    if not t: continue
    for k in [x for x in re.split(r'[;\s]+', r['referencia']) if re.fullmatch(r'[nwr]\d+', x)] + ([r['id']] if r['capa'] == 'espana' else []):
        A[k] = t
AL = {}   # v3.16: nombres distintos en la fuente → «también llamado» (ficha) y buscador. No se toca nuestro nombre.
for r in csv.DictReader(open(ent, encoding='utf-8')):
    m = re.match(r'nombre en la fuente: «(.*)»', r['incidencia'])
    if not m or not m.group(1).strip(): continue
    try: la, lo = round(float(r['lat']), 5), round(float(r['lon']), 5)
    except Exception: continue
    pre = {'c2c': 'c2c:', 'wikidata': '', 'osm': ''}.get(r['fuente'])
    if pre is None: continue
    v = [m.group(1).strip()[:120], la, lo, r['nombre'][:120]]
    AL[pre + r['referencia']] = v
    if r['capa'] == 'espana' and r['id']: AL[r['id']] = v
json.dump({'fecha': datetime.date.today().isoformat(), 'fuente': 'OpenStreetMap', 'avisos': A, 'alias': AL}, open(sal, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(A), 'avisos', len(AL), 'alias')
