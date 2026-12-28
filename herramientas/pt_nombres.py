"""Arreglo de los nombres de parroquias portuguesas que geoBoundaries trae estropeados («Uni3O», «Sdo»).
Solo lo que no admite duda; el resto se corrige contra la CAOP oficial. Lo usan generar_indices.py e indice_g.py."""
import re

_CAMBIOS = [
    (r"\bUni3O\b", "União"),
    (r"\b(?:S[^A-Za-z ]O|Sdo|Sro)\b", "São"),
    (r"\bJoco\b", "João"),
    (r"(?<=[ (])(?:Das|Dos|Da|De|Do|E)(?= )", lambda m: m.group(0).lower()),
]

# Palabras con una cifra en lugar de la letra acentuada, cotejadas una a una.
_PALABRAS = {
    'Alc3Ntara': 'Alcântara',
    'Alcoba6A': 'Alcobaça',
    'Algueir3O': 'Algueirão',
    'Alqueid3O': 'Alqueidão',
    'Alv3O': 'Alvão',
    'An6Os': 'Anços',
    'Andr1': 'André',
    'Andr5': 'André',
    'Ant1Nio': 'António',
    'Ant1O': 'Antão',
    'Ant5Nio': 'António',
    'Ant7Nio': 'António',
    'B3Rbara': 'Bárbara',
    'Barnab5': 'Barnabé',
    'Bel3M': 'Belém',
    'Campanh3': 'Campanhã',
    'Ch9O': 'Chão',
    'Concei54O': 'Conceição',
    'Concei7': 'Conceição',
    'Cort1S': 'Cortês',
    'Cortega3A': 'Cortegaça',
    'Crist1V9O': 'Cristóvão',
    'Esp1Rito': 'Espírito',
    'Esp3Rito': 'Espírito',
    'Esperan3A': 'Esperança',
    'Eul1Lia': 'Eulália',
    'F5Tima': 'Fátima',
    'Faj3': 'Fajã',
    'Famalic3O': 'Famalicão',
    'Fran5A': 'França',
    'Gar1A': 'Garça',
    'Gen3Sio': 'Genésio',
    'Ger0S': 'Gerês',
    'Gol3Es': 'Golães',
    'Gon3Alo': 'Gonçalo',
    'Gra3A': 'Graça',
    'Jo1O': 'João',
    'Jos7': 'José',
    'Louren5O': 'Lourenço',
    'Miseric3Rdia': 'Misericórdia',
    'Mur3A': 'Murça',
    'N5Brega': 'Nóbrega',
    'Nazar7': 'Nazaré',
    'Olh3O': 'Olhão',
    'Pinh4O': 'Pinhão',
    'Rom3O': 'Romão',
    'Sal3O': 'Salão',
    'Santar4M': 'Santarém',
    'Set3Bal': 'Setúbal',
    'T9Mega': 'Tâmega',
    'V4Rzea': 'Várzea',
    'Var1O': 'Varão',
    'Vit0Ria': 'Vitória',
    'Z5Zere': 'Zêzere',
}


# Expresiones enteras (la palabra suelta no basta).
_FRASES = [
    ('Avora Monte', 'Évora Monte'),
    ('Avora de Alcobaça', 'Évora de Alcobaça'),
    ('Porto de M5S', 'Porto de Mós'),
    ('Suo Pedro', 'São Pedro'),
    ('Suo Gon Alo', 'São Gonçalo'),
    ('Suo Martinho', 'São Martinho'),
    ('São Sebastibo', 'São Sebastião'),
    ('Mes3O Frio', 'Mesão Frio'),
    ('Ribapinh4O', 'Ribapinhão'),
    ('Várzea e Torr O', 'Várzea e Torrão'),
]


def arregla(nombre):
    for a, b in _CAMBIOS:
        nombre = re.sub(a, b, nombre)
    for a, b in _FRASES:
        nombre = nombre.replace(a, b)
    return re.sub(r"\w+", lambda m: _PALABRAS.get(m.group(0), m.group(0)), nombre)
