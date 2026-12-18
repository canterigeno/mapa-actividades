#!/usr/bin/env python3
"""PRUEBA M12-ver (2026-12-18): la ficha de ferrata ENSEÑA la nota de parking (pnota) con su fuente (pfu) y la marca «sin verificar en el terreno»;
el GPS de parking usa plat/plon (distinto del GPS de inicio); sin parking conocido no se inventa nada y no se pierde el GPS de inicio; el aviso de cierre sigue junto al GPS.
Carga la web REAL desde la carpeta del repo en dos modos (trozos/ y respaldo datos.json). Uso: python prueba_ferratas_parkings.py (sale con 1 si algo falla)."""
import http.server, threading, os, sys
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIN_TROZOS = False
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def do_GET(self):
        if SIN_TROZOS and self.path.startswith('/trozos/'): self.send_response(404); self.end_headers(); return
        super().do_GET()
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-cache'); super().end_headers()
mal = 0; res = []
def ok(c, t):
    global mal
    res.append(('  OK ' if c else '  XX ') + t)
    if not c: mal += 1
JS = """(id) => { const p = P.find(x => x.id === id); if (!p) return null;
  const t = document.createElement('div'); t.innerHTML = fichaParkings(p);
  const navs = [...t.querySelectorAll('a.navb')].map(a => [a.textContent.trim(), a.getAttribute('href')]);
  return {txt: t.textContent, navs, la: p.la, lo: p.lo, pn: p.pn, pla: p.pla, plo: p.plo, ps: p.ps, nota: !!t.querySelector('.pknota'), enl: [...t.querySelectorAll('.pknota a')].map(a => a.getAttribute('href'))}; }"""
def modo(b, base, nombre):
    res.append(f'\n== Modo {nombre} ==')
    ctx = b.new_context(service_workers='block', locale='es-ES'); pg = ctx.new_page(); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto(base + '/index.html?id=F-OSM-0042&pruebas', wait_until='domcontentloaded')
    pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=180000)
    pg.wait_for_timeout(1500)
    F = lambda id_: pg.evaluate(JS, id_)
    d = F('F-OSM-0042')
    ok(d['nota'] and 'depósito de agua' in d['txt'] and 'sin verificar en el terreno' in d['txt'] and any('deandar.com' in u for u in d['enl']), 'Ponoig: nota visible con fuente (deandar.com) y marca «sin verificar»')
    ok(not d['ps'] and not any('parking' in n[0].lower() for n in d['navs']), 'Ponoig: NO hay GPS de parking inventado')
    ok(any(f"{d['la']},{d['lo']}" in n[1].replace('%2C', ',') for n in d['navs']), 'Ponoig: se conserva el GPS de inicio')
    ok(d['txt'].count('Aparcamiento (según la fuente') == 0, 'Ponoig: sin prefijo repetido')
    for id_, nom in (('F-OSM-0068', 'Sacedón'), ('F-OSM-0019', 'La Trona'), ('F-OSM-0055', 'El Chorro'), ('F-DEA-0015', 'Amor Cocodrilo')):
        d = F(id_)
        pk = [n for n in d['navs'] if 'parking' in n[0].lower()]
        ini = f"{d['la']},{d['lo']}"
        ok(d['nota'] and 'sin verificar en el terreno' in d['txt'], f'{nom}: nota con marca «sin verificar»')
        ok(len(pk) == 1 and f"{d['pla']},{d['plo']}" in pk[0][1].replace('%2C', ','), f'{nom}: GPS de parking = plat/plon ({d["pla"]},{d["plo"]})')
        ok(len(pk) == 1 and ini not in pk[0][1].replace('%2C', ','), f'{nom}: GPS de parking DISTINTO del de inicio ({ini})')
        ok(bool(d['ps']) and 'sin verificar' in d['ps']['fu'] and 'Origen' in d['txt'], f'{nom}: origen del parking visible')
    r = pg.evaluate("""() => P.filter(p => p.t === 'f' && p.pn).map(p => { const t = document.createElement('div'); t.innerHTML = fichaParkings(p);
        return [p.id, !!t.querySelector('.pknota'), /sin verificar en el terreno/.test(t.textContent), p.pla != null, [...t.querySelectorAll('a.navb')].some(a => /parking/i.test(a.textContent))]; })""")
    bad = [x[0] for x in r if not (x[1] and x[2])]
    ok(len(r) >= 132 and not bad, f'las {len(r)} ferratas con nota la enseñan con la marca' + (' MAL: ' + str(bad[:8]) if bad else ''))
    conp = [x for x in r if x[3]]
    ok(len(conp) == 5 and all(x[4] for x in conp), f'las {len(conp)} ferratas con plat/plon tienen botón GPS de parking')
    sin = pg.evaluate("""() => P.filter(p => p.t === 'f' && !p.pn && !p.ps && p.pla == null).slice(0, 400).map(p => { const t = document.createElement('div'); t.innerHTML = fichaParkings(p);
        return [p.id, !!t.querySelector('.pknota'), [...t.querySelectorAll('a.navb')].some(a => /parking/i.test(a.textContent)), [...t.querySelectorAll('a.navb')].some(a => a.getAttribute('href').replace('%2C', ',').includes(p.la + ',' + p.lo))]; })""")
    bad2 = [x[0] for x in sin if not ((not x[1]) and (not x[2]) and x[3])]
    ok(len(sin) > 50 and not bad2, f'{len(sin)} ferratas sin parking conocido: sin nota, sin parking inventado, con GPS de inicio' + (' MAL: ' + str(bad2[:6]) if bad2 else ''))
    c = pg.evaluate("""() => { const p = P.find(x => x.id === 'F-DES-0037'); const t = document.createElement('div'); t.innerHTML = fichaParkings(p); return [/CERRAD|CIERRE/.test(t.textContent), t.querySelectorAll('a.navb').length]; }""")
    ok(c[0] and c[1] >= 1, 'Le Bastion (cerrada): el aviso de cierre sigue junto al GPS')
    both = pg.evaluate("""() => P.filter(p => p.t === 'f' && p.pn && ferrataCierre(p)).map(p => { const t = document.createElement('div'); t.innerHTML = fichaParkings(p); return [p.id, /CERRAD|CIERRE/.test(t.textContent), !!t.querySelector('.pknota'), t.querySelectorAll('a.navb').length >= 1]; })""")
    ok(all(x[1] and x[2] and x[3] for x in both), f'{len(both)} ferratas con nota Y cierre: nota, aviso y GPS a la vez')
    pg.evaluate("() => fichaDe(P.find(x => x.id === 'F-OSM-0068'))"); pg.wait_for_timeout(600)
    vis = pg.evaluate("() => document.body.innerText")
    ok('Mirador del Alto de San Julián' in vis and 'sin verificar en el terreno' in vis, 'ficha real abierta de Sacedón: la nota se ve en pantalla')
    ok(not err, 'sin errores de JS' + (': ' + ' | '.join(err[:3]) if err else ''))
    ctx.close()
def main():
    global SIN_TROZOS
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_address[1]}'
    with sync_playwright() as p:
        b = p.chromium.launch()
        SIN_TROZOS = False; modo(b, base, 'normal')
        SIN_TROZOS = True; modo(b, base, 'respaldo')
        b.close()
    print('\n'.join(res)); print(f'\n{mal} comprobación(es) FALLARON' if mal else '\nTODO OK')
    sys.stdout.flush(); os._exit(1 if mal else 0)
if __name__ == '__main__': main()
