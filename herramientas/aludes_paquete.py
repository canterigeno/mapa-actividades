#!/usr/bin/env python3
"""Paquete de aludes del día (v3.71, 2026-12-11, tarea ALUDES CADUCADOS: cada entrada lleva su vigencia «desde»/«hasta»
sacada del validTime de su boletín —también el agregado EAWS— y la web solo da por actual lo VIGENTE. Antes: CanterMaps v3.68, 2026-12-11, chat aludes capa + fuentes + filtros nieve; decisión de Rafael 14:43–14:47).

SIN IA. Lo corre el workflow «Aludes — paquete del día» (.github/workflows/aludes.yml). Descarga TODAS las fuentes de peligro
de aludes, las convierte y publica UN solo archivo, aludes-hoy.json, que la web lee y el service worker guarda (sin conexión se ve
el último). Los móviles NO descargan los boletines por su cuenta. Además escribe estado.json (latido para Home Assistant).

Fuentes (tabla editable en aludes-fuentes.json):
  · CAAML v6 en JSON que cada servicio oficial entrega a EAWS y que se publica en static.avalanche.report/eaws_bulletins/<día>/
    (Lauegi ES-CT-L, ICGC ES-CT, Centro de Aludes de Aragón ES-AR, AEMET ES —Navarra y Aragón—, Andorra AD, Météo-France FR):
    nivel por cota y franja del día, problemas, orientaciones, cotas, hora de publicación.
  · ratings.json de EAWS (máximo por microrregión, toda Europa): la fuente «eaws» (agregado).
  · PDF de AEMET (Pirineo catalán, Picos, Cordel y Peña Labra, Guadarrama; y el de Navarra/Aragón como reserva): fecha de
    elaboración, si la campaña está cerrada y, si el texto lo dice claramente («NOTABLE (3)»), el nivel. Si no se entiende: fecha + enlace.
«Todo o nada» por fuente: si una fuente falla (red, 5xx, JSON roto), se conserva su ÚLTIMO dato del paquete anterior con su fecha
y se marca el error; el resto sigue. Un 404 NO es error: es que ese día no hay boletín (fuera de temporada → sin avisos ni fallos).

Uso: python3 herramientas/aludes_paquete.py [--dir .] [--sin-red-pdf]
Sale con 0 siempre que haya podido escribir el paquete (aunque fallen fuentes). Imprime «CAMBIO=1» si el contenido cambió.
"""
import datetime as dt, json, os, re, subprocess, sys, tempfile, time, urllib.error, urllib.request
from zoneinfo import ZoneInfo

MAD = ZoneInfo('Europe/Madrid')
EAWS = 'https://static.avalanche.report/eaws_bulletins/{d}/{d}-{p}.json'
RATS = 'https://static.avalanche.report/eaws_bulletins/{d}/{d}.ratings.json'
AEMET_PDF = 'https://www.aemet.es/documentos/es/eltiempo/prediccion/montana/boletin_peligro_aludes/'
UA = {'User-Agent': 'CanterMaps-aludes/1.0 (+https://canterigeno.github.io/mapa-actividades/; paquete sin IA, cada 1-2 h)'}
NIV = {'low': 1, 'moderate': 2, 'considerable': 3, 'high': 4, 'very_high': 5, 'no_snow': 0}
ASP = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']


class Fallo(Exception):
    pass


INICIO = time.monotonic()
PRESUPUESTO = int(os.environ.get('ALUDES_PRESUPUESTO_S', '540'))  # v4.30: tope global (9 min); el job tiene 20 min
MAX_DESCARGA = 60  # s de reloj por descarga (el timeout de socket no corta un servidor que manda a goteo)


def baja(url, binario=False, intentos=3):
    """Devuelve el contenido, None si 404/403 de «no existe», o lanza Fallo si la red o el servidor fallan.
    v4.30 (2026-12-20): tope de reloj por descarga y tope global; si se agota, Fallo → se conserva el dato anterior
    y el paquete se escribe igual (antes el paso se colgaba >12 min, GitHub lo cancelaba y no se subía nada)."""
    ult = None
    for i in range(intentos):
        if time.monotonic() - INICIO > PRESUPUESTO:
            raise Fallo('sin tiempo (tope global del paquete)')
        try:
            t0 = time.monotonic()
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25) as r:
                trozos = []
                while True:
                    c = r.read(65536)
                    if not c:
                        break
                    trozos.append(c)
                    if time.monotonic() - t0 > MAX_DESCARGA:
                        raise TimeoutError(f'descarga lenta (>{MAX_DESCARGA} s)')
                b = b''.join(trozos)
                return b if binario else b.decode('utf-8')
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                return None
            ult = f'HTTP {e.code}'
        except Exception as e:  # red, tiempo, TLS
            ult = f'{type(e).__name__}: {e}'[:160]
        time.sleep(3 + 4 * i)
    raise Fallo(ult or 'fallo desconocido')


def nivel(v):
    return NIV.get(str(v or '').strip())


def cota(el):
    if not el:
        return None, None
    return el.get('lowerBound'), el.get('upperBound')


def entrada_caaml(b, dia, bol_url):
    """Resumen corto de un boletín CAAML para un día: nivel máximo, por cota y franja, problemas, horas. Sin textos."""
    e = {'d': dia, 'n': None}
    alto = bajo = am = pm = None
    lim = None
    for r in b.get('dangerRatings') or []:
        n = nivel(r.get('mainValue'))
        if n is None:
            continue
        e['n'] = n if e['n'] is None else max(e['n'], n)
        lo, up = cota(r.get('elevation'))
        if lo:
            alto = n if alto is None else max(alto, n); lim = lim or lo
        if up:
            bajo = n if bajo is None else max(bajo, n); lim = lim or up
        p = r.get('validTimePeriod')
        if p == 'earlier':
            am = n if am is None else max(am, n)
        elif p == 'later':
            pm = n if pm is None else max(pm, n)
        asp = r.get('aspects') or []
        if asp and len(set(asp)) < 8:
            e.setdefault('asr', sorted(set(e.get('asr', [])) | set(asp), key=ASP.index))
    if alto is not None or bajo is not None:
        e['alto'], e['bajo'], e['cota'] = alto, bajo, str(lim).replace('treeline', 'límite del bosque') if lim else None
    if am is not None and pm is not None and am != pm:
        e['am'], e['pm'] = am, pm
    pr = []
    for p in b.get('avalancheProblems') or []:
        t = p.get('problemType')
        if not t:
            continue
        lo, up = cota(p.get('elevation'))
        pr.append([t, [a for a in ASP if a in (p.get('aspects') or [])], lo, up, nivel(p.get('dangerRatingValue'))])
    mf = ((b.get('customData') or {}).get('MeteoFrance') or {}).get('avalancheProneLocation') or {}
    if not pr and mf.get('aspects'):
        e['asr'] = [a for a in ASP if a in mf['aspects']]
    if pr:
        e['pr'] = pr
    e['pub'] = b.get('publicationTime')
    vt = b.get('validTime') or {}
    e['hasta'] = vt.get('endTime')
    if vt.get('startTime'):  # v3.71: inicio de la vigencia (la web solo da por VIGENTE lo que está entre desde y hasta)
        e['desde'] = vt['startTime']
    if bol_url:
        e['url'] = bol_url.replace('{d}', dia)
    return e


def plantilla(cfg, rid):
    """v4.12 (2026-12-13, enlaces de aludes): plantilla del enlace al boletín de ESA microzona. «porZona» (lista [re, url]) manda sobre «bol»."""
    for rx, u in cfg.get('porZona') or []:
        if re.search(rx, rid or ''):
            return u
    return cfg.get('bol')


def url_bol(tpl, dia, rid, pub):
    """Rellena {d} (día del boletín), {id} (microzona EAWS) y {p} (día de publicación en Madrid). Sin {p} conocido → None (la web usa «web»)."""
    if not tpl:
        return None
    p = None
    if pub:
        try:
            p = dt.datetime.fromisoformat(pub.replace('Z', '+00:00')).astimezone(MAD).date().isoformat()
        except ValueError:
            p = pub[:10]
    if '{p}' in tpl and not p:
        return None
    return tpl.replace('{d}', dia).replace('{id}', rid or '').replace('{p}', p or '')


def mezcla(a, b):
    """Dos entradas del mismo día (dos boletines que tocan la misma microzona): vale la peor y se juntan problemas."""
    if a is None:
        return b
    r = dict(a)
    for k in ('n', 'alto', 'bajo'):
        if b.get(k) is not None:
            r[k] = b[k] if r.get(k) is None else max(r[k], b[k])
    if b.get('pr'):
        r['pr'] = (r.get('pr') or []) + [p for p in b['pr'] if p not in (r.get('pr') or [])]
    if b.get('asr'):
        r['asr'] = sorted(set(r.get('asr') or []) | set(b['asr']), key=ASP.index)
    r['pub'] = max(filter(None, [a.get('pub'), b.get('pub')]), default=None)
    # v3.71: vigencia de la mezcla = la parte común (lo que vale a la vez en los dos boletines); sin fin conocido en alguno, sin fin
    r['hasta'] = min(a['hasta'], b['hasta'], key=_ts) if a.get('hasta') and b.get('hasta') else None
    ds = [x for x in (a.get('desde'), b.get('desde')) if x]
    if ds:
        r['desde'] = max(ds, key=_ts)
    else:
        r.pop('desde', None)
    return r


def _ts(s):
    try:
        return dt.datetime.fromisoformat(str(s).replace('Z', '+00:00')).timestamp()
    except ValueError:
        return 0.0


LISTA = 'https://static.avalanche.report/eaws_bulletins/{d}/'
RAW = 'https://static.avalanche.report/eaws_bulletins/{d}/{d}-{p}.raw.json'


def vigencias_eaws(d):
    """v3.71: {región: (desde, hasta)} de TODOS los boletines CAAML que EAWS tiene para el día d (validTime de cada boletín).
    El agregado ratings.json no trae horas: sin esto su nivel no tendría vigencia acreditada y la web no lo daría por actual."""
    html = baja(LISTA.format(d=d))
    if html is None:
        return {}
    provs = sorted(set(re.findall(re.escape(d) + r'-([A-Z][A-Za-z0-9-]*)(?:\.raw)?\.json["\']', html)))  # FR y AD no tienen .raw.json
    out = {}
    for p in provs:
        j = None
        for url in (RAW.format(d=d, p=p), EAWS.format(d=d, p=p)):  # .raw.json (más ligero); si viene vacío o roto (FR, AD), el CAAML completo
            try:
                t = baja(url)
                j = json.loads(t) if t and t.strip() else None
            except (Fallo, ValueError):
                j = None
            if j:
                break
        if not j:
            continue
        bs = (j.get('bulletins') or []) if isinstance(j, dict) else j if isinstance(j, list) else []
        for b in bs:
            if not isinstance(b, dict):
                continue
            vt = b.get('validTime') or {}
            if not vt.get('endTime'):
                continue
            for r in b.get('regions') or []:
                rid = r.get('regionID')
                if not rid:
                    continue
                a = out.get(rid)
                # varios boletines de la misma región ese día (p. ej. el de las 17 h y la actualización de las 8 h): el tramo más amplio
                ini = min(filter(None, [vt.get('startTime'), a and a[0]]), key=_ts) if (vt.get('startTime') or (a and a[0])) else None
                fin = max([x for x in (vt['endTime'], a and a[1]) if x], key=_ts)
                out[rid] = (ini, fin)
        time.sleep(0.3)
    return out


def vigencia_de(rid, vg):
    """La vigencia de la región o, si el boletín la cita por una región madre (ES-AR → ES-AR-01), la de la madre."""
    if rid in vg:
        return vg[rid]
    best = None
    for k in vg:
        if rid.startswith(k + '-') and (best is None or len(k) > len(best)):
            best = k
    return vg[best] if best else None


def fuente_eaws(cfg, dias, hereda):
    """{región: [entradas por día]} de un proveedor EAWS. Hoy sin boletín → mira 1 y 2 días atrás (boletines que duran varios días)."""
    out, ult_pub = {}, None
    hoy, man = dias[0], dias[1]
    vistos = {}
    for d in [hoy, man]:
        txt = baja(EAWS.format(d=d, p=cfg['eaws']))
        if txt is None:
            continue
        j = json.loads(txt)
        vistos[d] = j.get('bulletins') or []
    if hoy not in vistos:  # p. ej. Andorra o ICGC emiten cada 1–2 días: el último sigue valiendo si su validTime cubre hoy
        for k in (1, 2):
            d = (dt.date.fromisoformat(hoy) - dt.timedelta(days=k)).isoformat()
            txt = baja(EAWS.format(d=d, p=cfg['eaws']))
            if txt is None:
                continue
            bs = json.loads(txt).get('bulletins') or []
            fin = lambda b: ((b.get('validTime') or {}).get('endTime') or '')[:10]
            cub = [b for b in bs if fin(b) >= hoy]
            if cub:
                vistos[hoy] = cub
            else:
                vistos[d] = bs  # viejo: se guarda con SU fecha (la web dice «boletín del …»)
            break
    for d, bs in vistos.items():
        for b in bs:
            e = entrada_caaml(b, d, None)
            ult_pub = max(filter(None, [ult_pub, e.get('pub')]), default=None)
            for r in b.get('regions') or []:
                rid = r.get('regionID')
                for fino in hereda.get(rid, [rid]):
                    lst = out.setdefault(fino, {})
                    ef = dict(e, via=rid) if fino != rid else dict(e)
                    u = url_bol(plantilla(cfg, fino), d, fino, e.get('pub'))  # v4.12: enlace al boletín de ESA microzona
                    if u:
                        ef['url'] = u
                    lst[d] = mezcla(lst.get(d), ef)
    return {k: [v[d] for d in sorted(v)] for k, v in out.items()}, ult_pub


MESES = {m: i + 1 for i, m in enumerate(['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'])}
PAL = {'DÉBIL': 1, 'DEBIL': 1, 'LIMITADO': 2, 'NOTABLE': 3, 'FUERTE': 4, 'MUY FUERTE': 5}


def lee_pdf(nombre):
    b = baja(AEMET_PDF + nombre, binario=True)
    if b is None:
        return None
    with tempfile.NamedTemporaryFile(suffix='.pdf') as f:
        f.write(b); f.flush()
        try:
            t = subprocess.run(['pdftotext', '-layout', f.name, '-'], capture_output=True, text=True, timeout=60).stdout
        except Exception as e:
            raise Fallo(f'pdftotext: {e}')
    r = {'campana': True, 'n': None}
    m = re.search(r'[Ee]laborad[oa] el d[ií]a\s+(\d{1,2})\s+de\s+([a-záéíóú]+)\s+de\s+(\d{4})', t)
    if not m:  # campaña 2026-27: la cabecera solo dice «martes, 29 de diciembre de 2026» bajo el título y la zona
        m = re.search(r'peligro de aludes[\s\S]{0,300}?\b(?:lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado|domingo),\s+'
                      r'(\d{1,2})\s+de\s+([a-záéíóú]+)\s+de\s+(\d{4})', t, re.I)
    if m and m.group(2).lower() in MESES:
        r['fecha'] = dt.date(int(m.group(3)), MESES[m.group(2).lower()], int(m.group(1))).isoformat()
    # v3.71: vigencia que DICE el PDF («válido para el día 12 de diciembre de 2026», «válido hasta el día …»). Si no se encuentra,
    # el PDF no tiene vigencia acreditada y la web no lo da por actual (solo fecha + enlace).
    m = re.search(r'v[aá]lid[oa]\s+(?:para\s+el|hasta\s+el|el)\s+(?:d[ií]a\s+)?(\d{1,2})\s+de\s+([a-záéíóú]+)\s+(?:de\s+)?(\d{4})', t, re.I)
    if m and m.group(2).lower() in MESES:
        fd = dt.date(int(m.group(3)), MESES[m.group(2).lower()], int(m.group(1)))
        r['hasta'] = dt.datetime.combine(fd + dt.timedelta(days=1), dt.time(0, 0), MAD).isoformat()
    p = re.search(r'Pron[óo]stico para el \w+,\s+d[íi]a\s+(\d{1,2})\b', t, re.I)
    if 'hasta' not in r and r.get('fecha') and p:  # «Pronóstico para el miércoles, día 30»: vale hasta que acaba ese día
        f = dt.date.fromisoformat(r['fecha'])
        for k in range(1, 4):
            if (f + dt.timedelta(days=k)).day == int(p.group(1)):
                r['hasta'] = dt.datetime.combine(f + dt.timedelta(days=k + 1), dt.time(0, 0), MAD).isoformat()
                break
    if re.search(r'finalizad[ao] la campa[ñn]a', t, re.I):
        r['campana'] = False
        return r
    # Nivel: SOLO si el texto lo dice con palabra Y número coherentes («NOTABLE (3)»). Si salen los 5 es la leyenda: no vale.
    hall = set()
    for w, n in re.findall(r'\b(MUY FUERTE|D[ÉE]BIL|LIMITADO|NOTABLE|FUERTE)\b\s*\(\s*([1-5])\s*\)', t.upper()):
        if PAL.get(w) == int(n):
            hall.add(int(n))
    if hall and len(hall) < 5:
        r['n'] = max(hall); r['n_auto'] = True
    return r


def principal():
    raiz = sys.argv[sys.argv.index('--dir') + 1] if '--dir' in sys.argv else '.'
    P = lambda f: os.path.join(raiz, f)
    cfg = json.load(open(P('aludes-fuentes.json'), encoding='utf-8'))
    F, hereda = cfg['fuentes'], {k: v for k, v in cfg.get('hereda', {}).items() if not k.startswith('_')}
    ids = [z[0] for z in json.load(open(P('aludes-zonas.json'), encoding='utf-8'))['z']]
    try:
        ant = json.load(open(P('aludes-hoy.json'), encoding='utf-8'))
    except Exception:
        ant = {}
    ahora = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    hoy = ahora.astimezone(MAD).date()
    dias = [hoy.isoformat(), (hoy + dt.timedelta(days=1)).isoformat()]
    paq = {'v': 1, 'generado': ahora.isoformat().replace('+00:00', 'Z'), 'dias': dias, 'f': {}, 'b': {}}
    log = []

    def guarda_fallo(k, err):
        a = (ant.get('f') or {}).get(k) or {}
        paq['f'][k] = dict(a, ok=False, error=err, comprobado=paq['generado'])
        if k in (ant.get('b') or {}):
            paq['b'][k] = ant['b'][k]  # se conserva el último dato con SUS fechas
        log.append(f'{k}: FALLO ({err}) — se conserva el dato anterior ({a.get("ultimo_ok") or "ninguno"})')

    # 1) proveedores CAAML vía EAWS
    for k, c in F.items():
        if not c.get('eaws'):
            continue
        try:
            datos, pub = fuente_eaws(c, dias, hereda)
            hay_hoy = any(any(e['d'] == dias[0] for e in v) for v in datos.values())
            paq['b'][k] = datos
            paq['f'][k] = {'ok': True, 'comprobado': paq['generado'], 'ultimo_ok': paq['generado'], 'pub': pub, 'hoy': hay_hoy, 'zonas': len(datos)}
            log.append(f'{k}: {len(datos)} microzonas, hoy={"sí" if hay_hoy else "no"}, publicado {pub}')
        except (Fallo, ValueError, KeyError) as e:
            guarda_fallo(k, str(e))
        time.sleep(1)

    # 2) PDF de AEMET (solo PDF o reserva del CAAML)
    for k, c in F.items():
        if not c.get('pdf') or '--sin-red-pdf' in sys.argv:
            continue
        try:
            r = lee_pdf(c['pdf'])
            time.sleep(6)  # robots.txt de AEMET: 2 peticiones cada 10 s en horas punta
        except Fallo as e:
            if k == 'aemet' and (paq['f'].get('aemet') or {}).get('ok'):
                log.append(f'aemet PDF: fallo ({e}); queda el CAAML'); continue
            guarda_fallo(k, str(e)); continue
        info = {'ok': True, 'comprobado': paq['generado'], 'ultimo_ok': paq['generado'], 'pdf': r}
        if r is None:
            log.append(f'{k}: PDF no encontrado'); info['pdf'] = {'campana': False}
        fecha = (r or {}).get('fecha')
        vigente = bool(r and r.get('campana') and fecha and (hoy - dt.date.fromisoformat(fecha)).days < int(c.get('pdf_dias', 2)))
        info['hoy'] = vigente
        info['pub'] = fecha
        if k == 'aemet':  # reserva: el CAAML de AEMET manda; el PDF solo si el CAAML no tiene nada de hoy
            f0 = paq['f'].get('aemet') or {}
            f0['pdf'] = info['pdf']
            if f0.get('hoy') or not vigente:
                paq['f']['aemet'] = f0; log.append(f'aemet PDF: {r}'); continue
            f0.update(hoy=True, pub=fecha, ok=True); paq['f']['aemet'] = f0
        else:
            paq['f'][k] = info
        regs = [i for i in ids if re.search(c['pdf_re'], i)]
        if vigente:
            e = {'d': fecha, 'n': r.get('n'), 'pdf': 1, 'url': c['bol'], 'pub': fecha}
            if r.get('hasta'):
                e['hasta'] = r['hasta']
            if r.get('n_auto'):
                e['auto'] = 1
            if k == 'aemet':  # no se borra lo que trajo el CAAML (histórico con nivel)
                b = dict(paq['b'].get(k) or {})
                for i in regs:
                    b[i] = list(b.get(i) or []) + [e]
                paq['b'][k] = b
            else:
                paq['b'][k] = {i: [e] for i in regs}
        elif k != 'aemet':
            paq['b'][k] = {}
        log.append(f'{k}: PDF {r} → {"vigente" if vigente else "sin boletín vigente"} ({len(regs)} microzonas)')

    # 3) agregado EAWS (máximo por microrregión) para todo el mapa
    try:
        e0 = {}
        for d in dias:
            t = baja(RATS.format(d=d))
            if t is None:
                continue
            m = json.loads(t).get('maxDangerRatings') or {}
            try:
                vg = vigencias_eaws(d)  # v3.71
            except Exception as ex:  # noqa: BLE001 — sin vigencias el agregado no se da por vigente, pero el paquete sigue
                vg = {}; log.append(f'eaws {d}: sin vigencias ({ex}) — su nivel no se dará por vigente')
            for i in ids:
                if i in m:
                    e = {'d': d, 'n': m[i]}
                    v = vigencia_de(i, vg)
                    if v:
                        e['hasta'] = v[1]
                        if v[0]:
                            e['desde'] = v[0]
                    hi, lo = m.get(i + ':high'), m.get(i + ':low')
                    if hi is not None and lo is not None and hi != lo:
                        e['alto'], e['bajo'] = hi, lo
                    am, pm = m.get(i + ':am'), m.get(i + ':pm')
                    if am is not None and pm is not None and am != pm:
                        e['am'], e['pm'] = am, pm
                    e0.setdefault(i, []).append(e)
        paq['b']['eaws'] = e0
        paq['f']['eaws'] = {'ok': True, 'comprobado': paq['generado'], 'ultimo_ok': paq['generado'], 'hoy': any(v[0]['d'] == dias[0] and v[0]['n'] for v in e0.values()), 'zonas': len(e0)}
        log.append(f'eaws: {len(e0)} microzonas')
    except (Fallo, ValueError) as e:
        guarda_fallo('eaws', str(e))

    # 4) temporada: algún servicio (no el agregado) con boletín de hoy
    activos = sorted(k for k, v in paq['f'].items() if k != 'eaws' and v.get('hoy'))
    paq['temporada'] = bool(activos)
    paq['activos'] = activos
    paq['errores'] = sorted(k for k, v in paq['f'].items() if not v.get('ok'))
    pubs = [v.get('pub') for k, v in paq['f'].items() if v.get('pub') and k != 'eaws']
    paq['ultimo_boletin'] = max(pubs) if pubs else None

    # ¿cambió algo además de las horas de comprobación?
    limpio = lambda p: json.dumps({k: v for k, v in p.items() if k not in ('generado',)}, sort_keys=True, default=str).replace(p.get('generado') or '\0', '')
    cambio = not ant or limpio(dict(ant, f={k: {x: y for x, y in v.items() if x not in ('comprobado', 'ultimo_ok')} for k, v in (ant.get('f') or {}).items()})) != \
        limpio(dict(paq, f={k: {x: y for x, y in v.items() if x not in ('comprobado', 'ultimo_ok')} for k, v in paq['f'].items()}))
    with open(P('aludes-hoy.json'), 'w', encoding='utf-8') as f:
        json.dump(paq, f, ensure_ascii=False, separators=(',', ':'))
    print('\n'.join(log))
    print(f'temporada={paq["temporada"]} activos={activos} errores={paq["errores"]}')
    print(f'CAMBIO={1 if cambio else 0}')


if __name__ == '__main__':
    principal()
