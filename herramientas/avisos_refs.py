#!/usr/bin/env python3
"""Expande las referencias de fabricante abreviadas de avisos-material.json y las guarda en cada aviso
como campo «refs» (lista con TODAS las referencias completas, p. ej. C083AA00, C083AA01, C083AA02).
Reconoce el patrón de Petzl (letra+3 cifras+2 letras+2 cifras) con rangos «C083AA00-02», listas «C086BA00/01»,
«L052CA00/02/03» y «L052AA00 a L052AA07». También marca en «tipos2» los arneses de barranquismo (Canyon Guide...).
Uso: python herramientas/avisos_refs.py [--comprobar]   (ejecutar tras cada cambio de avisos-material.json)"""
import json, re, sys, pathlib
RUTA = pathlib.Path(__file__).resolve().parent.parent / 'avisos-material.json'
RE = re.compile(r'\b([A-Z]\d{3}[A-Z]{2})(\d{2})((?:\s*[-–/]\s*\d{2}(?!\d)|\s+a\s+[A-Z]\d{3}[A-Z]{2}\d{2}(?!\d))*)(?![\dA-Za-z])')
def expande(txt):
    out = []
    for m in RE.finditer(txt):
        pre, n0, resto = m.group(1), int(m.group(2)), m.group(3)
        nums = [n0]; ult = n0
        for t in re.finditer(r'(\s*[-–/]\s*|\s+a\s+[A-Z]\d{3}[A-Z]{2})(\d{2})', resto):
            sep, n = t.group(1), int(t.group(2))
            if re.search(r'[-–]|\sa\s', sep):
                nums += list(range(ult + 1, n + 1)) if n > ult else [n]
            else:
                nums.append(n)
            ult = n
        out += [f'{pre}{n:02d}' for n in nums]
    # listas con sufijo común: MH730JZC045/050/060 -> MH730JZC045, MH730JZC050, MH730JZC060
    for m in re.finditer(r'\b([A-Z]{2}\d{3}[A-Z]{3})(\d{3})((?:/\d{3})+)(?!\d)', txt):
        out += [m.group(1) + n for n in [m.group(2)] + re.findall(r'\d{3}', m.group(3))]
    # códigos completos con guion (2040-02840, NBP00052-1027, 4-5413-260511-01...) y listas «88116/88117»; se excluyen fechas MM-AAAA
    for m in re.finditer(r'\b(?=[A-Z0-9-]*\d)[A-Z0-9]+(?:-[A-Z0-9]+)+\b', txt):
        c = m.group(0)
        if len(re.sub(r'\W', '', c)) >= 6 and not re.fullmatch(r'\d{1,4}-\d{1,4}(-\d{1,4})?', c): out.append(c)
    out += re.findall(r'\b[A-Z]{2}\d{3}[A-Z]\d{2}[A-Z]?\b', txt)   # p. ej. RA077A41
    for m in re.finditer(r'\b(\d{5})\s*/\s*(\d{5})\b', txt): out += [m.group(1), m.group(2)]
    return out
def principal(path=RUTA):
    d = json.loads(path.read_text(encoding='utf-8')); cambios = 0
    for a in d['avisos']:
        txt = ' '.join(str(a.get(k, '')) for k in ('modelo', 'afectados', 'resumen'))
        refs = sorted(set(expande(txt)))
        if refs and a.get('refs') != refs: a['refs'] = refs; cambios += 1
        elif not refs and 'refs' in a: del a['refs']; cambios += 1
        if a.get('tipo') == 'arnes' and re.search(r'canyon|barranc', a.get('modelo', ''), re.I):
            if a.get('tipos2') != ['barranco']: a['tipos2'] = ['barranco']; cambios += 1
    print(len(d['avisos']), 'avisos;', sum(1 for a in d['avisos'] if a.get('refs')), 'con refs;', cambios, 'cambios')
    if '--comprobar' not in sys.argv and cambios:
        path.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
if __name__ == '__main__':
    principal()
