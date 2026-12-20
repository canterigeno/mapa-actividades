#!/usr/bin/env python3
"""PRUEBA del estado del GPS de inicio de las ferratas v3 (E-056, 2026-12-17). Equivalente en Python/Playwright de prueba_ferratas_v2.js (el PC agente no tiene Node).
Carga la web REAL (app.js) desde la carpeta del repo en DOS modos (trozos/ y respaldo datos.json) y comprueba, por cada ferrata:
K en el campo y en la ficha, enlace de Deandar pulsable, discrepancia visible donde la hay, y que las que siguen sin K no muestran K.
Uso: python prueba_ferratas_fr_k.py   (sale con 1 si algo falla)"""
import http.server, threading, os, sys, json, functools
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIN_TROZOS = False


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=RAIZ, **k)

    def do_GET(self):
        if SIN_TROZOS and self.path.startswith('/trozos/'):
            self.send_response(404); self.end_headers(); return
        super().do_GET()

    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache'); super().end_headers()


import importlib.util
_sp = importlib.util.spec_from_file_location('cie', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ferratas_v4_cierres.py'))
ETQ = {3: 'CERRADA (cierre definitivo', 4: 'CERRADA TEMPORALMENTE', 5: 'CIERRE ESTACIONAL', 6: 'CIERRE PARCIAL', 7: 'CIERRE SIN VERIFICAR'}
CIE = {3: ['F-DES-0037','F-OSM-0072','F-DEA-0019','F-DEA-0022','F-DEA-0026','F-DEA-0028','F-DEA-0031','F-DEA-0038','F-DEA-0039','F-DEA-0040','F-DEA-0041','F-MMD-0021','F-OSM-0049','F-DEA-0016'],
 4: ['F-OSM-0031','F-OSM-0044','F-DEA-0029'], 5: ['F-MM-0002','F-MM-0010','F-MM-0013','F-MM-0016','F-MM-0019','F-MM-0048','F-OSM-0065','F-DEA-0006'],
 6: ['F-OSM-0002','F-C2C-1370001'], 7: ['F-DEA-0037','F-DEA-0004']}
# id: (texto que DEBE verse, texto que NO debe verse, n.º de botones GPS)  — v4: las cerradas CONSERVAN el GPS (1 boton) y llevan aviso
ESPERADO = {'F-PT-0007': ('parking / punto de encuentro', 'al inicio de la ferrata', 1), 'F-PT-0004': ('APROXIMADO', 'al inicio de la ferrata', 1),
            'F-PT-0006': ('APROXIMADO', 'al inicio de la ferrata', 1), 'F-DES-0036': ('APROXIMADO', 'CERRADA', 1),
            'F-DEA-0023': ('al inicio de la ferrata', 'CERRADA', 1), 'F-DES-0024': ('al inicio de la ferrata', 'CERRADA', 1)}
for k, ids in CIE.items():
    for i_ in ids: ESPERADO[i_] = (ETQ[k], 'No se ofrece GPS', 1)
tod_ids = set(i for v in CIE.values() for i in v)
mal = 0
res = []


def ok(c, t):
    global mal
    res.append(('  OK ' if c else '  XX ') + t)
    if not c: mal += 1


def modo(b, base, nombre):
    res.append(f'\n== Modo {nombre} ==')
    ctx = b.new_context(service_workers='block', locale='es-ES'); pg = ctx.new_page(); err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto(base + '/index.html?id=F-DES-0037&pruebas', wait_until='domcontentloaded')
    pg.wait_for_function("() => { try { return typeof P !== 'undefined' && P.length > 20000 && (TROZOS.total === 0 || TROZOS.cargados >= TROZOS.total); } catch (e) { return false; } }", timeout=180000)
    pg.wait_for_timeout(1500)
    for id_, (si, no, nav) in ESPERADO.items():
        d = pg.evaluate("""(id) => {
          const p = P.find(x => x.id === id); if (!p) return null;
          const h = gpsPuntos(p); const t = document.createElement('div'); t.innerHTML = h;
          return {txt: t.textContent, navb: t.querySelectorAll('a.navb').length, fa: p.fa};
        }""", id_)
        if not d:
            ok(False, f'{id_}: no esta en P'); continue
        ok(si.lower() in d['txt'].lower(), f'{id_}: la zona GPS dice «{si}» (fa={d["fa"]})')
        ok(d['navb'] == nav, f'{id_}: {nav} boton(es) GPS (hay {d["navb"]})')
        ok(no.lower() not in d['txt'].lower(), f'{id_}: no aparece «{no}»')
    tod = pg.evaluate("""() => P.filter(p => p.t === 'f' && ferrataCierre(p)).map(p => { const t = document.createElement('div'); t.innerHTML = gpsPuntos(p); return [p.id, t.querySelectorAll('a.navb').length, /CERRAD|CIERRE/.test(t.textContent)]; })""")
    ok(len(tod) >= 29 and all(n == 1 and a for _, n, a in tod), f'TODAS las ferratas con cierre ({len(tod)}): GPS conservado y aviso visible' + (' MAL: ' + str([x for x in tod if not (x[1] == 1 and x[2])]) if not all(n == 1 and a for _, n, a in tod) else ''))

    # ---- v5: fuente PROPIA del cierre, fechas separadas, periodo y destino del GPS ----
    import importlib.util as iu
    sp = iu.spec_from_file_location('v5', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ferratas_v5_cierres.py'))
    src = open(sp.origin, encoding='utf-8').read(); ns = {'__file__': sp.origin}
    exec(src.split('def main')[0].replace('import tabla as TB', 'TB=None'), ns)
    CIE5 = ns['CIE']
    def ficha(id_, hoy=None):
        return pg.evaluate("""([id, hoy]) => { window.__HOY_CIE = hoy || null; const p = P.find(x => x.id === id); const t = document.createElement('div'); t.innerHTML = gpsPuntos(p);
          return {txt: t.textContent, enl: [...t.querySelectorAll('a.cieu')].map(a => a.getAttribute('href')), navb: [...t.querySelectorAll('a.navb')].map(a => a.getAttribute('href')), la: p.la, lo: p.lo, cie: p.cie}; }""", [id_, hoy])
    for id_, c in CIE5.items():
        f = ficha(id_)
        if c.get('u'): ok(f['enl'] == [c['u']], f'{id_}: el aviso enlaza EXACTAMENTE a la fuente del cierre (sin cortar) {c["u"][:60]}…' + ('' if f['enl'] == [c['u']] else f' → {f["enl"]}'))
        elif id_ in tod_ids: ok(not f['enl'] and 'sin enlace propio' in f['txt'], f'{id_}: sin enlace propio inventado ({f["enl"]})')
        ok(len(f['navb']) == 1 and f'{f["la"]}' in f['navb'][0].replace('%2C', ',') and f'{f["lo"]}' in f['navb'][0].replace('%2C', ','), f'{id_}: el GPS apunta a la coordenada de la ficha ({f["la"]},{f["lo"]})')
        ok('la fuente no da fecha' not in f['txt'] or not (c.get('p') or c.get('c')), f'{id_}: sin «la fuente no da fecha» cuando hay periodo/consulta')
    f = ficha('F-OSM-0031'); ok('deandar' not in ' '.join(f['enl']) and 'foradadadeltoscar.es' in f['enl'][0] and '05-05-2022' in f['txt'], 'Foradada: aviso municipal con fecha 05-05-2022 (no Deandar)')
    f = ficha('F-DES-0037'); ok('coeurdemaurienne-arvan.com' in f['enl'][0] and 'equipements.sports.gouv' not in f['enl'][0] and 'consulta, no de reapertura' in f['txt'] and 'segundo tramo' in f['txt'] and 'APROXIMADO' in f['txt'], 'Le Bastion: oficina de turismo, tramo, consulta ≠ reapertura y GPS aproximado')
    f = ficha('F-DES-0036'); ok('APROXIMADO' in f['txt'] and 'CERRAD' not in f['txt'], 'La Passerelle: GPS aproximado y sin heredar el cierre')
    f = ficha('F-MM-0002', '2027-01-15T12:00:00'); ok('CERRADA AHORA' in f['txt'] and 'via-ferrata.de' in f['enl'][0] and 'la fuente no da fecha' not in f['txt'] and '1 dic al 15 jun' in f['txt'], 'San Cristóbal DENTRO de temporada de cierre (15-ene): cerrada ahora, fuente via-ferrata.de, periodo')
    f = ficha('F-MM-0002', '2027-08-15T12:00:00'); ok('CERRADA AHORA' not in f['txt'] and 'hoy fuera del periodo' in f['txt'] and 'via-ferrata.de' in f['enl'][0], 'San Cristóbal FUERA de temporada (15-ago): sin «cerrada ahora»')
    f = ficha('F-MM-0002', '2027-06-15T12:00:00'); ok('CERRADA AHORA' in f['txt'], 'San Cristóbal el 15-jun (último día) sigue cerrada')
    f = ficha('F-MM-0002', '2027-06-16T12:00:00'); ok('CERRADA AHORA' not in f['txt'], 'San Cristóbal el 16-jun ya fuera')
    f = ficha('F-DEA-0006', '2027-02-01T12:00:00'); ok('CERRADA AHORA' in f['txt'], 'Zuheros en febrero: cerrada ahora (8 ene–15 jun)')
    f = ficha('F-DEA-0006', '2027-12-01T12:00:00'); ok('CERRADA AHORA' not in f['txt'], 'Zuheros en diciembre: fuera de periodo de cierre')
    ficha('F-DES-0036', None)
    for id_ in ('F-PT-0007', 'F-PT-0004', 'F-DES-0024', 'F-DEA-0023'):
        f = ficha(id_); ok('Fuente del cierre' not in f['txt'] and 'CERRAD' not in f['txt'] and 'CIERRE' not in f['txt'], f'{id_}: control sin cierre, sin aviso')
    ok(not err, 'sin errores de JS' + (': ' + ' | '.join(err[:3]) if err else ''))
    ctx.close()


def main():
    global SIN_TROZOS
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_address[1]}'
    with sync_playwright() as p:
        b = p.chromium.launch()
        SIN_TROZOS = False; modo(b, base, 'normal')
        SIN_TROZOS = True; modo(b, base, 'respaldo')
        b.close()
    print('\n'.join(res)); print(f'\n{mal} comprobación(es) FALLARON' if mal else '\nTODO OK')
    srv.shutdown(); sys.exit(1 if mal else 0)


if __name__ == '__main__':
    main()
