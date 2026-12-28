#!/usr/bin/env python3
"""Ferratas v4 (E-056, piloto 1, 2026-12-17): decision de Rafael 12:19 — una ferrata CERRADA CONSERVA SU GPS y lleva AVISO DE CIERRE visible.
Columna apx de las ferratas (t='f'): 1 aprox., 2 parking, 3 cierre DEFINITIVO, 4 TEMPORAL (sin fecha de fin / hasta nuevo aviso),
5 ESTACIONAL (con fechas), 6 PARCIAL (un tramo), 7 NO VERIFICADO (una fuente lo dice, sin confirmar). Idempotente. SOLO PRUEBAS."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
CIE = {
 3: ['F-DES-0037','F-OSM-0072','F-DEA-0019','F-DEA-0022','F-DEA-0026','F-DEA-0028','F-DEA-0031','F-DEA-0038','F-DEA-0039','F-DEA-0040','F-DEA-0041','F-MMD-0021','F-OSM-0049','F-DEA-0016'],
 4: ['F-OSM-0031','F-OSM-0044','F-DEA-0029'],
 5: ['F-MM-0002','F-MM-0010','F-MM-0013','F-MM-0016','F-MM-0019','F-MM-0048','F-OSM-0065','F-DEA-0006'],
 6: ['F-OSM-0002','F-C2C-1370001'],
 7: ['F-DEA-0037','F-DEA-0004'],
}
def main():
    d = json.loads(open(TB.DATOS, encoding='utf-8').read()); I = {k: i for i, k in enumerate(d['cols'])}
    por = {r[I['id']]: r for r in d['rows']}; n = 0
    for k, ids in CIE.items():
        for i in ids:
            if i not in por: print('FALTA', i); continue
            por[i][I['apx']] = k; n += 1
    r = por['F-DES-0037']
    r[I['restr']] = r[I['restr']].replace(' No se ofrece GPS de inicio.', ' El GPS se conserva (decision de Rafael 2026-12-17): comprueba el estado antes de ir.')
    print(n, 'ferratas con aviso de cierre (GPS conservado)')
    if '--comprobar' not in sys.argv: open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d)); print('Escrito datos.json')
main()
