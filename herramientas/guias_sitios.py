"""Sitios del mapa (barrancos, escalada, ferratas, cuevas, montaña) con su provincia y municipio (geo/*.json),
para cruzar guías en papel (guias_papel_cruce.py). Solo lectura."""
import json, os, unicodedata, re
R = os.path.join(os.path.dirname(__file__), '..')
def J(p): return json.load(open(os.path.join(R, p), encoding='utf-8'))
L = J('geo/lugares-admin.json')
def lugar(i):
    if i is None: return '', '', ''
    if i < 0:
        r = -i - 1; 
        if r >= len(L['regiones']): return '', '', ''
        rg = L['regiones'][r]; return L['paises'][rg[0]][1], rg[1], ''
    m = L['municipios'][i]; rg = L['regiones'][m[0]]; return L['paises'][rg[0]][1], rg[1], m[1]
def norm(s):
    s = unicodedata.normalize('NFD', str(s or '').lower()); s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = re.sub(r"[^a-z0-9ñ ]+", ' ', s.replace('ñ', 'n')); return re.sub(r'\s+', ' ', s).strip()
def sitios():
    out = []
    d = J('datos.json'); c = d['cols']; T = J('geo/T.json')['i']
    ix = {k: c.index(k) for k in ('id', 't', 'nombre', 'zona', 'prov', 'lat', 'lon')}
    for n, r in enumerate(d['rows']):
        pa, pr, mu = lugar(T[n] if n < len(T) else None)
        out.append(dict(id=r[ix['id']], t=r[ix['t']], n=r[ix['nombre']] or '', z=r[ix['zona']] or '', pv=r[ix['prov']] or '', pais=pa, reg=pr, mun=mu, la=r[ix['lat']], lo=r[ix['lon']], src='datos'))
    z = J('escalada.json'); Z = J('geo/z.json')['i']
    for n, r in enumerate(z['rows']):
        pa, pr, mu = lugar(Z[n] if n < len(Z) else None); pv = z['prov'][r[17]] if isinstance(r[17], int) and r[17] < len(z['prov']) else ''
        out.append(dict(id=r[2], t='z', es=r[9] or '', n=r[3] or '', z=r[4] or '', pv=pv.split('|')[0], pais=pa, reg=pr, mun=mu, la=r[0], lo=r[1], src='z', oculta=r[18]))
    g = J('otras-fuentes-escalada.json'); G = J('geo/g.json')['i']
    for n, r in enumerate(g['rows']):
        pa, pr, mu = lugar(G[n] if n < len(G) else None)
        out.append(dict(id=r[2], t='zb' if r[4] == 'b' else 'z', es='b' if r[4] == 'b' else (r[7] or {}).get('es', ''), n=r[3] or '', z=r[8] or '', pv='', pais=pa, reg=pr, mun=mu, la=r[0], lo=r[1], src='g'))
    k = J('cc-by-sa/escuelas-camptocamp.json'); K = J('geo/k.json')['i']
    for n, r in enumerate(k['rows']):
        pa, pr, mu = lugar(K[n] if n < len(K) else None)
        out.append(dict(id=r[2], t='z', es=r[9] or '', n=r[3] or '', z=r[4] or '', pv='', pais=pa, reg=pr, mun=mu, la=r[0], lo=r[1], src='k', oculta=r[18]))
    try:
        b = J('cc-by-nc-sa/barrancos-opencanyon.json'); B = J('geo/b.json')['i']
        for n, r in enumerate(b['rows']):
            pa, pr, mu = lugar(B[n] if n < len(B) else None)
            out.append(dict(id='OC' + str(r[2]), t='b', n=r[3] or '', z='', pv='', pais=pa, reg=pr, mun=mu, la=r[0], lo=r[1], src='b'))
    except Exception as e: print('opencanyon', e)
    for f, t, key in (('cc-by-sa/montana-camptocamp.json', 'm', 'C2C:'), ('invierno.json', 'n', 'N:')):
        try:
            j = J(f); I = J('geo/%s.json' % t)['i']
            for n, r in enumerate(j['rows']):
                pa, pr, mu = lugar(I[n] if n < len(I) else None)
                out.append(dict(id=key + str(r[2]), t=t, es=str(r[4] if t == 'm' else r[5]), n=r[3] or '', z=(r[15] or '') if t == 'm' else '', pv='', pais=pa, reg=pr, mun=mu, la=r[0], lo=r[1], src=t))
        except Exception as e: print(f, e)
    return out
if __name__ == '__main__':
    import collections; s = sitios()
    print(len(s), collections.Counter((x['src'], x['t']) for x in s).most_common(20))
    es = [x for x in s if x['t'] in ('z', 'zb') and x['pais'] in ('España', 'Andorra')]
    print('escalada ES/AND', len(es), collections.Counter(x['src'] for x in es))
    print(collections.Counter(x['reg'] for x in es).most_common(60))
    bb = [x for x in s if x['t'] == 'b']; print('barrancos', len(bb), collections.Counter(x['pais'] for x in bb).most_common(6))
    print(collections.Counter(x['reg'] for x in bb).most_common(70))
