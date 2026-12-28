"""Aplica enlaces-fuente.json DIRECTAMENTE en los datos (Rafael 2026-12-08: arreglar el dato en origen).
'nueva' -> se cambia la dirección; 'quitar' -> se quita el enlace. 'archivo'/'roto' se dejan (los muestra la app).
Solo toca cadenas que son exactamente la URL o una lista «a ; b ; c». Los ficheros sin cambios no se reescriben.
Uso: python verificador/aplica_enlaces.py [--prueba]"""
import json, glob, sys, os
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RAIZ)
E = json.load(open('enlaces-fuente.json', encoding='utf-8'))['enlaces']
FICH = ['datos.json'] + sorted(f for f in glob.glob('datos-extra/*.json') if not f.endswith('indice.json')) + ['capas.json', 'escalada.json', 'invierno.json'] + sorted(glob.glob('eu/**/*.json', recursive=True)) + sorted(glob.glob('escalada-eu/**/*.json', recursive=True))
usados = {}
def tok(u):
    e = E.get(u)
    if not e: return u
    if e[1] == 'nueva' and str(e[0]).startswith('http'): usados[u] = 'nueva'; return e[0]
    if e[1] == 'quitar': usados[u] = 'quitar'; return None
    return u
def cad(s):
    if 'http' not in s: return s
    if ' ; ' in s:
        p = [tok(x) for x in s.split(' ; ')]
        return ' ; '.join(x for x in p if x)
    r = tok(s)
    return '' if r is None else r
def anda(o):
    if isinstance(o, str): return cad(o)
    if isinstance(o, list): return [anda(x) for x in o]
    if isinstance(o, dict): return {k: anda(v) for k, v in o.items()}
    return o
prueba = '--prueba' in sys.argv
cambiados = []
for f in FICH:
    if not os.path.exists(f): continue
    txt = open(f, encoding='utf-8').read()
    if not any(k in txt or k.replace('/', '\\/') in txt for k in E): continue
    j = json.loads(txt)
    # formato original: compacto o con espacios
    sep = (',', ':') if '":' in txt[:2000] or '],[' in txt[:2000] else (', ', ': ')
    nuevo = anda(j)
    if nuevo == j: continue
    if f == 'datos.json':   # una fila por línea (herramientas/tabla.py)
        sys.path.insert(0, os.path.join(RAIZ, 'herramientas')); import tabla
        out = tabla.texto_datos(nuevo).rstrip('\n')
    elif f.startswith('datos-extra/'):   # v3.36: una fila por línea (herramientas/tabla.py)
        import importlib.util as _iu; _sp = _iu.spec_from_file_location('tabla', os.path.join(RAIZ, 'herramientas', 'tabla.py')); _tb = _iu.module_from_spec(_sp); _sp.loader.exec_module(_tb)
        out = _tb.texto_extra(nuevo).rstrip('\n')
    else:
        out = json.dumps(nuevo, ensure_ascii=False, separators=sep)
    if f != 'datos.json' and json.dumps(j, ensure_ascii=False, separators=sep) != txt.rstrip('\n'):
        print('AVISO formato distinto, se reescribe compacto:', f)
    cambiados.append(f)
    if not prueba: open(f, 'w', encoding='utf-8').write(out + ('\n' if txt.endswith('\n') else ''))
print(f'enlaces aplicados: {len(usados)} de {len(E)} (nueva {sum(v=="nueva" for v in usados.values())}, quitar {sum(v=="quitar" for v in usados.values())}); ficheros: {len(cambiados)}')
falta = [k for k, v in E.items() if v[1] in ('nueva', 'quitar') and k not in usados]
if falta: print('sin aplicar (no aparecen como enlace suelto):', len(falta), falta[:5])
