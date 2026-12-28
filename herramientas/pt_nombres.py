"""Arreglo de los nombres de parroquias portuguesas que geoBoundaries trae estropeados («Uni3O», «Sdo»).
Solo lo que no admite duda; el resto se corrige contra la CAOP oficial. Lo usan generar_indices.py e indice_g.py."""
import re

_CAMBIOS = [
    (r"\bUni3O\b", "União"),
    (r"\b(?:S[^A-Za-z ]O|Sdo|Sro)\b", "São"),
    (r"\bJoco\b", "João"),
    (r"(?<=[ (])(?:Das|Dos|Da|De|Do|E)(?= )", lambda m: m.group(0).lower()),
]


def arregla(nombre):
    for a, b in _CAMBIOS:
        nombre = re.sub(a, b, nombre)
    return nombre
