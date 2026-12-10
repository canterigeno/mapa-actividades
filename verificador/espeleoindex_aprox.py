#!/usr/bin/env python3
"""¿COORDENADAS APROXIMADAS? — lee DESPACIO las fichas de Espeleoíndex (permiso de Espeleoíndex; autorizado por Rafael 2026-12-09).

Solo saca UN dato de cada ficha: si el apartado «Situació» dice «Coordenades aproximades» (o «Coordenades molt aproximades»…).
En el mapa solo se pone «Coordenadas aproximadas (según Espeleoíndex).»; nada más de la ficha (ni textos, ni fotos, ni accesos).
- Una petición cada --pausa segundos (mínimo 1 s) con user-agent identificable «CanterMaps (cantermaps.com)».
- Guarda verificador/espeleoindex-aprox.json cada 100 fichas: si se corta, la siguiente pasada sigue donde iba.
- Pasada normal: solo las fichas no leídas, las que Espeleoíndex ha modificado desde la última lectura («modificacio»)
  y las leídas hace más de --dias días. --todas: todas.
- Si el servidor responde 429/503 o falla mucho, para y guarda (nunca insiste).
Luego verificador/espeleoindex.py lo aplica a datos.json.

Uso: python3 verificador/espeleoindex_aprox.py [--max-minutos 300] [--pausa 1.2] [--dias 90] [--todas] [--json cavitats.json]
"""
import argparse, datetime, json, os, re, sys, time, urllib.request, urllib.error

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, 'verificador', 'espeleoindex-aprox.json')
UA = 'CanterMaps (cantermaps.com)'
RE_SECCION = re.compile(r'<section[^>]*id="situacio"[^>]*>(.*?)</section>', re.S | re.I)
RE_APROX = re.compile(r'coordenades\s+(?:\w+\s+){0,2}aproximades|coordenades\s+no\s+comprovades|situaci[óo]\s+aproximada', re.I)

def pide(url):
    rq = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'ca,es;q=0.8'})
    try:
        with urllib.request.urlopen(rq, timeout=40) as r: return r.status, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e: return e.code, ''
    except Exception: return None, ''

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--max-minutos', type=float, default=300); ap.add_argument('--pausa', type=float, default=1.2)
    ap.add_argument('--dias', type=int, default=90); ap.add_argument('--todas', action='store_true'); ap.add_argument('--json')
    ap.add_argument('--max', type=int, default=0)
    a = ap.parse_args(); a.pausa = max(a.pausa, 1.0)
    if a.json: L = json.load(open(a.json, encoding='utf-8'))
    else:
        st, txt = pide('https://espeleoindex.com/cavitats.json')
        if st != 200: sys.exit(f'cavitats.json: respuesta {st}')
        L = json.loads(txt)
    prev = json.load(open(SALIDA, encoding='utf-8')) if os.path.exists(SALIDA) else {}
    cav = prev.get('cavitats', {})
    hoy = datetime.date.today()
    def toca(x):
        c = cav.get(str(x['id']))
        if a.todas or not c: return True
        if c.get('mod') != x.get('modificacio'): return True
        try: return (hoy - datetime.date.fromisoformat(c.get('leida', '2000-01-01'))).days > a.dias
        except ValueError: return True
    cola = [x for x in L if x.get('url') and toca(x)]
    print(f'{len(L)} cavidades; {len(cola)} fichas por leer (pausa {a.pausa} s)', flush=True)
    def guarda():
        out = {'que': 'Cavidades de Espeleoíndex cuya ficha dice «Coordenades aproximades» en «Situació» (solo ese dato). '
                      'Lo genera verificador/espeleoindex_aprox.py; lo aplica verificador/espeleoindex.py.',
               'actualizado': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'),
               'leidas': len(cav), 'aproximadas': sum(1 for v in cav.values() if v.get('aprox')),
               'cavitats': dict(sorted(cav.items(), key=lambda kv: int(kv[0])))}
        tmp = SALIDA + '.tmp'
        cab = {k: v for k, v in out.items() if k != 'cavitats'}
        with open(tmp, 'w', encoding='utf-8') as f:   # una cavidad por línea: diffs pequeños en git
            f.write(json.dumps(cab, ensure_ascii=False)[:-1] + ',"cavitats":{\n')
            f.write(',\n'.join(json.dumps(k) + ':' + json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in out['cavitats'].items()))
            f.write('\n}}\n')
        os.replace(tmp, SALIDA)
    t0 = time.time(); fallos = seguidos = n = 0
    for x in cola:
        if (time.time() - t0) / 60 > a.max_minutos or (a.max and n >= a.max): print('Tiempo/límite agotado: sigue en la próxima pasada.'); break
        t1 = time.time()
        st, html = pide(x['url']); n += 1
        if st in (429, 503):
            print(f'El servidor pide parar ({st}) en la ficha {x["id"]}: se guarda y se sigue otro día.'); break
        if st != 200:
            fallos += 1; seguidos += 1
            if seguidos >= 10: print('10 fallos seguidos: se para.'); break
        else:
            seguidos = 0
            m = RE_SECCION.search(html)
            sec = re.sub(r'<[^>]+>', ' ', m.group(1)) if m else ''
            f = RE_APROX.search(sec)
            cav[str(x['id'])] = {'aprox': bool(f), 'leida': hoy.isoformat(), 'mod': x.get('modificacio')}
            if f: cav[str(x['id'])]['frase'] = re.sub(r'\s+', ' ', f.group(0))
            if not m: cav[str(x['id'])]['sin_situacio'] = True
        if n % 100 == 0:
            guarda(); print(f'  {n}/{len(cola)} · aproximadas hasta ahora: {sum(1 for v in cav.values() if v.get("aprox"))} · fallos {fallos}', flush=True)
        time.sleep(max(0.0, a.pausa - (time.time() - t1)))
    guarda()
    print(f'Leídas {n} fichas ({fallos} fallos). Total en el fichero: {len(cav)}, aproximadas: {sum(1 for v in cav.values() if v.get("aprox"))}.')

if __name__ == '__main__':
    main()
