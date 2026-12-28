#!/usr/bin/env python3
"""Zonas de acampada oficiales del IFCN en Madeira + camping de Ribeira da Janela + Casa de Abrigo do Pico Ruivo (M9, PRUEBAS).

Decisión de Rafael (2026-12-17 14:12): se importan las 21 zonas de acampada del IFCN con los HECHOS de cada ficha PDF
(coordenadas, altitud, acceso, servicios), descripción PROPIA (sin copiar textos ni el PDF) y enlace al PDF.
Fuente: https://ifcn.madeira.gov.pt/pt/atividades-de-natureza/acampamentos/acampamentos.html (PDF de cada zona, leídos el 2026-12-17).
Servicios: cada ficha pinta 5 iconos (agua, WC, lareira, aparcamiento, basura) y tacha con un aspa roja los que NO hay;
se leyeron en la imagen del PDF (el texto del PDF trae las 5 etiquetas siempre).

Idempotente: quita las filas P-IFCN-*, P-OSMM-* y R-OSMM-* de datos.json (y su lugar en geo/T.json) y las vuelve a poner al final.
Uso: python3 herramientas/pernocta_madeira_ifcn.py [--comprobar]
OJO con la descripción: calidad() de app.js cuenta servicios buscando «agua», «wc/aseo/ducha», «luz/electric», «vaciado» en el texto;
por eso lo que NO hay se nombra con otras palabras (grifo, sanitarios).
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tabla as TB

FECHA = '2026-12-17'
PAG = 'https://ifcn.madeira.gov.pt/pt/atividades-de-natureza/acampamentos/acampamentos.html'
PAG_PSL = 'https://ifcn.madeira.gov.pt/pt/atividades-de-natureza/acampamentos/pernoita.html'
PDF = 'https://ifcn.madeira.gov.pt/images/Doc_Artigos/ActNatureza/Campismo/'
SIMPLIFICA = 'https://simplifica.madeira.gov.pt/services/8-25-101'
FRASE = ('Zona de acampada con tienda; licencia obligatoria en Simplifica; 5 €/tienda/noche, residentes exentos (IFCN); '
         'no apta para pernocta en furgoneta.')
PREFIJOS = ('P-IFCN-', 'P-OSMM-', 'R-OSMM-')

# nombre, fichero PDF, freguesia/concelho de la ficha, lat, lon, altitud (m), acceso (a asfalto · t camino de tierra · p pedonal),
# servicios disponibles (A agua · W WC · L lareira · P aparcamiento · B basura; lo que falta está tachado en la ficha)
ZONAS = [
    ('Bica da Cana', 'Bica_da_Cana', 'Ponta do Sol', 32.756129, -17.058617, 1560, 'a', 'AWLPB'),
    ('Boca das Voltas', 'Boca_das_Voltas', 'São Jorge, Santana', 32.809902, -16.952870, 780, 't', 'ALP'),
    ('Caramujo', 'Caramujo', 'São Vicente', 32.772487, -17.062585, 1255, 't', 'P'),
    ('Carreiras', 'Carreiras', 'Camacha, Santa Cruz', 32.695670, -16.880473, 1125, 'a', 'P'),
    ('Casa do Sardinha (Ponta de São Lourenço)', 'Casa_do_Sardinha', 'Caniçal, Machico', 32.742825, -16.685926, 25, 'p', ''),
    ('Chão das Feiteiras', 'Chao_das_Feiteiras', 'Porto da Cruz, Machico', 32.723061, -16.886904, 1230, 't', 'ALPB'),
    ('Chão do Pasto', 'Chao_do_Pasto', 'Santo António da Serra, Santa Cruz', 32.715953, -16.846418, 965, 'a', 'P'),
    ('Chão dos Louros', 'Chao_dos_Louros', 'São Vicente', 32.760023, -17.016503, 805, 'a', 'AWLPB'),
    ('Cruzes de Baixo', 'Cruzes_de_Baixo', 'Camacha, Santa Cruz', 32.718379, -16.876428, 1355, 'a', 'P'),
    ('Cruzinhas', 'Cruzinhas', 'Fajã da Ovelha, Calheta', 32.788625, -17.184231, 1235, 't', 'ALP'),
    ('Estanquinhos', 'Estanquinhos', 'Canhas, Ponta do Sol', 32.768962, -17.076667, 1540, 't', 'LPB'),
    ('Estanquinhos Fontes Ruivas', 'Estanquinhos_Fontes_Ruivas', 'Calheta', 32.773187, -17.083676, 1510, 'p', 'L'),
    ('Fanal', 'Fanal', 'Seixal, Porto Moniz', 32.809688, -17.141675, 1135, 'a', 'APB'),
    ('Fonte do Bispo', 'Fonte_do_Bispo', 'Fajã da Ovelha, Calheta', 32.792237, -17.181877, 1225, 'p', 'AWL'),
    ('Pico das Pedras', 'Pico_das_Pedras', 'Santana', 32.777823, -16.896647, 895, 'a', 'ALPB'),
    ('Pico Ruivo', 'Pico_Ruivo', 'Faial, Santana', 32.760333, -16.943527, 1790, 'p', 'AWL'),
    ('Poiso', 'Poiso', 'Porto da Cruz, Machico', 32.711633, -16.890126, 1395, 'a', 'PB'),
    ('Porto Moniz', 'Porto_Moniz', 'Porto Moniz', 32.846687, -17.194049, 655, 'a', 'AWLPB'),
    ('Ribeira do Alecrim', 'Ribeira_do_Alecrim', 'Calheta', 32.751826, -17.113013, 1375, 'a', 'P'),
    ('Ribeiro Frio', 'Ribeiro_Frio', 'Porto da Cruz, Machico', 32.732864, -16.887993, 925, 'p', 'L'),
    ('Terreiros', 'Terreiros', 'Camacha, Santa Cruz', 32.718814, -16.867898, 1290, 'a', 'LPB'),
]
ACCESO = {'a': 'por carretera asfaltada', 't': 'por camino de tierra (la versión inglesa de la ficha dice «a pie»)', 'p': 'solo a pie'}
HAY = {'A': 'agua (grifo)', 'W': 'WC', 'L': 'hogar para fuego (lareira)', 'P': 'aparcamiento', 'B': 'contenedor de basura'}
NO_HAY = {'A': 'grifo', 'W': 'sanitarios', 'L': 'hogar para fuego', 'P': 'aparcamiento', 'B': 'contenedor de basura'}


def miles(n):
    return f'{n:,}'.replace(',', '.')


def filas(cols, plantillas):
    def fila(**k):
        desconocidas = set(k) - set(cols)
        if desconocidas: raise SystemExit(f'Columnas que no existen: {desconocidas}')
        base = plantillas[k['t']]   # una fila que ya está en la tabla, del mismo tipo: de ella salen los vacíos ('' o null) de cada columna
        return [k[c] if c in k else (v if v in ('', None) else '' if isinstance(v, str) else None) for c, v in zip(cols, base)]
    R = []
    for n, (nombre, pdf, lugar, lat, lon, alt, acc, serv) in enumerate(ZONAS, 1):
        hay = [HAY[s] for s in 'AWLPB' if s in serv]; no = [NO_HAY[s] for s in 'AWLPB' if s not in serv]
        d = f'Zona de acampada oficial del IFCN (Instituto das Florestas e Conservação da Natureza, Madeira) en {lugar}, a {miles(alt)} m. '
        d += f'Acceso según la ficha del IFCN: {ACCESO[acc]}. '
        d += ('Servicios según la ficha: ' + ', '.join(hay) + '. ') if hay else 'La ficha no marca ningún servicio disponible. '
        if no: d += 'La ficha marca como NO disponibles: ' + ', '.join(no) + '. '
        if pdf == 'Casa_do_Sardinha':
            d += ('El IFCN describe aparte la pernocta en el área protegida de la Ponta de São Lourenço (tiendas junto al muelle del Sardinha, '
                  f'sin coordenadas propias): {PAG_PSL} . ')
        d += ('Fuego solo en los sitios preparados; hay que llevar la licencia encima. Comprueba la ficha y la licencia antes de ir. '
              f'Datos (posición, altitud, acceso y servicios): ficha PDF del IFCN, consultada el {FECHA}; descripción propia.')
        url = [PDF + pdf + '.pdf', PAG, SIMPLIFICA] + ([PAG_PSL] if pdf == 'Casa_do_Sardinha' else [])
        R.append(fila(id=f'P-IFCN-{n:04d}', t='p', nombre=nombre, zona=lugar, lat=lat, lon=lon,
                      pt='zona de acampada / natural', pg='sí (5 €/tienda/noche; residentes en Madeira exentos, según el IFCN)',
                      restr=FRASE, desc=d, url=' ; '.join(url),
                      fuente=f'IFCN IP-RAM — Instituto das Florestas e Conservação da Natureza (Madeira): ficha PDF de la zona de acampada y página «Acampamentos — Áreas Florestais» (consultadas el {FECHA}; solo hechos, descripción propia)',
                      color='—', prov='Madeira', ccaa='Portugal'))
    # Camping de Ribeira da Janela (Porto Moniz). Posición: OpenStreetMap (el propio camping). Existencia y teléfono: web del municipio.
    R.append(fila(id='P-OSMM-0001', t='p', nombre='Parque de Campismo da Ribeira da Janela (Porto Moniz)', zona='Ribeira da Janela, Porto Moniz',
                  lat=32.854073, lon=-17.155233, pt='camping', pg='sí (camping)',
                  restr='Camping de tiendas: OpenStreetMap lo marca como NO apto para caravanas (caravans=no); pernocta en furgoneta o autocaravana no verificada: pregunta antes de ir.',
                  desc=('Camping junto a la desembocadura de la Ribeira da Janela. La web del municipio de Porto Moniz cita un camping en Ribeira da Janela '
                        '(tel. 291 853 856), sin precios ni fechas de apertura: no verificados. Según OpenStreetMap: tiendas sí, caravanas no, agua, duchas y electricidad. '
                        f'Posición: OpenStreetMap (way 205491326). Consultado el {FECHA}; descripción propia.'),
                  url='https://www.openstreetmap.org/way/205491326 ; https://www.portomoniz.pt/en/visit/where-to-stay/local-acomodation',
                  fuente=f'© colaboradores de OpenStreetMap (ODbL; Overpass {FECHA}) + web del Município do Porto Moniz (portomoniz.pt, solo existencia y teléfono; {FECHA})',
                  color='—', prov='Madeira', ccaa='Portugal'))
    # Casa de Abrigo do Pico Ruivo. Posición: OpenStreetMap (el edificio). Plazas y precio: NO verificados (Rafael, 2026-12-17).
    R.append(fila(id='R-OSMM-0001', t='r', nombre='Casa de Abrigo do Pico Ruivo', zona='Santana',
                  lat=32.760447, lon=-16.941537, pt='sin dato (según OSM)',
                  desc=('Casa de abrigo bajo la cumbre del Pico Ruivo, donde se juntan los senderos PR1, PR1.1, PR1.2 y PR1.3 (se llega a pie por ellos). '
                        'OpenStreetMap la marca como cafetería con cobijo. Si admite pernocta, PLAZAS y PRECIO: NO verificados (sin fuente oficial leída): '
                        'pregunta antes de contar con ella. La zona de acampada oficial del IFCN «Pico Ruivo» está al lado (ficha aparte, con licencia). '
                        f'Posición: OpenStreetMap (way 214474307). Consultado el {FECHA}; descripción propia.'),
                  url='https://www.openstreetmap.org/way/214474307 ; https://www.wikidata.org/wiki/Q109632118 ; https://www.visitmadeira.com/pt-pt/explorar/detalhe/pr1-2-vereda-do-pico-ruivo',
                  fuente=f'© colaboradores de OpenStreetMap (ODbL; Overpass {FECHA}) + Wikidata (CC0); senderos: Visit Madeira (solo la mención)',
                  color='refugio', prov='Madeira', ccaa='Portugal'))
    return R



def main():
    comprobar = '--comprobar' in sys.argv
    crudo = open(TB.DATOS, encoding='utf-8').read()
    D = json.loads(crudo); cols = D['cols']
    T = json.load(open(TB.T_JSON, encoding='utf-8'))
    if len(T['i']) != len(D['rows']): raise SystemExit('geo/T.json no está alineado con datos.json')
    iid = cols.index('id')
    plantillas = {}
    for r in D['rows']:   # plantilla: zona de acampada con autorización (P-GVA) y refugio de OSM (R-OSMC), los precedentes de estas fichas
        if r[iid] == 'P-GVA-0001': plantillas['p'] = r
        if r[iid] == 'R-OSMC-0001': plantillas['r'] = r
    if len(plantillas) != 2: raise SystemExit('Faltan las filas plantilla P-GVA-0001 / R-OSMC-0001')
    quedan = [(r, g) for r, g in zip(D['rows'], T['i']) if not str(r[iid]).startswith(PREFIJOS)]
    nuevas = filas(cols, plantillas)
    G = TB.Geo(); izona = cols.index('zona')
    if G.indice(['PRT', 'Madeira']) is None: raise SystemExit('No encuentro la región Madeira en geo/lugares-admin.json')
    geo = [G.indice(['PRT', 'Madeira', r[izona].split(', ')[-1]]) for r in nuevas]   # el concelho es lo último de «zona»; si no está, la región
    D['rows'] = [r for r, _ in quedan] + nuevas
    T['i'] = [g for _, g in quedan] + geo
    marca = 'tabla v181 (2026-12-17 Madrid, PRUEBAS rama ampliacion-pernocta-madeira-ifcn — M9 Madeira'
    if marca not in D['version']:
        D['version'] = (marca + ': +21 zonas de acampada oficiales del IFCN (P-IFCN-0001..0021, hechos de cada ficha PDF, descripción propia), '
                        '+ camping de Ribeira da Janela (P-OSMM-0001) y Casa de Abrigo do Pico Ruivo (R-OSMM-0001, plazas/precio sin verificar); '
                        'decisión de Rafael 2026-12-17 14:12) · antes: ' + D['version'])
    lic = (' · Zonas de acampada de Madeira: hechos (posición, altitud, acceso y servicios) de las fichas PDF del IFCN IP-RAM '
           f'(ifcn.madeira.gov.pt, consultadas el {FECHA}), con descripción propia y enlace a cada ficha; camping de Ribeira da Janela y '
           'Casa de Abrigo do Pico Ruivo: posición © colaboradores de OpenStreetMap (ODbL).')
    if 'Zonas de acampada de Madeira' not in D['licencias']: D['licencias'] += lic
    sal = TB.texto_datos(D); salT = TB.js(T)
    if comprobar:
        ok = sal == crudo
        print('al día' if ok else 'datos.json NO está al día'); sys.exit(0 if ok else 1)
    open(TB.DATOS, 'w', encoding='utf-8').write(sal)
    open(TB.T_JSON, 'w', encoding='utf-8').write(salT)
    print(f'{len(nuevas)} filas de Madeira (pernocta) al final de datos.json; total {len(D["rows"])}')


if __name__ == '__main__':
    main()
