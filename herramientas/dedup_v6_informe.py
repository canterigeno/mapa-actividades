#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Informe v6 de la dedup de barrancos (2026-12-18): parte del informe v5 y cambia SOLO:
 (1) los 3 grupos (a) sin referencia compartida (Goteras, Angostura, Palos Blancos) pasan a «dudosos» (b) con su razón: NO se fusionan;
 (2) el contador «grupos» se REGENERA (= a + b + c): en la v5 decía 163 y las listas sumaban 162 (al juntar B-DC-0017 en un grupo se quedó el total antiguo).
Solo escribe los dos ficheros v6."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dedup_barrancos as D
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(RAIZ, 'propuestas')
rep = json.load(open(os.path.join(P, 'dedup-barrancos-v5-2026-12-17.json'), encoding='utf-8'))
mover = [g for g in rep['a_mismo_casi_seguro'] if not all(p.get('referencia_compartida') for p in g['pares'])]
rep['a_mismo_casi_seguro'] = [g for g in rep['a_mismo_casi_seguro'] if g not in mover]
for g in mover:
    g['razones'] = ['v6:_SIN_referencia_compartida:_ficha_separada_y_dudosa_hasta_acreditar_el_tramo_(Dot_08:15)'] + g['razones']
    rep['b_dudosos'].insert(0, g)
r = rep['resumen']
r['a_fusionar'] = len(rep['a_mismo_casi_seguro']); r['b_dudosos'] = len(rep['b_dudosos']); r['c_distintos'] = len(rep['c_distintos_no_tocar'])
r['grupos'] = r['a_fusionar'] + r['b_dudosos'] + r['c_distintos']
r['filas_eliminadas_si_a'] = sum(len(g['miembros']) - 1 for g in rep['a_mismo_casi_seguro'])
rep['generado'] = '2026-12-18 (v6: igual que v5 sin las 3 fusiones sin referencia compartida; contador de grupos regenerado = a+b+c)'
json.dump(rep, open(os.path.join(P, 'dedup-barrancos-v6-2026-12-18.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(P, 'dedup-barrancos-v6-2026-12-18.md'), 'w', encoding='utf-8').write(D.markdown(rep))
print('v6 informe:', r, '| movidos:', [[m['id'] for m in g['miembros']] for g in mover])
