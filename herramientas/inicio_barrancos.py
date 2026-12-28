#!/usr/bin/env python3
"""Icono de cada barranco en el INICIO que da la fuente + UBICACIÓN APROXIMADA en amarillo (CanterMaps v3.95, 2026-12-13 02:0x,
tarea icono barrancos al inicio — Rafael por voz 01:59 «Sí, mueve el icono al inicio» y 02:00 «aproximada en amarillo; en cuanto
tenga parking, se quita todo»).

Se ejecuta en el workflow «Trozos de datos» ANTES de partir_datos.py (y se puede lanzar a mano). Es idempotente.

1) INICIO: si un barranco (t='b') tiene en «acceso» un enlace «<fuente>|Inicio del barranco (lat, lon)|…» (el PRIMERO, el mismo que usa
   el botón «GPS al inicio del barranco» de la web), su lat/lon pasa a ser ese inicio. El punto que tenía se guarda en lat0/lon0
   (para volver atrás: lat/lon = lat0/lon0 y vaciar lat0/lon0). Si la fuente cambia el inicio, el icono le sigue.
   NO se mueve (y se apunta en propuestas/inicio-barrancos-dudosos.json) si el inicio está a más de 5 km del punto o parece de otra
   provincia (sus 7 filas más cercanas de datos.json con provincia son mayoritariamente de otra; es una ESTIMACIÓN: no hay polígonos de
   provincias en el repo). Solo «Fin del barranco» → no se mueve. Columna «fija» con algo → no se toca nunca.
   Si el inicio desaparece de la fuente, vuelve al punto de lat0/lon0.
2) APROXIMADO (apx = 1): barranco cuyo icono NO está en un inicio de una fuente Y que NO tiene parking (ps_lat ni pi_lat: de la
   fuente, verificado o propuesta aprobada, también los «posible parking» [deducido] aprobados). En cuanto tenga parking o inicio,
   apx se vacía sola en la siguiente pasada (regla automática de Rafael). La web pinta apx en amarillo y, si el usuario marca un
   parking en su navegador, lo quita al momento (app.js: apxDe).

Uso: python3 herramientas/inicio_barrancos.py [--comprobar]
"""
import json, math, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

MAX_KM = 5.0
DUDOSOS = os.path.join(TB.RAIZ, 'propuestas', 'inicio-barrancos-dudosos.json')
INI_RE = re.compile(r'^Inicio del barranco\s*\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)', re.I)
NUEVAS = ['lat0', 'lon0', 'apx']


def km(a, b, c, d):
    p = math.pi / 180
    x = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))


def num(v):
    try:
        return None if v in (None, '') else float(v)
    except (TypeError, ValueError):
        return None


def _np(x):
    import unicodedata
    return {unicodedata.normalize('NFKD', y).encode('ascii', 'ignore').decode().strip().lower() for y in str(x or '').split('/') if y.strip()}


def misma(a, b):   # «València/Valencia» = «Valencia», «Castelló/Castellón» = «Castellón»
    return bool(_np(a) & _np(b))


def inicio(acceso):
    for x in str(acceso or '').split(' ‖ '):
        p = x.split('|')
        if len(p) >= 3:
            m = INI_RE.match(p[1].strip())
            if m: return float(m.group(1)), float(m.group(2)), p[0]
    return None


def main():
    comprobar = '--comprobar' in sys.argv
    crudo = open(TB.DATOS, encoding='utf-8').read()
    d = json.loads(crudo); cols = d['cols']
    for k in NUEVAS:
        if k not in cols:
            cols.append(k)
            for r in d['rows']: r.append(None)
    I = {k: i for i, k in enumerate(cols)}
    rows = d['rows']
    # rejilla de provincias (vecinos) para la comprobación aproximada de «fuera de su provincia»
    rej = {}
    for i, r in enumerate(rows):
        la, lo, pv = num(r[I['lat0']]), num(r[I['lon0']]), r[I['prov']]   # SIEMPRE el punto original: así cada pasada da lo mismo
        if la is None: la, lo = num(r[I['lat']]), num(r[I['lon']])
        if la is None or lo is None or not pv: continue
        rej.setdefault((int(la * 10), int(lo * 10)), []).append((la, lo, pv, i))

    def prov_cerca(la, lo, yo):
        c = []
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                c += [x for x in rej.get((int(la * 10) + dx, int(lo * 10) + dy), []) if x[3] != yo]
        c.sort(key=lambda x: (x[0] - la) ** 2 + ((x[1] - lo) * math.cos(la * math.pi / 180)) ** 2)
        c = c[:7]
        if len(c) < 3: return None
        cnt = {}
        for x in c: cnt[x[2]] = cnt.get(x[2], 0) + 1
        return max(cnt.items(), key=lambda kv: kv[1])

    st = {'barrancos': 0, 'con_inicio': 0, 'movidos_ahora': 0, 'en_inicio': 0, 'devueltos': 0, 'dudosos': 0, 'apx': 0, 'fijas': 0}
    dud = []
    for i, r in enumerate(rows):
        if r[I['t']] != 'b': continue
        st['barrancos'] += 1
        g = lambda k: r[I[k]]
        la, lo = num(g('lat')), num(g('lon'))
        la0, lo0 = num(g('lat0')), num(g('lon0'))
        ini = inicio(g('acceso'))
        en_ini = False
        if ini: st['con_inicio'] += 1
        if g('fija'):
            st['fijas'] += 1
            en_ini = bool(ini and la is not None and abs(la - ini[0]) < 1e-5 and abs(lo - ini[1]) < 1e-5)
        elif ini:
            ref = (la0, lo0) if la0 is not None else (la, lo)   # distancia siempre desde el punto ORIGINAL
            motivo = None
            if ref[0] is None: motivo = 'sin punto original'
            else:
                dk = km(ref[0], ref[1], ini[0], ini[1])
                if dk > MAX_KM: motivo = f'el inicio está a {dk:.1f} km del punto (más de {MAX_KM:g} km)'
                else:
                    pc, p0 = prov_cerca(ini[0], ini[1], i), prov_cerca(ref[0], ref[1], i)
                    # solo si el inicio cae entre filas de OTRA provincia (5 de 7) y el punto original no (en las rayas entre provincias
                    # los vecinos ya son de la otra en los dos sitios: entonces no se puede saber y se mueve)
                    if g('prov') and pc and pc[1] >= 5 and not misma(pc[0], g('prov')) and not (p0 and misma(p0[0], pc[0])):
                        motivo = f'el inicio parece de otra provincia ({pc[0]}, {pc[1]} de sus 7 vecinos; la fila dice {g("prov")})'
            if motivo:
                if la0 is not None:   # estaba movido y ahora no vale: vuelve a su punto
                    r[I['lat']], r[I['lon']], r[I['lat0']], r[I['lon0']] = la0, lo0, None, None; st['devueltos'] += 1
                st['dudosos'] += 1
                dud.append({'id': g('id'), 'nombre': g('nombre'), 'prov': g('prov'), 'punto': [ref[0], ref[1]],
                            'inicio_fuente': [ini[0], ini[1]], 'fuente': ini[2], 'motivo': motivo})
            else:
                if la0 is None:
                    r[I['lat0']], r[I['lon0']] = la, lo; st['movidos_ahora'] += 1
                r[I['lat']], r[I['lon']] = ini[0], ini[1]
                en_ini = True; st['en_inicio'] += 1
        elif la0 is not None:   # la fuente ya no da inicio: vuelve al punto original
            r[I['lat']], r[I['lon']], r[I['lat0']], r[I['lon0']] = la0, lo0, None, None; st['devueltos'] += 1
        tiene_pk = num(g('ps_lat')) is not None or num(g('pi_lat')) is not None
        apx = 1 if (not en_ini and not tiene_pk) else None
        r[I['apx']] = apx
        if apx: st['apx'] += 1
    nuevo = TB.texto_datos(d)
    dtxt = json.dumps({'que': 'Barrancos cuyo «Inicio del barranco» de la fuente NO se ha usado para el icono (más de 5 km del punto o de '
                       'otra provincia, estimado con las 7 filas más cercanas). Lo genera herramientas/inicio_barrancos.py en cada pasada. '
                       'Para aceptar uno: corrige el punto o el enlace de la fuente en datos.json, o pon el punto a mano y algo en «fija».',
                       'n': len(dud), 'barrancos': dud}, ensure_ascii=False, indent=1) + '\n'
    print(json.dumps(st, ensure_ascii=False))
    viejo_d = open(DUDOSOS, encoding='utf-8').read() if os.path.exists(DUDOSOS) else ''
    if comprobar:
        if nuevo != crudo or dtxt != viejo_d: sys.exit('datos.json o los dudosos NO están al día con inicio_barrancos.py')
        print('al día'); return
    if nuevo != crudo: open(TB.DATOS, 'w', encoding='utf-8').write(nuevo)
    if dtxt != viejo_d: open(DUDOSOS, 'w', encoding='utf-8').write(dtxt)


if __name__ == '__main__':
    main()
