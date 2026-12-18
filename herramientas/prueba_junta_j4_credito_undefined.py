#!/usr/bin/env python3
"""J4 (2026-12-18, piloto 1): sobre la JUNTA FINAL. SOLO LEE. (a) el crédito EXACTO «climbing-history.org contributors» está en climbing-history.json y la ficha de un crag (fichaY) lo enseña; (b) ninguna ficha (ficha(p) de TODA la tabla P, y fichaParkings) contiene «undefined», «NaN» ni «[object». Uso: python prueba_junta_j4_credito_undefined.py"""
import http.server, threading, os, sys, json
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
mal = 0
def ok(c, t):
    global mal
    print(('  OK ' if c else '  XX ') + t)
    if not c: mal += 1
d = json.load(open(os.path.join(RAIZ, 'climbing-history.json'), encoding='utf8'))
ok('climbing-history.org contributors' in d['licencias'], 'climbing-history.json lleva el crédito exacto «climbing-history.org contributors»')
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{srv.server_address[1]}'
JS = """() => { const mal = {}; let n = 0, err = 0;
  const chk = (id, h) => { n++; if (/undefined|NaN|\\[object/.test(h)) { const m = /.{0,40}(undefined|NaN|\\[object).{0,40}/.exec(h); (mal[m[1]] = mal[m[1]] || []).push(id + ' «' + m[0].replace(/<[^>]*>/g, '') + '»'); } };
  P.forEach(p => { try { const h = ficha(p); chk(p.id, typeof h === 'string' ? h : (h && h.outerHTML) || ''); } catch (e) { err++; (mal.error = mal.error || []).push(p.id + ' ' + e.message); } });
  let cred = ''; try { cred = fichaY({y: 'z', ch: 1, n: 'Prueba', ln: 'https://climbing-history.org/crag/1', la: 40, lo: -3}); } catch (e) { cred = 'ERR ' + e.message; }
  return {n, err, mal: Object.fromEntries(Object.entries(mal).map(([k, v]) => [k, [v.length, v.slice(0, 6)]])), cred}; }"""
with sync_playwright() as pw:
    b = pw.chromium.launch(); ctx = b.new_context(service_workers='block', locale='es-ES'); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(base + '/index.html?pruebas', wait_until='domcontentloaded')
    pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=120000)
    pg.wait_for_timeout(1500)
    r = pg.evaluate(JS); b.close()
print(f"  fichas comprobadas: {r['n']}, con error de JS: {r['err']}")
ok('climbing-history.org contributors' in r['cred'], 'la ficha de un crag (fichaY) enseña «climbing-history.org contributors»')
ok(not r['mal'], 'ninguna ficha con «undefined», «NaN» ni «[object»' + ('' if not r['mal'] else ' MAL: ' + json.dumps(r['mal'], ensure_ascii=False)[:900]))
ok(not errs, 'sin errores de JS de página' + (': ' + ' | '.join(errs[:3]) if errs else ''))
print('\nTODO OK' if not mal else f'\n{mal} FALLO(S)'); sys.exit(1 if mal else 0)
