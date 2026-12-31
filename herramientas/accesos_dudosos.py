"""Escribe accesos-dudosos.json desde datos.json: fichas cuyo «parking» es en realidad un punto de acceso sin confirmar
(«pueblo o aparcamiento, comprobar»). La web no lee la frase: usa el id y la coordenada (fallo de Dot 2026-12-31 21:52).
Uso: python herramientas/accesos_dudosos.py   (desde la raíz del repo)"""
import json

FRASE = 'pueblo o aparcamiento, comprobar'
d = json.load(open('datos.json', encoding='utf-8'))
col = {c: i for i, c in enumerate(d['cols'])}
p = {}
for r in d['rows']:
    if FRASE in str(r[col['ps_fu']] or ''):
        p[r[col['id']]] = [float(r[col['ps_lat']]), float(r[col['ps_lon']])]
with open('accesos-dudosos.json', 'w', encoding='utf-8', newline='\n') as f:
    json.dump({'nota': 'Acceso sin confirmar como aparcamiento: id -> [lat, lon] del punto', 'p': p}, f, ensure_ascii=False, separators=(',', ':'))
    f.write('\n')
print(len(p), sorted(p))
