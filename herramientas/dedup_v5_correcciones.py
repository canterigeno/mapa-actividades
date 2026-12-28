#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedup de barrancos v5 (2026-12-17, asignación del Director 22:35; aplica el cotejo M11 sobre dedup-barrancos-v4 eb70a6fce).

Correcciones SOBRE datos.json (idempotente: si ya están hechas, no cambia nada):
 (1) Chorreones Inferior B-IB-1635: quita el enlace de OpenCanyon 446cf0cd (es la ficha del otro tramo, la que cita el B-IB-1030)
     y su columna ofc; conserva SU enlace (320c23bf). El punto de inicio/fin que traía (38.29183,-2.42231) venía de esa ficha: se queda
     como pin (la ficha no tiene otro) pero con aviso visible «sin contrastar» y la etiqueta de su procedencia.
 (2) Fusiones con pin lejano (Cañada del Royo 4,0 km, Goteras 5,3 km, Angostura 12,2 km) y Loma de Güerga (374 m): SIGUEN fusionadas
     (criterio de Rafael 16-12 23:09). La ficha visible conserva el pin de la fila oculta como SEGUNDO PUNTO (columna acceso) con el aviso
     «coordenada de otra fuente, sin contrastar» y una línea de aviso en la descripción.
 (3) Zalama B-IB-1466 / B-IB-1468: aviso de coordenada compartida sin revisar (no se inventa otra).
No borra filas ni cambia coordenadas principales. Después: recoloca.py y partir_datos.py.
Uso: python3 herramientas/dedup_v5_correcciones.py [--comprobar]
"""
import os, sys, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
import dedup_barrancos as D

SELLO = 'dedup barrancos v5 2026-12-17'
URL_OTRO_TRAMO = 'https://www.opencanyon.org/es/canyon/446cf0cd-71c5-402d-951d-a129999ee498'

# (ocultado, superviviente, fuente que se muestra en el botón del segundo punto)
FAR = [('B-FC-0012', 'B-IB-0146', 'FCME'), ('B-IB-1766', 'B-IB-1777', 'Infobarrancos'),
       ('B-IB-1802', 'B-OC-0102', 'Infobarrancos'), ('B-IB-0878', 'B-OC-0030', 'Infobarrancos')]
ZALAMA = [('B-IB-1466', 'B-IB-1468'), ('B-IB-1468', 'B-IB-1466')]


def km(m):
    return ('%.1f km' % (m / 1000.0)).replace('.', ',') if m >= 1000 else '%d m' % round(m)


def anade_desc(r, texto):
    cur = str(D.g(r, 'desc') or '')
    if texto in cur:
        return False
    r[D.I['desc']] = (cur.rstrip() + ' · ' + texto).strip(' ·')
    return True


def main():
    comprobar = '--comprobar' in sys.argv
    d = D.cargar(); I = D.I; R = {r[0]: r for r in d['rows']}
    cambios = []

    # (1) Chorreones Inferior
    r = R['B-IB-1635']
    url = str(r[I['url']])
    partes = [p.strip() for p in url.split(' ; ')]
    nuevas = [p for p in partes if p != URL_OTRO_TRAMO]
    if nuevas != partes:
        r[I['url']] = ' ; '.join(nuevas); cambios.append('B-IB-1635: enlace 446cf0cd quitado')
    if r[I['ofc']]:
        r[I['ofc']] = None; cambios.append('B-IB-1635: ofc (de 446cf0cd) quitado')
    ac = str(r[I['acceso']] or '')
    if '446cf0cd' not in ac and 'otro tramo' not in ac:
        r[I['acceso']] = ac.replace('OpenCanyon|', 'OpenCanyon (ficha 446cf0cd, del tramo superior; sin contrastar)|')
        cambios.append('B-IB-1635: etiqueta de procedencia del inicio/fin')
    if anade_desc(r, '⚠ Aviso: el inicio y el final de esta ficha (38.29183, -2.42231 / 38.29176, -2.42252) vienen de la ficha de OpenCanyon '
                     '446cf0cd, que es la del tramo superior (B-IB-1030) en Infobarrancos; no están contrastados con la ficha propia de este '
                     'tramo (OpenCanyon 320c23bf, sin tabla de puntos). (%s)' % SELLO):
        cambios.append('B-IB-1635: aviso en descripción')

    # (2) segundo punto de las fusiones con pin distinto
    for oc, sup, fu in FAR:
        ro, rs = R[oc], R[sup]
        la, lo = D.g(ro, 'lat'), D.g(ro, 'lon')
        dd = min(D.hav(x, y) for x in D.coords(ro) for y in D.coords(rs))
        etiqueta = '%s|Coordenada de otra fuente, sin contrastar: «%s» (%.5f, %.5f)|https://www.google.com/maps?q=%.6f,%.6f' % (
            fu, D.g(ro, 'nombre'), la, lo, la, lo)
        ac = str(D.g(rs, 'acceso') or '')
        if 'Coordenada de otra fuente, sin contrastar' not in ac or ('%.5f, %.5f' % (la, lo)) not in ac:
            rs[I['acceso']] = (ac + ' ‖ ' if ac else '') + etiqueta
            cambios.append('%s: segundo punto de %s (%s)' % (sup, oc, km(dd)))
        if anade_desc(rs, '⚠ Aviso: esta ficha junta dos fuentes cuyos puntos están a %s (criterio de Rafael: misma ficha de origen = mismo barranco). '
                          'El segundo punto (%.5f, %.5f, «%s», %s) es una coordenada de otra fuente, sin contrastar. (%s)'
                          % (km(dd), la, lo, D.g(ro, 'nombre'), oc, SELLO)):
            cambios.append('%s: aviso en descripción' % sup)

    # (3) Zalama
    for a, b in ZALAMA:
        ra, rb = R[a], R[b]
        if anade_desc(ra, '⚠ Aviso: comparte exactamente la misma coordenada de inicio (%.5f, %.5f) con «%s» (%s) en el origen de los datos; '
                          'sin revisar (no se ha puesto otra). (%s)' % (D.g(ra, 'lat'), D.g(ra, 'lon'), D.g(rb, 'nombre'), b, SELLO)):
            cambios.append('%s: aviso de coordenada compartida con %s' % (a, b))

    print('\n'.join(cambios) or 'sin cambios (ya aplicado)')
    if cambios and not comprobar:
        open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
        print('datos.json escrito (%d cambios). AHORA: recoloca.py y partir_datos.py' % len(cambios))
    elif cambios and comprobar:
        sys.exit(1)


if __name__ == '__main__':
    main()
