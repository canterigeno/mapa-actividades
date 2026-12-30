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
  if (e.type === 'checkbox') e.checked = !!v; else { e.value = v; if (e.tagName === 'SELECT' && e.value !== String(v)) throw new Error(sel + ' no tiene la opción ' + v); }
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
            base = "x => x[2] === 'c' && !euND(x) && [cvF(x), cvMide(x[13])].some(c => (c.de || 0) >= 100 || (c.pr || 0) >= 50)"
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

    # ---------- 4. Escalada, nieve, agua y duchas, lugar y combinaciones ----------
    def apaga():
        pg.evaluate("""() => { document.querySelectorAll('.t, .cap, .act').forEach(e => { if (e.checked) { e.checked = false; e.dispatchEvent(new Event('change', {bubbles: true})); } }); aplicar(); }""")
        pg.wait_for_timeout(600)

    def casilla(sel, on=True, espera=600):
        pg.evaluate("""([s, on]) => { const e = document.querySelector(s); e.checked = on; e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); aplicar(); }""", [sel, on])
        pg.wait_for_timeout(espera)

    apaga()
    pg.evaluate("map.setView([40, -3.5], 6)")
    # Escalada
    casilla(".act[value='s']", True, 1000)
    pg.wait_for_function("Y.some(y => y.y === 'z') && clZ.getLayers().length > 100", timeout=120000)
    pg.wait_for_timeout(3000)
    mira("lector de grados", pg.evaluate("[zGn('4'), zGn('6a'), zGn('6b+'), zGn('7c'), zGn('5+', 1)]") == [40, 60, 64, 76, 51], str(pg.evaluate("[zGn('4'), zGn('6a'), zGn('6b+'), zGn('7c'), zGn('5+', 1)]")))
    ZON = "clZ.getLayers().map(m => m._y)"

    def zonas(nombre, regla):
        r = pg.evaluate("""regla => { const f = eval(regla), sin = document.getElementById('escSin').checked, hay = new Set(clZ.getLayers().map(m => m._y));
          const esp = Y.filter(y => y.y === 'z' && !(y.oc && !sin) && f(y)); let falta = 0, sobra = hay.size; for (const y of esp) if (hay.has(y)) sobra--; else falta++;
          return [hay.size, sobra, falta]; }""", regla)
        mira(nombre, r[1] == 0 and r[2] == 0, "salen %d; sobran %d, faltan %d" % tuple(r))

    zonas("escalada sin filtros", "y => true")
    casilla("#escSin")
    zonas("escalada con zonas sin datos", "y => true")
    casilla("#escSin", False)
    for inc in (True, False):
        casilla("#zInc", inc)
        j = "true" if inc else "false"
        tx = "incluir sin dato=%s" % inc
        for v in ("d", "c", "b"):
            casilla(".zes[value='%s']" % v)
            zonas("escalada tipo %s, %s" % (v, tx), "y => y.es ? String(y.es).includes('%s') : %s" % (v, j))
            casilla(".zes[value='%s']" % v, False)
        for d, h in (("5", ""), ("", "6a"), ("6a", "7a")):
            pg.evaluate(PON, ["#zgD", d]); pon("#zgH", h, 600)
            zonas("escalada grado %s a %s, %s" % (d or "-", h or "-", tx),
                  "y => { const a = zGn(y.gmin), b = zGn(y.gmax, 1) ?? a, a2 = a ?? b; if (a2 == null) return %s; return %s && %s; }" % (
                      j, "a2 <= zGn('%s', 1)" % h if h else "true", "b >= zGn('%s')" % d if d else "true"))
        pg.evaluate(PON, ["#zgD", ""]); pon("#zgH", "", 600)
        pon("#zNv", "50", 600); zonas("escalada ≥ 50 vías, %s" % tx, "y => y.nv > 0 ? y.nv >= 50 : %s" % j); pon("#zNv", "", 600)
        pon("#zLm", "100", 600); zonas("escalada vía ≥ 100 m, %s" % tx, "y => parseFloat(y.lm) > 0 ? parseFloat(y.lm) >= 100 : %s" % j); pon("#zLm", "", 600)
        for o in ("S", "N"):
            casilla(".zor[value='%s']" % o)
            zonas("escalada orientación %s, %s" % (o, tx), "y => { const s = zOris(y.ori); return s ? s.has('%s') : %s; }" % (o, j))
            casilla(".zor[value='%s']" % o, False)
        for v, re_ in (("caliza", "caliz"), ("granito", "grani")):
            pon("#zRoca", v, 600)
            zonas("escalada roca %s, %s" % (v, tx), "y => { const r = zRo(y.ro).toLowerCase(); return r ? r.includes('%s') : %s; }" % (re_, j))
            pon("#zRoca", "", 600)
    casilla("#zInc", True)

    # Nieve: con cada filtro, lo que sale es un subconjunto de lo que salía y cumple la regla
    MON = "clM.getLayers()"

    def nieve(act, ident, valor, regla):
        for inc in (True, False):
            casilla("#nv%s_inc" % act, inc, 200)
            if valor is True:
                casilla(ident, True)
            else:
                pon(ident, valor, 600)
            r = pg.evaluate("""([regla, inc, base]) => { const f = eval(regla), hay = new Set(clM.getLayers()), esp = base.map(i => YMK[i]).filter(m => f(nvDat(m._y), inc, m._y));
              let falta = 0, sobra = hay.size; for (const m of esp) if (hay.has(m)) sobra--; else falta++; return [hay.size, sobra, falta, base.length]; }""", [regla, inc, BASE])
            mira("nieve %s %s=%s, incluir sin dato=%s" % (act, ident, valor, inc), r[1] == 0 and r[2] == 0, "salen %d de %d; sobran %d, faltan %d" % (r[0], r[3], r[1], r[2]))
            if valor is True:
                casilla(ident, False)
            else:
                pon(ident, "", 600)
        casilla("#nv%s_inc" % act, True, 200)

    def ov(expr, cond):   # «tiene el dato y cumple» o «no lo tiene y se incluyen»
        return "(o, inc) => (%s) != null ? (%s) : inc" % (expr, cond)

    # «Evitar las orientaciones peligrosas del boletín de hoy»: la regla lee aludes-hoy.json por su cuenta
    pg.wait_for_function("window.cmAludes && cmAludes.hayBoletin() !== undefined", timeout=120000)
    pg.evaluate("async () => { window.__paq = await (await fetch('aludes-hoy.json', {cache: 'no-store'})).json(); }")
    EVITAR = """(o, inc, y) => { const s = cmAludes.estado(+y.la, +y.lo); if (!s.vigente) return true;
      const e = __paq.b[s.vigente.src][s.id].find(x => x.d === s.vigente.d); if (e.n < 2) return true;
      const oe = document.documentElement.lang === 'en' ? 'W' : 'O', asp = new Set(), cotas = []; (e.asr || []).forEach(a => asp.add(a));
      for (const p of e.pr || []) { if (/favourable|no_distinct/.test(p[0])) continue; (p[1] || []).forEach(a => asp.add(a)); cotas.push(/^[0-9]+$/.test(String(p[2] || '')) ? +p[2] : null); }
      if (!asp.size) return true;
      if (cotas.length && !cotas.includes(null) && o.am != null && o.am < Math.min(...cotas)) return true;
      if (!o.or || !o.or.size) return inc;
      return ![...asp].some(a => o.or.has(a.replace('W', oe))); }"""

    apaga()
    for act in ("e", "r", "a", "c", "h"):
        casilla(".act[value='%s']" % act, True, 1000)
        pg.wait_for_function("clM.getLayers().length > 0", timeout=120000)
        pg.wait_for_timeout(3000)
        BASE = pg.evaluate("clM.getLayers().map(m => YMK.indexOf(m))")
        mira("nieve %s: hay rutas" % act, len(BASE) > 0, "%d" % len(BASE))
        nieve(act, "#nv%s_d1" % act, "600", ov("o.dn", "o.dn >= 600"))
        nieve(act, "#nv%s_d2" % act, "800", ov("o.dn", "o.dn <= 800"))
        nieve(act, "#nv%s_am" % act, "2000", ov("o.am", "o.am >= 2000"))
        nieve(act, ".nv%sor[value='N']" % act, True, ov("o.or", "o.or.has('N')"))
        for suf, campo, op in (("ex", "ex", "<="), ("co", "co", "<="), ("g1", "glob", ">="), ("g2", "glob", "<=")):
            ident = "#nv%s_%s" % (act, suf)
            vals_ = pg.evaluate("s => { const e = document.querySelector(s); return e ? [...e.options].map(o => o.value).filter(v => v !== '') : []; }", ident)
            if vals_:
                v = vals_[len(vals_) // 2]
                nieve(act, ident, v, ov("o.%s" % campo, "o.%s %s %s" % (campo, op, float(v))))
        if act == "e":
            nieve(act, "#nve_t1", "3.1", ov("o.topo", "o.topo >= 3.1"))
            nieve(act, ".nvEniv[value='1']", True, ov("nvNivE(o)", "nvNivE(o) === 1"))
        if act == "r":
            nieve(act, ".nvRniv[value='0']", True, ov("nvNivR(o)", "nvNivR(o) === 0"))
        if act == "h":
            nieve(act, "#nvh_w1", "3", ov("o.wi", "o.wi >= 3"))
        casilla(".act[value='%s']" % act, False, 600)

    # Agua, vaciado y duchas
    apaga()
    for cap in ("a", "s", "h"):
        casilla(".cap[value='%s']" % cap, True, 1000)
    pg.wait_for_function("X.length > 1000 && clA.getLayers().length > 0", timeout=120000)
    pg.wait_for_timeout(3000)

    def agua(nombre):
        r = pg.evaluate("""() => { const C = {f: 'a', g: 'a', d: 'a', m: 'a', x: 'a', v: 's', h: 'h'}, on = c => [...document.querySelectorAll('.' + c + ':checked')].map(e => e.value);
          const cap = on('cap'), xk = on('xk'), xg = on('xg'), pl = document.getElementById('duPlaya').checked, pr = document.getElementById('duProb').checked;
          const esp = X.filter(x => cap.includes(C[x.k]) && xk.includes(x.k) && (!'vdh'.includes(x.k) || xg.includes(x.pg || '?')) && !(x.k === 'h' && x.ex && x.ex[6] === 'y' && !pl) && !(x.k === 'h' && !pr && duP(x)));
          return [clA.getLayers().length + clS.getLayers().length + clH.getLayers().length, esp.length]; }""")
        mira(nombre, r[0] == r[1], "salen %d, esperados %d" % tuple(r))
        return r[0]

    total = agua("agua, vaciado y duchas")
    for k in pg.evaluate("[...document.querySelectorAll('.xk')].map(e => e.value)"):
        antes = pg.evaluate("v => document.querySelector(`.xk[value='${v}']`).checked", k)
        casilla(".xk[value='%s']" % k, not antes); agua("agua: cambiar la casilla %s" % k); casilla(".xk[value='%s']" % k, antes)
    for v in ("g", "p", "?"):
        casilla(".xg[value='%s']" % v, False); agua("agua: sin el pago «%s»" % v); casilla(".xg[value='%s']" % v, True)
    casilla("#duPlaya"); agua("duchas de playa incluidas"); casilla("#duPlaya", False)
    casilla("#duProb", False); agua("duchas probables fuera"); casilla("#duProb", True)
    mira("agua: al volver a las casillas de partida, mismo número", agua("agua: estado de partida") == total)
    for cap in ("a", "s", "h"):
        casilla(".cap[value='%s']" % cap, False, 400)

    # Combinaciones: juntar tipos suma exactamente, y las capas no cambian la tabla
    apaga()
    tipos = pg.evaluate("[...document.querySelectorAll('.t')].map(e => e.value)")
    uno = {}
    for t in tipos:
        casilla(".t[value='%s']" % t); uno[t] = vis(); casilla(".t[value='%s']" % t, False)
    for t in tipos:
        casilla(".t[value='%s']" % t)
    juntos = vis()
    mira("combinación: todos los tipos = suma de cada uno", juntos == sum(uno.values()) and juntos > 0, "%d = %s" % (juntos, "+".join("%s:%d" % x for x in uno.items())))
    casilla(".act[value='s']"); casilla(".cap[value='a']")
    pg.wait_for_timeout(2000)
    mira("combinación: escalada y agua no cambian los puntos de la tabla", vis() == juntos, "%d / %d" % (vis(), juntos))
    casilla(".act[value='s']", False); casilla(".cap[value='a']", False)

    # Lugar: provincia, país y varios países
    pg.wait_for_function("GEO.L && P.some(p => p.g != null)", timeout=120000)

    def lugar(k, nombres):
        pg.evaluate("""([k, ns]) => { GSEL.p.clear(); GSEL.r.clear(); GSEL.m.clear(); const L0 = GEO.L, l = k === 'p' ? L0.paises : L0.regiones;
          for (const n of ns) { const i = l.findIndex(x => x[1] === n); if (i < 0) throw new Error('no existe ' + n); GSEL[k].add(i); } geoCambia(); }""", [k, nombres])
        pg.wait_for_timeout(5000)
        return vis()

    n = lugar("r", ["Huesca"])
    fuera = vis("p => !(p.la > 41.2 && p.la < 43.1 && p.lo > -1.2 && p.lo < 0.8)")
    mira("lugar: provincia de Huesca, nada de fuera", n > 100 and fuera == 0, "salen %d, fuera del recuadro %d" % (n, fuera))
    es = lugar("p", ["España"])
    pt = lugar("p", ["Portugal"])
    fuera = vis("p => !(p.lo < -6 && ((p.la > 36.8 && p.la < 42.3) || p.la < 34))")
    pint = pg.evaluate("clEU.getLayers().length")
    mal = pg.evaluate("clEU.getLayers().filter(m => { const l = m.getLatLng(); return !(l.lng < -6 && ((l.lat > 36.8 && l.lat < 42.3) || l.lat < 34)); }).length")
    mira("lugar: Portugal, nada de fuera (tabla y OSM)", pint > 100 and fuera == 0 and mal == 0, "tabla %d (fuera %d), OSM %d (fuera %d)" % (pt, fuera, pint, mal))
    los2 = lugar("p", ["España", "Portugal"])
    mira("lugar: España + Portugal = suma", los2 == es + pt and es > 0, "%d = %d + %d" % (los2, es, pt))
    pg.evaluate("document.getElementById('geoX').click()")
    pg.wait_for_timeout(3000)
    mira("lugar: al quitarlo vuelve todo", vis() == juntos, "%d / %d" % (vis(), juntos))

    # ---------- 5. Lo que quedaba: esquí de pista y nórdico, resto de escalada y nieve, y «servicios y condiciones» ----------
    def tabla(nombre, t, regla):
        r = pg.evaluate("""([t, regla]) => { const f = eval(regla), esp = new Set(P.filter(p => p.t === t && !(p.si && !cvP(p).cc) && f(p))), hay = new Set(VIS.filter(p => p.t === t));
          let sobra = 0, falta = 0; for (const p of hay) if (!esp.has(p)) sobra++; for (const p of esp) if (!hay.has(p)) falta++; return [hay.size, sobra, falta]; }""", [t, regla])
        mira(nombre, r[1] == 0 and r[2] == 0, "salen %d; sobran %d, faltan %d" % tuple(r))

    apaga()
    for t, pref in (("n", "nvn"), ("u", "nvu")):
        casilla(".t[value='%s']" % t)
        for inc in (True, False):
            casilla("#%s_inc" % pref, inc)
            j = "true" if inc else "false"
            for suf, campo, v in (("km", "V", 10), ("al", "A", 1500)):
                pon("#%s_%s" % (pref, suf), str(v), 600)
                tabla("esquí %s %s ≥ %d, incluir sin dato=%s" % (t, suf, v, inc), t, "p => p.%s != null && p.%s !== '' ? +p.%s >= %d : %s" % (campo, campo, campo, v, j))
                pon("#%s_%s" % (pref, suf), "", 600)
            if t == "u":
                casilla("#nvu_neg")
                tabla("esquí alpino con pistas negras, incluir sin dato=%s" % inc, t, "p => p.C ? /\\bnegras [1-9]/.test(p.C) : %s" % j)
                casilla("#nvu_neg", False)
            else:
                for s in pg.evaluate("[...document.querySelectorAll('.nvNsv')].map(e => e.value)"):
                    casilla(".nvNsv[value='%s']" % s)
                    tabla("esquí nórdico servicio %s, incluir sin dato=%s" % (s, inc), t, "p => { const v = nnSv(p, '%s'); return v != null ? v : %s; }" % (s, j))
                    casilla(".nvNsv[value='%s']" % s, False)
        casilla("#%s_inc" % pref, True)
        casilla(".t[value='%s']" % t, False)

    casilla(".act[value='s']", True, 3000)
    for inc in (True, False):
        casilla("#zInc", inc)
        j = "true" if inc else "false"
        casilla("#zVl")
        zonas("escalada de vías largas, incluir sin dato=%s" % inc, "y => y.es || y.lm ? String(y.es || '').includes('l') || parseFloat(y.lm) >= 60 : %s" % j)
        casilla("#zVl", False)
    casilla("#zInc", True)
    casilla("#zCq")
    zonas("escalada solo con croquis", "y => !!zDat(y).cq")
    casilla("#zCq", False)
    pon("#zReg", "sin", 600)
    zonas("escalada sin prohibidas ni restringidas", "y => !['r', 'n'].includes(zRegK(zDat(y).reg))")
    pon("#zReg", "con", 600)
    zonas("escalada solo con regulación", "y => !!zRegK(zDat(y).reg)")
    pon("#zReg", "", 600)
    casilla(".act[value='s']", False)

    for act in ("e", "r", "a", "c", "h"):
        casilla(".act[value='%s']" % act, True, 2000)
        BASE = pg.evaluate("clM.getLayers().map(m => YMK.indexOf(m))")
        COB = pg.evaluate("a => (nvCob() || {})[a] || {}", act)
        def sincob(k, regla):
            return "(o, inc) => true" if COB.get(k) is False else regla
        opciones = pg.evaluate("s => { const e = document.querySelector(s); return e ? [...e.options].map(o => o.value).filter(v => v !== '') : []; }", "#nv%s_rg" % act)
        for v in opciones:
            nieve(act, "#nv%s_rg" % act, v, "(o, inc) => %s" % ("!o.reg" if v == "sin" else "!!o.reg"))
        if pg.evaluate("s => !!document.querySelector(s)", "#nv%s_1d" % act):
            nieve(act, "#nv%s_1d" % act, True, sincob("d1", ov("o.d1", "!!o.d1")))
        if act == "r":
            nieve(act, "#nvr_km", "8", sincob("km", ov("o.km", "o.km <= 8")))
            nieve(act, "#nvr_du", "4", sincob("du", ov("o.du", "o.du <= 4")))
            nieve(act, "#nvr_ci", True, sincob("ci", ov("o.ci", "!!o.ci")))
            nieve(act, "#nvr_fam", True, "(o, inc) => nvNivR(o) != null && (nvNivR(o) > 0 || o.dn != null) ? nvNivR(o) === 0 && o.dn <= 400 : inc")
        if act == "h":
            op = pg.evaluate("[...document.querySelectorAll('#nvh_m option')].map(o => o.value).filter(v => v !== '')")
            if op:
                v = op[len(op) // 2]
                nieve(act, "#nvh_m", v, ov("o.m", "o.m <= %s" % float(v)))
            for v in pg.evaluate("[...document.querySelectorAll('.nvHtp')].map(e => e.value)"):
                nieve(act, ".nvHtp[value='%s']" % v, True, ov("o.htp", "o.htp === '%s'" % v))
        if pg.evaluate("s => { const c = document.querySelector(s); return !!c && !c.disabled; }", "#nv%s_ev" % act):
            ocultas = pg.evaluate("([r, b]) => { const f = eval(r); return [false, true].map(inc => b.filter(i => !f(nvDat(YMK[i]._y), inc, YMK[i]._y)).length); }", [EVITAR, BASE])
            print("     evitar orientaciones (%s): la regla oculta %d sin dato incluido=no y %d con sí, de %d" % (act, ocultas[0], ocultas[1], len(BASE)))
            nieve(act, "#nv%s_ev" % act, True, EVITAR)
        else:
            print("     evitar orientaciones (%s): sin casilla activa, no se prueba" % act)
        casilla(".act[value='%s']" % act, False)

    # «Servicios y condiciones»: sin dato se ve (apagado); con «ocultar» solo quedan los que lo cumplen
    for t in ("p", "b", "c", "f"):
        casilla(".t[value='%s']" % t)
        base = pg.evaluate("t => VIS.filter(p => p.t === t).map(p => P.indexOf(p))", t)
        for k in pg.evaluate("t => [...document.querySelectorAll(`.atc[data-t='${t}']`)].map(e => e.dataset.k)", t):
            for oc in (False, True):
                casilla(".atoc[data-t='%s']" % t, oc, 200)
                casilla(".atc[data-t='%s'][data-k='%s']" % (t, k))
                r = pg.evaluate("""([t, k, oc, base]) => { const esp = base.filter(i => { const v = P[i].at && P[i].at[k]; return v !== 0 && !(oc && v == null); });
                  const hay = new Set(VIS.filter(p => p.t === t)); return [hay.size, esp.filter(i => hay.has(P[i])).length, esp.length]; }""", [t, k, oc, base])
                mira("servicios %s «%s», ocultar sin dato=%s" % (t, k, oc), r[0] == r[1] == r[2], "salen %d, esperados %d de %d" % (r[0], r[2], len(base)))
                casilla(".atc[data-t='%s'][data-k='%s']" % (t, k), False, 200)
        casilla(".atoc[data-t='%s']" % t, False, 200)
        casilla(".t[value='%s']" % t, False)

    mira("sin errores de JavaScript", not errores, "; ".join(errores[:5]))
    nav.close()

print("\nRESULTADO:", "TODO BIEN" if not FALLOS else "%d FALLOS: %s" % (len(FALLOS), "; ".join(FALLOS)))
sys.exit(1 if FALLOS else 0)
