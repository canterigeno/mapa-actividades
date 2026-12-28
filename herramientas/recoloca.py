#!/usr/bin/env python3
"""Recoloca las cuevas OCULTAS POR DEFECTO de datos.json en datos-extra/<PREF>.json (v3.39; ver herramientas/tabla.py).

- Fila de datos.json que es cueva «sin interés deportivo» (nd) o «sin información» → a datos-extra/<prefijo del id>.json (al final),
  con su lugar por NOMBRE (columna «geo», sacado de geo/T.json por su posición) y se quita de datos.json y de geo/T.json.
- Fila de datos.json con el MISMO id que una de datos-extra/ (sea o no oculta) → sustituye a esa en su sitio (actualización).
- Las filas «oculto» no se mueven. geo/T.json sigue alineado con datos.json (solo se quitan las entradas de las filas movidas).
- Solo se reescriben los ficheros que cambian. Lo ejecuta el workflow «Trozos de datos» antes de partir_datos.py; también a mano.

Uso: python3 herramientas/recoloca.py [--comprobar]   (--comprobar: no escribe; falla si hay algo que recolocar)
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB


def main():
    comprobar = '--comprobar' in sys.argv
    crudo = open(TB.DATOS, encoding='utf-8').read(); d = json.loads(crudo)
    cols, rows = d['cols'], d['rows']; I = {k: i for i, k in enumerate(cols)}
    SI = TB.si_re(); G = TB.Geo()
    T = json.load(open(TB.T_JSON, encoding='utf-8')) if os.path.exists(TB.T_JSON) else None
    Ti = T['i'] if T else []
    X = {}; donde = {}   # nombre → {'cols','rows'}; id → (nombre, posición)
    for ruta, n in TB.extras():
        X[n] = TB.lee_extra(ruta)
        ic = X[n]['cols'].index('id')
        for j, r in enumerate(X[n]['rows']): donde[r[ic]] = (n, j)
    cambiados = set(); quedan = []; quitar_T = set(); nmov = nsus = 0
    for pos, r in enumerate(rows):
        g = lambda k: r[I[k]] if k in I else None
        rid = g('id')
        sus = rid in donde
        if not sus and (g('oculto') or not TB.oculta_web(g, SI)):
            quedan.append(r); continue
        geo = G.nombre(Ti[pos]) if pos < len(Ti) else None
        if pos < len(Ti): quitar_T.add(pos)
        if sus:
            n, j = donde[rid]; nsus += 1
        else:
            n = TB.prefijo(rid); nmov += 1
            if n not in X: X[n] = {'cols': [c for c in cols if c != 'geo'] + ['geo'], 'rows': []}
            j = None
        E = X[n]
        for c in cols:   # columnas nuevas de datos.json que el fichero aún no tenga
            if c not in E['cols']:
                E['cols'].insert(len(E['cols']) - 1 if E['cols'][-1] == 'geo' else len(E['cols']), c)
                k = E['cols'].index(c)
                for f in E['rows']: f.insert(k, None)
        EI = {k: i for i, k in enumerate(E['cols'])}
        nueva = [None] * len(E['cols'])
        for c in cols: nueva[EI[c]] = r[I[c]]
        if j is None:
            nueva[EI['geo']] = geo; E['rows'].append(nueva); donde[rid] = (n, len(E['rows']) - 1)
        else:
            nueva[EI['geo']] = geo or E['rows'][j][EI['geo']]; E['rows'][j] = nueva
        cambiados.add(n)
    if not cambiados:
        print('recoloca: nada que mover'); return
    if comprobar: sys.exit(f'recoloca: {nmov} filas por mover y {nsus} por sustituir en datos-extra/')
    os.makedirs(TB.EXTRA_DIR, exist_ok=True)
    for n in sorted(cambiados):
        open(os.path.join(TB.EXTRA_DIR, n + '.json'), 'w', encoding='utf-8').write(TB.texto_extra(X[n]))
    d['rows'] = quedan
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
    if T is not None:
        T['i'] = [v for k, v in enumerate(Ti) if k not in quitar_T]
        open(TB.T_JSON, 'w', encoding='utf-8').write(TB.js(T))
    ix = {'v': 1, 'nota': 'Cuevas ocultas por defecto, fuera de datos.json (ver herramientas/tabla.py). No editar a mano: añadir en datos.json.',
          'archivos': [n + '.json' for _, n in TB.extras()]}
    txt = json.dumps(ix, ensure_ascii=False, indent=1) + '\n'
    ri = os.path.join(TB.EXTRA_DIR, 'indice.json')
    if not os.path.exists(ri) or open(ri, encoding='utf-8').read() != txt: open(ri, 'w', encoding='utf-8').write(txt)
    print(f'recoloca: {nmov} filas movidas y {nsus} sustituidas en datos-extra/ ({len(cambiados)} ficheros); datos.json {len(rows)} → {len(quedan)} filas')


if __name__ == '__main__':
    main()
