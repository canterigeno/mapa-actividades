"""Añade al buscador (eu/nombres.json) las filas de eu/c/ listadas en herramientas/nombres_eu.json ({celda: [id, ...]}).
Idempotente. Se ejecuta en GitHub Actions: eu/nombres.json es una sola línea grande y no se sube desde el PC agente.
Uso: python3 herramientas/nombres_eu.py (desde la raíz del repo)"""
import json


def J(p):
    return json.load(open(p, encoding='utf-8'))


s = open('eu/nombres.json', encoding='utf-8', newline='').read()
fin = s[len(s.rstrip()):]
d = json.loads(s)
hay = {(r[4], r[5]) for r in d['rows']}
n = 0
for celda, ids in J('herramientas/nombres_eu.json').items():
    filas = J('eu/c/%s.json' % celda)['rows']
    # Filas retiradas del final de la celda: fuera también del buscador (apuntan a una posición que ya no existe).
    quitar = J('herramientas/nombres_eu_quitar.json').get(celda, [])
    sobran = [r for r in d['rows'] if r[4] == celda and (r[5] >= len(filas) or (r[0] in quitar and filas[r[5]][3] != r[0]))]
    hay -= {(r[4], r[5]) for r in sobran}
    for r in sobran:
        d['rows'].remove(r)
    n += len(sobran)
    for ident in ids:
        pos = [i for i, f in enumerate(filas) if f[4] == ident and f[3]]
        assert len(pos) == 1, 'id no encontrado o repetido: ' + ident
        i = pos[0]
        if (celda, i) in hay:
            continue
        f = filas[i]
        d['rows'].append([f[3], round(f[0], 4), round(f[1], 4), f[2], celda, i])
        n += 1
if n:
    open('eu/nombres.json', 'w', encoding='utf-8', newline='').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + fin)
print('cambios', n)
