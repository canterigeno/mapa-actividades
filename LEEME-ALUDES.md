# Aludes en CanterMaps — cómo se actualiza (v3.68, 2026-12-11)

Decisión de Rafael (2026-12-11 14:43–14:47): todo **sin IA** y en **un paquete** desde GitHub, «todo o nada». Los móviles **no** descargan los boletines de cada servicio: leen un único `aludes-hoy.json` que el service worker guarda (sin conexión se ve el último, con su fecha).

## Piezas

| Archivo | Qué es |
|---|---|
| `.github/workflows/aludes.yml` | Workflow «Aludes — paquete del día». Cada hora de diciembre a mayo (min. 17) y cada 6 h de junio a noviembre. También a mano (*Run workflow*). |
| `herramientas/aludes_paquete.py` | Descarga y convierte todas las fuentes → `aludes-hoy.json`. Sin IA. |
| `aludes-fuentes.json` | **Tabla editable**: fuentes, cómo se obtienen y **fuente recomendada por zona** (la primera de `fuentes` en cada regla de `zonas`). |
| `aludes-hoy.json` | El paquete: `generado`, `temporada`, `activos`, `errores`, `f` (estado de cada fuente: `ok`, `comprobado`, `ultimo_ok`, `pub`, `hoy`) y `b` (por fuente y microrregión EAWS, entradas por día con nivel, cota, mañana/tarde, problemas, orientaciones, publicación, validez y enlace). |
| `herramientas/estado_latido.py` → `estado.json` | Latido para Home Assistant (ver abajo). |
| `.github/workflows/mantener-vivo.yml` | «Mantener vivo» (ver abajo). |
| `aludes-meteo.js` | La web: capa, selector, ficha con fuentes y recomendada; `cmAludes.peligro()` para el filtro de orientaciones. |

## Fuentes (comprobado el 2026-12-11)

| Fuente | Zona | Cómo | Estado 11/12 |
|---|---|---|---|
| Centre de Lauegi d'Aran (Conselh Generau d'Aran) | Val d'Aran (ES-CT-L-01…03) | CAAML v6 JSON que el servicio entrega a EAWS (`static.avalanche.report/eaws_bulletins/<día>/<día>-ES-CT-L.json`) | con boletín (sin nieve) |
| ICGC (Generalitat) | Pirineo catalán (ES-CT-*, también ES-CT-L-04) | CAAML vía EAWS (`-ES-CT.json`); boletines de varios días | con boletín (sin nieve) |
| Centro de Aludes de Aragón | Pirineo aragonés, 20 microzonas (ES-AR-01…20) | CAAML vía EAWS (`-ES-AR.json`) | nivel 1–2 |
| AEMET | Navarra (ES-NA) y Aragón por valles (ES-JA, ES-GA, ES-SO, ES-RI → se pasan a las microzonas ES-AR que cubren, tabla `hereda`) | CAAML vía EAWS (`-ES.json`) + PDF `BPA_Pirineo_Nav.pdf` de reserva | fuera de campaña (PDF 04/05/2026) |
| AEMET | Pirineo catalán con Arán | solo PDF `BPA_Pirineo_Cat.pdf` | fuera de campaña |
| AEMET | Picos (ES-PE), Cordel y Peña Labra (ES-CL), Guadarrama (ES-GU) | solo PDF semanal | fuera de campaña |
| Servei Meteorològic Nacional d'Andorra | AD-01…03 | CAAML vía EAWS (`-AD.json`) | con boletín (sin nieve) |
| Météo-France (BERA) | Pirineo y Alpes franceses (FR-*) | CAAML vía EAWS (`-FR.json`). La API propia pide clave: no se usa | nivel 1–3 |
| EAWS (agregado) | toda Europa con contorno en `aludes-zonas.json` | `<día>.ratings.json` (máximo por microrregión) | 515 microzonas |

PDF de AEMET: se lee la fecha («Elaborado el día…»), si la campaña está cerrada («finalizada la campaña») y el nivel **solo** si el texto lo dice con palabra y número coherentes («NOTABLE (3)»); si no, fecha + enlace. El formato en campaña **no se ha podido ver aún** (todos los PDF estaban en fin de campaña el 11/12): revisar el primer PDF de la campaña 2026-27. Robots de AEMET: se espera 6 s entre PDF. Uso de AEMET: «Se autoriza la reproducción de su contenido citando la fuente». Solo se guardan datos (nivel, cotas, orientaciones, fechas) y enlaces; **no** se copian textos de los boletines.

**Sin dato legible → solo enlace**: Gredos, Sierra Nevada, Sistema Ibérico (no hay boletín oficial) y las fuentes de la tabla de enlaces de `aludes-meteo.js`.

## Fallos y temporada

- Un **404** es «hoy no hay boletín» (fuera de temporada, o boletín de varios días): no es error. Si hoy no hay boletín, se mira 1 y 2 días atrás y vale si su validez cubre hoy.
- Si una fuente **falla** (red, 5xx, JSON roto), el paquete conserva su **último dato con su fecha** y la marca en `errores`; el resto sigue. El workflow no falla por eso.
- `temporada` = algún servicio (no el agregado) tiene boletín hoy. Si no: la web dice «Fuera de temporada» y el filtro «Evitar orientaciones peligrosas» se desactiva y lo explica.
- La web enseña siempre la fecha del boletín y avisa «Dato de hace más de 24 h: puede estar desfasado» (boletín publicado hace > 24 h y fuera de su validez, o paquete de > 24 h).
- Subidas: solo si cambió algún boletín, o como latido si el último paquete subido tiene más de 6 h (temporada) / 24 h (fuera).

## estado.json — para Home Assistant

URL (pruebas): **https://canterigeno.github.io/mapa-actividades/estado.json** (en estable, la misma ruta del dominio estable cuando se publique).

Campos clave: `aludes.generado`, `aludes.vigilar` (true en temporada o de diciembre a mayo), `aludes.errores`, `datos_mapa.fecha` (última pasada correcta del workflow «Trozos de datos», que corre cada 6 h), `datos_mapa.ultimo_cambio` (informativo).

Reglas (también en el propio archivo, campo `reglas`): avisar en tres casos: `aludes.interrumpidas` no está vacía (una fuente que daba boletín lleva más de **48 h** sin ninguno en vigor; AEMET no cuenta, su PDF es irregular); `aludes.generado` con más de **24 h** cuando `aludes.vigilar` es true; `datos_mapa.fecha` con más de **3 días**. Si otro servicio publica temporalmente un boletín (aludes-fuentes.json → `zonas[].aviso` con `sin` y `por`; desde el 27-12, Val d'Aran por el ICGC), sale en `aludes.relevos` con su enlace y la fuente relevada no avisa mientras quien releva publique; `con_nivel_en_el_mapa` dice si sus datos abiertos traen esas microzonas (si no, no se muestra nivel). `aludes.caducado` es informativo: el hueco normal entre boletines no avisa. Al acabar la campaña de primavera puede salir un aviso si una fuente calla antes de mayo. Ejemplo de plantilla de HA:
```
{{ (now() - as_datetime(state_attr('sensor.cantermaps_estado','aludes').generado)).total_seconds() > 86400 and state_attr('sensor.cantermaps_estado','aludes').vigilar
   or (state_attr('sensor.cantermaps_estado','aludes').interrumpidas | default([], true)) | count > 0 }}
```

## Mantener vivo

GitHub **desactiva los workflows programados** de un repositorio tras **60 días sin actividad**. «Mantener vivo» corre el día 3 de cada mes (y a mano): 1) lista los workflows y reactiva por API (`PUT /actions/workflows/{id}/enable`, con el `GITHUB_TOKEN` y permiso `actions: write`) los que no estén activos; 2) escribe la fecha en `latido.txt` y hace commit, lo que cuenta como actividad y reinicia los 60 días. Si aun así se desactivara él mismo, se reactiva a mano en *Actions → Mantener vivo → Enable workflow*. Además el workflow de aludes ya sube un latido al menos cada 24 h.

## Cambiar la recomendada de una zona

Edita `aludes-fuentes.json` → `zonas`: se usa la primera regla cuya `re` encaja con el id de la microrregión; el primer elemento de `fuentes` es la ⭐ recomendada (si hoy no tiene nivel, se usa el siguiente; el agregado EAWS va siempre al final). `motivo` sale en la ficha.

## v3.71 (2026-12-11, tarea en la nube ALUDES CADUCADOS) — VIGENCIA
- Cada entrada del paquete lleva `hasta` (fin de validez, `validTime.endTime` del CAAML) y, si se conoce, `desde` (`validTime.startTime`).
  El agregado EAWS (`eaws`) toma la vigencia de los CAAML de cada proveedor del mismo día (`{día}-{P}.raw.json` o `{día}-{P}.json`);
  sin ella (p. ej. IT-MeteoMont, formato distinto) queda SIN `hasta`. Los PDF de AEMET solo llevan `hasta` si el texto dice «válido para el día …».
- La web (aludes-meteo.js) solo da por actual lo VIGENTE ahora (`desde` ≤ hora < `hasta`), con la hora de cada consulta, también sin red.
  Sin `hasta` = vigencia no acreditada = no vale como actual ni de respaldo. Lo caducado sale como «Sin boletín vigente — último: …, caducado»
  (gris discontinuo en la capa, «❄–» y etiqueta en el botón ❄️) y, si se quiere, como HISTÓRICO marcado.
- Las cachés se invalidan en cada `desde`/`hasta` y a medianoche (época en `cmAludes.gen()`); lo abierto se repinta solo.
- Prueba con reloj simulado: `node herramientas/prueba_aludes_vigencia.js [--paquete ruta] [--caso viejo|nuevo]` (móvil y escritorio, sin red).
