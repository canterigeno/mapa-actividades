#!/usr/bin/env python3
"""Normalización de CUEVAS para CanterMaps (E-056) — rediseño tras auditoría 2026-12-15 (rama cuevas-reglas-v3).

Dos reglas INDEPENDIENTES, que antes se decidían con expresiones regulares sobre el texto libre y fallaban:

  1) MEDIDA / «con información»  (regla de INFORMACIÓN TÉCNICA)
     ------------------------------------------------------------
     Una cueva cuenta como «con información» SOLO si hay una CIFRA REAL de desarrollo/profundidad/pozo.
     SOLUCIÓN REAL (agnóstica al idioma): la medida vive en un CAMPO NUMÉRICO ESTRUCTURADO por ficha
     (columnas m_de = desarrollo/recorrido/longitud, m_pr = profundidad/desnivel, m_pz = pozo mayor, en metros).
     El filtro y el «sin información» leen ESE número; NO dependen del idioma de la descripción.
       - normaliza(g) devuelve {de, pr, pz} tomando PRIMERO los campos estructurados m_de/m_pr/m_pz.
       - Si una ficha aún no los tiene, se usa como RESPALDO TEMPORAL un extractor de cifra en texto ES/FR/PT
         (extrae_texto). Es un PARCHE A EXTINGUIR: NO se amplía a más idiomas; el mapa es MUNDIAL (Alemania,
         Finlandia, Hungría…) y parsear idioma por idioma NO escala. El respaldo solo rellena fichas sin campo.
       - PASO PENDIENTE (importador): rellenar m_de/m_pr/m_pz desde las fuentes estructuradas de cada país
         (catastros, Wikidata P2043/longitud, etc.) para no depender nunca del idioma del texto. Ver poblar().
     NO cuentan como cifra: «sin datos», «no indicado», «desconocido», métricas negadas ni fechas/años.
     Un dato desconocido NO es cero. 0 tampoco es un valor (guarda de ceros, como en opencanyon_metricas.py).

  2) ACCESO / CIERRE  (regla de ACCESO)
     ------------------------------------------------------------
     El cierre NO se deduce de que el texto contenga la palabra «cerrada». Es un ESTADO DE ACCESO EXPLÍCITO
     Y VERIFICADO por ficha, en la columna `cvac`:  "estado|fecha|fuente"
       estado ∈ {cerrado, guiada, condiciones, abierto}   (vacío/ausente = «sin comprobar»)
       - cerrado      : cierre CONFIRMADO. Aviso visible, se suprime el GPS/navegación a la boca, no es actividad practicable.
       - guiada       : visita guiada / turística (NO acceso libre de espeleología, NO cierre total). GPS permitido.
       - condiciones  : abierta con condiciones (permiso, reserva, estacional…). GPS permitido.
       - abierto      : acceso libre verificado.
       - «sin comprobar» (vacío): NO se declara cierre ni apertura; comportamiento normal, sin falso cierre.
     Así «Cerrada los lunes» (horario), «No está cerrada al público» (negación) o «Cerrada hasta 2022,
     actualmente abierta» (reapertura) NO producen cierre: el cierre solo lo da el estado explícito.

CIERRE y MEDIDA son INDEPENDIENTES: el estado de cierre no depende de que haya medidas, ni al revés.

Uso como módulo:  import cuevas_metricas as CM;  CM.normaliza(g);  CM.parse_acceso(valor_cvac)
"""
import re

# ---- Regla 1: MEDIDA ----------------------------------------------------------------------------

# Cifra con separador de miles (1.713, 1 713) y decimal con coma; se captura el bloque numérico entero.
# cuevas-reglas-v3c: cifra ENTERA anclada por los dos lados («10.5 m» = 10,5, nunca el sufijo «5»); decimal con coma o punto
# (punto + 3 cifras = miles). MISMA expresión que app.js (CVN).
_NUM = r'(?<![\d.,])(\d{1,3}(?:[.   ]\d{3})+(?!\d)|\d+(?:[.,]\d+)?)(?![\d.,]\d)'
# Calificadores entre término y cifra («Longitud total ~5.150 m») y signo opcional («Desnivel: -120 m»). = app.js CVQ.
_Q = r'(?:(?:total|totale|aprox(?:imad[oa]s?)?\.?|approx\.?|environ|cerca\s+de|unos|unas|ca\.|~|≈)\s*)*'
_SG = {'de': '', 'pr': r'[+−-]?', 'pz': ''}   # signo solo en desnivel/profundidad (= app.js CVSG)
_UNIB = r'(?:m|metros?|m[eè]tr[eo]s?|metri)'   # orden número→término: unidad sin punto final (= app.js CVUNIB)
# Desnivel MIXTO «Desnivel: +30/-50 m» = 80 (rango total). = app.js CV_MIX.
_MIX = re.compile(r'(?<!\w)(?:desnivel|desnivell|desn[íi]vel|d[eé]nivel[ée]?e?|dislivello)\s*:?\s*\+\s*(\d+(?:[.,]\d+)?)\s*/\s*[−-]\s*(\d+(?:[.,]\d+)?)\s*m\b', re.I)
# Unidad de longitud (metros) en ES/FR/PT/IT; obliga a que la cifra sea una MEDIDA (descarta años «2000» sin unidad).
_UNI = r'(?:m|metros?|m[eè]tr[eo]s?|metri)\.?'
# Términos por métrica (ES/FR/PT, + catalán/italiano frecuentes). RESPALDO TEMPORAL; no ampliar a más idiomas.
_T_DE = r'(?:desarrollo|desenvolvimento|d[eé]veloppement|recorrido|recorregut|percurso|longitud|longitude|longueur|comprimento|extens[ai][oó]n|extens[ãa]o|lunghezza)'
_T_PR = r'(?:profundidad|profundidade|profondeur|desnivel|desnivell|desn[íi]vel|d[eé]nivel[ée]?e?|dislivello|profondit[àa])'
_T_PZ = r'(?:pozos?|puits|pozzo|sima|shaft|pitch)'
_NEG = r'(?:sin|sem|sans|senza|no|non|não|nao)\s+'   # negación justo antes del término (opcional)

def _re_term(term, k):
    # Orden A (término → número):  «Desarrollo 513 m», «comprimento: 5 150 m».  grupos: 1=negación(opcional), 2=número
    a = re.compile(r'(?<!\w)(%s)?(?:%s)\s*:?\s*(?:de\s+|of\s+|d[eo]\s+)?%s%s%s\s*%s\b' % (_NEG, term, _Q, _SG[k], _NUM, _UNI), re.I)
    # Orden B (número → término):  «513 m de recorrido», «70 m of development».  grupos: 1=número, 2=negación(opcional)
    b = re.compile(r'%s\s*%s\s+(?:de\s+|of\s+|d[eo]\s+)?(%s)?(?:%s)(?!\w)' % (_NUM, _UNIB, _NEG, term), re.I)
    return a, b

_DE = _re_term(_T_DE, 'de')
_PR = _re_term(_T_PR, 'pr')
_PZ = _re_term(_T_PZ, 'pz')
# Tope de valores plausibles (m) para descartar ruido de parseo.
_TOPE = {'de': 1_000_000, 'pr': 3000, 'pz': 1000}


def _num(s):
    """'1.713' / '1 713' / '12,5' -> 1713 / 1713 / 12.5; None si no es número."""
    if s is None:
        return None
    s = re.sub(r'[.\u00a0\u202f ](?=\d{3}(?!\d))', '', str(s).strip()).replace(',', '.')
    if s == '':
        return None
    try:
        v = float(s)
    except ValueError:
        return None
    return int(v) if v == int(v) else v


def _busca(txt, par, clave):
    """Devuelve la cifra para una métrica, o None. Descarta negaciones (grupo _NEG capturado) y ceros."""
    a, b = par
    for rgx, gneg, gnum in ((a, 1, 2), (b, 2, 1)):
        for m in rgx.finditer(txt):
            if m.group(gneg):          # «sin desarrollo…», «no profundidad…» -> no cuenta
                continue
            v = _num(m.group(gnum))
            if v is None or v <= 0 or v > _TOPE[clave]:   # 0 no es valor; descartar ruido
                continue
            return v
    return None


def extrae_texto(txt):
    """RESPALDO TEMPORAL ES/FR/PT (a extinguir): cifra real anclada a término, en ambos órdenes, con separador
    de miles. NO cuenta «sin datos», «no indicado», «desconocido», métricas negadas ni fechas. Agnóstico de idioma
    NO es: solo rellena fichas que aún no tengan campo numérico estructurado."""
    txt = ' ' + str(txt or '') + ' '
    pr = None
    mx = _MIX.search(txt)
    if mx:
        v = _num(mx.group(1)) + _num(mx.group(2))
        if 0 < v <= _TOPE['pr']:
            pr = v
    if pr is None:
        pr = _busca(txt, _PR, 'pr')
    return {'de': _busca(txt, _DE, 'de'), 'pr': pr, 'pz': _busca(txt, _PZ, 'pz')}


def _campo_num(g, k):
    v = g(k) if callable(g) else g.get(k)
    v = _num(v) if not isinstance(v, (int, float)) else v
    if v is None or v <= 0 or v > _TOPE.get(k[-2:], 1_000_000):   # m_de/_cde → 'de', etc. (v3c: antes _c* caía en el tope genérico)
        return None
    return int(v) if isinstance(v, float) and v == int(v) else v


def _campo_k(g, k):
    """v3c: AMBAS familias con la misma regla que app.js cvEst: primero _c<k> (normalizado) y, si falta o no vale, m_<k>."""
    try:
        a = _campo_num(g, '_c' + k)
    except (KeyError, IndexError):
        a = None
    return a if a is not None else _campo_num(g, 'm_' + k)


def metrica_estructurada(g):
    """Campos numéricos estructurados por ficha (preferente, agnóstico al idioma). g(k) o dict. Lee m_* y _c* (v3c)."""
    return {k: _campo_k(g, k) for k in ('de', 'pr', 'pz')}


def _texto_ficha(g):
    val = (lambda k: g(k)) if callable(g) else (lambda k: g.get(k))
    return ' '.join(str(val(k) or '') for k in ('desc', 'acceso', 'restr', 'nombre'))


def normaliza(g):
    """{de, pr, pz} en metros: PRIMERO el campo estructurado; si falta, el respaldo de texto ES/FR/PT.
    El consumidor (filtro web, sin_info) lee estos NÚMEROS, nunca el texto."""
    est = metrica_estructurada(g)
    if all(est[k] is None for k in est):
        return extrae_texto(_texto_ficha(g))
    txt = None
    out = {}
    for k in ('de', 'pr', 'pz'):
        if est[k] is not None:
            out[k] = est[k]
        else:
            if txt is None:
                txt = extrae_texto(_texto_ficha(g))
            out[k] = txt[k]
    return out


def con_medida(m):
    """True si la ficha tiene al menos una cifra real (desarrollo/profundidad/pozo)."""
    return any(m.get(k) is not None for k in ('de', 'pr', 'pz'))


# ---- Regla 2: ACCESO / CIERRE -------------------------------------------------------------------

ESTADOS = ('cerrado', 'estacional', 'guiada', 'condiciones', 'abierto')


def parse_acceso(v):
    """Columna cvac «estado|fecha|fuente|url» -> {estado, fecha, fuente, url} | None. Estado desconocido -> None.
    'cerrado' = cierre confirmado permanente; 'estacional' = cierre de temporada (no permanente); 'guiada'/'condiciones' = acceso regulado."""
    s = str(v or '').strip()
    if not s:
        return None
    p = s.split('|')
    estado = p[0].strip().lower()
    if estado not in ESTADOS:
        return None
    return {'estado': estado, 'fecha': (p[1].strip() if len(p) > 1 else ''), 'fuente': (p[2].strip() if len(p) > 2 else ''),
            'url': (p[3].strip() if len(p) > 3 else '')}


def cerrada(v):
    """True solo si el estado de acceso explícito es cierre CONFIRMADO."""
    a = parse_acceso(v)
    return bool(a and a['estado'] == 'cerrado')


# ---- Importador (PASO PENDIENTE, documentado) ---------------------------------------------------

def poblar(filas_cols_rows, escribir=False):
    """ESBOZO del paso de normalización/importador: rellenar m_de/m_pr/m_pz desde el texto (respaldo) o, cuando
    se conecten, desde fuentes estructuradas por país (catastros, Wikidata longitud/profundidad). Aquí solo se deja
    documentado y utilizable; el barrido masivo se hará con el importador por fuente. No se ejecuta en el pipeline."""
    cols, rows = filas_cols_rows['cols'], filas_cols_rows['rows']
    I = {k: i for i, k in enumerate(cols)}
    for c in ('m_de', 'm_pr', 'm_pz'):
        if c not in I:
            cols.append(c); I[c] = len(cols) - 1
            for r in rows:
                r.append(None)
    n = 0
    for r in rows:
        g = lambda k: r[I[k]] if k in I else None
        if str(g('t')) not in ('c', 'cueva'):
            continue
        if all(g(c) in (None, '') for c in ('m_de', 'm_pr', 'm_pz')):
            m = extrae_texto(_texto_ficha(g))
            for k, c in (('de', 'm_de'), ('pr', 'm_pr'), ('pz', 'm_pz')):
                if m[k] is not None:
                    r[I[c]] = m[k]; n += 1
    return n
