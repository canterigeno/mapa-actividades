#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dedup de barrancos v8 (2026-12-18, asignación del Director 11:45; corrige lo que Dot rechazó a las 11:17 sobre dedup-barrancos-v7 a7288175).

Fallo: en Bessó B-IB-1047 la ficha de origen principal (la primera del enlace con puntos, que usa opencanyon_puntos.py para «ofc») era
568a7e9f («Bessos (Tributary) / Afluente»), así que la ficha del Bessó ofrecía como inicio y como parking los del AFLUENTE.
Corrección: cada ficha de OpenCanyon va con la fila cuyo descenso describe por su TÍTULO (asignación del Director):
  c6fabbcb «Bessó»                              -> B-IB-1047 (principal)
  568a7e9f «Bessos (Tributary) / Afluente»      -> B-IB-1048 (afluente)
Nada se quita: el pin y el GPS de la fila se conservan; lo que no se puede certificar va rotulado «sin comprobar» con su fuente.
No decide qué coordenada es la buena en el terreno. Aplica sobre datos.json (idempotente). Después: opencanyon_puntos.py, recoloca.py, partir_datos.py.
Uso: python3 herramientas/dedup_v8_correcciones.py [--comprobar]
"""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

SELLO = 'dedup barrancos v8 2026-12-18'
U_BESSO = 'c6fabbcb-18ed-4f08-aa3f-7ac90b96966e'
U_AFL = '568a7e9f-6745-4b42-9a89-931f22abfeca'
OC = 'https://www.opencanyon.org/es/canyon/'
IB = 'https://www.docuwiki.infobarrancos.es/doku.php?id=barrancos:alicante:besso'
CACHE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'propuestas', 'opencanyon-puntos.json')


def gm(la, lo):
    return 'https://www.google.com/maps?q=%.6f,%.6f' % (la, lo)


def main():
    comprobar = '--comprobar' in sys.argv
    d = json.load(open(TB.DATOS, encoding='utf-8')); cols = d['cols']; I = {k: i for i, k in enumerate(cols)}
    R = {r[0]: r for r in d['rows']}
    c = json.load(open(CACHE, encoding='utf-8'))['c']
    pb = dict((q[0], (q[1], q[2])) for q in c[U_BESSO]['p'])      # Bessó: solo «Inicio del Cañón»
    pa = dict((q[0], (q[1], q[2])) for q in c[U_AFL]['p'])        # afluente: inicio + «Aparcamiento Entrada y Salida»
    ini_b = pb['Inicio del Cañón']; ini_a = pa['Inicio del Cañón']; park_a = pa['Aparcamiento Entrada y Salida']
    cambios = []
    r7, r8 = R['B-IB-1047'], R['B-IB-1048']

    def pon(r, k, v):
        if r[I[k]] != v:
            r[I[k]] = v; return True
        return False

    # ---- B-IB-1047 (Bessó principal): ficha c6fabbcb; pin e inicio = los de esa ficha
    ch = False
    ch |= pon(r7, 'url', IB + ' ; ' + OC + U_BESSO)
    ch |= pon(r7, 'lat', round(ini_b[0], 5)); ch |= pon(r7, 'lon', round(ini_b[1], 5))
    ch |= pon(r7, 'acceso', 'OpenCanyon|Inicio del barranco (%.5f, %.5f)|%s' % (ini_b[0], ini_b[1], gm(*ini_b)))
    # el aparcamiento que tenía es el de la ficha del AFLUENTE: se conserva (nada se quita) pero rotulado, no como el de este tramo
    ps_fu = ('OpenCanyon, aparcamiento de la ficha del AFLUENTE (568a7e9f «Bessos (Tributary) / Afluente»); SIN COMPROBAR para este tramo; '
             'CC BY-NC-SA 4.0 · ' + OC + U_AFL)
    ch |= pon(r7, 'ps_fu', ps_fu)
    if ch: cambios.append('B-IB-1047: ficha de origen c6fabbcb; pin/inicio 38.4469,-0.7205; parking del afluente rotulado «sin comprobar»')
    # ---- B-IB-1048 (afluente): ficha 568a7e9f; su inicio y su parking van aquí. El pin de Infobarrancos (38.4394,-0.7197) se conserva.
    ch = False
    ch |= pon(r8, 'url', IB + ' ; ' + OC + U_AFL)
    ch |= pon(r8, 'fuente', 'Infobarrancos.es (My Maps público de Rafael) + OpenCanyon.org (CC BY-NC-SA 4.0)')
    ch |= pon(r8, 'acceso', 'OpenCanyon|Inicio del barranco (%.5f, %.5f)|%s' % (ini_a[0], ini_a[1], gm(*ini_a)))
    ch |= pon(r8, 'ps_lat', round(park_a[0], 6)); ch |= pon(r8, 'ps_lon', round(park_a[1], 6))
    ch |= pon(r8, 'ps_fu', 'OpenCanyon (parking de entrada y salida de la ficha 568a7e9f «Bessos (Tributary) / Afluente»; CC BY-NC-SA 4.0) · ' + OC + U_AFL)
    if ch: cambios.append('B-IB-1048: ficha de origen 568a7e9f; inicio 38.44398,-0.71836 y parking de esa ficha')
    # avisos recíprocos: añadir el sello v8 una vez
    nota = ' · (v8: cada ficha de OpenCanyon va con el descenso que describe su título; la coordenada exacta sigue sin comprobar en el terreno; %s)' % SELLO
    for r in (r7, r8):
        cur = str(r[I['desc']] or '')
        if nota not in cur:
            r[I['desc']] = cur.rstrip() + nota; cambios.append('%s: nota v8 en la descripción' % r[0])
    print('\n'.join(cambios) or 'sin cambios (ya aplicado)')
    if cambios and not comprobar:
        open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
        print('datos.json escrito (%d cambios). AHORA: opencanyon_puntos.py, recoloca.py y partir_datos.py' % len(cambios))
    elif cambios and comprobar:
        sys.exit(1)


if __name__ == '__main__':
    main()
