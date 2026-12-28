#!/usr/bin/env python3
"""Ferratas v3 (E-056, piloto 1, 2026-12-17): estado del GPS de inicio. Idempotente. SOLO PRUEBAS.
Para t='f' la columna apx (hasta ahora solo barrancos) pasa a significar: 1 = inicio APROXIMADO / varias posiciones en discrepancia,
2 = lat/lon es el PARKING o punto de encuentro, el pie del cable NO consta, 3 = CERRADA (sin GPS de inicio).
Auditoría Dot 2026-12-16 23:17 y 23:48: Monte do Pilar (2), Pinheirinhos y Rabaçal (1), Le Bastion (3, cierre por decreto: Cœur de
Maurienne Arvan), cerradas de España (3, regla de Camino del Infierno). La app ademas trata como cerrada toda ferrata cuya restricción EMPIEZA
por cerrada/clausurada/fuera de servicio. Uso: python3 herramientas/ferratas_v3_gps.py [--comprobar]"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
APX = {'F-PT-0007': 2, 'F-PT-0004': 1, 'F-PT-0006': 1, 'F-DES-0037': 3,
       'F-OSM-0072': 3, 'F-DEA-0019': 3, 'F-DEA-0022': 3, 'F-DEA-0026': 3, 'F-DEA-0028': 3, 'F-DEA-0031': 3,
       'F-DEA-0038': 3, 'F-DEA-0039': 3, 'F-DEA-0040': 3, 'F-DEA-0041': 3, 'F-MMD-0021': 3}
BAST = ('CERRADA DEFINITIVAMENTE (segundo tramo, «Le Bastion»): la oficina de turismo Cœur de Maurienne Arvan indica que, por decreto, '
        'el segundo segmento de la vía ferrata del Adret está cerrado definitivamente; solo la primera parte, «La Passerelle» (ficha aparte), '
        'es accesible. No se ofrece GPS de inicio. Fuente: https://www.coeurdemaurienne-arvan.com/fiche-apidae/via-ferrata-la-passerelle/ (leída 2026-12-17).')
def main():
    d = json.loads(open(TB.DATOS, encoding='utf-8').read()); I = {k: i for i, k in enumerate(d['cols'])}
    por = {r[I['id']]: r for r in d['rows']}
    for id_, v in APX.items():
        por[id_][I['apx']] = v
    r = por['F-DES-0037']; r[I['restr']] = BAST
    u = r[I['url']] or ''
    if 'coeurdemaurienne' not in u: r[I['url']] = (u + ' ; ' if u else '') + 'https://www.coeurdemaurienne-arvan.com/fiche-apidae/via-ferrata-la-passerelle/'
    print(len(APX), 'ferratas marcadas')
    if '--comprobar' not in sys.argv: open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d)); print('Escrito datos.json')
main()
