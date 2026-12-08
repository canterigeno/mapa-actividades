#!/usr/bin/env python3
"""Junta los informes de cada fuente (resumen-nube-*.md, incidencias-nube-*.csv) en resumen.md e incidencias.csv."""
import csv, glob, json, os, sys
d = sys.argv[1] if len(sys.argv) > 1 else 'verificador/informe'
filas, U = [], []
for f in sorted(glob.glob(os.path.join(d, 'incidencias-nube-*.csv'))):
    filas += list(csv.DictReader(open(f, encoding='utf-8')))
for f in sorted(glob.glob(os.path.join(d, 'ultimo-nube-*.json'))):
    U.append((os.path.basename(f)[12:-5], json.load(open(f))))
if filas:
    with open(os.path.join(d, 'incidencias.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, fieldnames=list(filas[0])); w.writeheader(); w.writerows(filas)
cuenta = lambda n: sum(r['nivel'] == n for r in filas)
L = ['# Verificador CanterMaps — resumen de todas las fuentes', '',
     f'Incidencias abiertas: 🔴 {cuenta("rojo")} · 🟠 {cuenta("naranja")} · ⚪ {cuenta("blanco")} · nuevas: {sum(r["nueva"] == "True" for r in filas)}', '',
     '| Fuente | Fecha | Línea base | Nuevas | Urgentes nuevas | Abiertas |', '|---|---|---|---|---|---|']
for n, u in U: L.append(f'| {n} | {u["fecha"]} | {"sí" if u["base"] else "no"} | {u["nuevas"]} | {u["urgentes"]} | {u["abiertas"]} |')
L += ['', 'Detalle por fuente: resumen-nube-<fuente>.md · todas las incidencias: incidencias.csv']
open(os.path.join(d, 'resumen.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print('\n'.join(L))
