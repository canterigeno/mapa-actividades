#!/usr/bin/env python3
"""Regresión de estado_latido.py: «desde» cuenta, en la vigencia global y por fuente. Uso: python herramientas/prueba_estado_latido.py"""
import json, os, subprocess, sys, tempfile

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
print(f'{len(CASOS) - fallos}/{len(CASOS)}')
sys.exit(1 if fallos else 0)
