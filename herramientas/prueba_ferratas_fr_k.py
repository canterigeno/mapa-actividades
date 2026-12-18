#!/usr/bin/env python3
"""PRUEBA del grado K de las ferratas francesas (E-056, 2026-12-16). Equivalente en Python/Playwright de prueba_ferratas_v2.js (el PC agente no tiene Node).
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


ESPERADO = {  # id: (K, texto que debe verse en la ficha, discrepancia visible)
    'F-DES-0023': ('K4', 'Mende', False), 'F-DES-0024': ('K1', 'Rousses', False), 'F-DES-0036': ('K3', 'passerelle', False),
    'F-DES-0037': ('K4', 'Bastion', True), 'F-DES-0031': ('K4', 'Llisses Dretes', False),
    'F-C2C-916583': ('K3', 'Escadilles', True), 'F-C2C-916028': ('K3', 'Vicdessos', True),
}
SIN_K = ['F-DES-0033', 'F-DES-0006', 'F-DES-0007', 'F-DES-0017', 'F-DES-0030', 'F-DES-0034']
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
    for id_, (K, frag, disc) in list(ESPERADO.items()) + [(i, (None, '', False)) for i in SIN_K]:
        d = pg.evaluate("""async (id) => {
          const p = P.find(x => x.id === id); if (!p) return null;
          document.querySelectorAll('.pop').forEach(e => e.remove());
          fichaDe(p);
          for (let i = 0; i < 60 && !p.det; i++) await new Promise(r => setTimeout(r, 250));
          fichaDe(p); await new Promise(r => setTimeout(r, 300));
          const pops = [...document.querySelectorAll('.pop')].filter(e => e.innerText.includes(p.n));
          const el = pops[pops.length - 1]; const cont = el ? (el.closest('.leaflet-popup-content, #fichaC0, .ficha') || el.parentElement) : null;
          return {n: p.n, K: p.K, txt: cont ? cont.innerText : '', a: cont ? [...cont.querySelectorAll('a[href]')].map(a => a.href) : [], det: p.det};
        }""", id_)
        if not d:
            ok(False, f'{id_}: no está en P'); continue
        if K:
            ok(d['K'] == K and K in d['txt'], f'{id_}: K = {K} en el campo y en la ficha')
            ok(any('deandar.com/ferratas/' in u for u in d['a']), f'{id_}: enlace de Deandar pulsable')
            ok(('DISCREPANCIA' in d['txt']) == disc, f'{id_}: discrepancia {"VISIBLE" if disc else "no hay"}')
        else:
            ok(not d['K'], f'{id_}: sigue SIN K (sin dato explícito, no se inventa)')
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
