import sys, os, json, threading, http.server, re
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright
RAIZ = r"D:\Trabajo-Claude\E-056-J5\v4_copia"
NUEVO = r"D:\Trabajo-Claude\E-056-JUNTA"
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=RAIZ,**k)
    def log_message(s,*a): pass
    def end_headers(s): s.send_header("Cache-Control","no-cache"); super().end_headers()
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
base=f"http://127.0.0.1:{srv.server_address[1]}"
app=open(NUEVO+r"\app.js",encoding="utf-8").read()
a=app.index("const PAIS_FILTRO = true;"); b=app.index("const paisFiltra")
fn=app[a:b].replace("const PAIS_FILTRO = true;","var PAIS_FILTRO = true;").replace("const paisVisible","window.paisVisibleJ5")
pj=open(NUEVO+r"\paises.js",encoding="utf-8").read()
# PAISV limpio SIN excepciones, para medir el polígono solo
JS="""async([pj,fn])=>{
 const sl=ms=>new Promise(r=>setTimeout(r,ms)); const t0=Date.now();
 while((typeof P==='undefined'||typeof TROZOS==='undefined'||!(P.length>20000&&(TROZOS.total===0||TROZOS.cargados>=TROZOS.total)))&&Date.now()-t0<90000) await sl(500);
 await extraCarga(); await sl(3000);
 let w=Date.now(); while(!GEO.L&&Date.now()-w<30000) await sl(300);
 for(const n of ['T']) await geoIdx(n); geoP(); await sl(1500);
 (0,eval)(pj); window.PAISV.mo=[]; window.PAISV.oc=[]; (0,eval)(fn);
 const iso=g=>{ if(g==null) return 'sin'; try{ return GEO.L.paises[GEO.regP[geoReg(g)]][0]; }catch(e){ return 'err'; } };
 const mo=[],oc=[],sin=[]; let n=0;
 for(const p of P){ n++; const i=iso(p.g), v=window.paisVisibleJ5(p.la,p.lo); const k=p.la.toFixed(4)+','+p.lo.toFixed(4);
   if(i==='sin'||i==='err'){ sin.push(k); continue; }
   const ok=(i==='ESP'||i==='PRT'||i==='FRA');
   if(ok&&!v){ if(i!=='FRA'||(p.la>40&&p.lo>-6&&p.lo<10)) mo.push([k,i,p.id]); }
   else if(!ok&&v) oc.push([k,i,p.id]); }
 return {n,mo,oc,sin:sin.length}; }"""
with sync_playwright() as pw:
    bw=pw.chromium.launch(); c=bw.new_context(viewport={"width":1366,"height":800},locale="es-ES",bypass_csp=True)
    c.route("**/*",lambda r: r.abort() if not r.request.url.startswith("http://127.0.0.1") else r.continue_())
    pg=c.new_page(); pg.goto(base+"/index.html",wait_until="commit")
    res=pg.evaluate(JS,[pj,fn])
    json.dump(res,open("mism.json","w",encoding="utf-8"),ensure_ascii=False)
    print("ok",res["n"],len(res["mo"]),len(res["oc"]),res["sin"]); bw.close()
os._exit(0)
