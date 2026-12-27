"""Apunta un aviso ATENDIDO para que su autor vea «gracias». Uso (desde la raíz del repo):
python herramientas/gracias_apunta.py <disp> <id-del-aviso> "<sitio>"
<disp> sale de los datos técnicos del aviso en el buzón. Solo se guarda su huella. Publicar gracias.json solo cuando el arreglo ya se vea."""
import hashlib, json, re, sys

if len(sys.argv) != 4 or not re.fullmatch(r'[a-z0-9]{4,12}', sys.argv[1]):
    sys.exit(__doc__)
disp, ident, sitio = sys.argv[1:]
d = json.load(open('gracias.json', encoding='utf-8'))
if any(a['id'] == ident for a in d['avisos']):
    sys.exit('Ese id ya está apuntado: no toco nada.')
d['avisos'].append({'id': ident, 'h': hashlib.sha256(disp.encode()).hexdigest(), 't': sitio[:80]})
open('gracias.json', 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n')
print('Apuntado', ident)
