# Crags de climbing-history.org — preparado, SIN integrar (rama climbing-history-wip, 2026-12-14)

Trabajo de un agente en frío, SOLO en PRUEBAS y en rama aparte (`climbing-history-wip`).
NO se ha tocado `main` ni la versión estable. NO se ha cableado `app.js`. Queda preparado
en `propuestas/` a la espera de dos decisiones de Rafael (ver «Decisiones pendientes»).

## 1. Descarga

- Fuente: `https://climbing-history.org/api/v1/crags/geoJSON`
- Uso autorizado por el responsable del sitio (Remus) con el crédito EXACTO
  **`climbing-history.org contributors`**.
- El sitio bloquea clientes sin navegador (curl/WebFetch no valen). Se bajó con el
  navegador integrado ejecutando `fetch(location.href)` en JavaScript (una sola descarga,
  sin peticiones agresivas).
- Recibido: **2319 features** (array GeoJSON de Features), todas con `properties.name` y
  `geometry.coordinates=[lon,lat]`. Coincide con el ~2.315 esperado.
- Fichero completo: `propuestas/climbing-history-crags.geojson` (488.635 bytes).
- SHA-256 del geojson crudo: `ab349ebab522752192ccafb304cad698c7282337b775b3a61a32a6975ff92aac`
- Cada feature trae `popupContent` con un enlace `/crag/<id>/<slug>`; de ahí salen el id
  (`ch<id>`) y el enlace a la ficha.

La fuente SOLO da nombre, posición y enlace. NO trae número de vías, grados, roca ni
descripción (al contrario que Camptocamp u OpenStreetMap).

## 2. Cómo representa el mapa la ESCALADA hoy

La escalada YA es un tipo con su sitio: la capa **🧗 Escalada**. No está en `datos.json`;
son archivos de fuente aparte que se bajan al encender la capa (`YURL` en `app.js`):

| Fuente | Fichero | Qué es | Nº |
|---|---|---|---|
| OSM España/Andorra | `escalada.json` (`z`) | zonas de escalada de OpenStreetMap (ODbL) | 1071 |
| OSM Europa | `escalada-eu/<lat>_<lon>.json` (celdas de 2°) | zonas OSM de 47 países, se bajan al acercar | 26.346 |
| Otras fuentes ES | `otras-fuentes-escalada.json` (`g`) | My Maps, IDE autonómicas, federaciones… | 2685 |
| Camptocamp mundo | `cc-by-sa/escuelas-camptocamp.json` (`k`, CC BY-SA) | escuelas de Camptocamp del mundo | 2878 |

Formato común: columnar `{cols:[...], rows:[[...]]}` con `lat`=0, `lon`=1, `nombre`=3.
La web ya deduplica entre fuentes (las que son la misma zona que una de OSM no se repiten;
salen como «segunda fuente» en la ficha). `pkCapa` en `app.js` etiqueta cada punto como
`escalada-osm` / `escalada-otras-fuentes` / `escalada-camptocamp` según `p.y.c2c`/`p.y.mmg`.
Total de puntos de escalada ya indexados para el cruce: **32.980**.

## 3. Dedupe (cruce contra los 32.980 puntos de escalada ya publicados)

Criterio: nombre normalizado (minúsculas, sin acentos ni signos) + distancia (Haversine).

| Clase | Criterio | Nº |
|---|---|---|
| Duplicado con confianza | mismo nombre + ≤ 1 km | **403** |
| Mismo punto (nombre distinto) | ≤ 150 m | **204** |
| Dudoso | coincide nombre a 1-2 km, o cualquiera a 150 m-2 km | **458** |
| NUEVO (sin equivalente < 2 km) | — | **1254** |
| **Total** | | **2319** |

- Las 403 duplicadas NO se integran → `climbing-history-duplicados.json` (solo trazabilidad).
- Las 204+458 dudosas NO se fusionan a ciegas → `climbing-history-dudosos.json`
  (cada una con su distancia y el punto más cercano ya publicado, para revisar a mano).
- Las 1254 nuevas → `climbing-history-nuevas.json`, ya en formato de fuente del proyecto
  (`cols:["lat","lon","id","nombre","enlace"]`) con `atribucion:"climbing-history.org contributors"`.

Reparto geográfico de las 1254 nuevas: Europa 772, Norteamérica 283, Asia 95,
África austral 45, Centro/Sudamérica 35, Oceanía 16, resto ~8.
(En España/Andorra el mapa ya está muy cubierto: solo ~16 nuevas.)

## 4. Decisiones pendientes de Rafael (por eso NO se ha integrado)

La escalada es un tipo existente, así que el camino es «método de fuentes»: añadir
climbing-history como una fuente más dentro de 🧗 Escalada, con su crédito. Pero eso exige
elegir cosas que NO decido yo:

1. **Alcance: ¿todo el mundo o solo las regiones del mapa?** La fuente es mundial; 487 de
   las 1254 nuevas caen fuera de Europa. ¿Se quieren todas o solo Europa / zonas ya cubiertas?
2. **Canal de fuente e icono.** Añadir una fuente nueva es tocar `app.js`:
   - una entrada nueva en `YURL` (p. ej. una letra para `climbing-history-nuevas.json`),
   - el mapeo en `pkCapa` (nueva etiqueta de fuente),
   - la línea de crédito `climbing-history.org contributors` en los créditos del mapa (`licY`),
   - cómo se pinta la ficha de un punto que SOLO tiene nombre + enlace (sin vías ni grados):
     mostrar «Ver en climbing-history.org» y el crédito. ¿Mismo icono 🧗 o distinguirla?
   - decidir si se funde con `otras-fuentes-escalada.json` o va en archivo propio (recomendado:
     archivo propio, por licencia/crédito distinto).
3. Revisar a mano las 204 «mismo punto» y 458 «dudosas» antes de darlas por nuevas.

El cableado en `app.js` NO se ha hecho en esta rama porque (a) implica el icono/canal nuevo
que la regla del proyecto reserva a Rafael, y (b) ahora mismo hay otros agentes tocando
`app.js` en `main` (arreglo de `?id=`/fichas y traducción) y cablear aquí complicaría el merge.

## 5. Ficheros de esta rama

- `propuestas/climbing-history-crags.geojson` — descarga cruda completa (2319, provenance).
- `propuestas/climbing-history-nuevas.json` — 1254 nuevas en formato de fuente, listas.
- `propuestas/climbing-history-dudosos.json` — 204 mismo punto + 458 dudosas, con match.
- `propuestas/climbing-history-duplicados.json` — 403 duplicadas claras (trazabilidad).
- `propuestas/climbing-history-LEEME.md` — este documento.

## 6. Qué falta para pasar a main/estable

1. Rafael decide alcance (mundo vs regiones) e icono/canal.
2. Revisar dudosos/mismo-punto.
3. Cablear la fuente en `app.js` (YURL, pkCapa, crédito, ficha) — coordinándolo con los
   agentes que tocan `app.js` para no pisar el arreglo de `?id=` ni la traducción.
4. Probar a fondo antes de estable (es cambio visible en producción).
5. Actualizar en Drive el doc «00 — Estado actual y continuidad» de CanterMaps y el índice
   maestro (no lo hace este agente: trabajo solo en rama de pruebas).
