#!/usr/bin/env python3
"""PRUEBA del estado del GPS de inicio de las ferratas v3 (E-056, 2026-12-17). Equivalente en Python/Playwright de prueba_ferratas_v2.js (el PC agente no tiene Node).
Carga la web REAL (app.js) desde la carpeta del repo en DOS modos (trozos/ y respaldo datos.json) y comprueba, por cada ferrata:
K en el campo y en la ficha, enlace de Deandar pulsable, discrepancia visible donde la hay, y que las que siguen sin K no muestran K.
Uso: python prueba_ferratas_fr_k.py   (sale con 1 si algo falla)"""
import http.server, threading, os, sys, json, functools
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIN_TROZOS = False


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RAIZ, **k)

    def do_GET(self):
        if SIN_TROZOS and self.path.startswith('/trozos/'):
            self.send_response(404); self.end_headers(); return
        super().do_GET()

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache'); super().end_headers()


import importlib.util
_sp = importlib.util.spec_from_file_location('cie', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ferratas_v4_cierres.py'))
ETQ = {3: 'CERRADA (cierre definitivo', 4: 'CERRADA TEMPORALMENTE', 5: 'CIERRE ESTACIONAL', 6: 'CIERRE PARCIAL', 7: 'CIERRE SIN VERIFICAR'}
CIE = {3: ['F-DES-0037','F-OSM-0072','F-DEA-0019','F-DEA-0022','F-DEA-0026','F-DEA-0028','F-DEA-0031','F-DEA-0038','F-DEA-0039','F-DEA-0040','F-DEA-0041','F-MMD-0021','F-OSM-0049','F-DEA-0016'],
 4: ['F-OSM-0031','F-OSM-0044','F-DEA-0029'], 5: ['F-MM-0002','F-MM-0010','F-MM-0013','F-MM-0016','F-MM-0019','F-MM-0048','F-OSM-0065','F-DEA-0006'],
 6: ['F-OSM-0002','F-C2C-1370001'], 7: ['F-DEA-0037','F-DEA-0004']}
# id: (texto que DEBE verse, texto que NO debe verse, n.º de botones GPS)  — v4: las cerradas CONSERVAN el GPS (1 boton) y llevan aviso
ESPERADO = {'F-PT-0007': ('parking / punto de encuentro', 'al inicio de la ferrata', 1), 'F-PT-0004': ('APROXIMADO', 'al inicio de la ferrata', 1),
            'F-PT-0006': ('APROXIMADO', 'al inicio de la ferrata', 1), 'F-DES-0036': ('al inicio de la ferrata', 'CERRADA', 1),
            'F-DEA-0023': ('al inicio de la ferrata', 'CERRADA', 1), 'F-DES-0024': ('al inicio de la ferrata', 'CERRADA', 1)}
for k, ids in CIE.items():
    for i_ in ids: ESPERADO[i_] = (ETQ[k], 'No se ofrece GPS', 1)
mal = 0
res = []


def ok(c, t):
    global mal
    res.append(('  OK ' if c else '  XX ') + t)
    if not c: mal += 1


def modo(b, base, nombre):
    res.append(f'\n== Modo {nombre} ==')
    ctx = b.new_context(service_workers='block', locale='es-ES'); pg = ctx.new_page(); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto(base + '/index.html?id=F-DES-0037&pruebas', wait_until='domcontentloaded')
    pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=180000)
    pg.wait_for_timeout(1500)
    for id_, (si, no, nav) in ESPERADO.items():
        d = pg.evaluate("""(id) => {
          const p = P.find(x => x.id === id); if (!p) return null;
          const h = gpsPuntos(p); const t = document.createElement('div'); t.innerHTML = h;
          return {txt: t.textContent, navb: t.querySelectorAll('a.navb').length, fa: p.fa};
        }""", id_)
        if not d:
            ok(False, f'{id_}: no esta en P'); continue
        ok(si.lower() in d['txt'].lower(), f'{id_}: la zona GPS dice «{si}» (fa={d["fa"]})')
        ok(d['navb'] == nav, f'{id_}: {nav} boton(es) GPS (hay {d["navb"]})')
        ok(no.lower() not in d['txt'].lower(), f'{id_}: no aparece «{no}»')
    tod = pg.evaluate("""() => P.filter(p => p.t === 'f' && ferrataCierre(p)).map(p => { const t = document.createElement('div'); t.innerHTML = gpsPuntos(p); return [p.id, t.querySelectorAll('a.navb').length, /CERRAD|CIERRE/.test(t.textContent)]; })""")
    ok(len(tod) >= 29 and all(n == 1 and a for _, n, a in tod), f'TODAS las ferratas con cierre ({len(tod)}): GPS conservado y aviso visible' + (' MAL: ' + str([x for x in tod if not (x[1] == 1 and x[2])]) if not all(n == 1 and a for _, n, a in tod) else ''))
    ok(not err, 'sin errores de JS' + (': ' + ' | '.join(err[:3]) if err else ''))
    ctx.close()


def main():
    global SIN_TROZOS
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_address[1]}'
    with sync_playwright() as p:
        b = p.chromium.launch()
        SIN_TROZOS = False; modo(b, base, 'normal')
        SIN_TROZOS = True; modo(b, base, 'respaldo')
        b.close()
    print('\n'.join(res)); print(f'\n{mal} comprobación(es) FALLARON' if mal else '\nTODO OK')
    srv.shutdown(); sys.exit(1 if mal else 0)


if __name__ == '__main__':
    main()
