#!/usr/bin/env python3
"""Regresión de estado_latido.py: «desde» cuenta, en la vigencia global y por fuente. Uso: python herramientas/prueba_estado_latido.py"""
import json, os, shutil, subprocess, sys, tempfile

GUION = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'estado_latido.py')
AHORA = '2026-12-26T18:00:00Z'
AYER = {'desde': '2026-12-25T16:00:00Z', 'hasta': '2026-12-26T16:00:00Z'}
HOY = {'desde': '2026-12-26T16:00:00Z', 'hasta': '2026-12-27T16:00:00Z'}
MANANA = {'desde': '2026-12-26T23:00:00Z', 'hasta': '2026-12-27T23:00:00Z'}
SIN_DESDE = {'hasta': '2026-12-27T10:00:00Z'}

# nombre, boletines por microzona, vigente_hasta, caducado, estado de la fuente
CASOS = [
    ('en vigor', [HOY], HOY['hasta'], False, 'vigente'),
    ('ayer vencido + mañana sin empezar', [AYER, MANANA], AYER['hasta'], True, 'proximo'),
    ('solo el de mañana', [MANANA], None, True, 'proximo'),
    ('en vigor + el de mañana (más largo)', [HOY, MANANA], HOY['hasta'], False, 'vigente'),
    ('solo vencido', [AYER], AYER['hasta'], True, 'caducado'),
    ('sin «desde»', [SIN_DESDE], SIN_DESDE['hasta'], False, 'vigente'),
    ('sin boletines', [], None, False, 'sin_boletin'),
]

fallos = 0
for nombre, lista, hasta, caducado, estado in CASOS:
    with tempfile.TemporaryDirectory() as d:
        paq = {'f': {'x': {'ok': True}}, 'b': {'x': {'z1': lista} if lista else {}}}
        with open(os.path.join(d, 'aludes-hoy.json'), 'w', encoding='utf-8') as fh:
            json.dump(paq, fh)
        env = {k: v for k, v in os.environ.items() if k != 'GITHUB_TOKEN'}
        env.update(ALUDES_AHORA=AHORA, PYTHONIOENCODING='utf-8')
        subprocess.run([sys.executable, GUION], cwd=d, env=env, check=True, capture_output=True)
        with open(os.path.join(d, 'estado.json'), encoding='utf-8') as fh:
            a = json.load(fh)['aludes']
    sale = (a['vigente_hasta'], a['caducado'], a['fuentes']['x']['estado'])
    ok = sale == (hasta, caducado, estado)
    fallos += not ok
    print('OK   ' if ok else 'FALLA', nombre, '' if ok else f'-> {sale}, se esperaba {(hasta, caducado, estado)}')

# Caducado por fuente: una fuente entera vencida se marca aunque otra siga en vigor (global False).
with tempfile.TemporaryDirectory() as d:
    paq = {'f': {k: {'ok': True} for k in 'xyzw'},
           'b': {'x': {'z1': [HOY]}, 'y': {'z1': [AYER]}, 'z': {'z1': [AYER, MANANA]}, 'w': {'z1': [MANANA]}}}
    with open(os.path.join(d, 'aludes-hoy.json'), 'w', encoding='utf-8') as fh:
        json.dump(paq, fh)
    env = {k: v for k, v in os.environ.items() if k != 'GITHUB_TOKEN'}
    env.update(ALUDES_AHORA=AHORA, PYTHONIOENCODING='utf-8')
    subprocess.run([sys.executable, GUION], cwd=d, env=env, check=True, capture_output=True)
    with open(os.path.join(d, 'estado.json'), encoding='utf-8') as fh:
        a = json.load(fh)['aludes']
sale = (a['caducado'], a['caducadas'], [k for k in 'xyzw' if a['fuentes'][k]['caducado']])
ok = sale == (False, ['y', 'z'], ['y', 'z'])
fallos += not ok
print('OK   ' if ok else 'FALLA', 'caducado por fuente', '' if ok else f'-> {sale}')

# Avisos: qué fuentes salen en «interrumpidas». nombre, momento, boletines, ultimo_hasta anterior, descarga, fuente, se espera
VIEJO = '2026-12-23T16:00:00Z'
AVISOS = [
    ('hueco normal entre boletines', AHORA, [AYER, MANANA], None, True, 'x', []),
    ('hueco de 24 h sin ninguno (ICGC en Navidad)', '2026-12-27T16:00:00Z', [AYER], None, True, 'x', []),
    ('más de 48 h sin boletín', '2026-12-28T17:00:00Z', [AYER], None, True, 'x', ['x']),
    ('el paquete ya lo olvidó: se recuerda el anterior', AHORA, [], VIEJO, True, 'x', ['x']),
    ('vuelve a publicar', AHORA, [HOY], VIEJO, True, 'x', []),
    ('nunca ha dado boletín', AHORA, [], None, True, 'x', []),
    ('AEMET no avisa', AHORA, [], VIEJO, True, 'aemet', []),
    ('descarga fallando', AHORA, [], VIEJO, False, 'x', ['x']),
    ('fin de campaña (mayo)', '2027-05-20T12:00:00Z', [], '2027-05-01T16:00:00Z', True, 'x', []),
]
for nombre, momento, lista, previo, ok_desc, k, espera in AVISOS:
    with tempfile.TemporaryDirectory() as d:
        paq = {'f': {k: {'ok': ok_desc}}, 'b': {k: {'z1': lista} if lista else {}}}
        with open(os.path.join(d, 'aludes-hoy.json'), 'w', encoding='utf-8') as fh:
            json.dump(paq, fh)
        if previo:
            with open(os.path.join(d, 'estado.json'), 'w', encoding='utf-8') as fh:
                json.dump({'aludes': {'fuentes': {k: {'ultimo_hasta': previo}}}}, fh)
        env = {x: y for x, y in os.environ.items() if x != 'GITHUB_TOKEN'}
        env.update(ALUDES_AHORA=momento, PYTHONIOENCODING='utf-8')
        for _ in range(2):   # dos pasadas: la memoria no se pierde
            subprocess.run([sys.executable, GUION], cwd=d, env=env, check=True, capture_output=True)
        with open(os.path.join(d, 'estado.json'), encoding='utf-8') as fh:
            sale = json.load(fh)['aludes']['interrumpidas']
    ok = sale == espera
    fallos += not ok
    print('OK   ' if ok else 'FALLA', 'aviso:', nombre, '' if ok else f'-> {sale}, se esperaba {espera}')
# Relevo declarado (Arán: Lauegi no publica, lo hace el ICGC). nombre, momento, lauegi, icgc, con relevo, interrumpidas, relevo (por_publica, nivel)
FUENTES = os.path.join(os.path.dirname(GUION), '..', 'aludes-fuentes.json')
ICGC_VIEJO = {'desde': '2026-12-22T16:00:00Z', 'hasta': VIEJO}
RELEVO = [
    ('ICGC publica, sin zonas de Arán', AHORA, [], {'ES-CT-PA': [HOY]}, True, [], (True, False)),
    ('ICGC publica también Arán', AHORA, [], {'ES-CT-L-01': [HOY]}, True, [], (True, True)),
    ('hueco normal de 24 h del ICGC', '2026-12-27T16:00:00Z', [], {'ES-CT-PA': [AYER]}, True, [], (True, False)),
    ('el ICGC tampoco publica', AHORA, [], {'ES-CT-PA': [ICGC_VIEJO]}, True, ['icgc', 'lauegi'], (False, False)),
    ('Lauegi vuelve a publicar', AHORA, [HOY], {'ES-CT-PA': [HOY]}, True, [], None),
    ('sin relevo declarado, avisa', AHORA, [], {'ES-CT-PA': [HOY]}, False, ['lauegi'], None),
]
for nombre, momento, lau, icgc, declarado, espera, rel in RELEVO:
    with tempfile.TemporaryDirectory() as d:
        paq = {'f': {'lauegi': {'ok': True}, 'icgc': {'ok': True}},
               'b': {'lauegi': {'ES-CT-L-01': lau} if lau else {}, 'icgc': icgc}}
        with open(os.path.join(d, 'aludes-hoy.json'), 'w', encoding='utf-8') as fh:
            json.dump(paq, fh)
        with open(os.path.join(d, 'estado.json'), 'w', encoding='utf-8') as fh:
            json.dump({'aludes': {'fuentes': {'lauegi': {'ultimo_hasta': VIEJO}}}}, fh)
        if declarado:
            shutil.copy(FUENTES, os.path.join(d, 'aludes-fuentes.json'))
        env = {x: y for x, y in os.environ.items() if x != 'GITHUB_TOKEN'}
        env.update(ALUDES_AHORA=momento, PYTHONIOENCODING='utf-8')
        for _ in range(2):
            subprocess.run([sys.executable, GUION], cwd=d, env=env, check=True, capture_output=True)
        with open(os.path.join(d, 'estado.json'), encoding='utf-8') as fh:
            a = json.load(fh)['aludes']
    r = a['relevos'].get('lauegi')
    visto = (r['por_publica'], r['con_nivel_en_el_mapa']) if r else None
    ok = a['interrumpidas'] == espera and visto == rel and (not r or r['url'] == 'https://bpa.icgc.cat/')
    fallos += not ok
    print('OK   ' if ok else 'FALLA', 'relevo:', nombre, '' if ok else f"-> {a['interrumpidas']} {visto}")
total = len(CASOS) + len(AVISOS) + len(RELEVO) + 1
print(f'{total - fallos}/{total}')
sys.exit(1 if fallos else 0)
