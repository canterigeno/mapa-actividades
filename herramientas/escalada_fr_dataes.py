"""Escalada del Pirineo francés desde Data ES (censo oficial de equipamientos deportivos, Licence Ouverte 2.0).

Uso: python -I herramientas/escalada_fr_dataes.py <dataes.json>
<dataes.json> = exportación JSON de https://equipements.sports.gouv.fr (dataset data-es), departamentos
64, 65, 31, 09, 11 y 66, tipos de equipamiento con «escalade».

El censo ya estaba en otras-fuentes-escalada.json (10-12: punto, nombre, altura y enlace). Este script NO añade
puntos: completa esos registros (fila propia o 2.ª fuente en «unir») con lo que faltaba de las observaciones:
  - «reg»: la prohibición oficial, traducida a mano (tabla REG);
  - «ap»: las frases sobre aparcamiento, literales en francés (la fuente no da sus coordenadas).
No pisa un «reg»/«ap» que ya exista, así que repetirlo no cambia nada.
"""
import collections
import json
import re
import sys

sys.stdout.reconfigure(encoding="utf-8")
DESTINO = "otras-fuentes-escalada.json"
URL_DATOS = "https://equipements.sports.gouv.fr/explore/dataset/data-es/"
NOTA = (" · Pirineo francés: restricciones y notas de aparcamiento de las observaciones de Data ES "
        "(Ministère des Sports, Licence Ouverte 2.0; fichas con fecha de 2025).")


# Restricciones traducidas de las observaciones oficiales de cada ficha (texto revisado a mano; no inventar).
REG = {
    "I091920009": "Prohibido escalar todo el año (prohibido desde junio de 2016).",
    "I092270004": "Acceso prohibido del 1 de febrero al 15 de agosto (nidificación de rapaces).",
    "I092490003": "La ficha menciona una orden municipal sobre la escalada (nota antigua: el alcalde quería levantarla a finales de 2018). Confirmar antes de ir si sigue vigente.",
    "I092960002": "Prohibido escalar del 1 de febrero al 30 de junio (nidificación).",
    "I093030003": "Acceso prohibido del 1 de febrero al 1 de julio; no escalar las vías «la Fantillou» y «Loca Luna» hasta finales de agosto (nidificación).",
    "I093200001": "Prohibido escalar todo el año (la ficha oficial dice «interdiction de grimper», sin fechas).",
    "I111700013": "Sitio cerrado provisionalmente (daños en el equipamiento y conflicto con el propietario).",
    "I112620016": "Prohibido escalar sábados y domingos del 15 de septiembre al 31 de diciembre.",
    "I113100001": "Prohibido escalar del 1 de febrero al 15 de junio (nidificación).",
    "I310670003": "Prohibido escalar del 1 de marzo al 31 de agosto; prohibido equipar vías nuevas.",
    "I311420003": "Prohibido escalar del 15 de febrero al 15 de junio (orden de la ONF).",
    "I311420004": "Prohibido escalar por orden de la ONF: la ficha da del 1 de noviembre al 31 de agosto y también del 1 de marzo al 31 de agosto; confirmar antes de ir.",
    "I312950002": "Prohibido escalar en la orilla derecha (municipio de Lespugue).",
    "I314050001": "Prohibido escalar del 1 de marzo al 30 de junio; prohibido equipar vías nuevas.",
    "I315090002": "Prohibido escalar en parte del sitio del 1 de marzo al 31 de agosto y, en la pared grande, del 15 de febrero al 15 de junio. Prohibido acampar y vivaquear; aparcar solo donde indica la ficha.",
    "I640580003": "Prohibido escalar todo el año (orden municipal de 30-11-2016 por caída de piedras).",
}


def leer(ruta):
    with open(ruta, encoding="utf-8") as f:
        return json.load(f)


def url_ficha(x):
    return URL_DATOS + "table/?q=" + x["equip_numero"]


def texto_parking(v):
    frases = []
    for x in v:
        for t in (x.get("equip_obs"), x.get("inst_obs")):
            for s in re.split(r"[\n|]+|(?<=\.)\s+", t or ""):
                s = " ".join(s.split())
                if re.search(r"(?i)parking|stationn|se garer", s) and s not in frases:
                    frases.append(s)
    r = " ".join(frases[:2])
    return r[:300].rstrip() + ("…" if len(r) > 300 else "")


sitios = collections.OrderedDict()
for x in sorted(leer(sys.argv[1]), key=lambda x: x["equip_numero"]):
    if x["equip_type_code"] in ("3007", "3014"):
        sitios.setdefault(x["inst_numero"], []).append(x)

o = leer(DESTINO)
destinos = collections.defaultdict(list)   # inst_numero -> [(extra, descripción)]
for r in o["rows"]:
    m = re.match(r"des(E\d{3})?(I\d{8,9})", r[2])
    if m:
        destinos[m.group(2)].append((r[7], "fila " + r[3]))
for z, v in o["unir"].items():
    for e in v:
        for k in {k for u in e[2] if "data-es" in u for k in re.findall(r"I\d[0-9AB]\d{7}", u)}:
            destinos[k].append((e[3], "unida a " + z + " " + e[1]))

n_reg = n_ap = 0
sin = []
for k, v in sitios.items():
    reg = REG.get(k)
    ap = texto_parking(v)
    if reg and not destinos.get(k):
        sin.append((k, v[0]["inst_nom"]))
    for extra, que in destinos.get(k, []):
        if reg and not extra.get("reg"):
            extra["reg"] = reg + " Fuente: ficha oficial " + url_ficha(v[0])
            n_reg += 1
            print("  reg", k, "|", que[:90])
        if ap and not extra.get("ap"):
            extra["ap"] = "Ficha oficial (en francés): «" + ap + "»"
            n_ap += 1

if n_reg or n_ap:
    if NOTA not in o["licencias"]:
        o["licencias"] += NOTA
    with open(DESTINO, "w", encoding="utf-8", newline="") as f:
        json.dump(o, f, ensure_ascii=False, separators=(",", ":"))
print("registros con restricción nueva:", n_reg, "| con nota de aparcamiento:", n_ap)
for u in sin:
    print("  restricción sin registro en el mapa (no añadida):", u)
