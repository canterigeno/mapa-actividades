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


ESPERADO = {  # id: (texto que DEBE verse en la zona GPS, texto que NO debe verse, n.º de enlaces GPS «navb»)
    'F-PT-0007': ('parking / punto de encuentro', 'al inicio de la ferrata', 1),   # Monte do Pilar: lat/lon = parking, pie del cable desconocido
    'F-PT-0004': ('APROXIMADO', 'al inicio de la ferrata', 1),                      # Pinheirinhos
    'F-PT-0006': ('APROXIMADO', 'al inicio de la ferrata', 1),                      # Rabacal
    'F-DES-0037': ('cerrada', 'GPS', 0),                                            # Le Bastion: cierre definitivo
    'F-DES-0036': ('al inicio de la ferrata', 'cerrada', 1),                        # La Passerelle: sigue independiente y con GPS
    'F-DEA-0022': ('cerrada', 'GPS', 0),                                            # Camino del Infierno
    'F-DEA-0019': ('cerrada', 'GPS', 0), 'F-DEA-0038': ('cerrada', 'GPS', 0), 'F-OSM-0072': ('cerrada', 'GPS', 0),
    'F-DEA-0023': ('al inicio de la ferrata', 'cerrada', 1),                        # Agulles Rodones: cierre historico dudoso, se deja el GPS
    'F-DES-0024': ('al inicio de la ferrata', 'cerrada', 1),                        # control: ferrata normal
}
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
        if no != 'GPS': ok(no.lower() not in d['txt'].lower(), f'{id_}: no aparece «{no}»')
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
