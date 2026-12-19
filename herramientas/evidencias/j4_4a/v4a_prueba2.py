import sys, os, json, threading, http.server, functools
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright
RAIZ = r"D:\Trabajo-Claude\E-056-JUNTA"
OUT = os.path.join(RAIZ, "herramientas", "evidencias", "j4_4a")
os.makedirs(OUT, exist_ok=True)
MODO = {"v": "normal"}

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def log_message(s, *a): pass
    def end_headers(s): s.send_header("Cache-Control", "no-cache"); super().end_headers()
    def do_GET(s):
        if MODO["v"] == "respaldo" and s.path.startswith("/trozos/"):
            s.send_response(404); s.end_headers(); return
        if MODO["v"] == "corrupto" and s.path.startswith("/trozos/"):
            s.send_response(404); s.end_headers(); return
        if MODO["v"] == "corrupto" and s.path.startswith("/respaldo-extra"):
            b = b'{"v":1,"cols":["id","t"],"rows":[["C-K'; s.send_response(200); s.send_header("Content-Type","application/json"); s.send_header("Content-Length",str(len(b))); s.end_headers(); s.wfile.write(b); return
        if MODO["v"] == "sinextra" and (s.path.startswith("/trozos/") or s.path.startswith("/respaldo-extra")):
            s.send_response(404); s.end_headers(); return
        super().do_GET()

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_address[1]}"
res = {}
JS = """() => P.filter(p => !p.x).map(p => [p.id, p.gi, p.g == null ? null : p.g, p.la, p.lo, !!(typeof cvP==='function' && p.t==='c' && cvP(p).cc)])"""
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for modo in ["normal", "respaldo", "sinextra", "corrupto"]:
        MODO["v"] = modo
        ctx = b.new_context(service_workers="block", locale="es-ES", viewport={"width": 1280, "height": 860})
        pg = ctx.new_page(); err = []
        pg.on("pageerror", lambda e: err.append(str(e)))
        pg.goto(base + "/index.html?pruebas", wait_until="domcontentloaded")
        pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=240000)
        pg.wait_for_timeout(4000)  # deja que termine geoIdx('T') en respaldo
        filas = pg.evaluate(JS)
        res[modo] = {"filas": filas, "err": err}
        if modo in ("normal", "respaldo"):
            ids70 = json.load(open(os.path.join(RAIZ, "respaldo-extra.json"), encoding="utf-8"))
            ci = ids70["cols"].index("id")
            ids70 = [r[ci] for r in ids70["rows"]]
            res["ids70"] = ids70
            txt = {}
            for id_ in ids70:
                t = pg.evaluate("""async (id) => { const p = P.find(x => x.id === id); if (!p) return null; fichaDe(p); await new Promise(r => setTimeout(r, 250)); const e = [...document.querySelectorAll('.pop')].pop(); return e ? e.innerText : ''; }""", id_)
                txt[id_] = t
            res["txt_" + modo] = txt
            if modo == "respaldo": pg.screenshot(path=os.path.join(OUT, "respaldo_ficha.png"))
        ctx.close()
    b.close()

def mapa(m): return {f[0]: f for f in res[m]["filas"]}
N, R, S = mapa("normal"), mapa("respaldo"), mapa("sinextra")
print("normal", len(N), "respaldo", len(R), "sin extra", len(S))
solo_n = sorted(set(N) - set(R)); solo_r = sorted(set(R) - set(N))
print("en normal y no en respaldo:", len(solo_n), solo_n[:10], "| en respaldo y no en normal:", len(solo_r), solo_r[:10])
print("70 salen en respaldo:", all(i in R for i in res["ids70"]), "| ausentes:", [i for i in res["ids70"] if i not in R][:5])
print("70 salen en normal:", all(i in N for i in res["ids70"]))
com = [i for i in N if i in R]
print("gi, municipio, GPS iguales (comunes):", sum(1 for i in com if N[i][1:5] == R[i][1:5]), "de", len(com))
dif = [(i, N[i][1:5], R[i][1:5]) for i in com if N[i][1:5] != R[i][1:5]]
print("diferencias:", len(dif), dif[:6])
tn, tr = res["txt_normal"], res["txt_respaldo"]
igual = [i for i in res["ids70"] if tn.get(i) == tr.get(i)]
print("ficha (texto completo) igual en normal y respaldo, por ID:", len(igual), "de 70")
for i in res["ids70"]:
    if tn.get(i) != tr.get(i): print("  DIFIERE", i, repr((tn.get(i) or "")[:150]), "|", repr((tr.get(i) or "")[:150]))
cerr = [i for i in res["ids70"] if "cerrad" in (tr.get(i) or "").lower()]
prug = [i for i in res["ids70"] if "PRUG" in (tr.get(i) or "")]
print("con aviso cerrada en respaldo:", len(cerr), "| con PRUG:", len(prug), "| sin cerrada ni PRUG:", 70 - len(set(cerr) | set(prug)))
tf = [i for i in res["ids70"] if "trois" in (tr.get(i) or "").lower()]
print("Trois-Freres:", tf, [(R[i][1:5], "cerrad" in tr[i].lower()) for i in tf if i in R])
Cc = mapa("corrupto")
print("derivado CORRUPTO: filas", len(Cc), "(debe ser", len(S), ") iguales a sin extra:", set(Cc) == set(S), "errores JS:", res["corrupto"]["err"][:2])
print("errores JS normal/respaldo/sinextra:", res["normal"]["err"][:2], res["respaldo"]["err"][:2], res["sinextra"]["err"][:2])
