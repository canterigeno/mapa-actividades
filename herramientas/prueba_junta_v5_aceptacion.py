#!/usr/bin/env python3
"""J2 (2026-12-18, piloto 2): tanda ACTIVA de aceptación del ensayo de junta (v5). SOLO LEE: no toca datos ni app.js.
Sobre TODAS las ferratas de la tabla P, en modo trozos y en modo respaldo (datos.json entero):
 (a) cierre: toda ferrata con cierre ESTACIONAL (cie con periodo) sale «CERRADA AHORA» dentro de su periodo y NO fuera (se prueban dos fechas por ficha);
 (b) un cierre conserva pin y GPS (decisión de Rafael 17-12 12:19): coordenadas finitas y 1 botón GPS cuyo destino es la coordenada de la ficha;
 (c) parking e inicio son destinos DISTINTOS: fa=2 dice «parking / punto de encuentro» y nunca «al inicio de la ferrata»; fa=0 dice «al inicio de la ferrata»
     y nunca «parking»; fa=1 dice «APROXIMADO»; en los tres casos el botón apunta a la coordenada de la ficha.
Uso: python prueba_junta_v5_aceptacion.py   (sale con 1 si algo falla)"""
import http.server, threading, os, sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIN_TROZOS = False


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=RAIZ, **k)

    def do_GET(self):
        if SIN_TROZOS and self.path.startswith('/trozos/'):
            self.send_response(404); self.end_headers(); return
        super().do_GET()

    def log_message(self, *a): pass

    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()


mal = 0
res = []


def ok(c, t):
    global mal
    res.append(('  OK ' if c else '  XX ') + t)
    if not c: mal += 1


JS = """([hoyD, hoyF]) => { const out = []; const f = (p, hoy) => { window.__HOY_CIE = hoy ? hoy : null; const t = document.createElement('div'); t.innerHTML = gpsPuntos(p); return t; };
  P.filter(p => p.t === 'f').forEach(p => { const t = f(p, null); const cie = ferrataCierre(p);
    const navs = [...t.querySelectorAll('a.navb')].map(a => a.getAttribute('href'));
    const r = {id: p.id, fa: (p.cie && p.cie.da) ? 1 : (p.fa || 0), la: p.la, lo: p.lo, txt: t.textContent, navs, cierre: !!cie, per: !!(p.cie && p.cie.p) && +p.fa === 5};
    if (r.per) { const q = p.cie.p.map(Number), d = (m, dd) => new Date(2027, m - 1, dd, 12, 0, 0), a = d(q[2], q[3] + 1);
      r.dentro = f(p, d(q[0], q[1])).textContent; r.fuera = f(p, a).textContent; r.q = q.join(','); } out.push(r); });
  window.__HOY_CIE = null; return out; }"""


def modo(b, base, nombre, hoys):
    res.append(f'\n== Modo {nombre} ==')
    ctx = b.new_context(service_workers='block', locale='es-ES'); pg = ctx.new_page(); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto(base + '/index.html?id=F-DES-0037&pruebas', wait_until='domcontentloaded')
    pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=180000)
    pg.wait_for_timeout(1500)
    fs = pg.evaluate(JS, hoys)
    ok(len(fs) >= 100, f'{len(fs)} ferratas en la tabla')
    for fa, si, no in ((2, 'parking / punto de encuentro', 'al inicio de la ferrata'), (0, 'al inicio de la ferrata', 'parking'), (1, 'APROXIMADO', 'al inicio de la ferrata')):
        g = [x for x in fs if x['fa'] == fa and x['navs']]
        bad = [x['id'] for x in g if si.lower() not in x['txt'].lower() or no.lower() in x['txt'].lower()]
        ok(len(g) > 0 and not bad, f'fa={fa}: {len(g)} ferratas con GPS dicen «{si}» y no «{no}»' + (f' MAL: {bad[:8]}' if bad else ''))
    mm = []
    for x in fs:
        if not x['navs']: continue
        h = x['navs'][0].replace('%2C', ',')
        if not (len(x['navs']) == 1 and f"{x['la']}" in h and f"{x['lo']}" in h): mm.append(x['id'])
    ok(not mm, f'el botón GPS de las {sum(1 for x in fs if x["navs"])} ferratas con GPS apunta a su coordenada (1 botón)' + (f' MAL: {mm[:8]}' if mm else ''))
    cie = [x for x in fs if x['cierre']]
    mc = [x['id'] for x in cie if not (len(x['navs']) == 1 and x['la'] is not None and x['lo'] is not None)]
    ok(len(cie) >= 29 and not mc, f'las {len(cie)} ferratas con cierre conservan pin y GPS' + (f' MAL: {mc[:8]}' if mc else ''))
    per = [x for x in fs if x['per']]
    md = [x['id'] for x in per if 'CERRADA AHORA' not in x['dentro']]
    mf = [x['id'] for x in per if 'CERRADA AHORA' in x['fuera']]
    ok(len(per) > 0 and not md, f'{len(per)} cierres ESTACIONALES (fa=5; el parcial fa=6 no dice «cerrada ahora» a propósito) con periodo: «CERRADA AHORA» DENTRO de fecha (primer día del periodo)' + (f' MAL: {md[:8]}' if md else ''))
    ok(not mf, f'…y NO fuera de fecha (día siguiente al fin del periodo)' + (f' MAL: {mf[:8]}' if mf else ''))
    ok(not err, 'sin errores de JS' + (': ' + ' | '.join(err[:3]) if err else ''))
    ctx.close()


def main():
    global SIN_TROZOS
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_address[1]}'
    hoys = ['2027-01-15T12:00:00', '2027-08-15T12:00:00']
    with sync_playwright() as p:
        b = p.chromium.launch()
        SIN_TROZOS = False; modo(b, base, 'normal', hoys)
        SIN_TROZOS = True; modo(b, base, 'respaldo', hoys)
        b.close()
    print('\n'.join(res)); print(f'\n{mal} comprobación(es) FALLARON' if mal else '\nTODO OK')
    sys.exit(1 if mal else 0)


if __name__ == '__main__':
    main()
