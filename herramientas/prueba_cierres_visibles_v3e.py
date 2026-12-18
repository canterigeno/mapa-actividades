"""PRUEBA cuevas-reglas-v3e (2026-12-17): TODA cueva con cierre CONFIRMADO (cvac=cerrado) es visible por defecto en el mapa y en el buscador,
con los filtros de fábrica («Solo interés deportivo» puesto, «Cuevas sin información» quitado), en MODO BLOQUES (trozos/) y en MODO RESPALDO
(datos.json completo, sin trozos). Además conserva GPS y aviso de cerrada con fuente y fecha.
Uso: python -I prueba_cierres_visibles_v3e.py <raiz_repo>   (Playwright del venv E-098, sin red exterior)"""
import sys, threading, functools, http.server
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = sys.argv[1]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache"); super().end_headers()
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=RAIZ))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{srv.server_address[1]}/"
mal = 0
def ok(c, t):
    global mal
    print(("  ✔ " if c else "  ✘ ") + t)
    if not c: mal += 1
JS = r"""() => {
  const cer = P.filter(p => p.t === 'c' && cvP(p).cc);
  if (!$('soloDep').checked || $('sinInfo').checked) return {fabrica: false};
  aplicar();
  const vis = new Set(VIS.map(p => p.id));
  const fold1 = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const sinMapa = cer.filter(p => !vis.has(p.id)).map(p => p.id);
  const sinBusca = cer.filter(p => { const r = busca(fold1(p.n)); return !r.some(x => x.k === 'p' && P[x.i] && P[x.i].id === p.id); }).map(p => p.id);
  const t = P.find(p => p.id === 'C-WP-0004');
  return {fabrica: true, n: cer.length, sinMapa, sinBusca, nd: cer.filter(p => p.nd).length, si: cer.filter(p => p.si).length,
    trois: !!t, troisMapa: t ? vis.has(t.id) : false, troisCerr: t ? cvP(t).cc === 1 : false,
    gps: cer.filter(p => /destination=/.test(ficha(p)) && /Cueva cerrada al p/.test(ficha(p))).length,
    fuenteFecha: cer.filter(p => { const a = cvP(p).ac; return a && a.fecha && a.fuente; }).length};
}"""
def corre(nombre, query):
    print(f"\n== {nombre} ==")
    with sync_playwright() as pw:
        b = pw.chromium.launch(); ctx = b.new_context(service_workers="block", locale="es-ES", bypass_csp=True); pg = ctx.new_page(); err = []
        def ruta(r):
            u = r.request.url
            if not u.startswith("http://127.0.0.1"): return r.abort()
            r.continue_()
        ctx.route("**/*", ruta)
        pg.on("pageerror", lambda e: err.append(str(e)))
        pg.goto(BASE + "index.html" + query, wait_until="domcontentloaded")
        pg.wait_for_function("() => typeof P !== 'undefined' && P.some(p => p.t === 'c' && p.id === 'C-PT-0001') && typeof VIS !== 'undefined' && BI.length > 0", timeout=180000)
        pg.wait_for_timeout(3000)
        r = pg.evaluate(JS)
        ok(r["fabrica"], "filtros de fábrica (Solo interés deportivo puesto, Sin información quitado)")
        ok(r.get("n", 0) >= (4 if not query else 3), f"cuevas con cierre confirmado cargadas: {r.get('n')}")
        if not query:   # las filas de datos-extra/ (Trois-Frères) solo existen en modo bloques; datos.json solo trae las suyas
            ok(r.get("trois") and r["troisCerr"], "Trois-Frères (C-WP-0004) está en la tabla y cerrada")
            ok(r.get("troisMapa"), "Trois-Frères visible en el mapa por defecto")
        ok(not r.get("sinMapa"), f"TODOS los cierres en el mapa por defecto (faltan: {r.get('sinMapa')})")
        ok(not r.get("sinBusca"), f"TODOS los cierres en el buscador por defecto (faltan: {r.get('sinBusca')})")
        ok(r.get("gps") == r.get("n"), f"GPS + aviso de cerrada en todas ({r.get('gps')}/{r.get('n')})")
        ok(r.get("fuenteFecha") == r.get("n"), f"fecha y fuente del estado en todas ({r.get('fuenteFecha')}/{r.get('n')})")
        print(f"  (info: de los cierres, nd={r.get('nd')} sin-info={r.get('si')})")
        ok(not err, "sin errores de JS" + (": " + " | ".join(err) if err else ""))
        b.close()
corre("MODO BLOQUES (trozos/)", "")
corre("MODO RESPALDO (?datos=datos.json, carga completa sin trozos)", "?datos=datos.json")
print(f"\n{mal} FALLOS" if mal else "\nTODO BIEN"); sys.exit(1 if mal else 0)
