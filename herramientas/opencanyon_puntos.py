#!/usr/bin/env python3
"""Puntos OFICIALES de OpenCanyon (CC BY-NC-SA 4.0) para los barrancos de CanterMaps.

v4.02 (2026-12-13, tarea puntos oficiales barrancos — orden de Rafael por voz 10:09–10:12).

Dos pasos:
  --descargar   Lee la ficha HTML de OpenCanyon (/es/canyon/<uuid>) de cada barranco enlazado (robots.txt solo
                prohíbe /admin/*; no hay API pública ni exportación; ritmo suave: 1 petición cada ~0,7 s) y guarda en
                propuestas/opencanyon-puntos.json SOLO la tabla «Coordenadas» con su etiqueta (Inicio del Cañón,
                Final del Cañón, Aparcamiento Entrada, Aparcamiento Salida, Aparcamiento Entrada y Salida…).
  (sin opción)  Aplica esa caché a datos.json (idempotente; lo ejecuta el workflow «Trozos de datos» ANTES de
                inicio_barrancos.py): columna «ofc» = JSON con los puntos oficiales por papel, y, si el barranco no
                tenía parking, rellena ps_*/pi_* con el aparcamiento oficial (nunca borra el que había).
                Con --comprobar no escribe.

Papeles («ofc»): i = Inicio del barranco, f = Final del barranco, pa = Parking arriba (Aparcamiento Entrada),
pb = Parking abajo (Aparcamiento Salida), pu = Parking (arriba y abajo) (Aparcamiento Entrada y Salida).
"""
import json, os, re, sys, time, html, subprocess, datetime

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(RAIZ, 'propuestas', 'opencanyon-puntos.json')
RE_UUID = re.compile(r'opencanyon\.org/[a-z]{2}/canyon/([0-9a-f-]{36})')
RE_FILA = re.compile(r'<div class="bg-slate-200">\s*([^<]*?)\s*</div>\s*<div class="bg-slate-200" x-data="\{ show_links: false \}">\s*'
                     r'<span[^>]*>\s*(-?\d+(?:\.\d+)?)°,\s*(-?\d+(?:\.\d+)?)°', re.S)

# Etiqueta de OpenCanyon (en cualquiera de sus idiomas) -> papel
def papel(et):
    e = et.lower().strip()
    if 'alternativ' in e or 'intermed' in e: return None   # «Aparcamiento Acceso alternativo», «Salida Alternativa»…: no son los oficiales de inicio/fin
    aparc = any(w in e for w in ('aparcamiento', 'parking', 'parkplatz', 'stationnement', 'parcheggio'))
    ent = any(w in e for w in ('entrada', 'entry', 'access', 'zustieg', 'einstieg', 'accès', 'acces', 'ingresso', 'start'))
    sal = any(w in e for w in ('salida', 'exit', 'ausstieg', 'sortie', 'uscita', 'return', 'end'))
    if aparc:
        if ent and sal: return 'pu'
        if ent: return 'pa'
        if sal: return 'pb'
        return 'p?'
    if any(w in e for w in ('inicio del cañ', 'canyon start', 'start of', 'départ', 'debut', 'début', 'einstieg', 'inizio')): return 'i'
    if any(w in e for w in ('final del cañ', 'canyon end', 'end of', 'fin du', 'arrivée', 'ausstieg', 'fine')): return 'f'
    return None

def uuids_de(fila, I):
    s = ' '.join(str(fila[I[k]] or '') for k in ('url', 'wl', 'acceso', 'fuente') if k in I)
    return list(dict.fromkeys(RE_UUID.findall(s)))

def descargar(datos):
    I = {k: i for i, k in enumerate(datos['cols'])}
    cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {'fuente': '', 'c': {}}
    todos = []
    for r in datos['rows']:
        if r[I['t']] == 'b': todos += uuids_de(r, I)
    todos = list(dict.fromkeys(todos))
    sol = '--todo' in sys.argv
    import threading
    from concurrent.futures import ThreadPoolExecutor
    cand = [u for u in todos if sol or u not in cache['c']]
    cerrojo = threading.Lock(); hechos = [0]
    def una(u):
        url = 'https://www.opencanyon.org/es/canyon/' + u
        try:
            s = subprocess.run(['curl', '-s', '--compressed', '-m', '40', '-A', 'CanterMaps (cantermaps.com; datos abiertos)', url],
                               capture_output=True, timeout=60).stdout.decode('utf-8', 'replace')
        except Exception as e:
            print('fallo', u, e); return
        if 'show_links' not in s:
            res = {'err': 'sin tabla', 'f': datetime.date.today().isoformat()}
        else:
            ini = s.find('Coordenadas:')
            seg = s[ini: ini + 60000] if ini >= 0 else s
            res = {'p': [[html.unescape(et).strip(), float(a), float(b)] for et, a, b in RE_FILA.findall(seg)], 'f': datetime.date.today().isoformat()}
        with cerrojo:
            cache['c'][u] = res; hechos[0] += 1
            if hechos[0] % 100 == 0:
                print(hechos[0], len(cand), flush=True)
                json.dump(cache, open(CACHE, 'w'), ensure_ascii=False, separators=(',', ':'))
        time.sleep(0.7)
    with ThreadPoolExecutor(3) as ex:   # 3 a la vez con pausa: ~1 petición/s en total
        list(ex.map(una, cand))
    cache['fuente'] = 'OpenCanyon.org (CC BY-NC-SA 4.0), tabla «Coordenadas» de /es/canyon/<uuid>; leído ' + datetime.date.today().isoformat()
    json.dump(cache, open(CACHE, 'w'), ensure_ascii=False, separators=(',', ':'))

if __name__ == '__main__' and '--descargar' in sys.argv:
    descargar(json.load(open(os.path.join(RAIZ, 'datos.json'))))


# ----------------------------------------------------------------------------------------------------------------
# APLICAR (idempotente; sin red). Lo lanza el workflow «Trozos de datos» antes de inicio_barrancos.py.
# ----------------------------------------------------------------------------------------------------------------
import math
ALT = os.path.join(RAIZ, 'propuestas', 'altitudes-parkings.json')   # «lat,lon» (5 decimales) -> m; Copernicus DEM GLO-90 vía Open-Meteo
ALT_FUENTE = 'Copernicus DEM GLO-90 (vía API de elevación de Open-Meteo)'
UMBRAL = 100      # m de desnivel entre los dos parkings (Rafael 10:12: «pon 100 metros»)
CERCA = 150       # m: un parking de otra fuente a menos de esto del oficial es el mismo (no se duplica)
# Un parking «con etiqueta» dice cuál es (arriba/abajo, entrada/salida…). «asignado por cercanía» NO es etiqueta de la fuente.
RE_ETQ = re.compile(r'entrada|salida|arriba|abajo|amont|aval|superior|inferior|\bsup\b|\binf\b|inicio|final|\bfin\b|'
                    r'\[sin asignar\]|deducido|por altitud|punto oficial', re.I)
RE_NOETQ = re.compile(r'asignado por cercan[ií]a a la (entrada|salida)|lejos de la entrada', re.I)


def dist(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * 6371000 * math.asin(math.sqrt(h))


def kz(la, lo): return '%.5f,%.5f' % (float(la), float(lo))


def num(v):
    try: return float(v) if v not in (None, '') else None
    except Exception: return None


def etiquetado(fu):
    s = RE_NOETQ.sub('', str(fu or '').split(' · http')[0])
    return bool(RE_ETQ.search(s))


# Puntos de OpenCanyon comprobados como erróneos: no se aplican aunque una nueva descarga (--todo) los reponga en la caché.
EXCLUIDOS = {
    '42.72894,0.27942',   # Forronías (B-IB-0407): longitud con el signo cambiado, a 45 km (2027-01-02)
}


def oficiales(pts):
    """Lista OpenCanyon [[etiqueta, lat, lon], …] -> {papel: (lat, lon)}; 'p?' = lista de parkings sin decir cuál."""
    o, sin = {}, []
    for et, la, lo in pts:
        if kz(la, lo) in EXCLUIDOS: continue
        pp = papel(et)
        if pp == 'p?': sin.append((la, lo))
        elif pp and pp not in o: o[pp] = (la, lo)
    return o, sin


def pares_sin_etiqueta(datos, cache):
    """(lat, lon) de los parkings cuya altitud hace falta."""
    I = {k: i for i, k in enumerate(datos['cols'])}
    q = []
    for r in datos['rows']:
        if r[I['t']] != 'b': continue
        ps = (num(r[I['ps_lat']]), num(r[I['ps_lon']])); pi = (num(r[I['pi_lat']]), num(r[I['pi_lon']]))
        if None not in ps and None not in pi and not etiquetado(r[I['ps_fu']]) and not etiquetado(r[I['pi_fu']]): q += [ps, pi]
        for u in uuids_de(r, I):
            v = cache['c'].get(u) or {}
            if v.get('p'):
                o, sin = oficiales(v['p'])
                if len(sin) == 2 and not any(k in o for k in ('pa', 'pb', 'pu')): q += sin
                break
    return q


def altitudes(puntos):
    alt = json.load(open(ALT)) if os.path.exists(ALT) else {'fuente': ALT_FUENTE, 'z': {}}
    falta = sorted({kz(*p) for p in puntos} - set(alt['z']))
    for i in range(0, len(falta), 50):
        tr = falta[i:i + 50]
        url = ('https://api.open-meteo.com/v1/elevation?latitude=' + ','.join(t.split(',')[0] for t in tr) +
               '&longitude=' + ','.join(t.split(',')[1] for t in tr))
        z = []
        for intento in range(5):
            s = subprocess.run(['curl', '-s', '-m', '40', url], capture_output=True, timeout=60).stdout
            try: z = json.loads(s).get('elevation') or []
            except Exception: z = []
            if z: break
            print('altitud: reintento', intento + 1, s[:120]); time.sleep(20 * (intento + 1))
        for t, e in zip(tr, z): alt['z'][t] = e
        time.sleep(2)
        if i % 500 == 0: json.dump(alt, open(ALT, 'w'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    alt['fuente'] = ALT_FUENTE + '; leído ' + datetime.date.today().isoformat()
    json.dump(alt, open(ALT, 'w'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    return alt


def con_nota(fu, nota):
    fu = str(fu or '')
    if ' · http' in fu:
        a, b = fu.split(' · http', 1); return a.rstrip() + ' ' + nota + ' · http' + b
    return (fu + ' ' + nota).strip()


def aplicar(comprobar=False):
    ruta = os.path.join(RAIZ, 'datos.json')
    datos = json.load(open(ruta))
    if not os.path.exists(CACHE): print('sin', CACHE); return
    cache = json.load(open(CACHE))
    alt = json.load(open(ALT)) if os.path.exists(ALT) else {'z': {}}
    Z = alt['z']
    cols = datos['cols']
    for k in ('ofc', 'ps_z', 'pi_z'):
        if k not in cols:
            cols.append(k)
            for r in datos['rows']: r.append(None)
    I = {k: i for i, k in enumerate(cols)}
    est = {k: 0 for k in ('con_ofc', 'i', 'f', 'pa', 'pb', 'pu', 'p1', 'ps_rellenado', 'pi_rellenado', 'alt_arriba_abajo',
                          'alt_opcion', 'oc_alt_arriba_abajo', 'oc_alt_opcion', 'orientado_oficial', 'sin_altitud')}
    cambios = 0
    for r in datos['rows']:
        if r[I['t']] != 'b': continue
        antes = list(r)
        url_oc = ''
        o, sin = {}, []
        for u in uuids_de(r, I):
            v = cache['c'].get(u) or {}
            if v.get('p'):
                o, sin = oficiales(v['p']); url_oc = 'https://www.opencanyon.org/es/canyon/' + u; break
        partes = []
        if url_oc:
            for k in ('i', 'f', 'pa', 'pb', 'pu'):
                if k in o: partes.append('%s=%.5f,%.5f' % (k, o[k][0], o[k][1])); est[k] += 1
            if not any(k in o for k in ('pa', 'pb', 'pu')):
                if len(sin) == 1:
                    partes.append('p=%.5f,%.5f' % sin[0]); est['p1'] += 1
                elif len(sin) == 2:   # dos aparcamientos sin decir cuál: por la altura
                    za, zb = Z.get(kz(*sin[0])), Z.get(kz(*sin[1]))
                    if za is None or zb is None: est['sin_altitud'] += 1
                    elif abs(za - zb) > UMBRAL:
                        hi, lo_ = (sin[0], za), (sin[1], zb)
                        if zb > za: hi, lo_ = lo_, hi
                        partes += ['pa=%.5f,%.5f,%d' % (hi[0][0], hi[0][1], hi[1]), 'pb=%.5f,%.5f,%d' % (lo_[0][0], lo_[0][1], lo_[1]), 'alt=1']
                        o['pa'], o['pb'] = hi[0], lo_[0]; est['oc_alt_arriba_abajo'] += 1
                    else:
                        partes += ['o1=%.5f,%.5f,%d' % (sin[0][0], sin[0][1], za), 'o2=%.5f,%.5f,%d' % (sin[1][0], sin[1][1], zb)]
                        est['oc_alt_opcion'] += 1
            if partes: partes.append('u=' + url_oc.rsplit('/', 1)[1])
        r[I['ofc']] = ';'.join(partes) or None
        if partes: est['con_ofc'] += 1
        # --- parkings de la tabla (ps = arriba, pi = abajo): el oficial rellena el hueco; nunca se borra lo que hay
        nota = '(punto oficial de la ficha: «%s»; CC BY-NC-SA 4.0) · ' + (url_oc or '')
        def pon(c, pt, et):
            r[I[c + '_lat']], r[I[c + '_lon']] = round(pt[0], 6), round(pt[1], 6)
            r[I[c + '_fu']] = 'OpenCanyon ' + (nota % et)
        ps = (num(r[I['ps_lat']]), num(r[I['ps_lon']])); pi = (num(r[I['pi_lat']]), num(r[I['pi_lon']]))
        hay_s, hay_i = None not in ps, None not in pi
        arriba = o.get('pa') or o.get('pu'); abajo = o.get('pb')
        if arriba and not hay_s and not (hay_i and dist(pi, arriba) < CERCA):
            pon('ps', arriba, 'Aparcamiento Entrada' + (' y Salida' if 'pa' not in o else '') if 'alt=1' not in partes else 'Aparcamiento (el más alto de los dos)'); est['ps_rellenado'] += 1; hay_s = True; ps = arriba
        if abajo and not hay_i and not (hay_s and dist(ps, abajo) < CERCA):
            pon('pi', abajo, 'Aparcamiento Salida' if 'alt=1' not in partes else 'Aparcamiento (el más bajo de los dos)'); est['pi_rellenado'] += 1; hay_i = True; pi = abajo
        # --- dos parkings de la tabla sin decir cuál es cuál (de cualquier fuente)
        if hay_s and hay_i and not etiquetado(r[I['ps_fu']]) and not etiquetado(r[I['pi_fu']]):
            # ¿coincide alguno con un parking OFICIAL con etiqueta? → se orienta con el oficial
            orient = None
            if o.get('pa') and 'alt=1' not in partes:
                if dist(pi, o['pa']) < CERCA and dist(ps, o['pa']) >= CERCA: orient = 'swap'
                elif dist(ps, o['pa']) < CERCA: orient = 'ok'
            if orient is None and o.get('pb') and 'alt=1' not in partes:
                if dist(ps, o['pb']) < CERCA and dist(pi, o['pb']) >= CERCA: orient = 'swap'
                elif dist(pi, o['pb']) < CERCA: orient = 'ok'
            za, zb = Z.get(kz(*ps)), Z.get(kz(*pi))
            if orient:
                if orient == 'swap':
                    for c in ('lat', 'lon', 'fu', 'z'):
                        r[I['ps_' + c]], r[I['pi_' + c]] = r[I['pi_' + c]], r[I['ps_' + c]]
                r[I['ps_fu']] = con_nota(r[I['ps_fu']], '[arriba según el punto oficial de OpenCanyon]')
                r[I['pi_fu']] = con_nota(r[I['pi_fu']], '[abajo según el punto oficial de OpenCanyon]')
                est['orientado_oficial'] += 1
            elif za is None or zb is None:
                est['sin_altitud'] += 1
            elif abs(za - zb) > UMBRAL:
                if zb > za:
                    for c in ('lat', 'lon', 'fu'):
                        r[I['ps_' + c]], r[I['pi_' + c]] = r[I['pi_' + c]], r[I['ps_' + c]]
                    za, zb = zb, za
                r[I['ps_fu']] = con_nota(r[I['ps_fu']], '[por altitud: el más alto, %d m frente a %d m; %s]' % (za, zb, ALT_FUENTE))
                r[I['pi_fu']] = con_nota(r[I['pi_fu']], '[por altitud: el más bajo, %d m frente a %d m; %s]' % (zb, za, ALT_FUENTE))
                est['alt_arriba_abajo'] += 1
            else:
                r[I['ps_fu']] = '[sin asignar] ' + con_nota(r[I['ps_fu']], '[%d m; el otro, %d m: desnivel ≤ %d m, no se sabe cuál es cuál]' % (za, zb, UMBRAL))
                r[I['pi_fu']] = '[sin asignar] ' + con_nota(r[I['pi_fu']], '[%d m; el otro, %d m: desnivel ≤ %d m, no se sabe cuál es cuál]' % (zb, za, UMBRAL))
                est['alt_opcion'] += 1
        # altitud guardada de los parkings que la tengan
        for c in ('ps', 'pi'):
            la, lo = num(r[I[c + '_lat']]), num(r[I[c + '_lon']])
            r[I[c + '_z']] = Z.get(kz(la, lo)) if la is not None and lo is not None else None
        if r != antes: cambios += 1
    print('filas cambiadas:', cambios); print(json.dumps(est, ensure_ascii=False))
    if not comprobar and cambios:
        import tabla
        open(ruta, 'w', encoding='utf-8').write(tabla.texto_datos(datos))
    return est


if __name__ == '__main__' and '--descargar' in sys.argv:
    d = json.load(open(os.path.join(RAIZ, 'datos.json')))
    C = {k: i for i, k in enumerate(d['cols'])}
    altitudes(pares_sin_etiqueta(d, json.load(open(CACHE))) + [(num(r[C[c + '_lat']]), num(r[C[c + '_lon']])) for r in d['rows']
              for c in ('ps', 'pi') if r[C['t']] == 'b' and num(r[C[c + '_lat']]) is not None])
elif __name__ == '__main__':
    aplicar('--comprobar' in sys.argv)
