#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Informe v7 de la dedup de barrancos (2026-12-18): clasifica TODOS los grupos con la REGLA NUEVA (fichas distintas en alguna fuente → no se funde)
sobre la base v2 (f3d9b8c9d, antes de fusionar) y lo compara con la decisión del informe v6. Escribe propuestas/dedup-barrancos-v7-2026-12-18.json/.md."""
import os, sys, json, subprocess, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dedup_barrancos as D
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(RAIZ, 'propuestas')
tmp = os.path.join(tempfile.gettempdir(), 'base_v2_dedup_v7.json')
open(tmp, 'wb').write(subprocess.check_output(['git', '-C', RAIZ, 'show', 'f3d9b8c9d:datos.json']))
d = D.cargar(tmp)
info = D.construir(D.seleccion(d['rows'], 'todo'))
grupos, _ = D.grupos_candidatos(info)
v6 = json.load(open(os.path.join(P, 'dedup-barrancos-v6-2026-12-18.json'), encoding='utf-8'))
antes = {}
for k, l in (('a', 'a_mismo_casi_seguro'), ('b', 'b_dudosos'), ('c', 'c_distintos_no_tocar')):
    for gr in v6[l]:
        ids = {m['id'] for m in gr['miembros']}
        for m in ids: antes.setdefault(m, []).append((k, ids))
def decision_v6(ids):
    for m in ids:
        for k, s in antes.get(m, []):
            if set(ids) <= s: return k
    return '—(grupo nuevo)'
cl = {'a': 'fusionar', 'b': 'dudoso', 'c': 'distinto'}
rep = {'generado': '2026-12-18 (v7: regla nueva «fichas distintas en alguna fuente → no se funde» + «afluente» = tramo/variante)', 'zona': 'todo',
       'regla': 'Compartir un identificador externo NO basta. Hay FICHAS DISTINTAS si en alguna fuente (oc/dc/ib) las dos filas citan fichas y cada una tiene alguna que la otra no.',
       'a_mismo_casi_seguro': [], 'b_dudosos': [], 'c_distintos_no_tocar': [], 'tabla': []}
bucket = {'a': 'a_mismo_casi_seguro', 'b': 'b_dudosos', 'c': 'c_distintos_no_tocar'}
for members in grupos:
    k, raz, pares = D.clasifica(info, members)
    ids = [info[m]['id'] for m in members]
    fd = sorted({f for p in pares for f in D.fichas_distintas(info[p['i']]['fx'], info[p['j']]['fx'])})
    comp = sorted({'%s:%s' % x for p in pares for x in p['sh']})
    mi = [dict(id=info[m]['id'], nombre=info[m]['nombre'], tramo=sorted(info[m]['sect']),
               fichas={f: sorted(v) for f, v in sorted(info[m]['fx'].items())}) for m in members]
    g = dict(razones=raz, miembros=mi, fichas_compartidas=comp, fichas_distintas_en=fd, decision_v6=decision_v6(ids), decision_v7=k)
    rep[bucket[k]].append(g)
    rep['tabla'].append(dict(ids=ids, decision_v6=g['decision_v6'], decision_v7=k, compartidas=comp, distintas_en=fd))
r = {'a_fusionar': len(rep['a_mismo_casi_seguro']), 'b_dudosos': len(rep['b_dudosos']), 'c_distintos': len(rep['c_distintos_no_tocar'])}
r['grupos'] = r['a_fusionar'] + r['b_dudosos'] + r['c_distintos']
r['filas_eliminadas_si_a'] = sum(len(g['miembros']) - 1 for g in rep['a_mismo_casi_seguro'])
rep['resumen'] = r
cambian = [t for t in rep['tabla'] if t['decision_v6'] != t['decision_v7']]
rep['cambian_respecto_v6'] = cambian
json.dump(rep, open(os.path.join(P, 'dedup-barrancos-v7-2026-12-18.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
L = ['# Dedup de barrancos v7 (2026-12-18)', '', rep['regla'], '', '**Resumen:** ' + json.dumps(r, ensure_ascii=False), '',
     '## Las 10 fusiones que conservaba v6, con la regla nueva', '',
     '| Grupo | Fichas que comparten | ¿Fichas distintas en alguna fuente? | v6 | v7 |', '|---|---|---|---|---|']
v6a = [tuple(sorted(m['id'] for m in gr['miembros'])) for gr in v6['a_mismo_casi_seguro']]
for t in rep['tabla']:
    if tuple(sorted(t['ids'])) in v6a or t['decision_v7'] == 'a':
        L.append('| %s | %s | %s | %s | %s |' % (' + '.join(t['ids']), ', '.join(t['compartidas']) or '—', ', '.join(t['distintas_en']) or 'no', cl.get(t['decision_v6'], t['decision_v6']), cl[t['decision_v7']]))
L += ['', '## Detalle por fusión (identificadores y fichas de cada fila)', '']
for gr in rep['a_mismo_casi_seguro'] + [x for x in rep['b_dudosos'] + rep['c_distintos_no_tocar'] if x['decision_v6'] == 'a']:
    L.append('- **%s** → %s. Compartidas: %s. Distintas en: %s. Razón: %s' % (' + '.join('%s «%s» tramo=%s fichas=%s' % (m['id'], m['nombre'], m['tramo'] or '—', json.dumps(m['fichas'], ensure_ascii=False)) for m in gr['miembros']), cl[gr['decision_v7']], ', '.join(gr['fichas_compartidas']) or '—', ', '.join(gr['fichas_distintas_en']) or 'ninguna', gr['razones'][0]))
L += ['', '## Todos los grupos (%d) — decisión antes (v6) y después (v7)' % r['grupos'], '', '| Grupo | Compartidas | Distintas en | v6 | v7 |', '|---|---|---|---|---|']
for t in rep['tabla']:
    L.append('| %s | %s | %s | %s | %s |' % (' + '.join(t['ids']), ', '.join(t['compartidas']) or '—', ', '.join(t['distintas_en']) or '—', cl.get(t['decision_v6'], t['decision_v6']), cl[t['decision_v7']]))
L += ['', '## Cambian respecto a v6 (%d)' % len(cambian), ''] + ['- %s: %s → %s' % (' + '.join(t['ids']), cl.get(t['decision_v6'], t['decision_v6']), cl[t['decision_v7']]) for t in cambian]
open(os.path.join(P, 'dedup-barrancos-v7-2026-12-18.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(r, '| cambian:', [(t['ids'], t['decision_v6'], t['decision_v7']) for t in cambian])
