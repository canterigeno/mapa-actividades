# J3-ter móvil EMULADO (Pixel 5): control de la carrera de la prueba, 40 pasadas (2026-12-18 20:41:26 Madrid)

Instante 0 = justo antes de map.setView (reloj de la página). Control = lectura exacta de la prueba vieja a los 2,5 s fijos, en la misma pasada.

| medida (ms desde map.setView) | n | mín | mediana | p90 | máx | > 2500 |
|---|---|---|---|---|---|---|
| MOMENTO REAL de la lectura del control (la prueba vieja pide leer a los 2,5 s, pero lee cuando la página queda libre) | 80 | 2531 | 4334 | 4988 | 5938 | 80 |
| hueco máximo entre lecturas del muestreador (página ocupada, sin poder leer) | 80 | 2153 | 2498 | 2788 | 4010 | 38 |
| 1ª lectura con 23 en la CAPA | 80 | 16 | 20 | 24 | 42 | 0 |
| lectura ESTABLE (3 seguidas) en la capa | 80 | 535 | 4411 | 5164 | 7445 | 73 |
| 1er ICONO 23 conectados | 0 | n/d | n/d | n/d | n/d | 0 |
| ICONO estable (3 seguidas) | 0 | n/d | n/d | n/d | n/d | 0 |
| 1er ICONO 23 visibles en pantalla | 0 | n/d | n/d | n/d | n/d | 0 |

Control a 2,5 s: 79 bien, 1 FALLAN de 80 (pasada×modo). «Primera lectura > 2500 ms»: 0 de 80. Coinciden (control falla ⇔ primera lectura > 2500): 79 de 80.

| nº | por modo (carga normal · respaldo) | resultado |
|---|---|---|
| 1 | 1ª capa 20 · estable 4865 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 2747 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 2 | 1ª capa 24 · estable 4849 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 7445 · 1er icono null · est. icono null · control FALLA (0/23) | OK |
| 3 | 1ª capa 22 · estable 3086 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 25 · estable 3029 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 4 | 1ª capa 24 · estable 5191 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 2583 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 5 | 1ª capa 23 · estable 2942 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 4939 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 6 | 1ª capa 30 · estable 568 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 5164 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 7 | 1ª capa 17 · estable 4429 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4963 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 8 | 1ª capa 19 · estable 5937 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 4844 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 9 | 1ª capa 20 · estable 5029 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 29 · estable 4965 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 10 | 1ª capa 17 · estable 4864 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5562 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 11 | 1ª capa 25 · estable 568 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 2570 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 12 | 1ª capa 21 · estable 2651 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 24 · estable 2623 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 13 | 1ª capa 24 · estable 4987 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 4911 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 14 | 1ª capa 18 · estable 4468 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 3029 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 15 | 1ª capa 24 · estable 535 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5160 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 16 | 1ª capa 20 · estable 4543 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 4998 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 17 | 1ª capa 20 · estable 4977 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 4954 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 18 | 1ª capa 19 · estable 5034 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5266 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 19 | 1ª capa 42 · estable 3154 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 2317 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 20 | 1ª capa 20 · estable 4948 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 5178 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 21 | 1ª capa 25 · estable 5076 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4430 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 22 | 1ª capa 21 · estable 5597 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 5020 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 23 | 1ª capa 24 · estable 5090 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 5148 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 24 | 1ª capa 23 · estable 2965 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 5017 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 25 | 1ª capa 20 · estable 4392 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4331 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 26 | 1ª capa 17 · estable 4388 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4265 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 27 | 1ª capa 18 · estable 3182 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4372 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 28 | 1ª capa 21 · estable 4348 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4267 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 29 | 1ª capa 17 · estable 4511 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 2263 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 30 | 1ª capa 22 · estable 4534 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4313 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 31 | 1ª capa 19 · estable 4503 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4283 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 32 | 1ª capa 17 · estable 4403 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4348 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 33 | 1ª capa 18 · estable 4256 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4411 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 34 | 1ª capa 18 · estable 4445 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4329 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 35 | 1ª capa 18 · estable 4327 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4359 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 36 | 1ª capa 16 · estable 4298 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 2338 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 37 | 1ª capa 18 · estable 2276 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4355 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 38 | 1ª capa 17 · estable 4479 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 4285 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 39 | 1ª capa 17 · estable 4316 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4266 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 40 | 1ª capa 17 · estable 4516 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 4263 · 1er icono null · est. icono null · control bien (23/23) | OK |

**40 de 40 pasadas sin fallo de comprobación; 0 con fallo.**
