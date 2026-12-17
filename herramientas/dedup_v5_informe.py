#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Informe v5 de la dedup de barrancos (2026-12-17): copia del informe v4 (propuestas/dedup-barrancos-v4-2026-12-17.json; es el que
lista los 13 grupos (a) antes de ocultarlos) con UN solo cambio: B-DC-0017 «Formiga (superior)» salía dos veces en «distintos» (en los pares
con B-OC-0292 y con B-IB-0029); ahora los dos pares son UN grupo de tres (Formiga) y el id sale una vez. Solo reescribe los dos ficheros v5."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dedup_barrancos as D
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(RAIZ, 'propuestas')
rep = json.load(open(os.path.join(P, 'dedup-barrancos-v4-2026-12-17.json'), encoding='utf-8'))
ID = 'B-DC-0017'
for clave in ('b_dudosos', 'c_distintos_no_tocar'):
    con = [g for g in rep[clave] if any(m['id'] == ID for m in g['miembros'])]
    if len(con) < 2:
        continue
    un = dict(con[0]); un['miembros'] = list(con[0]['miembros']); un['pares'] = list(con[0]['pares']); un['razones'] = list(con[0]['razones'])
    for g in con[1:]:
        for m in g['miembros']:
            if m['id'] not in {x['id'] for x in un['miembros']}:
                un['miembros'].append(m)
        un['pares'] += g['pares']
        for r in g['razones']:
            if r not in un['razones']:
                un['razones'].append(r)
    un['d_min_m'] = min(g['d_min_m'] for g in con)
    rep[clave] = [g for g in rep[clave] if g not in con]
    rep[clave].insert(0, un)
    if clave == 'c_distintos_no_tocar':
        rep['resumen']['c_distintos'] = len(rep[clave])
rep['generado'] = '2026-12-17 (v5: igual que v4 con B-DC-0017 una sola vez; correcciones de datos en herramientas/dedup_v5_correcciones.py)'
json.dump(rep, open(os.path.join(P, 'dedup-barrancos-v5-2026-12-17.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(P, 'dedup-barrancos-v5-2026-12-17.md'), 'w', encoding='utf-8').write(D.markdown(rep))
print('v5 informe:', rep['resumen'])
