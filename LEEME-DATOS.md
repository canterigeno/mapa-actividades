# Tabla de España de CanterMaps: dónde van los datos (desde v3.39, 2026-12-10)

Rafael aprobó el 2026-12-10 a las 12:44 partir la fuente porque `datos.json` había llegado a ~60 MB y 83.320 filas (2/3 eran cuevas que no se ven por defecto). GitHub avisa a partir de 50 MB y rechaza los ficheros de más de 100 MB.

## Ficheros

| Fichero | Qué lleva | Quién lo escribe |
|---|---|---|
| `datos.json` | La tabla principal: lo que se ve por defecto (barrancos, ferratas, cuevas con interés, pernocta y refugios) y las filas `oculto`. Mismo JSON de siempre, con **una fila por línea** (2026-12-24): para escribirlo usa `tabla.texto_datos(d)`, nunca `json.dumps`. | Los agentes, a mano o con sus scripts |
| `geo/T.json` | El municipio de cada fila de `datos.json` **por posición**, igual que antes | Los agentes, alargándolo con sus filas nuevas |
| `datos-extra/<PREF>.json` | Las **cuevas ocultas por defecto**: las «sin interés deportivo» (`nd` no vacío) y las «sin información» (`sinInfo` de app.js). Hay un fichero por prefijo de id (`C-GCF`, `C-GC`, `C-BRGM`…), con una fila por línea y la columna `geo` (el lugar por nombre) | `herramientas/recoloca.py`, que lo lanza el workflow |
| `datos-extra/indice.json` | La lista de esos ficheros | `recoloca.py` |
| `trozos/` | Lo que se descarga la web (la base al arrancar y las cuevas ocultas solo cuando se piden) | `herramientas/partir_datos.py`, que lo lanza el workflow |

## Cómo añadir o cambiar filas (agentes)

1. **Añade las filas en `datos.json`, como siempre**: al final, y alarga `geo/T.json` si sabes hacerlo. Es igual para las cuevas pequeñas o sin datos. En cada push, el workflow «Trozos de datos» ejecuta `recoloca.py`, que pasa las ocultas a `datos-extra/` con su municipio y deja `geo/T.json` alineado.
2. **No edites `datos-extra/` a mano.** Para cambiar una cueva que ya está allí (por ejemplo, para añadirle una 2.ª fuente o un tamaño), copia su fila completa con el **mismo id** al final de `datos.json` con los cambios. `recoloca.py` sustituirá con ella la de `datos-extra/`.
3. **Antes de añadir, busca duplicados en TODA la tabla**, no solo en `datos.json`:
   ```python
   import sys; sys.path.insert(0, 'herramientas'); import tabla
   for fuente, cols, fila in tabla.todas():   # datos.json y datos-extra/*.json
       ...
   ```
4. Si una cueva oculta pasa a tener topografía o tamaño, puede quedarse en `datos-extra/`. `partir_datos.py` decide fila a fila qué va a la base, así que la web la enseñará por defecto.
5. Para comprobarlo en local: `python3 herramientas/recoloca.py` y después `python3 herramientas/partir_datos.py`. Con `--comprobar`, ninguno de los dos escribe nada.

## Scripts que ACTUALIZAN filas que ya están (no solo añaden)

Si tu script busca una fila por id para cambiarla, búscala también en `datos-extra/`: `tabla.extra_como_datos(cols)` devuelve esas filas con las columnas de `datos.json` (y el lugar al final). Las que cambies, añádelas **al final de `datos.json` con el mismo id** (sin el último elemento) y su lugar en `geo/T.json` con `tabla.Geo().indice(lugar)`. Ejemplo: `verificador/espeleoindex.py`.

## Tamaños (2026-12-10 13:00)

- `datos.json`: 27.605 filas, 21 MB. `datos-extra/`: 55.715 filas en 33 ficheros, 39 MB; el mayor, `C-GCF.json`, 10,6 MB.
- Si un fichero de `datos-extra/` pasa de ~40 MB, hay que partirlo (por ejemplo, por zona); `datos.json` igual.

## Parkings deducidos («posible parking», desde v3.47)

Si un parking no es un punto que la fuente marque para ESE barranco (por ejemplo, la reseña dice «se aparca en el parking de X» y la posición es el punto «parking» de X), solo entra si Rafael lo aprueba, y entonces `ps_fu` / `pi_fu` empieza por `[deducido]` o `[deducido: texto]` (p. ej. `[deducido: de la reseña de Descente-Canyon] Descente-Canyon (…) · URL`). La web lo pinta en naranja como «Posible parking (deducido …)». `partir_datos.py` pasa la marca a la base de los trozos (`ps_d` / `pi_d`). Lo deducido sin aprobar va a `propuestas/`.

## Notas

- Los trozos llevan el municipio de cada fila (`_g`). La web ya no descarga `geo/T.json` cuando hay trozos.
- La ruta de emergencia `?datos=datos.json` (o cuando no hay `trozos/`) solo lee `datos.json`, sin las cuevas ocultas.
- `verificador/verifica.py`, `verificador/aplica_enlaces.py` y el panel `admin/` también leen `datos-extra/`.

## Avisos de material (desde v3.54, 2026-12-10 23:53, chat CanterMaps avisos de material)

- `avisos-material.json`: avisos de seguridad y retiradas de material deportivo y de montaña (también trabajos en altura). SOLO fuentes oficiales (fabricante, Safety Gate, CPSC, RappelConso, organismos oficiales, UIAA); resumen con palabras propias + enlace; si un dato no está claro en la fuente, se deja vacío. `estado: "cerrado"` solo si la marca lo da por terminado. Lo pinta `avisos-material.js` (sección «⚠️ Avisos de material», `#avisos-material`).
- Campo `refs` (y `tipos2`) de cada aviso de `avisos-material.json`: referencias de fabricante completas y expandidas (p. ej. «C086BA00-01» → C086BA00, C086BA01), las que usa el buscador «Comprueba tu material». Se regeneran con `python herramientas/avisos_refs.py` TRAS CADA CAMBIO de `avisos-material.json` (v4.14).
- `propuestas/avisos-material-nuevos.json`: «pendientes» (indicios sin fuente oficial leída) y «nuevos» (enlaces que encuentra cada lunes `herramientas/avisos_material.py` con el workflow «Avisos de material», que abre un issue si hay nuevos). Nada se publica solo: se lee el comunicado y se pasa a mano a `avisos-material.json` (subiendo la fecha `actualizado`); lo descartado va, con su motivo, a `propuestas/avisos-material-descartados.json` (desde 2026-12-13 12:20, tarea avisos de material: ruido · ya_publicado · sin_fuente_oficial · publicado_ahora), que la herramienta lee para que no vuelva a salir; en «pendientes» solo quedan las dudas para Rafael (objetos con marca, que, url y duda). Alcance (decisiones de Rafael del 2026-12-13): material de montaña, escalada, esquí de montaña, barrancos y ferratas y también el de arboricultura, trabajos verticales, parques de aventura o caza (tipo «trabajo»); SIN fecha mínima: los avisos antiguos también se publican. Solo se deja fuera lo que no tiene fuente oficial (clasificación sin_fuente_oficial).
- Imágenes (desde v3.57, 2026-12-11 01:30, chat CanterMaps fotos avisos): cada aviso muestra `foto` si la tiene (SOLO foto libre del MISMO modelo —Wikimedia Commons u otra con licencia CC/dominio público— o la de Safety Gate si su aviso legal lo permite; con `src`, `credito`, `licencia`, `url_origen`, `exacta: true`, guardada en el repo en WebP de pocos KB). Si no, la genérica del tipo en `imagenes_tipo` (dibujos SVG propios en `img/material/`) con el texto «Imagen orientativa, no es el modelo afectado…». NUNCA fotos de webs de fabricantes ni de tiendas.

## Estado de las fuentes y caudal orientativo de los barrancos (desde v3.56, 2026-12-11 00:40, chat CanterMaps estado barrancos)

- `estado-barrancos.json`: observaciones de caudal de Descente-Canyon con fecha (`b.<id>.o = [fecha, nivel 1-6, 0 si no hizo el descenso]`, las 3 últimas). Solo el dato y el enlace, sin textos. Se sacó de sus páginas `canyon-debit/<n>/observations.html` (su robots.txt lo permite). En la ficha, lo que tiene más de 2 años sale como «antiguo».
- `caudal/indice.json` + `caudal/e-<código>.json`: estación de aforo del MISMO río (≤ 15 km) y su histórico mensual y anual (CEDEX, Anuario de Aforos, ROEA). Solo como referencia: la ficha lo rotula «Caudal orientativo … puede no reflejar el barranco».
- Lo pinta `estado-barrancos.js` (`#estbF`, junto al «Último estado reportado»); se descarga al abrir la ficha de un barranco.

## Duchas probables (desde v3.69, 2026-12-11 15:33, chat duchas ampliadas)

- Encargo de Rafael (2026-12-11 13:20): al filtrar por ducha salen todos los campings y polideportivos como «ducha probable (pagando la entrada o la estancia; confirmar)», en morado (sin constancia).
- España: filas `h` en `capas.json` con `ex` de 17 elementos (`ex[14]` = `P` probable o `S` consta que tiene ducha; `ex[15]` temporada; `ex[16]` fecha; `ex[6]` = c camping · p polideportivo/piscina cubierta · v piscina de verano · s spa/balneario · f gimnasio · g gasolinera/camioneros · o otro). Las genera `herramientas/duchas_probables.py DIR_OSM` (idempotente: quita las P/S y las vuelve a poner, y alarga `geo/X.json`). DIR_OSM = JSON de Overpass por teselas (`b_*.json`); la consulta está en el docstring del script/registro del chat.
- Fuera de España: no hay filas; `app.js` (`duEU`) crea la ducha probable de cada camping de `eu/c/` al cargarlo (y burbujas `hK` en `eu/sub.json`).
- Casilla «Duchas probables» (`#duProb`, marcada de serie) en 🚿 Duchas.

## Esquí alpino (desde v3.70, 2026-12-11 18:50, tarea en la nube esquí alpino)

- Tipo `t = 'u'` en `datos.json`, ids `U-OSM-0001…`. Columnas: `V` = km de pistas de descenso, `A` = cota máxima de las pistas, `C` = pistas por color (verdes/azules/rojas/negras/freeride, con km), remontes y cotas; `url` = elemento de OSM y web de la estación si OSM/OpenSkiMap la da.
- Fuente: `propuestas/esqui-alpino-fuente.json` (OpenSkiMap, datos de OpenStreetMap, ODbL; municipio de Nominatim). Script idempotente: `python3 herramientas/esqui_alpino.py` (quita las `U-OSM-*` y las vuelve a poner con su lugar en `geo/T.json`).
- Criterio: España, Andorra y departamentos del Pirineo francés (64, 65, 31, 09, 11, 66); con pistas `piste:type=downhill`; estado «operating» o sin estado; un punto por estación (San Isidro junta sus 3 sectores; «Canaro» fuera por ser sector de GrandValira). Las cotas las calcula OpenSkiMap con un modelo de elevación. Webs quitadas por no ser de la estación: La Molina (enlazaba a Masella) y El Morredero (Nevasport).
- No duplica el esquí nórdico: las estaciones solo de fondo no entran (sin pistas de descenso); si hay una de nórdico a ≤ 3 km, la ficha la cita.

## Icono del barranco en el INICIO de la fuente y UBICACIÓN APROXIMADA en amarillo (desde v3.95, 2026-12-13 02:20, tarea icono barrancos al inicio)

Órdenes de Rafael por voz: 01:59 «Sí» a mover el icono de los barrancos al inicio que da la fuente; 02:00 «cada vez que sea UBICACIÓN APROXIMADA del barranco, ponlo en AMARILLO» y «en cuanto se tenga PARKING, eso se quite… se quite el amarillo y se quite todo» (regla automática y permanente).

- Lo hace `herramientas/inicio_barrancos.py` (idempotente), que el workflow «Trozos de datos» ejecuta en cada pasada ANTES de `partir_datos.py`. A mano: `python3 herramientas/inicio_barrancos.py` (con `--comprobar` no escribe).
- **Inicio**: si la columna `acceso` de un barranco (`t='b'`) trae «<fuente>|Inicio del barranco (lat, lon)|…» (el PRIMERO, el mismo del botón «GPS al inicio del barranco»), `lat`/`lon` = ese inicio y el punto anterior queda en `lat0`/`lon0`. Si la fuente cambia el inicio, el icono le sigue; si desaparece, vuelve a `lat0`/`lon0`.
- **No se mueve** (y va a `propuestas/inicio-barrancos-dudosos.json`) si el inicio está a más de 5 km del punto original o parece de otra provincia (ESTIMACIÓN con las 7 filas más cercanas de `datos.json`: no hay polígonos de provincias). Solo «Fin del barranco» → no se mueve. Con algo en la columna `fija` → no se toca nunca.
- **Aproximado** (`apx = 1`): el icono NO está en un inicio de una fuente Y el barranco NO tiene parking (`ps_lat` ni `pi_lat`: de la fuente, verificado o propuesta aprobada, incluidos los «posible parking» `[deducido]` aprobados). La web lo pinta en AMARILLO con halo oscuro y en la ficha sale «📍 Ubicación aproximada del barranco: compruébala en la reseña» con «GPS a la ubicación aproximada del barranco».
- **Regla automática**: en cuanto el barranco tenga parking (o inicio de la fuente), la siguiente pasada vacía `apx` → sin amarillo, sin la línea ni el botón, y la ficha enseña el parking. En el navegador, si el usuario marca un parking, `app.js` (`apxDe`, `rehaz`) quita el amarillo al momento. El icono NO se mueve al parking (se quedaría encima del icono P).
- `partir_datos.py` pasa `apx` a la base de los trozos; `lat0`/`lon0` no se publican (NO_WEB).
- **Volver atrás**: en cada fila con `lat0`, poner `lat`/`lon` = `lat0`/`lon0`, vaciar `lat0`/`lon0`, quitar el paso del workflow y regenerar; o revertir el commit de v3.95.

## Puntos OFICIALES de OpenCanyon y parkings por altitud (desde v4.02, 2026-12-13 11:05, tarea puntos oficiales barrancos)

Orden de Rafael por voz (10:09–10:12): «siempre que venga en la ficha, SOLO los que vengan en la ficha y tengamos la FUENTE OFICIAL, que ponga INICIO DEL BARRANCO, FINAL DEL BARRANCO, PARKING ARRIBA, PARKING ABAJO»; «si te pone dos y no dice superior/inferior, míralo por la ALTURA del parking»; umbral «pon 100 metros».

- `herramientas/opencanyon_puntos.py --descargar`: lee la tabla «Coordenadas» de la ficha HTML de OpenCanyon (`/es/canyon/<uuid>`; no hay API ni exportación; robots.txt solo prohíbe /admin/*; 3 a la vez con pausa) y la guarda en `propuestas/opencanyon-puntos.json` (caché con la etiqueta de cada punto); también la altitud de los parkings en `propuestas/altitudes-parkings.json` (Copernicus DEM GLO-90 vía la API de elevación de Open-Meteo). Solo vuelve a pedir lo que no está en caché (`--todo` = todo).
- `python3 herramientas/opencanyon_puntos.py` (sin red, idempotente; el workflow «Trozos de datos» lo ejecuta ANTES de `inicio_barrancos.py`): columna `ofc` = `i=lat,lon;f=…;pa=…;pb=…;pu=…;p=…;o1=…;o2=…;alt=1;u=<uuid>` (i Inicio del Cañón, f Final del Cañón, pa Aparcamiento a la entrada, pb Aparcamiento a la salida, pu Aparcamiento Entrada y Salida, p un único «Aparcamiento desconocido»; dos «desconocidos» → por altitud: > 100 m `pa`/`pb` con `alt=1`, si no `o1`/`o2`). Se ignoran «Salida/Final alternativo», «Salida intermedia», «Aparcamiento Acceso alternativo», «Waypoint» y «Desconocido».
- Parkings de la tabla (`ps_*` arriba, `pi_*` abajo): el oficial solo rellena un hueco; nunca se borra lo que había. Si los dos parkings de la tabla no dicen cuál es cuál (de cualquier fuente; «asignado por cercanía» no cuenta como etiqueta): si uno coincide (< 150 m) con un oficial con etiqueta → se orientan con él; si no, por altitud: > 100 m → el más alto arriba (`[por altitud: …]` en `ps_fu`/`pi_fu`), ≤ 100 m → `[sin asignar]` (Parking opción 1/2). `ps_z`/`pi_z` = altitud (m).
- La ficha (`app.js`, `fichaOfc`) pinta «📍 Puntos de la fuente (OpenCanyon)» con Inicio del barranco, Final del barranco, Parking arriba, Parking abajo o «Parking (arriba y abajo)», cada uno con «GPS …» y «🗺 Mapa». El parking de la tabla a < 150 m de uno oficial no se repite (queda una línea con «Corregir»).
- Volver atrás: quitar el paso del workflow, vaciar `ofc`/`ps_z`/`pi_z` y restaurar `ps_fu`/`pi_fu` (y el intercambio) desde el commit anterior; o revertir el commit de v4.02.

## Índice de lugar de otras fuentes de escalada (`geo/g.json`)

Va por número de fila de `otras-fuentes-escalada.json`. Si se añaden, quitan o reordenan filas, hay que rehacerlo con `herramientas/indice_g.py`; si no, el filtro por país y provincia asigna lugares equivocados.
