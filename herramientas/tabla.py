#!/usr/bin/env python3
"""La TABLA de España de CanterMaps repartida en varios ficheros fuente (v3.39, aprobado por Rafael 2026-12-10 12:44).

  datos.json              tabla PRINCIPAL: todo lo que se ve por defecto (barrancos, ferratas, cuevas con interés, pernocta,
                          refugios) y las filas «oculto». Mismo formato de siempre: {"version", "generado", "licencias", "cols", "rows"}.
                          geo/T.json sigue siendo el municipio de cada fila de datos.json POR POSICIÓN (igual que antes).
  datos-extra/<PREF>.json las cuevas OCULTAS POR DEFECTO en la web («sin interés deportivo» = nd no vacío, o «sin información» =
                          sinInfo de app.js), un fichero por prefijo de id (C-GCF, C-GC, C-BRGM…). Formato {"cols", "rows"} con
                          UNA FILA POR LÍNEA (git guarda y junta solo lo que cambia). Columna extra «geo»: el lugar por NOMBRE
                          ["ISO país", "región", "municipio"(, n.º si el nombre se repite en la región)] (o sin municipio), que no depende de la posición ni de los índices de geo/.
  datos-extra/indice.json lista de ficheros (para el panel admin y otras herramientas).

CÓMO AÑADIR O CAMBIAR FILAS (agentes): igual que siempre, EN datos.json (al final, alargando geo/T.json si sabes). En cada push el
workflow «Trozos de datos» ejecuta herramientas/recoloca.py, que mueve a datos-extra/ las cuevas ocultas (con su municipio) y, si una
fila de datos.json tiene el MISMO id que una de datos-extra/, la usa para SUSTITUIR a la de datos-extra/ (así se actualiza una cueva
oculta: copia su fila completa a datos.json con los cambios). Para buscar duplicados antes de añadir, mira TODAS las filas:
    import sys; sys.path.insert(0, 'herramientas'); import tabla
    for fuente, cols, fila in tabla.todas():   # datos.json y datos-extra/*.json
"""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cuevas_metricas as CM   # rediseño auditoría 2026-12-15: medida por campo numérico (agnóstico al idioma) + acceso explícito

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, 'datos.json')
EXTRA_DIR = os.path.join(RAIZ, 'datos-extra')
T_JSON = os.path.join(RAIZ, 'geo', 'T.json')
ADMIN = os.path.join(RAIZ, 'geo', 'lugares-admin.json')
APP = os.path.join(RAIZ, 'app.js')


def js(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def texto_datos(d):
    """Texto de datos.json: UNA FILA POR LÍNEA (2026-12-24). Así un cambio a mano ocupa pocas líneas en git y la barrera de salida
    puede revisarlo entero. Sirve el mismo JSON de siempre. TODO lo que escriba datos.json debe usar esta función."""
    partes = []
    for k, v in d.items():
        if k == 'rows' and v: partes.append('"rows":[\n' + ',\n'.join(js(r) for r in v) + '\n]')
        else: partes.append(js(k) + ':' + js(v))
    return '{' + ',\n'.join(partes) + '}\n'


def si_re():
    """La MISMA expresión que app.js (const SI_RE = /…/i) para «sin información»: se lee de app.js para no desincronizarse."""
    m = re.search(r'const SI_RE = /(.+?)/([a-z]*);', open(APP, encoding='utf-8').read())
    if not m: raise SystemExit('No encuentro «const SI_RE = /…/» en app.js')
    return re.compile(m.group(1), re.I if 'i' in m.group(2) else 0)


def tipo(t):
    return {'cueva': 'c', 'barranco': 'b', 'ferrata': 'f', 'pernocta': 'p', 'refugio': 'r'}.get(t, t)


def sin_info(g, SI=None, met=None):
    """Regla de INFORMACIÓN (rediseñada 2026-12-15): cueva «sin información» = sin topografía y SIN MEDIDA.
    La MEDIDA se decide por el CAMPO NUMÉRICO ESTRUCTURADO (m_de/m_pr/m_pz), agnóstico al idioma; si la ficha aún no
    lo tiene, cuevas_metricas usa como RESPALDO TEMPORAL un extractor de cifra en texto ES/FR/PT (ver cuevas_metricas.py).
    El parámetro SI queda por compatibilidad de firma y no se usa.
    C-DES (censo oficial francés Data ES) = instalación deportiva registrada → interés deportivo seguro, NUNCA «sin información»."""
    return tipo(g('t')) == 'c' and not CM.cerrada(g('cvac')) and not str(g('id') or '').startswith('C-DES-') and not str(g('topo') or '').strip() and \
        not CM.con_medida(met if met is not None else CM.normaliza(g))


def oculta_web(g, SI):
    """Oculta por defecto en la web: cueva «sin información» o con motivo nd («sin interés deportivo»)."""
    if tipo(g('t')) == 'c' and CM.cerrada(g('cvac')):
        return False   # v3e: un cierre confirmado NUNCA oculta un sitio (decisión de Rafael 2026-12-17 12:47): va a la base, visible por defecto
    return tipo(g('t')) == 'c' and (sin_info(g, SI) or bool(str(g('nd') or '')))


def prefijo(id_):
    """C-GCF-12345 → C-GCF (fichero datos-extra/C-GCF.json)."""
    p = '-'.join(str(id_ or 'X').split('-')[:2])
    return re.sub(r'[^A-Za-z0-9_-]', '_', p) or 'X'


def lee_extra(ruta):
    return json.load(open(ruta, encoding='utf-8'))


def texto_extra(d):
    """Una fila por línea: los cambios y las filas nuevas tocan pocas líneas (git los guarda y los junta mejor)."""
    filas = ',\n'.join(js(r) for r in d['rows'])
    return '{"cols":' + js(d['cols']) + ',"rows":[\n' + filas + '\n]}\n'


def extras():
    """[(ruta, nombre corto)] ordenados."""
    return [(p, os.path.splitext(os.path.basename(p))[0]) for p in sorted(glob.glob(os.path.join(EXTRA_DIR, '*.json')))
            if os.path.basename(p) != 'indice.json']


def todas():
    """(fuente, cols, fila) de TODA la tabla: datos.json y datos-extra/*.json (solo lectura; para buscar duplicados)."""
    d = json.load(open(DATOS, encoding='utf-8'))
    for r in d['rows']: yield 'datos.json', d['cols'], r
    for ruta, n in extras():
        e = lee_extra(ruta)
        for r in e['rows']: yield 'datos-extra/' + n + '.json', e['cols'], r


class Geo:
    """Municipio/región de geo/lugares-admin.json: índice (como geo/T.json) ↔ nombre [ISO, región, municipio]."""
    def __init__(self):
        L = json.load(open(ADMIN, encoding='utf-8')) if os.path.exists(ADMIN) else {'paises': [], 'regiones': [], 'municipios': []}
        self.L = L
        self.reg_k = {(L['paises'][r[0]][0], r[1]): i for i, r in enumerate(L['regiones'])}
        self.mun_k, self.mun_n = {}, []   # nombres repetidos en la misma región: 4.º elemento = cuál de ellos (1, 2…)
        for i, m in enumerate(L['municipios']):
            r = L['regiones'][m[0]]; k = (L['paises'][r[0]][0], r[1], m[1])
            n = 1
            while k + (n,) in self.mun_k: n += 1
            self.mun_k[k + (n,)] = i; self.mun_n.append(n)

    def nombre(self, v):
        if v is None: return None
        try:
            if v >= 0:
                m = self.L['municipios'][v]; r = self.L['regiones'][m[0]]; k = [self.L['paises'][r[0]][0], r[1], m[1]]
                return k + [self.mun_n[v]] if self.mun_n[v] > 1 else k
            r = self.L['regiones'][-v - 1]; return [self.L['paises'][r[0]][0], r[1]]
        except (IndexError, TypeError):
            return None

    def indice(self, k):
        if not k: return None
        if len(k) >= 3:
            i = self.mun_k.get(tuple(k[:3]) + (k[3] if len(k) > 3 else 1,))
            if i is not None: return i
        i = self.reg_k.get(tuple(k[:2]))
        return -(i + 1) if i is not None else None


def extra_como_datos(cols, pref=None):
    """Filas de datos-extra/ con las columnas de datos.json (cols), para scripts que las tienen que ACTUALIZAR (p. ej.
    verificador/espeleoindex.py). Devuelve [(fila, firma)]: si al acabar js(fila) != firma, la fila ha cambiado y se añade al
    final de datos.json con el mismo id (y su lugar en geo/T.json con indice_geo); recoloca.py la devuelve a datos-extra/."""
    out = []
    for ruta, n in extras():
        if pref and not n.startswith(pref): continue
        e = lee_extra(ruta); EI = {k: i for i, k in enumerate(e['cols'])}
        for r in e['rows']:
            f = [r[EI[c]] if c in EI else None for c in cols]
            f.append(r[EI['geo']] if 'geo' in EI else None)   # último elemento: el lugar por nombre (no va a datos.json)
            out.append((f, js(f)))
    return out
