#!/usr/bin/env python3
"""Contornos simplificados de los países con ortofoto nacional (vista de satélite, v3.59).

Fuente: Natural Earth 1:10m Admin 0 – Countries (dominio público), https://www.naturalearthdata.com
Uso:  python3 herramientas/contornos_satelite.py ne_10m_admin_0_countries.geojson
Escribe geo/contornos-sat.json: {clave: [[[lat, lng], ...], ...]}  (anillos exteriores, sin agujeros).
Cada contorno se simplifica (~200 m) y se ensancha ~350 m para que dos ortofotos vecinas
se solapen un poco en la frontera (sin franja vacía); en el solape manda la que va encima.
"""
import json, sys
from shapely.geometry import shape, box, Polygon, MultiPolygon
from shapely.ops import unary_union

SIMP, ANCHO = 0.002, 0.0035
# clave: (ADM0_A3, recorte lon/lat para quedarse con la parte cubierta por la ortofoto)
PAISES = {
    'es': ('ESP', box(-10, 35, 5, 44.5)),        # península, Baleares, Ceuta y Melilla
    'ic': ('ESP', box(-18.5, 27.4, -13, 29.6)),  # Canarias
    'fr': ('FRA', box(-5.5, 41, 10, 51.5)),      # Francia metropolitana y Córcega
    'ch': ('CHE', box(5.8, 45.7, 10.6, 47.9)),
    'at': ('AUT', box(9.4, 46.3, 17.3, 49.1)),
    'pt': ('PRT', box(-9.8, 36.8, -6, 42.3)),    # Portugal continental (ortos 2021 de la DGT)
}

def main(src):
    fs = json.load(open(src, encoding='utf-8'))['features']
    por = {f['properties']['ADM0_A3']: shape(f['geometry']) for f in fs}
    out = {}
    for k, (a3, caja) in PAISES.items():
        g = por[a3].intersection(caja).simplify(SIMP).buffer(ANCHO, join_style=2).simplify(SIMP / 2)
        g = unary_union(g)
        polys = [g] if isinstance(g, Polygon) else list(g.geoms)
        anillos = []
        for p in polys:
            if p.area < 0.0004: continue   # islotes de menos de ~4 km²
            anillos.append([[round(y, 3), round(x, 3)] for x, y in p.exterior.coords[:-1]])
        out[k] = anillos
        print(k, len(anillos), 'anillos', sum(map(len, anillos)), 'puntos')
    s = json.dumps(out, separators=(',', ':'))
    open('geo/contornos-sat.json', 'w', encoding='utf-8').write(s)
    print('geo/contornos-sat.json', len(s), 'bytes')

if __name__ == '__main__':
    main(sys.argv[1])
