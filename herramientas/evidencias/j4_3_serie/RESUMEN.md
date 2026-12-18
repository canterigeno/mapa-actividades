# J3-ter móvil EMULADO (Pixel 5): control de la carrera de la prueba, 40 pasadas (2026-12-18 21:54:12 Madrid)

Instante 0 = justo antes de map.setView (reloj de la página). Control = lectura exacta de la prueba vieja a los 2,5 s fijos, en la misma pasada.

| medida (ms desde map.setView) | n | mín | mediana | p90 | máx | > 2500 |
|---|---|---|---|---|---|---|
| MOMENTO REAL de la lectura del control (la prueba vieja pide leer a los 2,5 s, pero lee cuando la página queda libre) | 80 | 2537 | 3318 | 4959 | 8502 | 80 |
| hueco máximo entre lecturas del muestreador (página ocupada, sin poder leer) | 80 | 2303 | 2987 | 4173 | 8115 | 71 |
| 1ª lectura con 23 en la CAPA | 80 | 17 | 24 | 112 | 2273 | 0 |
| lectura ESTABLE (3 seguidas) en la capa | 80 | 127 | 3566 | 5851 | 11320 | 67 |
| 1er ICONO 23 conectados | 0 | n/d | n/d | n/d | n/d | 0 |
| ICONO estable (3 seguidas) | 0 | n/d | n/d | n/d | n/d | 0 |
| 1er ICONO 23 visibles en pantalla | 0 | n/d | n/d | n/d | n/d | 0 |

Control a 2,5 s: 71 bien, 9 FALLAN de 80 (pasada×modo). «Primera lectura > 2500 ms»: 0 de 80. Coinciden (control falla ⇔ primera lectura > 2500): 71 de 80.

| nº | por modo (carga normal · respaldo) | resultado |
|---|---|---|
| 1 | 1ª capa 27 · estable 5886 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 33 · estable 3063 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 2 | 1ª capa 22 · estable 3168 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 23 · estable 127 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 3 | 1ª capa 23 · estable 3030 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4734 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 4 | 1ª capa 20 · estable 2971 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 2372 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 5 | 1ª capa 24 · estable 2934 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 57 · estable 4555 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 6 | 1ª capa 27 · estable 7654 · 1er icono null · est. icono null · control FALLA (0/23)<br>1ª capa 22 · estable 3480 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 7 | 1ª capa 23 · estable 558 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 112 · estable 9306 · 1er icono null · est. icono null · control FALLA (0/23) | OK |
| 8 | 1ª capa 24 · estable 2739 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 5024 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 9 | 1ª capa 22 · estable 4992 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 32 · estable 5577 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 10 | 1ª capa 19 · estable 2537 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4879 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 11 | 1ª capa 25 · estable 11320 · 1er icono null · est. icono null · control FALLA (0/23)<br>1ª capa 35 · estable 3189 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 12 | 1ª capa 67 · estable 3047 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 2579 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 13 | 1ª capa 21 · estable 4933 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 76 · estable 3411 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 14 | 1ª capa 24 · estable 3030 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 492 · estable 4666 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 15 | 1ª capa 42 · estable 4041 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 27 · estable 546 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 16 | 1ª capa 26 · estable 553 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 3241 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 17 | 1ª capa 31 · estable 580 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 3286 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 18 | 1ª capa 30 · estable 4207 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 28 · estable 6513 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 19 | 1ª capa 217 · estable 4445 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 26 · estable 3501 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 20 | 1ª capa 317 · estable 5545 · 1er icono null · est. icono null · control FALLA (0/23)<br>1ª capa 23 · estable 3471 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 21 | 1ª capa 51 · estable 4220 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 5777 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 22 | 1ª capa 25 · estable 564 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 3055 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 23 | 1ª capa 104 · estable 702 · 1er icono null · est. icono null · control FALLA (0/23)<br>1ª capa 22 · estable 3060 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 24 | 1ª capa 31 · estable 3548 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 281 · estable 5941 · 1er icono null · est. icono null · control FALLA (0/23) | OK |
| 25 | 1ª capa 60 · estable 598 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 29 · estable 3461 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 26 | 1ª capa 38 · estable 3901 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 5765 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 27 | 1ª capa 18 · estable 2999 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 23 · estable 5173 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 28 | 1ª capa 22 · estable 3566 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 3640 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 29 | 1ª capa 25 · estable 561 · 1er icono null · est. icono null · control FALLA (0/23)<br>1ª capa 22 · estable 5851 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 30 | 1ª capa 27 · estable 182 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 6223 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 31 | 1ª capa 22 · estable 5412 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 5732 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 32 | 1ª capa 22 · estable 3343 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 44 · estable 4166 · 1er icono null · est. icono null · control FALLA (0/23) | OK |
| 33 | 1ª capa 293 · estable 3741 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 2734 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 34 | 1ª capa 24 · estable 3242 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5039 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 35 | 1ª capa 28 · estable 559 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5162 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 36 | 1ª capa 2273 · estable 5038 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 2579 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 37 | 1ª capa 20 · estable 4958 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 2390 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 38 | 1ª capa 17 · estable 4590 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4693 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 39 | 1ª capa 19 · estable 4919 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 2649 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 40 | 1ª capa 25 · estable 4839 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 118 · estable 5520 · 1er icono null · est. icono null · control FALLA (0/23) | OK |

**40 de 40 pasadas sin fallo de comprobación; 0 con fallo.**
