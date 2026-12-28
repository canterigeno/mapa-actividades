#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedup de barrancos v6 (2026-12-18, asignación del Director 08:40; corrige lo que Dot rechazó a las 08:15 sobre dedup-barrancos-v5 da72b07fc).

Correcciones SOBRE datos.json (idempotente):
 (2) Cañada del Royo B-IB-0146: se conserva la unión; el segundo «Inicio del barranco» (ficha antigua OpenCanyon dff65959, zona alternativa a 4,0 km)
     se distingue del inicio propio con su etiqueta de procedencia.
 (3) Goteras/Gotera, Angostura y Palos Blancos/Palo Blanco (fusiones SIN referencia compartida): se DESHACEN. Las seis filas vuelven al estado de la base
     v2 (f3d9b8c9d, antes de fusionar; sin borrar nada) y cada ficha lleva un aviso recíproco «posible duplicado, dudoso, sin acreditar el tramo».
 Las demás 10 fusiones (más B-IB-1640, orden de voz de Rafael) tienen referencia compartida: se conservan.
Después: recoloca.py y partir_datos.py.
Uso: python3 herramientas/dedup_v6_correcciones.py [--comprobar]
"""
import os, sys, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
import dedup_barrancos as D

SELLO = 'dedup barrancos v6 2026-12-18'
BASE_V2 = 'f3d9b8c9d'
# (fila ocultada en v5, superviviente en v5)
GRUPOS = [('B-IB-1766', 'B-IB-1777'), ('B-IB-1802', 'B-OC-0102'), ('B-IB-1952', 'B-OC-0157')]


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

    # (3) deshacer las 3 fusiones sin referencia compartida
    for oc, sup in GRUPOS:
        ro, rs = R[oc], R[sup]
        if str(ro[I['oculto']] or '').startswith('Duplicado'):
            for i in (oc, sup):
                R[i][:] = list(B[i])          # vuelve a la base v2 (sin fusionar)
            cambios.append('%s y %s: fusión deshecha (filas de la base v2)' % (oc, sup))
        ro, rs = R[oc], R[sup]
        dd = min(D.hav(x, y) for x in D.coords(ro) for y in D.coords(rs))
        for a, b in ((ro, rs), (rs, ro)):
            txt = ('⚠ Posible duplicado, DUDOSO y sin acreditar: puede ser el mismo barranco que «%s» (%s), a %s, pero no hay ficha de origen '
                   'compartida ni se ha acreditado el tramo; por eso va en ficha separada hasta comprobarlo. (%s)'
                   % (D.g(b, 'nombre'), b[0], km(dd), SELLO))
            cur = str(D.g(a, 'desc') or '')
            if txt not in cur:
                a[I['desc']] = (cur.rstrip() + ' · ' + txt).strip(' ·')
                cambios.append('%s: aviso recíproco con %s' % (a[0], b[0]))

    # (2) Cañada del Royo: distinguir el «Inicio» antiguo (ficha dff65959, zona alternativa)
    r = R['B-IB-0146']
    ac = str(r[I['acceso']] or '')
    viejo = 'OpenCanyon|Inicio del barranco (40.42980, -2.18830)|'
    nuevo = ('OpenCanyon (ficha antigua dff65959, zona alternativa a 4,0 km; sin contrastar)|'
             'Inicio del barranco según la ficha antigua, en la zona alternativa (40.42980, -2.18830)|')
    if viejo in ac:
        r[I['acceso']] = ac.replace(viejo, nuevo); cambios.append('B-IB-0146: «Inicio» antiguo distinguido de la zona alternativa')

    print('\n'.join(cambios) or 'sin cambios (ya aplicado)')
    if cambios and not comprobar:
        open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
        print('datos.json escrito (%d cambios). AHORA: recoloca.py y partir_datos.py' % len(cambios))
    elif cambios and comprobar:
        sys.exit(1)


if __name__ == '__main__':
    main()
