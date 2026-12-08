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
json.dump({'fecha': datetime.date.today().isoformat(), 'fuente': 'OpenStreetMap', 'avisos': A}, open(sal, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(A), 'avisos')
