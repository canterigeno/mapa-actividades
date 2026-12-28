#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedup de barrancos v7 (2026-12-18, asignación del Director 09:45; corrige lo que Dot rechazó a las 09:16 sobre dedup-barrancos-v6 08e62c3b).

REGLA NUEVA (herramientas/dedup_barrancos.py, fichas_distintas): compartir un identificador externo YA NO BASTA para «misma ficha de origen».
Si en alguna fuente (OpenCanyon, Descente-Canyon, Infobarrancos) las dos filas citan fichas y cada una tiene alguna que la otra no, esa fuente
las da por descensos distintos: NO se funden (fichas separadas, visibles, sin alias, con aviso recíproco «posible duplicado, tramo o variante: DUDOSO»).
Además «afluente» pasa a ser tramo/variante (Bessó ≠ Bessó afluente).
Aplica sobre datos.json (idempotente): deshace las 4 fusiones conservadas por v6 que la regla rechaza
(Bessó/afluente, Xallas/Olimpo Vertical, Loma de Güerga, Caleyu): las 8 filas vuelven a la base v2 (f3d9b8c9d; sin borrar nada; pin y GPS propios).
En Bessó el segundo «Inicio del barranco» (otra ficha OpenCanyon incluida en la fila) lleva su propia etiqueta.
Después: recoloca.py y partir_datos.py.
Uso: python3 herramientas/dedup_v7_correcciones.py [--comprobar]
"""
import os, sys, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
import dedup_barrancos as D

SELLO = 'dedup barrancos v7 2026-12-18'
BASE_V2 = 'f3d9b8c9d'
# (fila ocultada en v3-v6, superviviente) + motivo del aviso
GRUPOS = [('B-IB-1048', 'B-IB-1047', 'es un afluente (tramo o variante) del mismo sistema'),
          ('B-IB-1130', 'B-IB-0340', 'Infobarrancos y OpenCanyon las dan por fichas distintas (Xallas y Olimpo Vertical del Xallas), aunque compartan la ficha de Descente-Canyon'),
          ('B-IB-0878', 'B-OC-0030', 'OpenCanyon da dos fichas distintas (90d05a43 y f5cc0b84), aunque compartan la ficha de Descente-Canyon'),
          ('B-OC-0108', 'B-IB-1491', 'OpenCanyon da dos fichas distintas (d506d942 y 12b83f64), aunque compartan la ficha de Descente-Canyon')]


def km(m):
    return ('%.1f km' % (m / 1000.0)).replace('.', ',') if m >= 1000 else '%d m' % round(m)


def main():
    comprobar = '--comprobar' in sys.argv
    d = D.cargar(); I = D.I; R = {r[0]: r for r in d['rows']}
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    base = json.loads(subprocess.check_output(['git', '-C', raiz, 'show', BASE_V2 + ':datos.json']).decode('utf-8'))
    assert base['cols'] == d['cols'], 'columnas distintas respecto a la base v2'
    B = {r[0]: r for r in base['rows']}
    cambios = []
    for oc, sup, motivo in GRUPOS:
        if str(R[oc][I['oculto']] or '').startswith('Duplicado'):
            for i in (oc, sup):
                R[i][:] = list(B[i])
            cambios.append('%s y %s: fusión deshecha (filas de la base v2)' % (oc, sup))
        ro, rs = R[oc], R[sup]
        dd = min(D.hav(x, y) for x in D.coords(ro) for y in D.coords(rs))
        for a, b in ((ro, rs), (rs, ro)):
            txt = ('⚠ Posible duplicado, tramo o variante: DUDOSO. Puede ser el mismo barranco que «%s» (%s), a %s, pero %s; '
                   'por eso va en ficha separada, con su pin y su GPS propios (sin comprobar), hasta acreditarlo. (%s)'
                   % (D.g(b, 'nombre'), b[0], km(dd), motivo, SELLO))
            cur = str(D.g(a, 'desc') or '')
            if txt not in cur:
                a[I['desc']] = (cur.rstrip() + ' · ' + txt).strip(' ·')
                cambios.append('%s: aviso recíproco con %s' % (a[0], b[0]))
    # Bessó: dos «Inicio del barranco» iguales → el segundo (otra ficha OpenCanyon de la fila) con su etiqueta
    r = R['B-IB-1047']; ac = str(r[I['acceso']] or '')
    viejo = 'OpenCanyon|Inicio del barranco (38.44690, -0.72050)|'
    nuevo = 'OpenCanyon (otra ficha de OpenCanyon incluida en la fila; sin contrastar)|Inicio del barranco según esa otra ficha (38.44690, -0.72050)|'
    if viejo in ac:
        r[I['acceso']] = ac.replace(viejo, nuevo); cambios.append('B-IB-1047: segundo «Inicio del barranco» distinguido')
    print('\n'.join(cambios) or 'sin cambios (ya aplicado)')
    if cambios and not comprobar:
        open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
        print('datos.json escrito (%d cambios). AHORA: recoloca.py y partir_datos.py' % len(cambios))
    elif cambios and comprobar:
        sys.exit(1)


if __name__ == '__main__':
    main()
