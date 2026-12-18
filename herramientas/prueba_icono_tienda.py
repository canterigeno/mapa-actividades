"""PRUEBA M10 (2026-12-17): icono de TIENDA en zonas de acampada «no aptas para pernocta en furgoneta».
Uso: python -I prueba_icono_tienda.py <raiz_repo>   (Playwright, sin red exterior)"""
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
url = f"http://127.0.0.1:{srv.server_address[1]}/index.html"
mal = 0
def ok(c, t):
    global mal
    print(("  ✔ " if c else "  ✘ ") + t)
    if not c: mal += 1

JS = r"""() => {
  const tienda = h => /M10 2\.2 18\.8 17\.6H1\.2z/.test(h || ''), van = h => /<svg viewBox="0 0 26 18"/.test(h || '');
  const H = p => (marcador(p).options.icon.options.html || '');
  const ifcn = P.filter(p => /^P-IFCN-/.test(p.id)), cam = P.filter(p => p.t === 'p' && p.pt === 'cam').slice(0, 100);
  const nat = P.filter(p => p.t === 'p' && p.pt === 'nat' && !/no apta para pernocta en furgoneta/i.test(p.restr || '')).slice(0, 300);
  const ac = P.filter(p => p.t === 'p' && p.pt === 'ac').slice(0, 300);
  return {nI: ifcn.length, iT: ifcn.filter(p => tienda(H(p)) && !van(H(p))).length, nC: cam.length, cT: cam.filter(p => tienda(H(p))).length,
    nN: nat.length, nV: nat.filter(p => van(H(p))).length, nA: ac.length, aV: ac.filter(p => van(H(p))).length,
    osm: tienda(H(P.find(p => p.id === 'P-OSMM-0001')))};
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch(); ctx = b.new_context(service_workers="block", locale="es-ES", bypass_csp=True); pg = ctx.new_page(); err = []
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("http://127.0.0.1") else r.abort())
    pg.on("pageerror", lambda e: err.append(str(e)))
    pg.goto(url, wait_until="domcontentloaded")
    pg.wait_for_function("() => typeof P !== 'undefined' && P.some(p => p.id === 'P-IFCN-0021')", timeout=120000)
    r = pg.evaluate(JS)
    ok(r["nI"] == 21 and r["iT"] == 21, f"21 zonas IFCN: tienda y no furgoneta ({r['iT']}/{r['nI']})")
    ok(r["osm"], "camping Ribeira da Janela: tienda")
    ok(r["nC"] > 0 and r["cT"] == r["nC"], f"campings de siempre con tienda ({r['cT']}/{r['nC']})")
    ok(r["nN"] == 0 or r["nV"] == r["nN"], f"naturales sin la frase conservan furgoneta ({r['nV']}/{r['nN']})")
    ok(r["nA"] > 0 and r["aV"] == r["nA"], f"áreas de autocaravanas conservan furgoneta ({r['aV']}/{r['nA']})")
    ok(not err, "sin errores de JS" + (": " + " | ".join(err) if err else ""))
    b.close()
print(f"\n{mal} FALLOS" if mal else "\nTODO BIEN"); sys.exit(1 if mal else 0)
