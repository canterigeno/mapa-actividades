# Filtros de nieve — propuesta y lo aplicado (2026-12-11 02:30, chat CanterMaps nieve filtros)

Método: ponerse en el perfil de quien practica cada deporte, pensar qué busca y cómo lo busca, y definir el filtro aunque hoy falte el dato. **Las fichas sin el dato no desaparecen**: cada actividad tiene «Incluir las que no tienen el dato» (marcada de serie). Los filtros van dentro de «Filtros ▾» de cada actividad (Tipo de actividad), con el estilo de los de escalada. Valen para Camptocamp (España y Europa), OpenStreetMap, Data ES y fuentes locales (invierno.json).

Leyenda: ✅ aplicado en v3.60 · ⏳ propuesto, falta el dato en las fuentes (se busca en las siguientes pasadas).

## 🥾 Raquetas — «¿Algo fácil para ir con los críos o una cima seria? ¿Cuánto subo y cuánto ando?»
- ✅ Nivel: fácil (R1–R2, fácil, principiante, «iniciación») · media (R3, intermedia, media) · difícil (R4–R5, difícil, muy difícil, extrema). Fuentes: escala R de Camptocamp, piste:difficulty de OSM, texto de la fuente local.
- ✅ Iniciación / familias: nivel fácil y ≤ 400 m de desnivel (si no hay desnivel, cuenta como «sin dato»).
- ✅ Desnivel (m) desde / hasta. ✅ Distancia máx. (km). ✅ Duración máx. (h; «hasta 3 h» cuenta como 3).
- ✅ Solo circulares (cuando la fuente o el nombre lo dicen: circular, boucle, circuit, bucle, vuelta, anillo).
- ✅ Altitud máx. de la ruta (mín., m) — Camptocamp.
- ✅ Exposición máx. (E1–E4, Camptocamp).
- ✅ Orientación (N…NO).
- ✅ Regulación (ocultar / solo con regulación).
- ⏳ ATES (Avalanche Terrain Exposure Scale): ninguna fuente de España/Andorra/Francia la publica por itinerario; se deja propuesto. Mientras, el botón ❄️ y la sección «Aludes y meteo» dan el peligro del día.
- ⏳ Con refugio (guardado/libre) en el itinerario: falta el dato; no se deduce por cercanía (sería una suposición).
- ⏳ Época buena (meses): casi ninguna fuente la da por meses; en la ficha sale el texto de la fuente.

## ⛷ Esquí de travesía / de montaña — «¿Qué Toponeige, cuánto desnivel, qué orientación hoy, a qué cota empiezo?»
- ✅ Nivel: fácil (Toponeige 1.x–2.1, Labande F, OSM fácil) · medio (2.2–3.2, PD–AD, intermedia) · difícil (3.3–4.3, D, difícil) · muy difícil (4.x+ / TD o más, muy difícil, extrema, freeride).
- ✅ Toponeige / Blachère (escala de esquí 1.1–5.6) desde / hasta.
- ✅ Desnivel desde / hasta. ✅ Altitud de cumbre mín. ✅ Orientación. ✅ Exposición máx. (E1–E4). ✅ Solo de un día. ✅ Regulación.
- ⏳ Pendiente máx. (°), altitud de inicio, crampones / portear esquís, época buena: los da la reseña pero no las capas abiertas actuales; las fuentes locales nuevas los traen cuando los hay (campos pend, alt_ini, crampones).
- ⏳ ATES: igual que raquetas.

## 🎿 Esquí nórdico — «¿Cuántos km, puedo alquilar, hay skating, es gratis, puedo ir con raquetas?»
- ✅ Km de pistas (mín.). ✅ Altitud (mín.).
- ✅ Casillas: alquiler · itinerarios de raquetas · escuela / clases · skating · iluminado · gratis (sin forfait). Se leen del texto de servicios de la estación (C), que dice «sí», «no» o «sin dato».
- ✅ Precio del forfait de día en la ficha (texto de servicios, con temporada y fuente).
- ⏳ Clásico/skating e iluminado: casi ninguna web lo dice; se completan cuando aparezcan.

## 🧊 Hielo y mixto — «¿Qué WI/M, cuánto mide, a qué orientación y cota, se ha formado ya?»
- ✅ Grado de hielo WI desde / hasta (1–7). ✅ Mixto máx. (M). ✅ Grado global (F–ED) desde / hasta.
- ✅ Altitud (mín.). ✅ Orientación. ✅ Compromiso máx. (I–VI). ✅ Desnivel / longitud (m, hasta).
- ✅ Tipo: cascada o goulotte/corredor (según el tipo o el nombre: «goulotte», «corredor», «canal», «couloir»).
- ⏳ Aproximación (h) y época de formación: en las fuentes locales nuevas cuando lo dicen; en Camptocamp abierto no viene.

## 🏔 Alpinismo y ⛰ Crestas — «¿Qué graduación, cuántas horas, hay glaciar, desde qué refugio?»
- ✅ Grado global F–ED desde / hasta. ✅ Desnivel desde / hasta. ✅ Altitud de cumbre (mín.). ✅ Orientación. ✅ Compromiso máx. ✅ Exposición máx. ✅ Solo de un día. ✅ Regulación.
- ⏳ Glaciar sí/no, horario (h) y refugio de partida: no vienen en las capas abiertas; las fuentes locales nuevas los traen cuando los hay.

## Cómo se interpreta cada dato (para los agentes)
- Camptocamp (`gr`): «esquí 4.1» = Toponeige; «Labande PD» = Blachère/Labande; «raquetas R2»; «global AD»; «hielo 4» = WI; «mixto M5»; «compromiso III»; «exposición E2». `dn` desnivel, `am` altitud máx., `or` orientaciones, `du` días.
- invierno.json: `dificultad` (OSM piste:difficulty o texto de la fuente), `extra.dn`, `extra.km`, `extra.du`, `extra.or`, `extra.gr`, `extra.ep`; nuevos campos opcionales de fuentes locales: `r`, `topo`, `global`, `wi`, `m`, `am` (altitud máx.), `pend`, `alt_ini`, `long`, `aprox`, `glaciar`, `crampones`, `refugio`, `ref_url`, `circ`, `track`.
- Esquí nórdico (datos.json, tipo n): `V` km, `A` altitud, `C` servicios con «alquiler: sí/no/sin dato», «raquetas: sí…», «escuela: sí», «skating: sí», «iluminado: sí», «forfait: … € (temporada)» o «gratis».
