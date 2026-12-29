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

    INTERES = """(p => { const c = cvP(p); return !p.nd && (/^C-DES-/.test(p.id) || (c.de || 0) >= 100 || (c.pr || 0) >= 50); })"""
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

    # ---------- 2. Filtros de la tabla: lo que sale es EXACTAMENTE lo que dice la regla ----------
    def igual(nombre, tipo, regla):
        r = pg.evaluate("""([t, regla]) => { const f = eval(regla), esp = new Set(P.filter(p => p.t === t && !(p.si && !cvP(p).cc) && f(p)));
          const hay = new Set(VIS.filter(p => p.t === t)); let sobra = 0, falta = 0; for (const p of hay) if (!esp.has(p)) sobra++; for (const p of esp) if (!hay.has(p)) falta++;
          return [hay.size, sobra, falta]; }""", [tipo, regla])
        mira(nombre, r[1] == 0 and r[2] == 0, "salen %d; sobran %d, faltan %d" % tuple(r))
        return r[0]

    BASE_C = "(p => cvP(p).cc || %s(p))" % INTERES
    solo("c")
    igual("cuevas por defecto", "c", BASE_C)
    pon("#soloTopo", True)
    igual("solo con topografía", "c", "p => p.nt > 0 && %s(p)" % BASE_C)
    pon("#soloTopo", False)
    for ident, k in (("cpr", "pr"), ("cde", "de"), ("cpz", "pz")):
        for desde, hasta, sd in ((60, "", False), ("", 80, False), (10, 200, True), ("", "", True)):
            pg.evaluate(PON, ["#%sD" % ident, str(desde)]); pg.evaluate(PON, ["#%sH" % ident, str(hasta)]); pon("#%sS" % ident, sd)
            regla = """p => { const v = cvP(p).%s, d = %s, h = %s, s = %s; return %s(p) && (v == null ? !s : (d == null || v >= d) && (h == null || v <= h)); }""" % (
                k, desde if desde != "" else "null", hasta if hasta != "" else "null", "true" if sd else "false", BASE_C)
            igual("cueva %s desde=%s hasta=%s excluir sin dato=%s" % (k, desde or "-", hasta or "-", sd), "c", regla)
        pg.evaluate(PON, ["#%sD" % ident, ""]); pg.evaluate(PON, ["#%sH" % ident, ""]); pon("#%sS" % ident, False)
    for ident, k in (("ccu", "cu"), ("cag", "ag"), ("cpe", "pe"), ("cto", "to"), ("ctv", "tv")):
        for v in pg.evaluate("[...document.getElementById('%s').options].map(o => o.value)" % ident):
            for sd in (False, True):
                pg.evaluate(PON, ["#" + ident, v]); pon("#%sS" % ident, sd)
                regla = "p => { const x = cvP(p).%s, v = '%s'; return %s(p) && (x == null ? !%s : !v || (v === 's') === (x === 1)); }" % (k, v, BASE_C, "true" if sd else "false")
                igual("cueva %s=%s excluir sin dato=%s" % (k, v or "cualquiera", sd), "c", regla)
        pg.evaluate(PON, ["#" + ident, ""]); pon("#%sS" % ident, False)

    def casillas(clase, tipo, campo, extra="p => true"):
        vals = pg.evaluate("[...document.querySelectorAll('.%s')].map(e => e.value)" % clase)
        for v in vals:
            pg.evaluate("([c, v]) => { document.querySelectorAll('.' + c).forEach(e => e.checked = e.value === v); aplicar(); }", [clase, v])
            pg.wait_for_timeout(200)
            igual("%s solo «%s»" % (clase, v or "vacío"), tipo, "p => %s === %r && (%s)(p)" % (campo, v, extra))
        pg.evaluate("c => { document.querySelectorAll('.' + c).forEach(e => e.checked = false); aplicar(); }", clase)
        pg.wait_for_timeout(200)
        mira("%s: sin ninguna marcada no sale nada" % clase, vis("p => p.t === '%s'" % tipo) == 0)

    def marca_todas(clase, antes):
        pg.evaluate("([c, a]) => { document.querySelectorAll('.' + c).forEach(e => e.checked = a.includes(e.value)); aplicar(); }", [clase, antes])
        pg.wait_for_timeout(200)

    def marcadas(clase):
        return pg.evaluate("[...document.querySelectorAll('.%s:checked')].map(e => e.value)" % clase)

    for clase, tipo, campo in (("lv", "b", "(p.lv || '?')"), ("k", "f", "p.K"), ("re", "r", "p.ek")):
        solo(tipo)
        antes = marcadas(clase)
        casillas(clase, tipo, campo)
        marca_todas(clase, antes)

    solo("p")
    for clase, campo in (("pt", "p.pt"), ("pg", "p.pg")):
        antes = marcadas(clase)
        otra = "pg" if clase == "pt" else "pt"
        casillas(clase, "p", campo, "p => %r.includes(p.%s)" % (marcadas(otra), otra))
        marca_todas(clase, antes)

    # Barrancos: tiempos, combinación y rápel, con y sin «incluir sin dato»
    solo("b")
    for inc in (True, False):
        pon("#incSin", inc)
        j = "true" if inc else "false"
        igual("barrancos sin más filtros, incluir sin dato=%s" % inc, "b", "p => true")
        for ident, campo in (("vmax", "V"), ("amax", "A"), ("ret", "tr"), ("apx", "ta"), ("dsc", "td")):
            for v in [o for o in pg.evaluate("[...document.getElementById('%s').options].map(o => o.value)" % ident) if o != ""][:6]:
                pon("#" + ident, v, 200)
                cmp_ = ("p.tr === 0" if float(v) == 0 else "p.tr < %s" % v) if ident == "ret" else "p.%s <= %s" % (campo, v)
                igual("barranco %s=%s incluir sin dato=%s" % (ident, v, inc), "b", "p => p.%s == null ? %s : %s" % (campo, j, cmp_))
            pon("#" + ident, "", 200)
        for ident, quiero in (("sinComb", "!"), ("conComb", "")):
            pon("#" + ident, True, 200)
            igual("barranco %s incluir sin dato=%s" % (ident, inc), "b",
                  "p => p.comb ? %s(!p.comb.startsWith('s')) : %s" % ("!" if ident == "conComb" else "", j))
            pon("#" + ident, False, 200)
    pon("#incSin", True)
    for d, h, sd in ((20, "", False), ("", 30, False), (10, 40, True)):
        pg.evaluate(PON, ["#rdesde", str(d)]); pg.evaluate(PON, ["#rhasta", str(h)]); pon("#rSin", sd)
        igual("rápel desde=%s hasta=%s excluir sin dato=%s" % (d or "-", h or "-", sd), "b",
              "p => p.rm == null ? !%s : (%s == null || p.rm >= %s) && (%s == null || p.rm <= %s)" % (
                  "true" if sd else "false", d or "null", d or "null", h or "null", h or "null"))
    pg.evaluate(PON, ["#rdesde", ""]); pg.evaluate(PON, ["#rhasta", ""]); pon("#rSin", False)

    # Buscador de texto, combinado con cuevas
    solo("c")
    pon("#q", "torca", 800)
    igual("texto «torca» con cuevas", "c", "p => (p.n + ' ' + p.z + ' ' + p.pr + ' ' + p.cc).toLowerCase().includes('torca') && %s(p)" % BASE_C)
    pon("#q", "", 800)

    # ---------- 3. Fuera de España (de cerca) y radio ----------
    PINTADAS = """(() => { const o = []; for (const k of euCeldas(map.getBounds())) for (const pre of ['c:', 'a:']) for (const {f, m} of (EUC[pre + k] || []))
      if (clEU.hasLayer(m)) o.push(f); return o; })()"""

    def eu(nombre, regla, hay_algo=True):
        r = pg.evaluate("""([p, regla]) => { const f = eval(regla), pint = new Set(eval(p)); const b = map.getBounds(); let sobra = 0, falta = 0, tot = 0;
          for (const x of pint) if (!f(x)) sobra++;
          for (const k of euCeldas(b)) for (const {f: x, g} of (EUC['c:' + k] || [])) if (x[2] !== 'h' && geoOk(g) && f(x)) { tot++; if (!pint.has(x)) falta++; }
          return [pint.size, sobra, falta]; }""", [PINTADAS, regla])
        mira(nombre, r[1] == 0 and r[2] == 0 and (r[0] > 0 or not hay_algo), "salen %d; sobran %d, faltan %d" % tuple(r))

    def vista(lat, lon, z):
        pg.evaluate("([a, o, z]) => map.setView([a, o], z)", [lat, lon, z])
        pg.wait_for_timeout(6000)

    for tipo, lat, lon, z in (("c", 39.6, -8.8, 9), ("b", 32.75, -16.95, 10), ("f", 40.3, -7.6, 8), ("p", 39.6, -8.8, 9), ("r", 40.3, -7.6, 9)):
        solo(tipo)
        vista(lat, lon, z)
        letras = {"c": "c", "b": "b", "f": "f", "p": "ka", "r": "rl"}[tipo]
        base = "x => %r.includes(x[2])" % letras
        if tipo == "c":
            base = "x => x[2] === 'c' && !euND(x) && (cvInteres(cvF(x)) || cvInteres(cvMide(x[13])))"
        eu("fuera de España, solo «%s»" % tipo, base, hay_algo=tipo != "c")
        if tipo == "c":
            pon("#soloDep", False, 6000)
            eu("fuera de España, cuevas sin la casilla", "x => x[2] === 'c'")
            pg.evaluate(PON, ["#cdeD", "50"]); pon("#cdeS", True, 2000)
            eu("fuera de España, cuevas desarrollo ≥ 50 y sin dato fuera", "x => x[2] === 'c' && cvF(x).de >= 50", hay_algo=False)
            pg.evaluate(PON, ["#cdeD", ""]); pon("#cdeS", False, 2000)
            pon("#soloTopo", True, 2000)
            mira("fuera de España, «solo con topografía» no enseña cuevas sin topo", pg.evaluate("(%s).filter(x => x[2] === 'c').length" % PINTADAS) == 0)
            pon("#soloTopo", False, 2000)
            pon("#soloDep", True, 3000)

    # Radio alrededor de un punto: nada fuera del radio, y todo lo de dentro
    solo("b")
    vista(42.6, 0.1, 8)
    pg.evaluate("() => { CEN = L.latLng(42.6, 0.1); document.getElementById('radSin').checked = false; const r = document.getElementById('rad'); r.value = 30; aplicar(); }")
    pg.wait_for_timeout(2000)
    r = pg.evaluate("""(() => { const R = num($('rad').value), d = p => distKm(CEN.lat, CEN.lng, p.la, p.lo), hay = VIS.filter(p => p.t === 'b');
      return [R, hay.length, hay.filter(p => d(p) > R).length, P.filter(p => p.t === 'b' && d(p) <= R && !p.si).length]; })()""")
    mira("radio: barrancos dentro de %s km y ninguno de fuera" % r[0], r[2] == 0 and r[1] == r[3] and r[1] > 0, "salen %d, fuera %d, esperados %d" % (r[1], r[2], r[3]))
    pg.evaluate("() => { CEN = null; document.getElementById('radSin').checked = true; aplicar(); }")

    mira("sin errores de JavaScript", not errores, "; ".join(errores[:5]))
    nav.close()

print("\nRESULTADO:", "TODO BIEN" if not FALLOS else "%d FALLOS: %s" % (len(FALLOS), "; ".join(FALLOS)))
sys.exit(1 if FALLOS else 0)
