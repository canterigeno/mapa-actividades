# Wikiloc desde Infobarrancos — ampliación parcial

2026-12-12 17:48 (Madrid), chat «Wikiloc desde Infobarrancos».

Orden actual de Rafael: consultar los enlaces Wikiloc de las fichas de Infobarrancos e incorporarlos al barranco correspondiente. Amplía la tarea v3.78, que había omitido esas fichas. Solo PRUEBAS; no se publica estable.

## Resultado de esta ejecución

- 1.828 fichas distintas de Infobarrancos enlazadas por los barrancos visibles del mapa, tras normalizar el parámetro `id`.
- 38 fichas consultadas correctamente por HTTP 200; 37 aportan enlaces.
- 47 enlaces nuevos; 37 fichas del mapa actualizadas. Se conservan todos los enlaces anteriores.
- 304 de 2.784 barrancos tienen enlace (antes 286); 527 enlaces en total (antes 480). Otros barrancos ya enlazados reciben rutas adicionales o atribución adicional.
- 13 consultas devuelven HTTP 503. Se detiene el rastreo: no está terminado.
- Pendientes: 1.790 fichas (13 con error y 1.777 todavía sin consultar). `ib-pendientes.json` contiene los identificadores y las filas correspondientes.

## Criterio y límites

Correspondencia por la URL exacta de Infobarrancos ya incluida en la fila, normalizando el identificador de DokuWiki. No se asignan rutas por similitud de nombres. Se toman enlaces a páginas de rutas en Descripción General, Descenso, Aproximación/Acceso y Retorno. Los de acceso y retorno conservan esa indicación en la fuente mostrada. Se excluyen secciones de combinación con otros barrancos y enlaces a descargas, perfiles, buscadores y portada.

No se han consultado páginas de Wikiloc ni descargado tracks, imágenes ni iframes. Se conservan enlaces, sección de procedencia, ficha de origen y fecha, sin copiar las reseñas. La accesibilidad HTTP 200 de Infobarrancos no valida la vigencia ni el estado de cada ruta en Wikiloc.

El robots.txt consultado desaconseja la lectura por agentes OpenAI. La petición directa actual del usuario amplía la orden anterior de no consultar estas fichas. No se eluden restricciones técnicas: los errores 503 detienen el trabajo. El rastreador de continuación es secuencial, con pausa de 2 s y corte ante 401/403/429/503. No debe reanudarse mientras el servicio siga indisponible.

## Continuar

Sobre el último `main` de PRUEBAS, comprobar primero reservas en la cola del proyecto y versiones. Ejecutar cuando se restablezca el servicio:

```text
python -X utf8 herramientas/wikiloc_infobarrancos.py
python -X utf8 herramientas/wikiloc_enlaces.py --comprobar
python -X utf8 herramientas/wikiloc_enlaces.py
python -X utf8 herramientas/partir_datos.py
python -X utf8 herramientas/partir_datos.py --comprobar
```

El rastreador omite las consultas correctas y vuelve a intentar las fallidas. Mantener el histórico JSONL y actualizar resumen, versión de tabla, versión visible y cachés antes de subir. El integrador conserva los enlaces existentes de OpenCanyon, Descente-Canyon y el mapa de origen.

## Validación efectuada

Comparación contra b415fb04: mismas columnas, mismo orden y número de filas; ningún campo de fila cambia salvo `wl`; todos los enlaces anteriores permanecen. Los nuevos tienen host Wikiloc, no son descargas y su ficha de origen está en la fila del barranco. `node --check` de app.js y sw.js correcto; trozos regenerados y comprobados. Resumen numérico en `validacion-ib.json`.

Pendiente: consulta de las 1.790 fichas restantes; vigencia real de las rutas en Wikiloc; no se han realizado pruebas físicas de las rutas ni comprobaciones de tracks.
