#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedup barrancos Pirineo v2 (2026-12-16, corrige la auditoría de Dot de las 18:12): SEPARA San Julián.

La v1 (rama dedup-barrancos-pirineo, 96ad499) ocultó B-IB-0859 «Gorgas de San Julián» como duplicado de
B-IB-0860 «Barranco de San Julián». NO es el mismo descenso:

  · Gorgas de San Julián (Arguis/Nueno, Guara, río Venia): Infobarrancos barrancos:huesca:san_julian
    (13 rápeles, máx. 20 m; acaba en la sala de La Palomera), OpenCanyon f681fda9 (inicio 42.28210,-0.45632;
    fin 42.27790,-0.45830), Descente-Canyon 21538 «Gorgas de San Julian» (v3a1III), guara.info «Gorgas de San
    Julián» (rápel mayor 20 m).
  · Barranco de San Julián = barranco LATERAL, seco, muy vertical y continuo, que CAE a las Gorgas:
    Infobarrancos barrancos:huesca:san_julian2 (6 rápeles 8-12-18-23-21-55 m, máx. 55 m; aproximación 1-1,5 h
    por el camino de la ermita de San Julián hacia el Fenés; retorno ~20 min) y guara.info «Barranco de San
    Julián» (rápel final de 55 m con péndulo; combinable con las Gorgas).

Causa: la fila B-IB-0860 (lateral) se enriqueció con las referencias de las GORGAS (página Infobarrancos
san_julian, OpenCanyon f681fda9, Descente 21538): misma referencia ≠ mismo descenso. Con esas referencias
cruzadas la v1 vio «id de fuente compartido + 11 m + rm 18 en ambas» (todo copiado de la misma ficha).

Qué hace (idempotente; NO borra filas; NO infiere material):
  B-IB-0859 Gorgas: visible (oculto vacío); se le pasan los datos de Descente 21538 que son de las Gorgas
    (V/A/C y combinación, enlace y fuente). Conserva sus tiempos/desc del Observatorio, parking y restricciones.
  B-IB-0860 lateral: nombre «Barranco de San Julián (lateral de las Gorgas)»; enlaces y fuente SOLO de su
    propia ficha (Infobarrancos san_julian2 + guara.info); se quitan los datos de las Gorgas (graduación y
    tiempos de Descente 21538, rm 18, puntos oficiales y wikilocs de OpenCanyon f681fda9); rm = 55 (Infobarrancos
    «Longitud Máx 55 m», guara.info rápel de 55 m); inicio/fin documentados en desc. El icono vuelve a su punto
    original (lat0/lon0, lo hace inicio_barrancos.py al no tener ya inicio de fuente). Parking: el mismo acceso
    (camino de la ermita), marcado [deducido]. Restricciones de Guara conservadas.

Uso: python3 herramientas/dedup_v2_san_julian.py   (después: opencanyon_puntos.py, inicio_barrancos.py, recoloca.py, partir_datos.py)
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

IB_G = 'https://www.docuwiki.infobarrancos.es/doku.php?id=barrancos:huesca:san_julian'
IB_L = 'https://www.docuwiki.infobarrancos.es/doku.php?id=barrancos:huesca:san_julian2'
OC_G = 'https://www.opencanyon.org/es/canyon/f681fda9-1190-43ec-88fa-453662aa9c08'
DC_G = 'https://www.descente-canyon.com/canyoning/canyon/21538/San-Julian.html'
GI_G = 'https://www.guara.info/guara-base-de-datos/descenso-de-barrancos/sierras-exteriores/gorgas-de-san-julian/'
GI_L = 'https://www.guara.info/guara-base-de-datos/descenso-de-barrancos/sierras-exteriores/barranco-de-san-julian/'
NOTA = 'dedup barrancos v2 2026-12-16'


def main():
    d = json.load(open(TB.DATOS, encoding='utf-8'))
    I = {k: i for i, k in enumerate(d['cols'])}
    fila = {r[I['id']]: r for r in d['rows'] if r[I['id']] in ('B-IB-0859', 'B-IB-0860')}
    g, l = fila['B-IB-0859'], fila['B-IB-0860']
    if NOTA in str(l[I['desc']] or ''):
        print('ya aplicado: nada que hacer'); return
    assert g[I['nombre']] == 'Gorgas de San Julián' and l[I['nombre']] == 'Barranco de San Julián', 'filas inesperadas'

    # --- Gorgas (B-IB-0859): visible + datos de Descente 21538 (que es la ficha de las Gorgas) ---
    g[I['oculto']] = ''
    g[I['V']], g[I['A']], g[I['C']], g[I['comb']] = l[I['V']], l[I['A']], l[I['C']], l[I['comb']]
    g[I['url']] = ' ; '.join([IB_G, OC_G, DC_G, GI_G, 'http://ropewiki.com/San_Julian'])
    g[I['fuente']] = ('Infobarrancos.es (My Maps público de Rafael) + Observatorio de la Montaña de Aragón (Gobierno de Aragón, CC BY 4.0)'
                      ' + Descente-Canyon.com + OpenCanyon.org (CC BY-NC-SA 4.0)')
    g[I['desc']] = (str(g[I['desc']] or '') + ' · Graduación de Descente-Canyon (ficha 21538 «Gorgas de San Julian», CC BY-NC-SA). '
                    'Inicio y fin según OpenCanyon: inicio 42.28210, -0.45632; fin 42.27790, -0.45830 (acaba en la sala de La Palomera, '
                    'Infobarrancos). No confundir con el Barranco de San Julián (B-IB-0860), lateral que cae a estas Gorgas '
                    '(' + NOTA + ').')

    # --- Lateral (B-IB-0860): solo sus propias fuentes; fuera los datos copiados de las Gorgas ---
    l[I['nombre']] = 'Barranco de San Julián (lateral de las Gorgas)'
    for k in ('V', 'A', 'C', 'comb'): l[I[k]] = ''
    for k in ('ta', 'td', 'tr', 'ofc', 'wl'): l[I[k]] = None
    l[I['acceso']] = ''
    l[I['rm']] = 55
    l[I['url']] = IB_L + ' ; ' + GI_L
    l[I['fuente']] = 'Infobarrancos.es (My Maps público de Rafael; ficha san_julian2) + guara.info'
    l[I['desc']] = ('Barranco lateral, seco, muy vertical y continuo, que acaba en las Gorgas de San Julián (B-IB-0859), por su margen '
                    'derecha orográfica. Infobarrancos (san_julian2): 6 rápeles (8, 12, 18, 23, 21 y 55 m), rápel máximo 55 m; '
                    'aproximación 1-1,5 h por el camino de la ermita de San Julián hacia el barranco Fenés y subida al norte con hitos; '
                    'retorno ~20 min hasta el camino de la ermita. guara.info: rápel final de 55 m con péndulo, combinable con las Gorgas '
                    'o con el Fenés. INICIO: cabecera del barranco (ninguna fuente publica coordenadas); FIN: en las Gorgas de San Julián. '
                    'Ubicación del icono: punto original del My Maps (aproximado). Antes esta ficha llevaba por error la graduación, '
                    'tiempos, rápel de 18 m, inicio/fin y wikilocs de las GORGAS (Descente 21538 / OpenCanyon f681fda9): retirados (' + NOTA + ').')
    if l[I['lat0']] is not None and l[I['lon0']] is not None:   # vuelve al punto original (lo mismo que haría inicio_barrancos.py)
        l[I['lat']], l[I['lon']], l[I['lat0']], l[I['lon0']] = l[I['lat0']], l[I['lon0']], None, None
    l[I['ps_fu']] = ('[deducido] Mismo acceso que las Gorgas (camino de la ermita de San Julián, según Infobarrancos san_julian2); '
                     'punto: parking de Descente-Canyon de las Gorgas · ' + DC_G)
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.js(d))
    print('San Julián separado: B-IB-0859 Gorgas visible; B-IB-0860 = lateral (san_julian2) sin datos de las Gorgas')


if __name__ == '__main__':
    main()
