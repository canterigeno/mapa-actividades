#!/usr/bin/env python3
"""Fusión de las fichas de ferratas (propuestas/ferratas-fichas/<zona>.json) en datos.json.

Tarea en la nube «fusión de fichas de ferratas» (encargo de Rafael 2026-12-11 22:07; ejecutada 2026-12-12 03:00 Madrid).
Reglas:
  * Solo campos CON FUENTE: si la entrada trae «fuentes_por_campo», el campo necesita su URL; si no, la entrada necesita «fuentes».
  * No se sobrescribe un dato que ya esté, salvo que el nuevo tenga fuente OFICIAL y el viejo no. Si chocan, se deja el
    existente y se anota en propuestas/ferratas-fichas/fusion-2026-12-12.json.
  * Columnas de siempre: K, ta, td, tr, restr, epoca. Columnas NUEVAS (solo ferratas; la ficha las enseña desde v3.73):
      kf     grado tal como lo da la fuente cuando no es un K1-K6 limpio («K3+», «K2-K3», o «cotación» francesa AD/D…)
      desn   desnivel de la parte equipada (m)
      lonm   longitud equipada (m)
      ori    orientación (texto)
      alt0   altitud del inicio (m)
      precio texto
      web    web oficial (URL)
  * «estado» (solo 4 de Aragón) va al final de desc como «Estado: …».
Uso: python3 herramientas/fusion_ferratas.py [--comprobar]
"""
import json, os, re, sys, urllib.parse, collections
sys.path.insert(0, os.path.dirname(__file__))
import tabla as TB

RAIZ = TB.RAIZ
DIR = os.path.join(RAIZ, 'propuestas', 'ferratas-fichas')
ZONAS = ['cataluna', 'francia', 'aragon', 'andalucia', 'valenciana', 'resto']
NUEVAS = ['kf', 'desn', 'lonm', 'ori', 'alt0', 'precio', 'web']
ALIAS = {'desnivel': 'desn', 'desnivel_m': 'desn', 'longitud': 'lonm', 'longitud_m': 'lonm', 'orientacion': 'ori',
         'altitud_inicio_m': 'alt0', 'web_oficial': 'web', 'precio': 'precio', 'web': 'web', 'cotacion': 'kf',
         'K': 'K', 'ta': 'ta', 'td': 'td', 'tr': 'tr', 'restr': 'restr', 'epoca': 'epoca', 'estado': 'estado'}
# Fuentes OFICIALES: administraciones, turismo oficial, federaciones y la web propia de la ferrata.
OFICIAL = set('''equipements.sports.gouv.fr aragon.es turismosomontano.es comunitatvalenciana.com actividades.comunitatvalenciana.com
visitvaldaran.com centelles.cat tourisme-pyreneesorientales.com tourisme-occitanie.com cdn.juntadeandalucia.es juntadeandalucia.es
elbergueda.cat visitandorra.com turismo.elda.es juventud.malaga.eu turismepriorat.org turismodecantabria.com alicante.es
2022.turismoribagorza.org canfranc.es turismomaestrazgo.org web.huescalamagia.es bop.diba.cat ariegepyrenees.com
provence-alpes-cotedazur.com lozere.fr mende-coeur-lozere.fr savoie-mont-blanc.com valdeon.org turismovillena.com cinctorres.es
malaga.es miteco.gob.es zaragoza.es turismocomarcateruel.com turismo.teruel.es visitguixols.com costabrava.org vallboi.cat
ripollesturisme.cat visitpirineus.com turismebaixllobregat.com valleesdegavarnie.com gourette.com geotrek65admin.openig.org
visit-corsica.com ledevoluy.com tourisme-aveyron.com dordogne-perigord-tourisme.fr drome-cestmanature.com pyrenees31.com
alpedhuez.com alpes-isere.com uk.bourgdoisans.com geotrek.auvergnerhonealpes-tourisme.com courchevel.com laclusaz.com avoriaz.com
en.bastides-gorges-aveyron.fr turismoasturias.es ciudaddefrias.es turismo.cedeira.gal turisme.dival.es quesa.es fam.es feec.cat
pyrenaica.emf.eus viaferratasobron.com ferrataelcaliz.es ferratadesocueva.es ferrataelrisco.es ferratadelaconcha.es
ferratasdecantabria.es ferratadelcalera.es viaferrataeltorreonlierganes.com leitzaran-andoain.eus marqueyssac.com'''.split())


OFI_TXT = r'BOJA|BOE|BOP|Resoluci|Reglamento|Ordenanza|Ayuntamiento|Concello|Ajuntament|Junta de|Gobierno|Generalitat|Programa de Uso P|Parque Nacional|Parque Natural|web oficial'
AVISO = r'⚠|mal estado|cerrad|desequip|prohib|peligr|no la recomienda'


def dom(u):
    return urllib.parse.urlparse(str(u).strip()).netloc.lower().split(':')[0].removeprefix('www.')


def es_oficial(urls, web=None):
    urls = [u for u in urls if u]
    if not urls: return False
    propios = {dom(web)} if web else set()
    return all(dom(u) in OFICIAL or dom(u) in propios for u in urls)


def k_base(v):
    """«K3+» → K3; «K2-K3» → K3 (el máximo, como hace la escala por tramos); «K1-K4+» → K4. None si no hay K."""
    ks = re.findall(r'K\s*([1-6])', str(v).upper())
    return f'K{max(int(x) for x in ks)}' if ks else None


def vacio(v):
    return v is None or v == '' or v == []


def main():
    comprobar = '--comprobar' in sys.argv
    d = json.load(open(TB.DATOS, encoding='utf-8'))
    cols = d['cols']
    for c in NUEVAS:
        if c not in cols:
            cols.append(c)
            for r in d['rows']: r.append(None)
    I = {k: i for i, k in enumerate(cols)}
    porid = {r[I['id']]: r for r in d['rows'] if r[I['t']] == 'f'}
    antes = collections.Counter(); despues = collections.Counter()
    CAMPOS_INFORME = ['K', 'kf', 'ta', 'td', 'tr', 'restr', 'epoca', 'desn', 'lonm', 'ori', 'alt0', 'precio', 'web']
    for r in porid.values():
        for c in CAMPOS_INFORME:
            if not vacio(r[I[c]]): antes[c] += 1
    informe = {'generado': '2026-12-12 (Madrid), tarea en la nube de fusión (trig_012xDDncGwusrXXgatqms3Ak)',
               'reglas': __doc__.split('Reglas:')[1].split('Uso:')[0].strip(), 'zonas': {}, 'aplicados': [], 'choques': [],
               'sin_fuente': [], 'ids_no_encontrados': [], 'iguales': 0}
    vistos = set(); tocadas = set()
    for z in ZONAS:
        ruta = os.path.join(DIR, z + '.json')
        if not os.path.exists(ruta):
            informe['zonas'][z] = 'FALTA el archivo: no se fusiona'; continue
        j = json.load(open(ruta, encoding='utf-8'))
        F = j if isinstance(j, list) else j['ferratas']
        informe['zonas'][z] = len(F)
        for f in F:
            fid = f['id']
            if fid in vistos: informe['choques'].append({'id': fid, 'zona': z, 'campo': '*', 'motivo': 'id repetido en otra zona: se usa la primera'}); continue
            vistos.add(fid)
            r = porid.get(fid)
            if r is None: informe['ids_no_encontrados'].append({'id': fid, 'zona': z, 'nombre': f.get('nombre')}); continue
            fpc = f.get('fuentes_por_campo') or {}
            fuentes = f.get('fuentes') or []
            web_prop = (f['campos'].get('web') or f['campos'].get('web_oficial'))
            for k, v in (f.get('campos') or {}).items():
                c = ALIAS.get(k)
                if c is None or vacio(v):
                    if c is None: informe['sin_fuente'].append({'id': fid, 'campo': k, 'motivo': 'campo desconocido'})
                    continue
                # fuente del campo
                if fpc:
                    fu = fpc.get(k)
                    fu = [fu] if isinstance(fu, str) else list(fu or [])
                    if not fu: informe['sin_fuente'].append({'id': fid, 'zona': z, 'campo': k, 'valor': v}); continue
                else:
                    fu = list(fuentes)
                if not fu:
                    # Aragón: longitud/desnivel pasados a campo desde el Observatorio que YA estaba en la desc de la fila
                    de = r[I['desc']] or ''
                    pat = {'desn': r'\b%s m de desnivel', 'lonm': r'\b%s m equipados'}.get(c)
                    if pat and 'Observatorio de la Montaña de Aragón' in de and re.search(pat % re.escape(str(v)), de):
                        fu = ['Observatorio de la Montaña de Aragón (ya citado en la desc de la fila)']
                    else:
                        informe['sin_fuente'].append({'id': fid, 'zona': z, 'campo': k, 'valor': v}); continue
                ofi = es_oficial(fu, web_prop) or fu[0].startswith('Observatorio de la Montaña de Aragón')
                if c in ('ta', 'td', 'tr', 'desn', 'lonm', 'alt0'):
                    try: v = int(round(float(v)))
                    except (TypeError, ValueError): informe['sin_fuente'].append({'id': fid, 'campo': k, 'valor': v, 'motivo': 'no es un número'}); continue
                elif isinstance(v, str): v = v.strip()
                if c == 'estado':
                    de = r[I['desc']] or ''
                    if 'Estado:' in de: continue
                    r[I['desc']] = (de.rstrip() + (' ' if de else '') + f'Estado: {v} (según {dom(fu[0])}).').strip()
                    informe['aplicados'].append({'id': fid, 'campo': 'desc (estado)', 'valor': v}); tocadas.add(fid); continue
                if c == 'K':
                    kb = k_base(v)
                    if not kb: informe['sin_fuente'].append({'id': fid, 'campo': k, 'valor': v, 'motivo': 'K sin escala K1-K6'}); continue
                    viejo = r[I['K']] or ''
                    viejo_ofi = bool(re.search(r'Observatorio|aragon\.es', (r[I['desc']] or '') + ' ' + (r[I['fuente']] or ''), re.I)) and bool(viejo)
                    if viejo and viejo.upper() != kb:
                        if ofi and not viejo_ofi:
                            informe['aplicados'].append({'id': fid, 'campo': 'K', 'antes': viejo, 'valor': kb, 'fuente': fu, 'oficial': True, 'sustituye': True})
                            r[I['K']] = kb; tocadas.add(fid)
                        else:
                            informe['choques'].append({'id': fid, 'nombre': f.get('nombre'), 'zona': z, 'campo': 'K', 'existente': viejo, 'propuesto': v,
                                                       'fuente_propuesta': fu, 'propuesta_oficial': ofi, 'existente_oficial': viejo_ofi, 'decision': 'se deja el existente'})
                            continue
                    elif not viejo:
                        r[I['K']] = kb; tocadas.add(fid)
                        informe['aplicados'].append({'id': fid, 'campo': 'K', 'valor': kb, 'fuente': fu, 'oficial': ofi})
                    else:
                        informe['iguales'] += 1
                    if str(v).strip().upper() != kb and vacio(r[I['kf']]):   # matiz de la fuente («K3+», «K2-K3»)
                        r[I['kf']] = str(v).strip(); informe['aplicados'].append({'id': fid, 'campo': 'kf', 'valor': v, 'fuente': fu}); tocadas.add(fid)
                    continue
                if c == 'kf':   # cotación en otra escala (Francia): solo si no hay ya un matiz
                    if vacio(r[I['kf']]):
                        r[I['kf']] = v; tocadas.add(fid); informe['aplicados'].append({'id': fid, 'campo': 'kf', 'valor': v, 'fuente': fu})
                    continue
                viejo = r[I[c]]
                if vacio(viejo):
                    r[I[c]] = v; tocadas.add(fid)
                    informe['aplicados'].append({'id': fid, 'campo': c, 'valor': v, 'fuente': fu, 'oficial': ofi})
                elif str(viejo).strip() == str(v).strip():
                    informe['iguales'] += 1
                else:
                    # el viejo de ta/td/tr viene del Observatorio de la Montaña de Aragón (oficial); restr/epoca: origen sin acreditar
                    viejo_ofi = c in ('ta', 'td', 'tr') or bool(re.search(r'Observatorio|aragon\.es', r[I['fuente']] or '', re.I))
                    if c == 'restr':   # el viejo cuenta como oficial si cita norma o administración; y un aviso de seguridad nunca se pisa
                        viejo_ofi = viejo_ofi or bool(re.search(OFI_TXT, str(viejo), re.I)) or bool(re.search(AVISO, str(viejo), re.I))
                    if ofi and not viejo_ofi:
                        informe['aplicados'].append({'id': fid, 'campo': c, 'antes': viejo, 'valor': v, 'fuente': fu, 'oficial': True, 'sustituye': True})
                        r[I[c]] = v; tocadas.add(fid)
                    else:
                        informe['choques'].append({'id': fid, 'nombre': f.get('nombre'), 'zona': z, 'campo': c, 'existente': viejo, 'propuesto': v,
                                                   'fuente_propuesta': fu, 'propuesta_oficial': ofi, 'existente_oficial': viejo_ofi, 'decision': 'se deja el existente'})
    # procedencia: la fila dice de dónde salen los campos nuevos
    for fid in tocadas:
        r = porid[fid]; fu = r[I['fuente']] or ''
        if 'fichas de ferratas 2026-12-12' not in fu:
            r[I['fuente']] = fu + ' + fichas de ferratas 2026-12-12 (fuente de cada campo en propuestas/ferratas-fichas/)'
    for r in porid.values():
        for c in CAMPOS_INFORME:
            if not vacio(r[I[c]]): despues[c] += 1
    informe['ferratas_en_datos'] = len(porid)
    informe['ferratas_tocadas'] = len(tocadas)
    informe['por_campo_antes_despues'] = {c: [antes[c], despues[c]] for c in CAMPOS_INFORME}
    informe['en_tabla_sin_propuesta'] = sorted(set(porid) - vistos)
    print(json.dumps({k: informe[k] for k in ('zonas', 'ferratas_en_datos', 'ferratas_tocadas', 'por_campo_antes_despues', 'iguales')}, ensure_ascii=False))
    print('aplicados', len(informe['aplicados']), '· choques', len(informe['choques']), '· sin fuente', len(informe['sin_fuente']),
          '· ids no encontrados', len(informe['ids_no_encontrados']), '· en la tabla sin propuesta', informe['en_tabla_sin_propuesta'])
    if comprobar: return
    open(TB.DATOS, 'w', encoding='utf-8').write(TB.texto_datos(d))
    json.dump(informe, open(os.path.join(DIR, 'fusion-2026-12-12.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
