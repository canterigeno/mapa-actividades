# J2-bis — pruebas de junta (piloto 1, 2026-12-18)
Rama `junta-pruebas-v2` sobre `junta-pruebas-v1` 623612eb. Solo `herramientas/`. Ni datos, ni app.js, ni index.html, ni sw.js.

## 1. Madeira / pernocta: 20 pasadas de verdad
- Lanzador: `herramientas/repite_sesion_madeira.js [N] [carpeta]`. Cada pasada = proceso nuevo, servidor en puerto nuevo, navegadores nuevos, SESIÓN ENTERA de `prueba_pernocta_madeira.js` (carga inicial, controles, fichas) en sus 4 modos: normal escritorio, normal móvil, respaldo `?datos=datos.json`, respaldo con `trozos/` en 404.
- Registro numerado por pasada: `evidencias/<carpeta>/pasada_NN.json` (hora de inicio/fin en Madrid, duración, resultado de cada comprobación por modo) + `RESUMEN.md`. Si falla: captura .png + consola y red .json en `pasada_NN_evidencias/`.
- Tanda A `madeira_20_pasadas` (14:03–14:26, con una prueba mía de ferratas en paralelo): **19 de 20 bien; falla la pasada 5**.
- Tanda B `madeira_20_pasadas_en_reposo` (14:31–14:50, máquina sin otra carga): **18 de 20 bien; fallan las pasadas 5 y 12**.
- FALLO, mismo caso las 3 veces: comprobación «los 23 marcadores están en la capa del mapa» (`cl.hasLayer` falso para alguno), solo en modos MÓVIL: A5 = respaldo con trozos/ 404; B5 = respaldo con trozos/ 404; B12 = carga normal. El resto de comprobaciones de esas pasadas (tabla, coordenadas, fichas, sin errores de JS) salen bien. Evidencia en `pasada_05_evidencias/` y `pasada_12_evidencias/` (en la captura aparece abierta la ventana de bienvenida de la web sobre el mapa).
- CAUSA NO ESTABLECIDA. Una sonda aparte (10 cargas móvil Pixel 5, mismos pasos) NO lo reprodujo: en las 10 estaban los 23 en la capa a la primera muestra. Puede ser carrera de la prueba (espera fija de 2,5 s tras `setView`) o un fallo intermitente de la app. NO se arregla en esta rama (norma 5): queda abierto como carril. Las pasadas 5 y 12 NO se han repetido ni suavizado.
- Los 20 `run_N.txt` del piloto 2 eran idénticos byte a byte; estos no (cada pasada lleva hora y duración propias, 63–83 s).

## 2. Ferratas: pin visible — `prueba_junta_j2b_ferratas.js` (A)
Con la casilla «Ferratas» marcada desde la interfaz: las 30 ferratas con cierre entran en VIS, están en la capa y su ICONO está pintado en pantalla con el mapa centrado en cada una (zoom 15): 30 de 30 en los 3 modos (normal, respaldo con trozos/ 404, `?datos=datos.json`). Control negativo: al desmarcar «Ferratas» salen de VIS y de la capa.
**Falla si el pin se oculta**: con `MUTA=pin` (la web, copia en memoria, oculta las ferratas con cierre) fallan 3 comprobaciones por modo (VIS, capa y pin pintado: 0 de 30). Salida en `evidencias/ferratas/`.

## 3. Ferratas: dos destinos en la misma ficha — (B)
Ficha de F-PT-0008 (Teto do Mundo) abierta con `fichaDe`; se leen los botones GPS del DOM y el par lat-lon de cada uno como NÚMEROS: parking → (41.712, -7.8249) = plat/plon; inicio → (41.7128, -7.8277) = lat/lon; orden en la ficha: 1.º parking, 2.º inicio; no son el mismo par. Bien en los 3 modos.
**Falla si los dos van al mismo sitio**: con `MUTA=destino` (el botón de parking lleva al inicio) fallan «destino de PARKING» y «los dos destinos NO son el mismo par» en cada modo. Más una autoprueba del comparador.

## 4. Respaldo
El respaldo se prueba con las dos formas (`?datos=datos.json` y `trozos/` en 404); la de Madeira registra los pedidos a `trozos/` y `datos.json` en la comprobación de modo (ya en la prueba original); la de ferratas carga con ambas.

## Cambios en archivos existentes
`prueba_pernocta_madeira.js`: solo añade variables de entorno opcionales (`EVID`, `PASOS_JSON`) para guardar evidencias y el resultado por comprobación. Sin ellas se comporta igual.
