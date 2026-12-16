#!/usr/bin/env python3
"""Ampliación de ferratas (E-056, fase ferratas, 2026-12-16). Zonas: Portugal y Pirineo francés.

Qué hace (idempotente: se puede volver a ejecutar sin duplicar):
  1) PORTUGAL: crea las filas de las vías ferratas de propuestas/ferratas-fichas/portugal.json que aún no estén en
     datos.json (id F-PT-*), con fuente por campo. K se toma del nivel KS EXPLÍCITO de la ficha (no se deduce de la
     letra); la cotación cruda va a 'kf'. Las medidas solo se guardan si la ficha da el valor del tramo equipado
     (longitud de cable 'lonm', desnivel equipado 'desn'). El enlace a la fuente va a 'acceso' (visible y pulsable).
     Cada fila nueva alarga geo/T.json con null (Portugal no está en geo/lugares-admin.json; el lugar lo lleva zona/prov/ccaa).
  2) PIRINEO FRANCÉS: a las ferratas ya existentes de los departamentos pirenaicos franceses que tengan FUENTE OFICIAL en
     'url' pero el enlace 'acceso' VACÍO, les rellena 'acceso' surfacing esa misma url (lección de la auditoría de cuevas:
     el enlace a la fuente oficial debe estar VISIBLE y pulsable en la ficha, no solo en el texto). No inventa ningún dato.

NO toca ninguna fila fuera de esas dos operaciones. No cambia K/medidas de ferratas francesas (eso necesitaría fuentes
que ahora mismo están bloqueadas; queda pendiente y se deja dicho en el buzón).

Uso: python3 herramientas/ferratas_ampliacion.py [--comprobar]
     --comprobar: no escribe; informa de cuántas filas crearía/tocaría.
"""
import json, os, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

FICHAS_PT = os.path.join(TB.RAIZ, 'propuestas', 'ferratas-fichas', 'portugal.json')
# Departamentos del Pirineo francés (los del lado francés de la cordillera):
PYR_FR = {'Pyrénées-Orientales', 'Hautes-Pyrénées', 'Ariège', 'Pyrénées-Atlantiques', 'Haute-Garonne', 'Aude'}
COLOR = {'K1': 'verde', 'K2': 'verde', 'K3': 'azul', 'K4': 'rojo', 'K5': 'morado', 'K6': 'negro'}
FUENTE_PT = ('via-ferrata.de — Klettersteig-Datenbank (ficha enlazada; fuente de cada campo en '
             'propuestas/ferratas-fichas/portugal.json). Cotación KS/Schall, coordenadas de inicio y medidas del tramo '
             'equipado según la ficha. SIN verificación sobre el terreno.')
# Etiqueta legible de la fuente para el enlace 'acceso', por dominio:
ETIQUETA = {'equipements.sports.gouv.fr': 'Data ES (Ministère des Sports)',
            'camptocamp.org': 'Camptocamp', 'www.camptocamp.org': 'Camptocamp'}


def vacio(v):
    return v is None or (isinstance(v, str) and not v.strip()) or v == []


def dom(u):
    return urllib.parse.urlparse(str(u).strip()).netloc.lower()


def medidas_txt(campos):
    p = []
    if not vacio(campos.get('lonm')): p.append(f"{campos['lonm']} m de cable")
    if not vacio(campos.get('desn')): p.append(f"{campos['desn']} m de desnivel equipado")
    return '; '.join(p)


def main():
    comprobar = '--comprobar' in sys.argv
    d = json.loads(open(TB.DATOS, encoding='utf-8').read())
    cols, rows = d['cols'], d['rows']
    I = {k: i for i, k in enumerate(cols)}
    por_id = {r[I['id']]: r for r in rows}
    T = json.load(open(TB.T_JSON, encoding='utf-8'))
    nuevas = 0
    fichas = json.load(open(FICHAS_PT, encoding='utf-8'))['ferratas']
    for f in fichas:
        if f['id'] in por_id:
            continue
        c = f['campos']
        K = c.get('K') or ''
        kf = c.get('kf')
        desc = f"Vía ferrata {kf}." if kf else 'Vía ferrata.'
        mt = medidas_txt(c)
        if mt:
            desc += f' {mt}.'
        if f.get('notas'):
            desc += f" {f['notas']}"
        desc += (' Datos de via-ferrata.de (base de datos de vías ferratas); cotación, coordenadas de inicio y '
                 'medidas del tramo equipado según su ficha, sin verificación sobre el terreno.')
        r = [None] * len(cols)
        def set(k, v):
            if k in I:
                r[I[k]] = v
        set('id', f['id']); set('t', 'f'); set('nombre', f['nombre']); set('zona', f['zona'])
        set('lat', f['lat']); set('lon', f['lon'])
        set('K', K); set('kf', kf)
        set('desn', c.get('desn')); set('lonm', c.get('lonm'))
        set('web', c.get('web'))
        set('desc', desc); set('url', f['url']); set('fuente', FUENTE_PT)
        set('color', COLOR.get(K, 'gris (sin K)'))
        set('prov', f['prov']); set('ccaa', f['ccaa'])
        set('acceso', f"via-ferrata.de|Reseña y coordenadas de inicio|{f['url']}")
        rows.append(r)
        T['i'].append(None)   # Portugal no está en geo/lugares-admin.json: lugar por zona/prov/ccaa
        por_id[f['id']] = r
        nuevas += 1
    # 2) Pirineo francés: surface de la url oficial al enlace 'acceso' vacío
    tocadas = []
    for r in rows:
        if r[I['t']] != 'f':
            continue
        prov = r[I['prov']] if 'prov' in I else None
        if prov not in PYR_FR:
            continue
        if not vacio(r[I['acceso']]):
            continue
        u = r[I['url']]
        if vacio(u) or ' ' in str(u).strip() or ';' in str(u) or not str(u).strip().startswith('http'):
            continue   # solo cuando hay UNA url limpia
        etiqueta = ETIQUETA.get(dom(u), dom(u).removeprefix('www.'))
        r[I['acceso']] = f'{etiqueta}|Ficha oficial del equipamiento|{u.strip()}'
        tocadas.append(r[I['id']])
    print(f'Portugal: {nuevas} ferratas nuevas (F-PT-*).')
    print(f'Pirineo francés: {len(tocadas)} ferratas con enlace de fuente surfaced a acceso: {tocadas}')
    if comprobar:
        return
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.js(d))
    open(TB.T_JSON, 'w', encoding='utf-8').write(TB.js(T))
    print(f'Escrito. datos.json: {len(rows)} filas; geo/T.json: {len(T["i"])} entradas.')


if __name__ == '__main__':
    main()
