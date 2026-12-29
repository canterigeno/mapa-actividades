#!/usr/bin/env python3
"""estado.json — LATIDO para vigilancia externa (Home Assistant). CanterMaps v3.68 (2026-12-11, chat aludes capa + fuentes + filtros nieve).

Lo escribe el workflow «Aludes — paquete del día» en cada pasada que sube algo (como mínimo cada 6 h en temporada y cada 24 h fuera).
URL pública: https://canterigeno.github.io/mapa-actividades/estado.json (pruebas; en estable, la misma ruta en cantermaps.com).

Campos:
  generado                 cuándo se escribió este archivo (UTC)
  aludes.generado          cuándo se generó el último paquete aludes-hoy.json
  aludes.temporada         true si algún servicio publica boletín hoy
  aludes.vigilar           true si HOY hay que vigilar los aludes (temporada, o mes de diciembre a mayo)
  aludes.ultimo_boletin    hora de publicación del boletín más reciente
  aludes.errores           fuentes que fallaron en la última pasada (se conserva su último dato)
  aludes.fuentes           por fuente: estado (vigente/parcial/proximo/caducado/sin_boletin/fuera_temporada/fallo_descarga), vigentes, zonas, descarga_ok, hasta, caducado
  aludes.caducadas         fuentes con fuentes.*.caducado: nada en vigor y lo último ya venció (a la hora de «generado»)
  aludes.interrumpidas     fuentes (sin contar AEMET) que daban boletín y llevan más de 48 h sin ninguno en vigor (usa fuentes.*.ultimo_hasta)
  aludes.relevos           boletines que publica temporalmente otro servicio (aludes-fuentes.json, «aviso»): por, texto, url, con_nivel_en_el_mapa
  aludes.sin_cobertura     fuentes en parcial, proximo, caducado, sin_boletin o fallo_descarga (informativo: el aviso a Rafael sigue las reglas de abajo)
  datos_mapa.fecha         última pasada correcta del workflow «Trozos de datos» (corre cada 6 h: comprueba y regenera los datos del mapa)
  datos_mapa.ultimo_cambio último commit que cambió los datos del mapa (datos.json, trozos/, capas.json, invierno.json…) — informativo
  reglas                   las reglas de aviso, para no tener que recordarlas
Avisar a Rafael SOLO si: aludes.interrumpidas no está vacía; aludes.generado > 24 h cuando aludes.vigilar es true; datos_mapa.fecha > 3 días.
"""
import datetime as dt, json, os, re, subprocess, urllib.request

ahora = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
iso = lambda d: d.isoformat().replace('+00:00', 'Z') if d else None
try:
    a = json.load(open('aludes-hoy.json', encoding='utf-8'))
except Exception:
    a = {}
mes = ahora.month
def _fecha(s):
    try: return dt.datetime.fromisoformat(s.replace('Z', '+00:00')).astimezone(dt.timezone.utc)
    except Exception: return None


def _tramos(o, out):   # (desde, hasta) de cada boletín del paquete
    if isinstance(o, dict):
        if isinstance(o.get('hasta'), str):
            out.append((_fecha(o.get('desde') or ''), _fecha(o['hasta'])))
        for v in o.values(): _tramos(v, out)
    elif isinstance(o, list):
        for v in o: _tramos(v, out)
    return out


def vigencia_global(paq, momento):
    """(vigente_hasta, caducado) de todo el paquete. Un boletín solo cuenta si desde <= momento < hasta.
    vigente_hasta = fin más lejano de los que están en vigor; si ninguno, fin del último que llegó a empezar (None si solo hay futuros).
    caducado = hay boletines y ninguno está en vigor (también si el de ayer venció y el de mañana no ha empezado)."""
    tramos = [(d, h) for d, h in _tramos(paq, []) if h]
    empezados = [h for d, h in tramos if not d or d <= momento]
    activos = [h for h in empezados if momento < h]
    fin = max(activos or empezados) if empezados else None
    return (fin.replace(microsecond=0) if fin else None), bool(tramos) and not activos


def cobertura(paq, momento):
    """E-056 (2026-12-24, caso de Dot): vigencia POR FUENTE; descargar bien no significa tener boletín vigente.
    Un boletín solo cuenta si desde <= momento < hasta (caso de Dot 2026-12-26: ayer caducado + mañana no es vigente).
    vigente = todas las microzonas con boletín activo; parcial = algunas; proximo = ninguna activa y hay uno que empieza después;
    caducado = ninguna y caducó hace 72 h o menos; fuera_temporada = caducados hace más de 72 h;
    sin_boletin = descarga correcta sin boletines (no dice nada de la temporada ni del riesgo);
    fallo_descarga = la última descarga falló y no queda nada vigente."""
    out = {}
    for k, f in (paq.get('f') or {}).items():
        if k == 'eaws':   # agregador de otras fuentes: sus zonas no son un servicio propio
            continue
        zonas = (paq.get('b') or {}).get(k) or {}
        fines, vig, proximo = [], 0, False
        for lista in zonas.values():
            tramos = [(_fecha(x.get('desde') or ''), _fecha(x.get('hasta') or '')) for x in lista if isinstance(x, dict)]
            tramos = [(d, h) for d, h in tramos if h]
            if not tramos: continue
            fines.append(max(h for _, h in tramos))
            if any((not d or d <= momento) and momento < h for d, h in tramos): vig += 1
            elif any(d and momento < d < h for d, h in tramos): proximo = True
        if not fines:
            if zonas: continue   # fuente sin fecha de fin: no se puede juzgar
            est = 'sin_boletin' if f.get('ok') else 'fallo_descarga'
        elif vig == len(zonas): est = 'vigente'
        elif vig: est = 'parcial'
        elif not f.get('ok'): est = 'fallo_descarga'
        elif proximo: est = 'proximo'
        elif momento - max(fines) <= dt.timedelta(hours=72): est = 'caducado'
        else: est = 'fuera_temporada'
        vencido = any((_fecha(x.get('hasta') or '') or momento + dt.timedelta(days=1)) <= momento
                      for l in zonas.values() for x in l if isinstance(x, dict))
        out[k] = {'vencido': vencido, 'estado': est, 'vigentes': vig, 'zonas': len(zonas), 'descarga_ok': bool(f.get('ok')),
                  'hasta': iso(max(fines).replace(microsecond=0)) if fines else None}
    return out


HUECO_MAX_H = 48   # el mayor hueco normal visto del 11 al 26-12 fue de 24 h (ICGC, Navidad)


def interrupciones(cob, anterior, momento, vigilar):
    """Fuentes que daban boletín y llevan más de HUECO_MAX_H sin ninguno en vigor. Guarda en cada fuente «ultimo_hasta»
    (se arrastra del estado.json anterior: el paquete olvida los boletines viejos). AEMET queda fuera: PDF irregular."""
    for k, v in anterior.items():   # una fuente que desaparece del paquete no se olvida
        if k not in cob and v.get('ultimo_hasta'):
            cob[k] = {'estado': 'sin_boletin', 'vigentes': 0, 'zonas': 0, 'descarga_ok': False, 'hasta': None}
    mal = []
    for k, v in cob.items():
        ant_k = anterior.get(k) or {}
        fines = [f for f in (_fecha(x or '') for x in (v.get('hasta'), ant_k.get('ultimo_hasta'), ant_k.get('hasta'))) if f]
        ult = max(fines) if fines else None
        v['ultimo_hasta'] = iso(ult)
        if vigilar and ult and not v['vigentes'] and not k.startswith('aemet') and momento - ult > dt.timedelta(hours=HUECO_MAX_H):
            mal.append(k)
    return sorted(mal)


momento = _fecha(os.environ.get('ALUDES_AHORA') or '') or ahora
try:
    ant = json.load(open('estado.json', encoding='utf-8'))
except Exception:
    ant = {}
_cob = cobertura(a, momento)
vigente_hasta, caducado = vigencia_global(a, momento)
# de diciembre a abril, o mientras algún servicio publique: el fin de campaña en mayo no es una interrupción
interrumpidas = interrupciones(_cob, (ant.get('aludes') or {}).get('fuentes') or {}, momento,
                               bool(a.get('temporada')) or momento.month in (12, 1, 2, 3, 4))


def relevos_declarados(cob, momento):
    """Relevos declarados en aludes-fuentes.json (zonas[].aviso con «sin» y «por»): la fuente «sin» no publica y lo hace «por».
    Solo cuentan mientras «sin» no tenga boletín vigente. «por_publica» = «por» tiene boletín en vigor o su hueco es el normal."""
    try:
        zonas = json.load(open('aludes-fuentes.json', encoding='utf-8')).get('zonas') or []
    except Exception:
        return {}
    out = {}
    for z in zonas:
        r = z.get('aviso') or {}
        sin, por = r.get('sin'), r.get('por')
        if not sin or not por or (cob.get(sin) or {}).get('vigentes'):
            continue
        p = cob.get(por) or {}
        ult = _fecha(p.get('ultimo_hasta') or '')
        lista = ((a.get('b') or {}).get(por) or {})
        datos = any(re.search(z.get('re') or '$^', i) and any(
            (not _fecha(x.get('desde') or '') or _fecha(x['desde']) <= momento) and _fecha(x.get('hasta') or '')
            and momento < _fecha(x['hasta']) for x in v) for i, v in lista.items())
        out[sin] = {'por': por, 'desde': r.get('desde'), 'texto': r.get('txt'), 'url': r.get('url'),
                    'por_publica': bool(p.get('vigentes') or (ult and momento - ult <= dt.timedelta(hours=HUECO_MAX_H))),
                    'con_nivel_en_el_mapa': datos}
    return out


relevos = relevos_declarados(_cob, momento)
# un relevo declarado no avisa; sí avisa si quien releva tampoco publica
interrumpidas = [k for k in interrumpidas if not (relevos.get(k) or {}).get('por_publica')]
# caducado POR FUENTE: ningún boletín en vigor ahora y el último conocido ya venció (misma idea que el global)
for v in _cob.values():
    ult = _fecha(v.get('ultimo_hasta') or '')   # si el paquete ya olvidó el boletín, queda su fin recordado
    v['caducado'] = not v['vigentes'] and (v.pop('vencido', False) or bool(ult and ult <= momento))
    v.pop('vencido', None)
caducadas = sorted(k for k, v in _cob.items() if v['caducado'])
trozos = None
tok, rep = os.environ.get('GITHUB_TOKEN'), os.environ.get('GITHUB_REPOSITORY', 'canterigeno/mapa-actividades')
if tok:
    try:
        rq = urllib.request.Request(f'https://api.github.com/repos/{rep}/actions/workflows/trozos.yml/runs?status=success&per_page=1',
                                    headers={'Authorization': 'Bearer ' + tok, 'Accept': 'application/vnd.github+json'})
        r = json.load(urllib.request.urlopen(rq, timeout=30))
        if r.get('workflow_runs'):
            trozos = r['workflow_runs'][0].get('updated_at')
    except Exception as e:
        print('aviso: no se pudo leer la última pasada de «Trozos de datos»:', e)
try:
    cambio = subprocess.run(['git', 'log', '-1', '--format=%cI', '--', 'datos.json', 'trozos', 'capas.json', 'invierno.json', 'escalada.json', 'datos-extra'],
                            capture_output=True, text=True).stdout.strip() or None
except Exception:
    cambio = None
if not trozos:   # sin API: se conserva el último dato conocido (no se inventa una fecha nueva)
    trozos = ((ant.get('datos_mapa') or {}).get('fecha'))
e = {
    'v': 1,
    'generado': iso(ahora),
    'aludes': {
        'generado': a.get('generado'),
        'temporada': bool(a.get('temporada')),
        'vigilar': bool(a.get('temporada')) or mes in (12, 1, 2, 3, 4, 5),
        'ultimo_boletin': a.get('ultimo_boletin'),
        'activos': a.get('activos') or [],
        'errores': a.get('errores') or [],
        'max_horas': 24,
        'vigente_hasta': iso(vigente_hasta),   # fin del boletín en vigor que más dura (o del último que lo estuvo)
        'caducado': caducado,   # no hay NINGÚN boletín en vigor ahora (cuenta «desde»); informativo, no avisa
        'relevos': relevos,   # boletines que publica temporalmente otro servicio (con enlace): no avisan
        'caducadas': caducadas,   # fuentes sin ningún boletín en vigor porque el suyo venció (informativo)
        'interrumpidas': interrumpidas,   # fuentes que han dejado de dar boletín de forma anormal: AVISAR
        'fuentes': _cob,   # E-056: vigencia por fuente en el momento de escribir este archivo
        'sin_cobertura': sorted(k for k, v in _cob.items() if v['estado'] in ('parcial', 'proximo', 'caducado', 'sin_boletin', 'fallo_descarga')),
    },
    'datos_mapa': {'fecha': trozos, 'ultimo_cambio': cambio, 'max_horas': 72},
    'reglas': 'Avisar si aludes.interrumpidas no está vacía (una fuente que daba boletín lleva más de 48 h sin ninguno en vigor). Avisar también si se para: aludes.generado con más de 24 h cuando aludes.vigilar es true; datos_mapa.fecha con más de 3 días. aludes.caducado es informativo: el hueco normal entre boletines no avisa. Un relevo declarado (aludes.relevos) no avisa mientras quien releva publique.',
}
json.dump(e, open('estado.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(e, ensure_ascii=False))
