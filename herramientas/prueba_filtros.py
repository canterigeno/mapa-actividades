#!/usr/bin/env python3
"""Prueba repetible de los filtros de CanterMaps (E-141). Pasarla antes de cada publicación:
    python -I herramientas/prueba_filtros.py [raíz del repo | URL]
Abre la web real en Chromium (Playwright) y comprueba cada filtro contra una regla escrita aquí aparte. Sale con código 1 si falla."""
import functools, http.server, os, sys, threading

sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright

arg = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if arg.startswith("http"):
    URL = arg
else:
    class Callado(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Callado, directory=arg))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    URL = "http://127.0.0.1:%d/index.html" % srv.server_address[1]

FALLOS, errores = [], []


def mira(nombre, ok, dato=""):
    print(("BIEN " if ok else "FALLO"), nombre, dato)
    if not ok:
        FALLOS.append(nombre)


# Estado de los filtros: se cambia el control y se avisa como lo haría la persona.
PON = """([sel, v]) => { const es = [...document.querySelectorAll(sel)]; for (const e of es) {
  if (e.type === 'checkbox') e.checked = !!v; else e.value = v;
  e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); } aplicar(); return es.length; }"""

with sync_playwright() as pw:
    nav = pw.chromium.launch()
    pg = nav.new_context(bypass_csp=True, service_workers="block", locale="es-ES", viewport={"width": 1280, "height": 900}).new_page()
    pg.on("pageerror", lambda e: errores.append(str(e)))
    pg.goto(URL, wait_until="domcontentloaded")
    pg.wait_for_function("typeof P !== 'undefined' && P.length > 1000", timeout=180000)
    pg.wait_for_timeout(3000)

    def pon(sel, v, espera=400):
        n = pg.evaluate(PON, [sel, v])
        if not n:
            raise AssertionError("no existe " + sel)
        pg.wait_for_timeout(espera)

    def vis(expr="p => 1"):
        return pg.evaluate("VIS.filter(%s).length" % expr)

    def solo(tipo):
        pg.evaluate("""t => { document.querySelectorAll('.t').forEach(e => e.checked = e.value === t); aplicar(); }""", tipo)
        pg.wait_for_timeout(500)

    INTERES = """(p => { const c = cvP(p); return /^C-DES-/.test(p.id) || (c.de || 0) >= 100 || (c.pr || 0) >= 50; })"""
    CERRADA = "(p => cvP(p).cc)"

    # ---------- 1. Solo interés deportivo ----------
    solo("c")
    con = vis()
    malas = vis("p => !(%s)(p) && !(%s)(p)" % (INTERES, CERRADA))
    mira("interés deportivo (España y tabla): ninguna cueva sin constancia", malas == 0, "visibles %d, sin constancia %d" % (con, malas))
    pon("#soloDep", False, 8000)
    sin = vis()
    mira("al desmarcar salen también las demás", sin > con, "%d → %d" % (con, sin))
    pon("#soloDep", True, 1000)
    mira("al volver a marcar se recupera el mismo número", vis() == con, "%d / %d" % (vis(), con))

    # Fuera de España: de cerca (Portugal) y de lejos (burbujas)
    EU_MALAS = """(() => { let n = 0, mal = 0; const cs = euCeldas(map.getBounds()); for (const k of cs) for (const {f, m} of (EUC['c:' + k] || []))
      if (f[2] === 'c' && clEU.hasLayer(m)) { n++; const c = cvF(f), t = cvMide(f[13]);
        if (!((c.de || t.de || 0) >= 100 || (c.pr || t.pr || 0) >= 50)) mal++; } return [n, mal]; })()"""
    pg.evaluate("map.setView([39.6, -8.8], 9)")
    pg.wait_for_timeout(8000)
    n, mal = pg.evaluate(EU_MALAS)
    mira("interés deportivo (Portugal de cerca)", mal == 0, "cuevas de fuera en pantalla %d, sin constancia %d" % (n, mal))
    pon("#soloDep", False, 6000)
    n2, _ = pg.evaluate(EU_MALAS)
    mira("Portugal: al desmarcar salen más", n2 > n, "%d → %d" % (n, n2))
    pon("#soloDep", True, 2000)
    pg.evaluate("map.setView([46, 10], 5)")
    pg.wait_for_timeout(5000)
    BURBUJAS = "EUSUB.filter(m => bur.hasLayer(m) && (m._c === 'c' || m._c === 'cn')).reduce((a, m) => [a[0] + m.options.n, a[1] + (m._c === 'cn' ? m.options.n : 0)], [0, 0])"
    n, cn = pg.evaluate(BURBUJAS)
    mira("de lejos: las burbujas no cuentan cuevas sin constancia", cn == 0 and n == pg.evaluate("EUSUB.filter(m => m._c === 'c').reduce((a, m) => a + m.options.n, 0)"), "cuevas en burbujas %d, sin constancia %d" % (n, cn))
    pon("#soloDep", False, 3000)
    n2, _ = pg.evaluate(BURBUJAS)
    mira("de lejos: al desmarcar salen todas", n2 == pg.evaluate("EUSUB.filter(m => m._c === 'c' || m._c === 'cn').reduce((a, m) => a + m.options.n, 0)") and n2 > n, "%d → %d" % (n, n2))
    pon("#soloDep", True, 1000)
    pg.evaluate("map.setView([40, -3.5], 6)")
    pg.wait_for_timeout(1500)

    mira("sin errores de JavaScript", not errores, "; ".join(errores[:5]))
    nav.close()

print("\nRESULTADO:", "TODO BIEN" if not FALLOS else "%d FALLOS: %s" % (len(FALLOS), "; ".join(FALLOS)))
sys.exit(1 if FALLOS else 0)
