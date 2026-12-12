#!/usr/bin/env python3
"""(v3.78) Rastreo de enlaces a Wikiloc en las fichas de OpenCanyon y Descente-Canyon. Uso: python3 herramientas/wikiloc_rastreo.py oc|dc datos.json propuestas/wikiloc-rastreo/oc.jsonl"""
"""Rastreo de enlaces a Wikiloc en OpenCanyon y Descente-Canyon (robots.txt lo permite; >=2 s entre peticiones por web).
Uso: rastreo.py oc|dc DATOS SALIDA.jsonl   (reanudable: salta lo ya hecho)"""
import json, re, sys, time, os, html, urllib.request
web, datos, out = sys.argv[1:4]
d = json.load(open(datos)); C = d['cols']; I = {k: i for i, k in enumerate(C)}
ids = []
for r in d['rows']:
    if r[I['t']] != 'b' or r[I['oculto']]: continue
    s = ' '.join(str(r[I[k]] or '') for k in ('url', 'desc', 'topo', 'acceso'))
    if web == 'oc':
        ids += [x.split('/')[-1] for x in re.findall(r'https?://www\.opencanyon\.org/[a-z]{2}/canyon/[0-9a-f-]{36}', s)]
    else:
        ids += re.findall(r'descente-canyon\.com/canyoning/canyon(?:-[a-z]+)?/(\d+)', s)
ids = list(dict.fromkeys(ids))
hecho = set()
if os.path.exists(out):
    for l in open(out): hecho.add(json.loads(l)['k'])
WL = re.compile(r'https?://(?:[a-z]{2,3}\.)?wikiloc\.com/[^\s"\'<>)\]]+', re.I)
def baja(u):
    q = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (CanterMaps; enlaces Wikiloc; contacto via github.com/canterigeno)'})
    with urllib.request.urlopen(q, timeout=40) as f: return f.read().decode('utf-8', 'replace')
import threading, concurrent.futures as CF
f = open(out, 'a'); lk = threading.Lock()
def una(k, pags):
    res = {'k': k, 'pags': pags, 'wl': [], 'err': None}
    for u, s in pags_res[k]:
        pass
def trabajo(k, u):
    try:
        s = html.unescape(baja(u)); r = []
        for m in WL.finditer(s):
            url = m.group(0).rstrip('.,;:')
            ctx = re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', s[max(0, m.start() - 250):m.start()]))[-160:]
            r.append({'url': url, 'pag': u, 'ctx': ctx})
        return r, None
    except Exception as e:
        return [], f'{u}: {e}'
pend = {}
def cierra(k, pags, futs):
    res = {'k': k, 'pags': pags, 'wl': [], 'err': None}
    for fu in futs:
        r, e = fu.result(); res['wl'] += r
        if e: res['err'] = e
    with lk: f.write(json.dumps(res, ensure_ascii=False) + '\n'); f.flush()
ex = CF.ThreadPoolExecutor(8); cierres = []
for k in ids:
    if k in hecho: continue
    if web == 'oc':
        pags = [f'https://www.opencanyon.org/es/canyon/{k}']
    else:
        pags = [f'https://www.descente-canyon.com/canyoning/canyon-description/{k}/topo.html',
                f'https://www.descente-canyon.com/canyoning/canyon-bibliographie/{k}/guides-et-cartes.html']
    futs = []
    for u in pags:
        futs.append(ex.submit(trabajo, k, u)); time.sleep(2.05)   # >=2 s entre el inicio de cada peticion a la misma web
    cierres.append(ex.submit(cierra, k, pags, futs))
for c in cierres: c.result()
print('fin', web)
