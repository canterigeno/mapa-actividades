#!/usr/bin/env python3
"""Aplica a eu/c las medidas con fuente de herramientas/cuevas_fichas.json (E-140). Desde la raíz del repo; se puede repetir.
Solo rellena huecos (desarrollo f[11], profundidad f[12], enlace f[9], texto f[13]); nunca pisa un dato distinto: lo avisa.
Cada entrada se localiza por «osm» o, con «art», por el nombre exacto de una cueva de Portugal (única en el recuadro).
Con «wikidata» (Qid) la fuente es Wikidata (CC0); con «articulo», Wikipedia en portugués."""
import glob, json, sys, urllib.parse

sys.stdout.reconfigure(encoding="utf-8")
F = json.load(open("herramientas/cuevas_fichas.json", encoding="utf-8"))["cuevas"]
RECUADROS = ((36.8, 42.2, -9.6, -6.1), (32, 33.2, -17.4, -16.2), (36.8, 39.8, -31.4, -24.9))  # continente, Madeira, Azores

celdas, filas = {}, []
for ruta in sorted(glob.glob("eu/c/*.json")):
    crudo = open(ruta, "rb").read().decode("utf-8")
    d = json.loads(crudo)
    for r in d["rows"]:
        if r[2] == "c":
            filas.append((ruta, r))
    celdas[ruta] = (crudo, d)

tocadas, mal = set(), 0
for c in F:
    hay = [(p, r) for p, r in filas if (r[4] == c["osm"] if "osm" in c else r[3].replace(" (entrada)", "") == c["art"]
           and any(a <= r[0] <= b and x <= r[1] <= e for a, b, x, e in RECUADROS))]
    if len(hay) != 1:
        print("NO APLICADA (%d coincidencias):" % len(hay), c.get("osm") or c["art"]); mal += 1; continue
    ruta, r = hay[0]
    r += [None] * (14 - len(r))
    antes = json.dumps(r, ensure_ascii=False)
    for i, k in ((11, "desarrollo"), (12, "desnivel")):
        if k in c:
            if not r[i]:
                r[i] = c[k]
            elif r[i] != c[k]:
                print("DISTINTO, no se toca:", r[3], k, r[i], "≠", c[k])
    if "fuente" in c:
        url, marca = c["url"], "Medidas: " + c["fuente"] + "."
    elif "wikidata" in c:
        url, marca = "https://www.wikidata.org/wiki/" + c["wikidata"], "Medidas: Wikidata (CC0)."
    else:
        url = "https://pt.wikipedia.org/wiki/" + urllib.parse.quote(c["articulo"])
        marca = "Medidas: Wikipedia en portugués (CC BY-SA)."
    if not r[9] or "wikidata.org" in r[9]:
        r[9] = url
    frase = (c["nota"] + " " if c["nota"] else "") + marca
    if marca[:30] not in (r[13] or ""):
        r[13] = ((r[13].rstrip() + " ") if r[13] else "") + frase
    if json.dumps(r, ensure_ascii=False) != antes:
        tocadas.add(ruta); print("aplicada:", r[3], r[11], r[12])

for ruta in sorted(tocadas):
    crudo, d = celdas[ruta]
    cola = crudo[len(crudo.rstrip()):]
    open(ruta, "wb").write((json.dumps(d, ensure_ascii=False, separators=(",", ":")) + cola).encode("utf-8"))
print(len(tocadas), "teselas;", mal, "sin aplicar")
