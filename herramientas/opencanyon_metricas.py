#!/usr/bin/env python3
"""Métricas de barrancos desde OpenCanyon.org (CC BY-NC-SA 4.0) — desnivel, longitud y rápel máximo.

Añadido el 2026-12-15 (ampliación barrancos Pirineo francés) para DEJAR DOCUMENTADA y reutilizable la extracción,
con la GUARDA de ceros y el matiz del rápel máximo que detectó la auditoría.

De dónde salen los números (la ficha HTML NO los etiqueta; el PDF por cañón SÍ):
  URL: https://www.opencanyon.org/es/canyon/<uuid>/pdf   (robots.txt solo prohíbe /admin/*)
  Etiquetas de la primera página del PDF:
    «Altitude delta»        -> desnivel (desn), en m.   (= «Altitud de entrada» - «Altitud de salida»)
    «Longitud del cañón»    -> longitud (lonm), en m.
    «Rapel más alto»        -> ver AVISO.
    «Cantidad rapells»      -> nº de rápeles (no hay columna en datos.json; no se guarda).
    «Cuerdas»               -> p. ej. «2x 90m» (no hay columna; no se guarda).

GUARDA DE CEROS (ineludible): OpenCanyon muestra «0 m» cuando NO hay dato (p. ej. barranco deportivo sin rápeles).
0 NO es un valor: parse() devuelve None para 0, de modo que ningún 0 entre como desn/lonm/rm en datos.json.

AVISO sobre «Rapel más alto» (rm = rápel máximo = mayor rápel INDIVIDUAL):
  «Rapel más alto» de OpenCanyon es la mayor VERTICAL/cascada continua, que normalmente coincide con el mayor
  rápel individual, PERO en cascadas grandes rapeladas por tramos da el TOTAL (p. ej. Cascades d'Oô sup.: «220 m»,
  pero se rapela R90/R35/R80, cuerdas 2x90 m -> el mayor rápel individual es 90). Por eso este script NO rellena rm
  automáticamente cuando «Rapel más alto» supera el umbral de un rápel plausible (UMBRAL_RAPEL) o cuando el campo
  «Cuerdas» indica una cuerda máxima menor: en esos casos deja rm en None y lo marca como «revisar» para decidir a mano
  con la topo/obstáculos. Nada deducido sin marcarlo; si no está claro, no se pone.

Cruce recomendado: descente-canyon.com publica los mismos campos ETIQUETADOS en su ficha
  (<span class="badge">N m</span><span class="picto picto-deniv" title="Dénivelé">, picto-long=Longueur,
   picto-cmax="Hauteur de la plus haute cascade"). Si OpenCanyon y Descente divergen para el MISMO tramo y no está
  claro cuál corresponde, se deja vacío (ver dc_denivel_longueur()).

Uso: importar parse()/fetch_metricas(); o python3 herramientas/opencanyon_metricas.py <uuid> para una prueba.
"""
import re, sys, subprocess, tempfile, os, ssl, urllib.request

UMBRAL_RAPEL = 65   # m; por encima, «Rapel más alto» casi siempre es una cascada por tramos, no un rápel suelto

_UA = {'User-Agent': 'Mozilla/5.0 (cantermaps-canyon-data)'}
_CTX = ssl.create_default_context()
_bundle = os.path.expanduser('~/.ccr/ca-bundle.crt')
if os.path.exists(_bundle):
    _CTX.load_verify_locations(_bundle)


def _num_m(txt, label):
    """Número en metros SOLO si va pegado a la etiqueta en la misma línea; 0 -> None (guarda de ceros)."""
    m = re.search(label + r'\s*:?\s*([0-9]+)\s*m\b', txt)
    if not m:
        return None
    v = int(m.group(1))
    return v if v > 0 else None   # GUARDA: 0 m = sin dato


def _num_int(txt, label):
    m = re.search(label + r'\s*:?\s*([0-9]+)\b', txt)
    if not m:
        return None
    v = int(m.group(1))
    return v if v > 0 else None


def parse(pdf_text):
    """Devuelve {desn, lonm, rm, nrap, ent, sal, cuerda_max, rm_revisar}. Todo None si no hay dato (0 incluido)."""
    ent = _num_m(pdf_text, r'Altitud de entrada')
    sal = _num_m(pdf_text, r'Altitud de salida')
    desn = _num_m(pdf_text, r'Altitude delta')
    lonm = _num_m(pdf_text, r'Longitud del ca\w+')
    rm_alto = _num_m(pdf_text, r'Rapel m\w+ alto')
    nrap = _num_int(pdf_text, r'Cantidad rapells')
    mcu = re.search(r'Cuerdas\s*:?\s*\d+\s*x\s*([0-9]+)\s*m', pdf_text)
    cuerda_max = int(mcu.group(1)) if mcu else None
    rm, rm_revisar = rm_alto, False
    if rm_alto is not None and (rm_alto > UMBRAL_RAPEL or (cuerda_max and cuerda_max + 5 < rm_alto)):
        rm, rm_revisar = None, True   # cascada por tramos: el rápel máximo real hay que fijarlo a mano
    return {'desn': desn, 'lonm': lonm, 'rm': rm, 'nrap': nrap,
            'ent': ent, 'sal': sal, 'cuerda_max': cuerda_max, 'rm_revisar': rm_revisar}


def fetch_metricas(uuid):
    url = 'https://www.opencanyon.org/es/canyon/%s/pdf' % uuid
    data = urllib.request.urlopen(urllib.request.Request(url, headers=_UA), timeout=45, context=_CTX).read()
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as f:
        f.write(data); p = f.name
    try:
        txt = subprocess.run(['pdftotext', '-layout', '-f', '1', '-l', '1', p, '-'],
                             capture_output=True, text=True, timeout=30).stdout
    finally:
        os.unlink(p)
    return parse(txt)


_DC = re.compile(r'<span class="badge">([^<]*)</span><span class="picto picto-([\w-]+)"')


def dc_denivel_longueur(dc_html):
    """Dénivelé/Longueur/plus-haute-cascade etiquetados de la ficha de descente-canyon, para cruzar."""
    out = {}
    for m in _DC.finditer(dc_html):
        mm = re.match(r'(\d+)\s*m$', m.group(1).strip())
        out[m.group(2)] = int(mm.group(1)) if mm else m.group(1).strip()
    return {'denivele': out.get('deniv'), 'longueur': out.get('long'), 'plus_haute_cascade': out.get('cmax')}


if __name__ == '__main__':
    print(fetch_metricas(sys.argv[1]))
