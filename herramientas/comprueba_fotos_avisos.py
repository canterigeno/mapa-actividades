#!/usr/bin/env python3
"""Comprueba las fotos de los avisos de material (CanterMaps v3.61, 2026-12-11 11:05, chat CanterMaps fotos reales avisos).

Para cada aviso de avisos-material.json:
  - fotos «guardada» (CPSC, Safety Gate): el WebP existe en el repo y no pasa de 80 KB;
  - fotos «incrustada» (comunicado del fabricante, se muestran desde su web): la URL sigue respondiendo con una imagen;
  - avisos sin fotos: deben llevar «foto_boton».
Respeta robots.txt (si el robots.txt de la web no deja leer la imagen, no la pide y la marca «no comprobada»).
No cambia avisos-material.json: escribe el informe en propuestas/avisos-fotos-estado.json.

Uso:  python3 herramientas/comprueba_fotos_avisos.py
Salida: «ROTAS=N» en la última línea (y en $GITHUB_OUTPUT si existe). Sale con código 0 aunque haya rotas.
"""
import datetime, json, os, subprocess, sys, urllib.parse, urllib.request, urllib.robotparser

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, 'avisos-material.json')
INFORME = os.path.join(RAIZ, 'propuestas', 'avisos-fotos-estado.json')
UA = 'CanterMapsAvisosMaterial/1.0 (+https://cantermaps.com; comprobación semanal de fotos de avisos de seguridad)'
MAX_KB = 80
_robots = {}


def robots_ok(url):
    p = urllib.parse.urlsplit(url)
    base = p.scheme + '://' + p.netloc
    if base not in _robots:
        rp = urllib.robotparser.RobotFileParser(base + '/robots.txt')
        try:  # se lee con nuestro User-Agent (con el de Python algunas webs dan 403 y robotparser lo toma como «todo prohibido»)
            with urllib.request.urlopen(urllib.request.Request(base + '/robots.txt', headers={'User-Agent': UA}), timeout=20) as r:
                rp.parse(r.read().decode('utf-8', 'ignore').splitlines())
        except urllib.error.HTTPError as e:
            rp = None if e.code in (404, 410) else rp
            if rp is not None:
                rp.parse([])
        except Exception:
            rp = None
        _robots[base] = rp
    rp = _robots[base]
    return True if rp is None else rp.can_fetch(UA, url)


def responde(url):
    """Pide la imagen con curl (sigue redirecciones; algunas CDN rechazan el cliente HTTP de Python) y, si no hay curl, con urllib."""
    try:
        r = subprocess.run(['curl', '-sL', '-m', '30', '-o', os.devnull, '-A', UA, '-e', 'https://cantermaps.com/',
                            '-w', '%{http_code} %{content_type}', url], capture_output=True, text=True, timeout=40)
        st, _, tipo = r.stdout.partition(' ')
        return int(st or 0), tipo
    except FileNotFoundError:
        pass
    except Exception as e:
        return 0, str(e)[:120]
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Referer': 'https://cantermaps.com/'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            r.read(2048)
            return r.status, r.headers.get('Content-Type', '')
    except urllib.error.HTTPError as e:
        return e.code, ''
    except Exception as e:
        return 0, str(e)[:120]


def main():
    D = json.load(open(DATOS, encoding='utf-8'))
    filas, rotas = [], 0
    for a in D.get('avisos', []):
        L = a.get('fotos') or []
        if not L:
            ok = bool((a.get('foto_boton') or {}).get('url'))
            filas.append({'id': a['id'], 'modo': 'boton', 'ok': ok, 'detalle': '' if ok else 'sin fotos ni foto_boton'})
            rotas += 0 if ok else 1
            continue
        for f in L:
            src, modo = f.get('src', ''), f.get('modo')
            fila = {'id': a['id'], 'modo': modo, 'src': src}
            if modo == 'guardada':
                ruta = os.path.join(RAIZ, src)
                kb = os.path.getsize(ruta) / 1024 if os.path.exists(ruta) else -1
                fila['ok'] = 0 < kb <= MAX_KB
                fila['detalle'] = 'no existe' if kb < 0 else '%.1f KB' % kb
            elif not robots_ok(src):
                fila['ok'] = None
                fila['detalle'] = 'robots.txt no deja comprobarla (no se pide)'
            else:
                st, tipo = responde(src)
                fila['ok'] = st == 200 and tipo.startswith('image/')
                fila['detalle'] = '%s %s' % (st, tipo)
            if fila['ok'] is False:
                rotas += 1
            filas.append(fila)
    os.makedirs(os.path.dirname(INFORME), exist_ok=True)
    json.dump({'_nota': 'Informe de herramientas/comprueba_fotos_avisos.py. Si una foto incrustada del fabricante deja de responder, '
                        'la web muestra el botón «Ver foto oficial»; hay que buscar la nueva URL en el comunicado oficial.',
               'comprobado': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), 'rotas': rotas,
               'filas': filas}, open(INFORME, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for f in filas:
        if f['ok'] is not True:
            print(('ROTA ' if f['ok'] is False else 'SIN COMPROBAR ') + f['id'], f.get('src', ''), f['detalle'])
    print('ROTAS=%d' % rotas)
    if os.environ.get('GITHUB_OUTPUT'):
        open(os.environ['GITHUB_OUTPUT'], 'a').write('rotas=%d\n' % rotas)


if __name__ == '__main__':
    sys.exit(main())
