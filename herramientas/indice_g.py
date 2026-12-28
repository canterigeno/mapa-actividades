"""Genera geo/g.json (índice de lugar de otras-fuentes-escalada.json) contra geo/lugares-admin.json.
El índice va POR NÚMERO DE FILA: hay que rehacerlo si se añaden, quitan o reordenan filas de la capa.
Necesita numpy, shapely y la carpeta de límites (shp.py, ne/, limites/), que no está en el repo.
Uso: python herramientas/indice_g.py <carpeta de límites>"""
import glob, io, json, os, sys
from collections import Counter

import numpy as np
import shapely
from shapely import STRtree
from shapely.geometry import shape

sys.stdout.reconfigure(encoding="utf-8")
G = sys.argv[1]
C = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(G)
import shp
from pt_nombres import arregla


def J(f):
    return json.load(open(os.path.join(C, f), encoding="utf-8"))


d = J("otras-fuentes-escalada.json")

# ---- índice ----
rows = d["rows"]
pts = shapely.points(np.array([r[1] for r in rows], float), np.array([r[0] for r in rows], float))
ADM = J("geo/lugares-admin.json")
iso_reg = [ADM["paises"][r[0]][0] for r in ADM["regiones"]]
muni = {}
for i, m in enumerate(ADM["municipios"]):
    muni.setdefault((iso_reg[m[0]], m[1]), []).append(i)
reg = {(iso_reg[i], r[1]): i for i, r in enumerate(ADM["regiones"]) if r[2]}


def asigna(geoms, maxd):
    arbol = STRtree(geoms)
    res = np.full(len(pts), -1)
    ip, ig = arbol.query(pts, predicate="within")
    res[ip] = ig
    falta = np.where(res < 0)[0]
    if len(falta):
        ip, ig = arbol.query_nearest(pts[falta], max_distance=maxd)
        res[falta[ip]] = ig
    return res


def ne(n, f):
    return [(a, g) for a, g in shp.leer(os.path.join(G, "ne", n, f)) if g is not None]


a0 = ne("a0", "ne_10m_admin_0_countries")
a1 = ne("a1", "ne_10m_admin_1_states_provinces")
r0, r1 = asigna([g for _, g in a0], 0.05), asigna([g for _, g in a1], 0.05)

nivel = {}
for p in glob.glob(os.path.join(G, "limites", "*_ADM*.geojson")):
    iso, adm = os.path.basename(p)[:-8].split("_")
    if adm != "ADM0" and os.path.exists(p[:-8] + ".meta.json") and adm > nivel.get(iso, ""):
        nivel[iso] = adm
geoms, etiq = [], []
for iso, adm in sorted(nivel.items()):
    for f in json.load(open(os.path.join(G, "limites", "%s_%s.geojson" % (iso, adm)), encoding="utf-8"))["features"]:
        try:
            s = shape(f["geometry"])
        except Exception:
            continue
        geoms.append(s if s.is_valid else shapely.make_valid(s))
        etiq.append((iso, f["properties"].get("shapeName") or ""))
rm = asigna(geoms, 0.01)

# puntos ya indexados: sirven para elegir entre municipios homónimos y para la región cuando no hay nombre
ref_ll, ref_v = [], []


def mete(filas, idx, la=0, lo=1):
    for r, v in zip(filas, idx):
        if v is not None and r[la] is not None and r[lo] is not None:
            ref_ll.append((float(r[lo]), float(r[la]))); ref_v.append(v)


mete(J("escalada.json")["rows"], J("geo/z.json")["i"])
mete(J("cc-by-sa/escuelas-camptocamp.json")["rows"], J("geo/k.json")["i"])
for f in glob.glob(os.path.join(C, "escalada-eu", "*.json")):
    n = os.path.basename(f)
    g = os.path.join(C, "geo", "ze", n)
    if n != "indice.json" and os.path.exists(g):
        mete(J("escalada-eu/" + n)["rows"], J("geo/ze/" + n)["i"])
D = J("datos.json")
mete(D["rows"], J("geo/T.json")["i"], D["cols"].index("lat"), D["cols"].index("lon"))
ref_xy = np.array(ref_ll)
ref_reg = np.array([ADM["municipios"][v][0] if v >= 0 else -v - 1 for v in ref_v])
ref_iso = np.array([iso_reg[r] for r in ref_reg])


def cercano(p, mask):
    ix = np.where(mask)[0]
    d2 = ((ref_xy[ix] - p) * np.array([0.76, 1.0])) ** 2
    s = d2.sum(1)
    k = int(s.argmin())
    return ix[k], float(s[k]) ** 0.5


salida, c = [], Counter()
for i, r in enumerate(rows):
    p = np.array([r[1], r[0]], float)
    iso = a0[r0[i]][0]["ADM0_A3"] if r0[i] >= 0 else ""
    nm = ""
    if rm[i] >= 0:
        iso, nm = etiq[rm[i]]
    iso = {"KOS": "XKX"}.get(iso, iso)
    if iso == "PRT":
        nm = arregla(nm)  # lugares-admin lleva los nombres ya arreglados
    cand = muni.get((iso, nm), []) if nm else []
    if cand:
        v = cand[0]
        if len(cand) > 1:
            rs = {ADM["municipios"][m][0]: m for m in cand}
            k, _ = cercano(p, np.isin(ref_reg, list(rs)))
            v = rs[ref_reg[k]]
        c["municipio"] += 1
    else:
        nom = (a1[r1[i]][0].get("name") or "") if r1[i] >= 0 and a1[r1[i]][0].get("adm0_a3") == iso else ""
        j = reg.get((iso, nom))
        if j is None:
            mask = ref_iso == iso
            if mask.any():
                k, dist = cercano(p, mask)
                if dist < 1.0:
                    j = int(ref_reg[k])
        v = None if j is None else -(j + 1)
        c["region" if j is not None else "sin lugar"] += 1
    salida.append(v)
assert len(salida) == len(rows)
json.dump({"v": 1, "i": salida}, open(os.path.join(C, "geo", "g.json"), "w", encoding="utf-8"), separators=(",", ":"))
print(dict(c))


def texto(v):
    if v is None:
        return "-"
    R = ADM["regiones"][ADM["municipios"][v][0] if v >= 0 else -v - 1]
    return ", ".join([ADM["municipios"][v][1] if v >= 0 else "", R[1], ADM["paises"][R[0]][1]]).strip(", ")


for r, v in zip(rows, salida):
    if r[2] in ("esc-escusa-9802", "gomaESC072", "gomaESC073"):
        print(r[2], "->", texto(v))
pa = Counter(ADM["paises"][ADM["regiones"][ADM["municipios"][v][0] if v >= 0 else -v - 1][0]][1] for v in salida if v is not None)
print(pa.most_common(12))
