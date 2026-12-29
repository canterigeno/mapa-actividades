#!/usr/bin/env python3
"""Reparte las cuevas de eu/sub.json entre «c» (consta interés deportivo) y «cn» (no consta), con la MISMA regla que app.js
(v4.34.4). Pasarlo desde la raíz del repo cada vez que cambien datos de cuevas en eu/c. Se puede repetir sin daño.
Conserva el total de cada subcelda de 0,5°; no toca las demás clases ni los datos de las cuevas."""
import glob, json, math, sys

sys.stdout.reconfigure(encoding="utf-8")
sys.dont_write_bytecode = True
sys.path.insert(0, "herramientas")
from cuevas_metricas import extrae_texto


def interes(de, pr):
    return (de or 0) >= 100 or (pr or 0) >= 50


def celda(la, lo):
    return (math.floor(la * 2), math.floor(lo * 2))


si, no = {}, {}
for f in glob.glob("eu/c/*.json"):
    for r in json.load(open(f, encoding="utf-8"))["rows"]:
        if r[2] != "c":
            continue
        x = r[16] if len(r) > 16 else None
        g = lambda i: r[i] if len(r) > i else None
        vale = not (isinstance(x, dict) and x.get("nd"))
        if vale and not interes(g(11), g(12)):
            m = extrae_texto(g(13) or "")
            vale = interes(m.get("de"), m.get("pr"))
        (si if vale else no).setdefault(celda(r[0], r[1]), []).append((r[0], r[1]))

crudo = open("eu/sub.json", "rb").read().decode("utf-8")
d = json.loads(crudo)
total, pos, resto = {}, {}, []
for r in d["rows"]:
    if r[2] in ("c", "cn"):
        k = celda(r[0], r[1])
        total[k] = total.get(k, 0) + r[3]
        pos.setdefault(k, (r[0], r[1]))
    else:
        resto.append(r)

nuevas = []
for k, n in sorted(total.items()):
    ns = min(len(si.get(k, [])), n)
    for clase, cuantas, puntos in (("c", ns, si.get(k)), ("cn", n - ns, no.get(k))):
        if not cuantas:
            continue
        if puntos:
            la = round(sum(p[0] for p in puntos) / len(puntos), 4)
            lo = round(sum(p[1] for p in puntos) / len(puntos), 4)
        else:
            la, lo = pos[k]
        nuevas.append([la, lo, clase, cuantas])

antes = sum(total.values())
assert antes == sum(r[3] for r in nuevas)
d["rows"] = resto + nuevas
open("eu/sub.json", "wb").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
print("cuevas", antes, "con interés", sum(r[3] for r in nuevas if r[2] == "c"), "sin constancia", sum(r[3] for r in nuevas if r[2] == "cn"))
