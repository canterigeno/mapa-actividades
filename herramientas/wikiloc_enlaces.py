#!/usr/bin/env python3
"""v3.77 (tarea Wikiloc, petición de Rafael 2026-12-12 10:46): enlace a la RUTA de Wikiloc de cada barranco = el que ya pone la ficha del
barranco en su fuente (el «medio oficial»), no una ruta cualquiera. No se lee nada de wikiloc.com: solo se guarda el enlace tal como aparece.

Entradas:
  - datos.json: columna url (mapa de origen de Infobarrancos, que ya trae la ruta de Wikiloc) y textos desc/topo/acceso.
  - propuestas/wikiloc-rastreo/ib.jsonl: enlaces de las fichas de Infobarrancos, petición directa de Rafael del 12-12-2026.
  - propuestas/wikiloc-rastreo/oc.jsonl y dc.jsonl: lo que sacó herramientas/wikiloc_rastreo.py de las fichas de OpenCanyon y de
    Descente-Canyon (descripción y bibliografía) — robots.txt de ambas lo permite; ≥2 s entre peticiones.
Salidas:
  - propuestas/wikiloc-enlaces.json: [{id, nombre, enlace, fuente_del_enlace, pagina_fuente, contexto, fecha}] + resumen.
  - datos.json: columna wl = «fuente|página de la fuente|enlace ‖ …» (solo barrancos; la web la pinta en la ficha, apartado «Ruta en Wikiloc»).
Uso: python3 herramientas/wikiloc_enlaces.py [--comprobar]
"""
import json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

RAS = os.path.join(TB.RAIZ, 'propuestas', 'wikiloc-rastreo')
SAL = os.path.join(TB.RAIZ, 'propuestas', 'wikiloc-enlaces.json')
FECHA = '2026-12-12'
WL = re.compile(r'https?://(?:[a-z]{2,3}\.)?wikiloc\.com/[^\s"\'<>)\]|‖;]+', re.I)


def ruta(u):
    """Devuelve el enlace a la PÁGINA DE LA RUTA (o None si no lo es: descarga, usuario, búsqueda, mapa…)."""
    u = u.split('\\')[0].rstrip('.,;:!?»”\'"')   # «\n» literal de los textos en JSON de la página
    u = re.sub(r'(/[a-z0-9%-]+-\d{3,})/photo-\d+/?$', r'\1', u)   # foto de la ruta → página de la ruta
    try: x = urllib.parse.urlsplit(u)
    except ValueError: return None
    if not re.fullmatch(r'(?:[a-z]{2,3}\.)?wikiloc\.com', x.netloc, re.I): return None
    pa, q = x.path, urllib.parse.parse_qs(x.query)
    if re.search(r'download|gpx|kml|imgServer|user\.do|find\.do|/usuario|/user/', pa + x.query, re.I): return None
    if re.fullmatch(r'/wikiloc/view\.do', pa, re.I) and q.get('id', [''])[0].isdigit():
        return u
    if re.fullmatch(r'/wikiloc/spatialArtifacts\.do', pa, re.I) and q.get('id', [''])[0].isdigit():   # mapa incrustado de UNA ruta → su página
        return 'https://www.wikiloc.com/wikiloc/view.do?id=' + q['id'][0]
    if re.fullmatch(r'/[a-z0-9-]+/[a-z0-9%-]+-\d{3,}/?', pa, re.I):   # /rutas-descenso-de-barrancos/nombre-123456 (y equivalentes en otros idiomas)
        return urllib.parse.urlunsplit((x.scheme, x.netloc, pa, '', ''))   # sin «?utm_…» ni anclas: misma página
    return None


def main(comprobar=False):
    d = json.load(open(TB.DATOS, encoding='utf-8')); C = d['cols']; I = {k: i for i, k in enumerate(C)}
    if 'wl' not in I:
        C.append('wl'); I['wl'] = len(C) - 1
        for r in d['rows']: r.append(None)
    # fichas de la fuente → filas
    por_oc, por_dc = {}, {}
    # Importación local: el rastreador también utiliza ruta() de este módulo.
    from wikiloc_infobarrancos import indices
    ib_ids = indices(d)
    filas = {r[I['id']]: r for r in d['rows']}
    por_ib = {k: [filas[i] for i in ids] for k, ids in ib_ids.items()}
    for r in d['rows']:
        if r[I['t']] != 'b': continue
        s = ' '.join(str(r[I[k]] or '') for k in ('url', 'desc', 'topo', 'acceso'))
        for x in re.findall(r'https?://www\.opencanyon\.org/[a-z]{2}/canyon/([0-9a-f-]{36})', s): por_oc.setdefault(x, []).append(r)
        for x in re.findall(r'descente-canyon\.com/canyoning/canyon(?:-[a-z]+)?/(\d+)', s): por_dc.setdefault(x, []).append(r)
    enl = {}   # id → lista de dicts
    def pon(r, u, fu, pag, ctx):
        e = ruta(u)
        if not e: return
        L = enl.setdefault(r[I['id']], [])
        k = re.sub(r'^https?://(www\.|[a-z]{2}\.)?', '', e).rstrip('/')
        for y in L:
            if y['_k'] == k:
                if fu not in y['fuente_del_enlace']: y['fuente_del_enlace'] += ' + ' + fu
                return
        L.append({'_k': k, 'id': r[I['id']], 'nombre': r[I['nombre']], 'enlace': e, 'enlace_original': u if u != e else None,
                  'fuente_del_enlace': fu, 'pagina_fuente': pag, 'contexto': (ctx or '').strip()[-160:] or None, 'fecha': FECHA})
    # 1) lo que ya está en la tabla (columna url = mapa de origen; textos de la fuente)
    for r in d['rows']:
        if r[I['t']] != 'b': continue
        fu = r[I['fuente']] or ''
        for u in str(r[I['url']] or '').split(';'):
            u = u.strip()
            if WL.fullmatch(u): pon(r, u, 'Infobarrancos (mapa de origen)' if r[I['id']].startswith('B-IB-') else 'mapa de origen', '', 'columna url de datos.json')
        for k in ('desc', 'topo', 'acceso'):
            for m in WL.finditer(str(r[I[k]] or '')): pon(r, m.group(0), fu.split('(')[0].strip() or 'fuente de la ficha', '', f'columna {k} de datos.json')
    # 2) rastreo de OpenCanyon y Descente-Canyon
    leidas = {'OpenCanyon': 0, 'Descente-Canyon': 0, 'Infobarrancos': 0}; errores = []
    for f, nom, por in (('oc.jsonl', 'OpenCanyon', por_oc), ('dc.jsonl', 'Descente-Canyon', por_dc), ('ib.jsonl', 'Infobarrancos', por_ib)):
        p = os.path.join(RAS, f)
        if not os.path.exists(p): continue
        for l in open(p, encoding='utf-8'):
            try: x = json.loads(l)
            except ValueError: continue
            leidas[nom] += 1
            if x.get('err'): errores.append(x['err'])
            if x.get('err'): continue
            for w in x['wl']:
                # No se importan rutas de otros descensos citadas en combinaciones.
                ctx = w.get('ctx') or ''
                if nom == 'Infobarrancos' and not re.search(r'descripci.n general|aproximaci.n|acceso|descenso|retorno', ctx, re.I):
                    continue
                etiqueta = nom
                if nom == 'Infobarrancos' and re.search(r'aproximaci.n|acceso|retorno', ctx, re.I):
                    etiqueta += ' — ' + ctx.rstrip(':')
                for r in por.get(x['k'], []): pon(r, w['url'], etiqueta, w['pag'], ctx)
    # columna wl
    n_b = sum(1 for r in d['rows'] if r[I['t']] == 'b' and not r[I['oculto']])
    for r in d['rows']:
        L = enl.get(r[I['id']]) if r[I['t']] == 'b' else None
        r[I['wl']] = ' ‖ '.join(f"{y['fuente_del_enlace']}|{y['pagina_fuente'] or ''}|{y['enlace']}" for y in L) if L else None
    lista = [{k: v for k, v in y.items() if k != '_k'} for L in enl.values() for y in L]
    por_fuente = {}
    for y in lista:
        for fu in y['fuente_del_enlace'].split(' + '): por_fuente[fu] = por_fuente.get(fu, 0) + 1
    vis = [i for i in enl if any(r[I['id']] == i and not r[I['oculto']] for r in d['rows'])]
    res = {'generado': FECHA + ' (tarea Wikiloc, hora de Madrid en CAMBIOS/cola)', 'criterio': 'solo enlaces a la página de la ruta que pone la ficha del barranco en su fuente; nada leído de wikiloc.com',
           'barrancos_visibles': n_b, 'barrancos_con_enlace': len(enl), 'barrancos_visibles_con_enlace': len(vis), 'enlaces': len(lista),
           'enlaces_por_fuente': por_fuente, 'fichas_leidas': leidas, 'errores_de_lectura': len(errores), 'errores_muestra': errores[:20], 'enlaces_lista': lista}
    print(json.dumps({k: v for k, v in res.items() if k not in ('enlaces_lista', 'errores_muestra')}, ensure_ascii=False))
    if comprobar: return
    json.dump(res, open(SAL, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if d.get('version') and 'tabla v172' not in d['version']:
        d['version'] = (f"tabla v172 ({FECHA} 17:45 chat Wikiloc desde Infobarrancos): ampliación parcial con enlaces de las fichas de Infobarrancos; "
                        f"{len(enl)} barrancos con enlace; rastreo detenido por HTTP 503; lista y origen en propuestas/wikiloc-enlaces.json · antes: " + d['version'])
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))


if __name__ == '__main__':
    main('--comprobar' in sys.argv)
