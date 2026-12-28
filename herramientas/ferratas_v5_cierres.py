#!/usr/bin/env python3
"""Ferratas v5 (E-056, piloto 1, 2026-12-17): corrige la auditoria de Dot 18:17 sobre la v4.
Columna nueva «cie» (JSON, solo ferratas con cierre o con destino GPS aproximado): u = enlace PROPIO de la fuente del cierre (sin cortar),
s = nombre de la fuente, f = fecha del AVISO (AAAA-MM-DD o AAAA), c = fecha de CONSULTA (no es reapertura ni cierre), p = [mes,dia,mes,dia] PERIODO
en que rige el cierre (estacional), tr = tramo, da = 1 destino GPS APROXIMADO (catalogo compartido), n = nota.
Solo se rellena lo que la propia fila o una fuente verificada dice; si no hay enlace propio, no se inventa (u ausente). Idempotente. SOLO PRUEBAS."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB
MM = 'https://www.google.com/maps/d/viewer?mid=1gEQPip05rCl_qF28KmCogX5Iuc505F8'
MMN = 'My Maps «Vías Ferratas en España»'
DEA = lambda s: ('https://deandar.com/ferratas/' + s, 'Deandar')
def D(slug, **k):
    u, s = DEA(slug); return dict(u=u, s=s, **k)
CIE = {
 'F-OSM-0002': dict(tr='Tramo 2', p=[12, 1, 5, 31], n='La fuente de este cierre no consta en la ficha.'),
 'F-OSM-0031': dict(u='https://www.foradadadeltoscar.es/noticias/-/asset_publisher/e68fDEVIe6E7/content/id/2993613', s='Ayuntamiento de Foradada del Toscar (aviso municipal)', f='2022-05-05', n='No se ha podido comprobar si se reabrió.'),
 'F-OSM-0044': D('via-ferrata-ciervo', f='2022-12-08'),
 'F-OSM-0049': D('via-ferrata-aielo-malferit'),
 'F-OSM-0065': dict(u=MM, s=MMN, p=[5, 1, 7, 15], n='Según la misma fuente, también cerrada en invierno y en otras épocas: mira las fechas.'),
 'F-OSM-0072': dict(n='La fuente de este cierre no consta en la ficha.'),
 'F-C2C-1370001': dict(u='https://www.camptocamp.org/routes/1370001', s='Camptocamp (reseña de 2022)', f='2022', tr='tramo parcialmente desequipado'),
 'F-MM-0002': dict(u='https://www.via-ferrata.de/klettersteige/topo/via-ferrata-san-cristobal', s='via-ferrata.de', p=[12, 1, 6, 15]),
 'F-MM-0010': dict(u=MM, s=MMN, p=[1, 1, 6, 30]),
 'F-MM-0013': dict(u=MM, s=MMN, p=[1, 1, 6, 30]),
 'F-MM-0016': dict(u=MM, s=MMN, p=[3, 15, 5, 1], n='Por nidificación.'),
 'F-MM-0019': dict(u=MM, s=MMN, p=[1, 1, 6, 30]),
 'F-MM-0048': dict(u=MM, s=MMN, p=[1, 1, 6, 30], n='Por nidificación.'),
 'F-DEA-0004': dict(u='https://cdn.juntadeandalucia.es/boja/2019/105/BOJA19-105-00005-8196-01_00156575.pdf', s='BOJA n.º 105, Resolución de 29-05-2019 (Junta de Andalucía)', f='2019-05-29', tr='mitad norte de la zona prohibida del Tajo del Molino'),
 'F-DEA-0006': dict(s='viasferratasenandalucia.com (cartel del aparcamiento del Cañón del Río Bailón)', p=[1, 8, 6, 15], n='Otra fuente (Picuco) da la reapertura el 15 de julio: confirma las fechas con el Parque Natural o el Ayuntamiento.'),
 'F-DEA-0016': D('via-ferrata-laguagua'),
 'F-DEA-0019': D('via-ferrata-hoces-salado'),
 'F-DEA-0022': D('via-ferrata-camino-infierno'),
 'F-DEA-0026': D('via-ferrata-castellcir', f='2009-06-13'),
 'F-DEA-0028': D('via-ferrata-salenys', f='2019-02-11'),
 'F-DEA-0029': D('via-ferrata-santmarti'),
 'F-DEA-0031': D('via-ferrata-tavertet'),
 'F-DEA-0037': dict(s='«webs especializadas» (sin enlace propio)'),
 'F-DEA-0038': D('via-ferrata-pirata'),
 'F-DEA-0039': D('via-ferrata-barranco-diablo', f='2014-12-01'),
 'F-DEA-0040': D('via-ferrata-castillitos-cabo-tinoso', f='2015-05-23'),
 'F-DEA-0041': D('via-ferrata-carrahila-abaran'),
 'F-MMD-0021': D('via-ferrata-cabezo-minaque', f='2022-12-05'),
 'F-DES-0037': dict(u='https://www.coeurdemaurienne-arvan.com/fiche-apidae/via-ferrata-la-passerelle/', s='Oficina de turismo Cœur de Maurienne Arvan', c='2026-12-17', tr='segundo tramo («Le Bastion»); «La Passerelle» sigue abierta', da=1),
 'F-DES-0036': dict(da=1),   # La Passerelle: no esta cerrada, pero comparte coordenada de catalogo con Le Bastion
}
def main():
    d = json.loads(open(TB.DATOS, encoding='utf-8').read())
    if 'cie' not in d['cols']:
        d['cols'].append('cie')
        for r in d['rows']: r.append(None)
    I = {k: i for i, k in enumerate(d['cols'])}
    por = {r[I['id']]: r for r in d['rows']}; n = 0
    for i, c in CIE.items():
        if i not in por: print('FALTA', i); continue
        r = por[i]
        if r[I['apx']] and r[I['apx']] >= 3 and not any(k in c for k in ('u', 's', 'n', 'p', 'tr')): print('aviso: cierre sin dato de fuente', i)
        r[I['cie']] = json.dumps(c, ensure_ascii=False, separators=(',', ':')); n += 1
    # La Passerelle: ya no se promete «inicio exacto» (apx 0); se avisa por cie.da
    r = por['F-DES-0037']
    r[I['restr']] = r[I['restr']].replace(' Fuente: https://www.coeurdemaurienne-arvan.com/fiche-apidae/via-ferrata-la-passerelle/ (leída 2026-12-17).', '').replace(' El GPS se conserva (decision de Rafael 2026-12-17): comprueba el estado antes de ir.', '')
    print(n, 'fichas con «cie»')
    if '--comprobar' not in sys.argv: open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d)); print('Escrito datos.json')
main()
