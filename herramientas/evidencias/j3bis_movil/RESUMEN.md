# J3-bis móvil EMULADO (Pixel 5): control de la carrera de la prueba, 40 pasadas (2026-12-18 18:24:35 Madrid)

## CONCLUSIÓN (J3-bis)
- La CAPA ya tiene los 23 marcadores desde los ~18 ms tras `map.setView` (mediana 18 ms, máx 32 ms) en las 80 lecturas: `cl.hasLayer` es verdadero desde que el filtro los pasa; la capa nunca tardó.
- Lo que tarda es la PÁGINA: tras `setView` el hilo principal queda ocupado con dos tareas largas de ~2,1 s (hueco máximo entre lecturas: mediana 2231 ms, máx 3162 ms). Ninguna lectura es posible en ese tiempo. Los «~4,5 s hasta la condición» de J3 eran el momento en que la página queda libre para leer, no un retraso de la capa.
- La prueba vieja, que espera 2,5 s fijos, en realidad lee cuando la página queda libre: instante real de su lectura mín 2530 ms, mediana 4309, máx 5525 (80 de 80 por encima de 2500). Por eso «78 de 80 por encima de 2,5 s» y «3 fallos de 40» no se contradicen: las dos cifras medían la espera de la página, no de la capa.
- CONTROL en la misma pasada (lectura exacta de la prueba vieja): 80 bien, 0 FALLAN de 80. Los fallos del control NO coinciden con «primera lectura > 2,5 s» porque no hubo fallos del control ni primera lectura > 2,5 s (0 de 80). Los 3 fallos de J2-bis (A05, B05, B12) no se reprodujeron en 80 lecturas nuevas: este experimento no explica su causa; solo descarta que la capa tarde más de 2,5 s.
- ICONO por separado: con zoom 12 los iconos conectados al DOM son ~8 de 23 (el resto está agrupado en clusters), así que «23 iconos» nunca se cumple a ese zoom y no sirve como condición; la prueba lo comprueba uno a uno a zoom 13 (23 de 23 en las pasadas).
- Límites: móvil EMULADO (Pixel 5 de Playwright), no teléfono físico; no se tocó app.js ni datos.

Instante 0 = justo antes de map.setView (reloj de la página). Control = lectura exacta de la prueba vieja a los 2,5 s fijos, en la misma pasada.

| medida (ms desde map.setView) | n | mín | mediana | p90 | máx | > 2500 |
|---|---|---|---|---|---|---|
| MOMENTO REAL de la lectura del control (la prueba vieja pide leer a los 2,5 s, pero lee cuando la página queda libre) | 80 | 2530 | 4309 | 4890 | 5525 | 80 |
| hueco máximo entre lecturas del muestreador (página ocupada, sin poder leer) | 80 | 2125 | 2231 | 2626 | 3162 | 16 |
| 1ª lectura con 23 en la CAPA | 80 | 16 | 18 | 21 | 32 | 0 |
| lectura ESTABLE (3 seguidas) en la capa | 80 | 560 | 4336 | 4904 | 5525 | 73 |
| 1er ICONO 23 conectados | 0 | n/d | n/d | n/d | n/d | 0 |
| ICONO estable (3 seguidas) | 0 | n/d | n/d | n/d | n/d | 0 |
| 1er ICONO 23 visibles en pantalla | 0 | n/d | n/d | n/d | n/d | 0 |

Control a 2,5 s: 80 bien, 0 FALLAN de 80 (pasada×modo). «Primera lectura > 2500 ms»: 0 de 80. Coinciden (control falla ⇔ primera lectura > 2500): 80 de 80.

| nº | por modo (carga normal · respaldo) | resultado |
|---|---|---|
| 1 | 1ª capa 21 · estable 4904 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 2567 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 2 | 1ª capa 18 · estable 4351 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4889 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 3 | 1ª capa 21 · estable 4685 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 5214 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 4 | 1ª capa 18 · estable 2331 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 2255 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 5 | 1ª capa 17 · estable 4268 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4297 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 6 | 1ª capa 24 · estable 4321 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4264 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 7 | 1ª capa 17 · estable 4270 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4323 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 8 | 1ª capa 17 · estable 4551 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4373 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 9 | 1ª capa 16 · estable 4324 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4339 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 10 | 1ª capa 19 · estable 4343 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4323 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 11 | 1ª capa 19 · estable 4355 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 4261 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 12 | 1ª capa 21 · estable 4447 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 4211 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 13 | 1ª capa 22 · estable 5525 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 2240 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 14 | 1ª capa 17 · estable 4414 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4341 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 15 | 1ª capa 18 · estable 4579 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4384 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 16 | 1ª capa 21 · estable 4394 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4341 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 17 | 1ª capa 16 · estable 4348 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4300 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 18 | 1ª capa 16 · estable 4336 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 16 · estable 4334 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 19 | 1ª capa 17 · estable 4390 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4230 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 20 | 1ª capa 17 · estable 4292 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4335 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 21 | 1ª capa 16 · estable 4284 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4206 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 22 | 1ª capa 31 · estable 560 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 2718 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 23 | 1ª capa 20 · estable 3033 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 2222 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 24 | 1ª capa 16 · estable 4305 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4360 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 25 | 1ª capa 20 · estable 4393 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4287 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 26 | 1ª capa 17 · estable 4368 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4303 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 27 | 1ª capa 16 · estable 4262 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4322 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 28 | 1ª capa 16 · estable 4492 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4371 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 29 | 1ª capa 18 · estable 4414 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4223 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 30 | 1ª capa 19 · estable 4363 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4301 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 31 | 1ª capa 18 · estable 4392 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 22 · estable 4904 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 32 | 1ª capa 17 · estable 2388 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 18 · estable 4400 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 33 | 1ª capa 16 · estable 4293 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4471 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 34 | 1ª capa 21 · estable 2316 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 2678 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 35 | 1ª capa 21 · estable 4911 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 17 · estable 4337 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 36 | 1ª capa 21 · estable 4748 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 21 · estable 3007 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 37 | 1ª capa 20 · estable 5023 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 19 · estable 4932 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 38 | 1ª capa 19 · estable 4908 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 4888 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 39 | 1ª capa 21 · estable 4977 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 32 · estable 2990 · 1er icono null · est. icono null · control bien (23/23) | OK |
| 40 | 1ª capa 23 · estable 2885 · 1er icono null · est. icono null · control bien (23/23)<br>1ª capa 20 · estable 2697 · 1er icono null · est. icono null · control bien (23/23) | OK |

**40 de 40 pasadas sin fallo de comprobación; 0 con fallo.**
