#!/usr/bin/env python3
"""Parte la tabla de España en trozos para que la web arranque rápido en el móvil (CanterMaps; partir-datos 2026-12-10, v3.39).

FUENTES (las edita la gente/los agentes; ver herramientas/tabla.py): datos.json (tabla principal) y datos-extra/<PREF>.json (cuevas
ocultas por defecto, recolocadas por herramientas/recoloca.py). Este script (o el workflow .github/workflows/trozos.yml en cada push)
regenera la carpeta trozos/. No se edita nada a mano en trozos/.

  trozos/indice.json            pequeño, sin hash: versión, licencias, recuentos y la lista de trozos.
  trozos/base-<hash>.json       lo necesario para PINTAR, FILTRAR y BUSCAR lo que se ve por defecto, por columnas:
                                {"n", "gi": saltos de posición, "c": {columna: [valores]}}. Se baja al arrancar.
  trozos/dNN-<hash>.json        detalle de las fichas (descripción, enlaces, fuentes, topografías…) de lo de la base, por tramos de
                                posición: se baja en segundo plano, o antes si se abre la ficha de un punto de ese tramo.
  trozos/x-<F>-<k>-<hash>.json  (v3.36) cuevas OCULTAS POR DEFECTO —«sin interés deportivo» (nd) o «sin información» (sinInfo)—, mismo
                                formato que la base, por fichero fuente F y tramo k: NO se bajan al arrancar (solo al desmarcar «Solo
                                interés deportivo», marcar «Cuevas sin información», buscar con ellas a la vista o abrir un enlace a una).
  trozos/xd-<F>-<k>-<hash>.json su detalle (después de las x). indice.json lleva sus recuentos (nx) para la cabecera sin bajarlas.

gi (posición) de cada fila: en datos.json, su posición (0, 1, 2…); en el fichero extra número e (orden alfabético), 1.000.000·(e+1) + su
posición. Los trozos x/xd guardan la posición DENTRO de su fichero y el índice da el desplazamiento (g0): si otro fichero crece, sus
hashes no cambian. Columna _g: el municipio/región de cada fila (índice de geo/lugares-admin.json, como geo/T.json): de geo/T.json por
posición en datos.json y de la columna «geo» (por nombre) en datos-extra/. Así la web ya no necesita bajar geo/T.json.
Los nombres llevan hash del contenido: si un trozo no cambia, el móvil no lo vuelve a bajar.
Columnas nuevas que este script no conozca van al detalle (y se avisa), así nada se pierde.

Uso: python3 herramientas/partir_datos.py [--comprobar]   (--comprobar: no escribe; falla si trozos/ no está al día)
"""
import hashlib, json, os, re, sys, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
import cuevas_metricas as CM   # cuevas-reglas-v3: medida por campo numérico estructurado (agnóstico al idioma)

RAIZ = TB.RAIZ
SALIDA = os.path.join(RAIZ, 'trozos')
FILAS_TROZO = 2000     # tramo de posiciones de cada dNN (detalle de la base, datos.json)
EXTRA_TROZO = 10000    # filas de cada x-<F>-<k> (también las ocultas que sigan en datos.json: x-datos-<k>)
XDET_TROZO = 4000      # filas de cada xd-<F>-<k>
G0 = 1000000           # desplazamiento de gi por fichero extra
# Lo que la web necesita al arrancar (marcadores, iconos, filtros, buscador, contadores). desc solo en pernocta: calidad() la usa para el color.
BASE = ['id', 't', 'nombre', 'zona', 'lat', 'lon', 'plat', 'plon', 'lv', 'V', 'A', 'C', 'K', 'ta', 'td', 'tr', 'comb', 'pt', 'pg',
        'prov', 'ccaa', 'ps_lat', 'ps_lon', 'pi_lat', 'pi_lon', 'rm', 'nd', 'restr', 'pnota',
        'apx',   # v3.95: barranco con UBICACIÓN APROXIMADA (amarillo); la pone herramientas/inicio_barrancos.py
        'cvac']  # cuevas-reglas-v3: ESTADO DE ACCESO explícito y verificado por cueva (cerrado/guiada/condiciones/abierto) — regla de cierre sin regex
DETALLE = ['desc', 'url', 'caudal', 'fuente', 'pfu', 'ps_fu', 'pi_fu', 'topo', 'acceso', 'epoca',
           'kf', 'desn', 'lonm', 'ori', 'alt0', 'precio', 'web',   # v3.73: ficha de ferrata (solo filas f)
           'wl', 'ofc', 'ps_z', 'pi_z', 'cie']   # v4.02: ofc = puntos oficiales de OpenCanyon (opencanyon_puntos.py); ps_z/pi_z = altitud del parking (m)   # v3.77: rutas de Wikiloc que enlaza la ficha del barranco en su fuente («fuente|página de la fuente|enlace ‖ …»)
NO_WEB = ['oculto', 'color', 'fija', 'posm', 'geo', 'lat0', 'lon0',
          'm_de', 'm_pr', 'm_pz']   # cuevas-reglas-v3: campos numéricos estructurados de medida (origen); la web recibe su valor normalizado en _cde/_cpr/_cpz   # v3.95: lat0/lon0 = punto del barranco antes de moverlo al inicio   # la web no los usa (oculto: esas filas ni se publican; geo → _g)
PERNOCTA = ('p', 'pernocta')
ALIAS_RE1 = re.compile(r'enlace pasa a ([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)')   # = app.js ALIAS_RE1
ALIAS_RE2 = re.compile(r'\(([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+)\)')       # = app.js ALIAS_RE2
js = TB.js


def h(texto):
    return hashlib.sha1(texto.encode('utf-8')).hexdigest()[:10]


def genera():
    crudo = open(TB.DATOS, 'rb').read()
    d = json.loads(crudo)
    fuentes = [('datos', 0, d['cols'], d['rows'])]   # (nombre, g0, cols, filas)
    sha = hashlib.sha1(crudo)
    for e, (ruta, n) in enumerate(TB.extras()):
        b = open(ruta, 'rb').read(); sha.update(b); x = json.loads(b)
        fuentes.append((n, G0 * (e + 1), x['cols'], x['rows']))
    todas_c = []
    for _, _, cols, _ in fuentes:
        for k in ('id', 't', 'lat', 'lon'):
            if k not in cols: sys.exit(f'una fuente sin la columna {k}')
        todas_c += [k for k in cols if k not in todas_c]
    nuevas = [k for k in todas_c if k not in BASE + DETALLE + NO_WEB]
    if nuevas: print('⚠ columnas nuevas en la tabla (van al detalle; si la web las necesita al arrancar, añádelas a BASE):', nuevas)
    base_c = [k for k in BASE if k in todas_c]
    det_c = [k for k in DETALLE if k in todas_c] + nuevas
    SI = TB.si_re(); G = TB.Geo()
    Ti = json.load(open(TB.T_JSON, encoding='utf-8'))['i'] if os.path.exists(TB.T_JSON) else []
    if len(Ti) != len(d['rows']):
        print(f'⚠ geo/T.json tiene {len(Ti)} filas y datos.json {len(d["rows"])}: el municipio de las filas que falten no saldrá hasta regenerarlo')
    base_rows = []                 # filas con gi absoluto (de todas las fuentes)
    det, extra, xdet = {}, {}, {}  # (fuente, k) → filas con posición relativa a su fuente
    nx = {'si': 0, 'nd': 0}; n_total = 0
    resp = []                      # J4-4 (a): filas VISIBLES de datos-extra/ para el RESPALDO (sin trozos): dict de la fila + _gi + _g
    for nombre, g0, cols, rows in fuentes:
        I = {k: i for i, k in enumerate(cols)}
        for pos, r in enumerate(rows):
            n_total += 1
            g = lambda k: r[I[k]] if k in I else None
            if g('oculto'): continue
            t = g('t')
            topo = str(g('topo') or '')
            met = CM.normaliza(g) if TB.tipo(t) == 'c' else None   # medida por campo estructurado (+ respaldo texto ES/FR/PT)
            si = 1 if TB.sin_info(g, SI, met) else 0
            nt = sum(1 for x in topo.split(' ‖ ') if len(x.split('|')) >= 3 and re.match(r'https?:', x.split('|')[2]))   # = enl(topo).length
            geo = (Ti[pos] if pos < len(Ti) else None) if nombre == 'datos' else G.indice(g('geo'))
            ded = lambda k: ((1 if re.match(r'\s*\[deducido', str(g(k) or ''), re.I) else 0) | (2 if re.search(r'\[sin asignar\]', str(g(k) or ''), re.I) else 0)) or None   # v3.76: bit 2 = parking SIN ASIGNAR (no se sabe si es el de arriba o el de abajo)   # v3.46: parking deducido (ps_fu/pi_fu empieza por «[deducido…]»): la base lo lleva para pintar el icono naranja sin esperar al detalle
            vals = [g(k) for k in base_c] + [g('desc') if t in PERNOCTA else None, si, nt, geo, ded('ps_fu'), ded('pi_fu'),
                                             (met['de'] if met else None), (met['pr'] if met else None), (met['pz'] if met else None)]
            dr = [pos] + [g(k) for k in det_c]
            while len(dr) > 1 and dr[-1] in (None, ''): dr.pop()
            if TB.oculta_web(g, SI):   # = app.js aplicar(): p.si sin «Cuevas sin información», o p.nd con «Solo interés deportivo»
                if si: nx['si'] += 1
                else: nx['nd'] += 1     # = NND de app.js (nd y no sinInfo)
                extra.setdefault((nombre, None), []).append([pos] + vals)
                if len(dr) > 1: xdet.setdefault((nombre, None), []).append(dr)
            else:
                base_rows.append([g0 + pos] + vals)
                if nombre != 'datos': resp.append(dict(zip(cols, r), _gi=g0 + pos, _g=geo))   # misma decisión (oculta_web) que arriba; mismo gi y municipio que la carga normal
                if len(dr) > 1: det.setdefault((nombre, pos // FILAS_TROZO if nombre == 'datos' else None), []).append(dr)
    # v4.24 (2026-12-16, dedup barrancos v2): ALIAS anterior→canónico de las filas ocultadas por DUPLICADAS, con la MISMA regla que
    # app.js aliasDeFilas(): «… enlace pasa a <ID>» o, si «oculto» empieza por «Duplicad…», el primer «(<ID>)». Solo se publica si la
    # cadena acaba en un id que se sirve (base o cuevas ocultas x-…); así ?id=<viejo> abre la ficha canónica.
    al, publicados = {}, set()
    for nombre, g0, cols, rows in fuentes:
        I = {k: i for i, k in enumerate(cols)}
        for r in rows:
            o, i = (r[I['oculto']] if 'oculto' in I else None), r[I['id']]
            if not o: publicados.add(i); continue
            m = ALIAS_RE1.search(str(o)) or (ALIAS_RE2.search(str(o)) if re.match(r'\s*Duplicad', str(o), re.I) else None)
            if m and m.group(1) != i: al[i] = m.group(1)
    def final(x):
        for _ in range(8):
            if x not in al: break
            x = al[x]
        return x
    alias = {k: final(k) for k in sorted(al) if final(k) in publicados}
    g0de = {n: g0 for n, g0, _, _ in fuentes}
    archivos = {}
    bcols = base_c + ['desc', '_si', '_nt', '_g', 'ps_d', 'pi_d', '_cde', '_cpr', '_cpz']   # _cde/_cpr/_cpz: medida normalizada (m), agnóstica al idioma
    def por_columnas(filas):   # gi en saltos desde la anterior; la 1.ª, desde -1
        gis = [f[0] for f in filas]
        return js({'n': len(filas), 'gi': [b - a for a, b in zip([-1] + gis, gis)],
                   'c': {k: [f[i + 1] for f in filas] for i, k in enumerate(bcols)
                         if k != 'apx' or any(f[i + 1] for f in filas)}})   # v3.95: apx solo donde hay alguno (las cuevas ocultas no cambian)
    base_txt = por_columnas(base_rows)
    nb = f'base-{h(base_txt)}.json'; archivos[nb] = base_txt
    det_txt = lambda rs: js({'cols': ['gi'] + det_c, 'rows': rs})
    def trozos(grupos, pref_datos, pref, tam, hace, paso_datos=None):
        out = []
        for (nombre, k) in sorted(grupos, key=lambda x: (x[0] != 'datos', x[0], x[1] or 0)):
            filas = grupos[(nombre, k)]
            if nombre == 'datos' and paso_datos:   # datos.json: por tramos de posición (como siempre)
                partes = [(k, filas, k * paso_datos, (k + 1) * paso_datos)]
            else:                                   # resto: cada fuente en partes de «tam» filas
                partes = [(i // tam, filas[i:i + tam], filas[i][0], filas[min(i + tam, len(filas)) - 1][0] + 1) for i in range(0, len(filas), tam)]
            for kk, fs, desde, hasta in partes:
                txt = hace(fs)
                f = (f'{pref_datos}{kk:02d}-{h(txt)}.json' if nombre == 'datos' and pref_datos else f'{pref}-{nombre}-{kk}-{h(txt)}.json')
                archivos[f] = txt; g0 = g0de[nombre]
                e = {'f': f, 'desde': g0 + desde, 'hasta': g0 + hasta, 'n': len(fs)}
                if g0: e['g0'] = g0
                out.append(e)
        return out
    detalle = trozos(det, 'd', 'dx', XDET_TROZO, det_txt, FILAS_TROZO)
    extra_l = trozos(extra, None, 'x', EXTRA_TROZO, por_columnas)
    xdetalle = trozos(xdet, None, 'xd', XDET_TROZO, det_txt)
    indice = {'v': 2, 'n': n_total, 'visibles': len(base_rows), 'fuente_sha1': sha.hexdigest(),
              'version': d.get('version', ''), 'generado': d.get('generado', ''), 'licencias': d.get('licencias', ''),
              'filas_trozo': FILAS_TROZO, 'geo': 1, 'alias': alias, 'base': nb, 'detalle': detalle, 'extra': extra_l, 'xdetalle': xdetalle, 'nx': nx}
    archivos['indice.json'] = json.dumps(indice, ensure_ascii=False, separators=(',', ':'))
    rc = []
    for o in resp: rc += [k for k in o if k not in rc]
    global RESPALDO_TXT   # va en la RAÍZ (no en trozos/ ni en datos-extra/): lo lee app.js solo cuando no hay trozos
    RESPALDO_TXT = js({'v': 1, 'n': len(resp), 'cols': rc, 'rows': [[o.get(k) for k in rc] for o in resp]})
    return archivos


RESPALDO_TXT = ''
RESPALDO = os.path.join(RAIZ, 'respaldo-extra.json')


def main():
    archivos = genera()
    comprobar = '--comprobar' in sys.argv
    r_cambia = not os.path.exists(RESPALDO) or open(RESPALDO, encoding='utf-8').read() != RESPALDO_TXT
    ya = {os.path.basename(p) for p in glob.glob(os.path.join(SALIDA, '*.json'))}
    cambia = [n for n, t in archivos.items() if n not in ya or open(os.path.join(SALIDA, n), encoding='utf-8').read() != t]
    sobra = sorted(ya - set(archivos))
    if comprobar:
        if cambia or sobra: sys.exit(f'trozos/ NO está al día con la tabla: {len(cambia)} por escribir, {len(sobra)} por borrar')
        if r_cambia: sys.exit('respaldo-extra.json NO está al día con la tabla')
        print('trozos/ y respaldo-extra.json al día'); return
    if r_cambia:
        with open(RESPALDO, 'w', encoding='utf-8') as f: f.write(RESPALDO_TXT)
    os.makedirs(SALIDA, exist_ok=True)
    for n in cambia:
        with open(os.path.join(SALIDA, n), 'w', encoding='utf-8') as f: f.write(archivos[n])
    for n in sobra: os.remove(os.path.join(SALIDA, n))
    tam = sum(len(t.encode()) for n, t in archivos.items())
    print(f'trozos/: {len(archivos)} archivos ({tam / 1e6:.1f} MB sin comprimir); {len(cambia)} escritos, {len(sobra)} borrados')


if __name__ == '__main__':
    main()
