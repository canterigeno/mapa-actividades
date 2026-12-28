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
FUENTE_PT = ('Barrido por ficha (v2 2026-12-16): via-ferrata.de, Deandar, alpinverse/ferrataguide y operadores/municipios/turismo '
             'regional; fuente de cada campo y discrepancias en propuestas/ferratas-fichas/portugal.json. SIN verificación sobre el terreno.')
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
    nuevas = actualizadas = 0
    fichas = json.load(open(FICHAS_PT, encoding='utf-8'))['ferratas']
    # v2 (2026-12-16, corrige auditoría Dot 19:21): UPSERT. Las filas F-PT-* se reescriben desde la ficha (columnas propias),
    # así una corrección de la ficha llega a datos.json; lo que la ficha deja vacío se VACÍA en la fila.
    PROPIAS = ['nombre', 'zona', 'lat', 'lon', 'K', 'kf', 'desn', 'lonm', 'web', 'restr', 'ps_lat', 'ps_lon', 'ps_fu',
               'desc', 'url', 'fuente', 'color', 'prov', 'ccaa', 'acceso']
    for f in fichas:
        c = f['campos']
        K = c.get('K') or ''
        disc = ' '.join('⚠ DISCREPANCIA: ' + x for x in f.get('discrepancias', []))
        fu_n = '; '.join(x[0] for x in f['fuentes'])
        desc = (f"Vía ferrata. Inicio: {f['inicio']}. Medidas: {f['medidas']} " + (disc + ' ' if disc else '') +
                f"{f['estado']} Fuentes contrastadas (enlaces en «Acceso / ficha de la fuente»): {fu_n}. " +
                ''.join(x + ' ' for x in f.get('no_consultado', [])) + 'Sin verificación sobre el terreno.')
        v = {'nombre': f['nombre'], 'zona': f['zona'], 'lat': f['lat'], 'lon': f['lon'], 'K': K, 'kf': c.get('kf'),
             'desn': c.get('desn'), 'lonm': c.get('lonm'), 'web': c.get('web'), 'restr': c.get('restr'),
             'ps_lat': c.get('ps_lat'), 'ps_lon': c.get('ps_lon'), 'ps_fu': c.get('ps_fu'), 'desc': desc,
             'url': f['fuentes'][0][1], 'fuente': FUENTE_PT, 'color': COLOR.get(K, 'gris (sin K)'),
             'prov': f['prov'], 'ccaa': f['ccaa'],
             'acceso': ' ‖ '.join(f"{n}|{'Documento del operador (PDF)' if u.lower().endswith('.pdf') else 'Ficha de la vía'}|{u}" for n, u, d in f['fuentes'] if u.startswith('http'))}
        r = por_id.get(f['id'])
        if r is None:
            r = [None] * len(cols)
            r[I['id']] = f['id']; r[I['t']] = 'f'
            rows.append(r)
            T['i'].append(None)   # Portugal no está en geo/lugares-admin.json: lugar por zona/prov/ccaa
            por_id[f['id']] = r
            nuevas += 1
        else:
            actualizadas += 1
        for k in PROPIAS:
            if k in I:
                r[I[k]] = None if vacio(v.get(k)) else v[k]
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
    print(f'Portugal: {nuevas} ferratas nuevas y {actualizadas} reescritas desde la ficha (F-PT-*).')
    print(f'Pirineo francés: {len(tocadas)} ferratas con enlace de fuente surfaced a acceso: {tocadas}')
    if comprobar:
        return
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
    open(TB.T_JSON, 'w', encoding='utf-8').write(TB.js(T))
    print(f'Escrito. datos.json: {len(rows)} filas; geo/T.json: {len(T["i"])} entradas.')


if __name__ == '__main__':
    main()
