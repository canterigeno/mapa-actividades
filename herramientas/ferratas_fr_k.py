#!/usr/bin/env python3
"""Grado K de ferratas francesas sin K (E-056, 2026-12-16 23:xx, PC agente). Idempotente.

REGLAS (orden de Rafael 2026-12-16 23:00): K1-K6 SOLO de nivel EXPLÍCITO de la fuente (Deandar publica «Dificultad General Kx»
en cada ficha; NO se convierte de letras Schall ni de la escala francesa F/PD/AD/D). Discrepancias VISIBLES en la ficha.
Sin dato explícito -> VACÍO. No se tocan medidas ni parkings. Fuente de cada K: ficha de Deandar (enlace pulsable en 'acceso').
De las 37 ferratas francesas sin K, solo estas 7 tienen ficha de Deandar emparejada por nombre y coordenadas (<3 km).
Uso: python3 herramientas/ferratas_fr_k.py [--comprobar]
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

COLOR = {'K1': 'verde', 'K2': 'verde', 'K3': 'azul', 'K4': 'rojo', 'K5': 'morado', 'K6': 'negro'}
D = 'https://deandar.com/ferratas/'
# id -> (K, slug Deandar, texto de la ficha, discrepancia o None, texto añadido a kf o None)
FILAS = {
    'F-DES-0023': ('K4', 'via-ferrata-mende', 'Dificultad General K4 (Deandar)', None, None),
    'F-DES-0024': ('K1', 'via-ferrata-rousses', 'Dificultad General K1 (Deandar)', None, None),
    'F-DES-0036': ('K3', 'via-ferrata-adret-passerelle', 'Dificultad General K3 (Deandar, «Adret | La Passerelle»)', None, None),
    'F-DES-0037': ('K4', 'via-ferrata-adret-bastion', 'Dificultad General K4 (Deandar, «Adret | Le Bastion»; en Deandar consta «cerrado temporal»)',
                   'el censo oficial indica cotación D/E (escala francesa/Schall) y Deandar da K4; se muestra K4, que es el nivel K explícito, sin convertir la letra', None),
    'F-DES-0031': ('K4', 'via-ferrata-llo', 'Deandar (ficha de Llo): «Llisses Dretes K4»', None, None),
    'F-C2C-916583': ('K3', 'via-ferrata-llo',
                     'Deandar (ficha de Llo): «Llisses de Llo K3 (iniciación)», que es el itinerario 3 de esta ficha',
                     'Deandar da K4 como grado general de la vía de Llo (Llisses Dretes K4); para el itinerario 3 «Llisses de Llo» el nivel explícito es K3, que es el que se muestra',
                     "Deandar: Llisses de Llo K3; grado general de la vía K4"),
    'F-C2C-916028': ('K3', 'via-ferrata-vicdessos', 'Dificultad General K3 (Deandar)',
                     'Deandar da K3 (cara sur fácil; la ficha trata la norte como «bastante difícil»), pero 4 de los 5 votos de usuarios de esa web piden K4; se muestra K3, el nivel explícito de la ficha', None),
}


def vacio(v):
    return v is None or (isinstance(v, str) and not v.strip())


def main():
    comprobar = '--comprobar' in sys.argv
    d = json.loads(open(TB.DATOS, encoding='utf-8').read())
    cols, rows = d['cols'], d['rows']
    I = {k: i for i, k in enumerate(cols)}
    por_id = {r[I['id']]: r for r in rows}
    n = 0
    for id_, (K, slug, texto, disc, kfx) in FILAS.items():
        r = por_id[id_]
        url = D + slug
        r[I['K']] = K
        r[I['color']] = COLOR[K]
        # descripción: sustituir la frase «sin K» y añadir fuente del grado y discrepancia (idempotente: se parte de marcadores)
        desc = r[I['desc']] or ''
        desc = desc.split(' Grado K:')[0]
        desc = desc.replace(' Sin grado K en la fuente: compruébalo en una reseña antes de ir.', '').replace('Camptocamp.org (sin K).', 'Camptocamp.org.')
        extra = f' Grado K: {K} — {texto}.'
        if disc:
            extra += f' ⚠ DISCREPANCIA: {disc}.'
        extra += ' El grado K es el explícito de la fuente (no deducido de otras escalas). Sin verificación sobre el terreno.'
        r[I['desc']] = desc + extra
        if kfx:
            kf = (r[I['kf']] or '').split(' · ')[0]
            r[I['kf']] = kf + ' · ' + kfx
        ac = r[I['acceso']] or ''
        if url not in ac:
            ac = (ac + ' ‖ ' if ac else '') + f'Deandar|Ficha de la vía (grado K)|{url}'
        r[I['acceso']] = ac
        u = r[I['url']] or ''
        if url not in u:
            r[I['url']] = (u + ' ; ' if u else '') + url
        fu = r[I['fuente']] or ''
        if 'Deandar' not in fu:
            r[I['fuente']] = fu + ' + Deandar (grado K explícito de su ficha, 2026-12-16)'
        n += 1
    print(f'{n} ferratas francesas con K explícito de Deandar:', ', '.join(f'{k}={v[0]}' for k, v in FILAS.items()))
    sinK = [r[I['id']] for r in rows if r[I['t']] == 'f' and r[I['ccaa']] == 'Francia' and vacio(r[I['K']])]
    print(f'Francia sin K tras el cambio: {len(sinK)}')
    if comprobar:
        return
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
    print('Escrito datos.json.')


if __name__ == '__main__':
    main()
