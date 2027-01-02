// CanterMaps v4.29 (2026-12-20, J5d, Rafael 11:38): casilla «Mostrar otros países» (apagada por defecto; fuera de España, Francia y Portugal sigue oculto, pero se puede ver todo). VERSION v4.28 → v4.29.
// CanterMaps v4.28 (2026-12-19, PRUEBAS rama ocultar-paises-v1, J5c): VALIDACIÓN COMPLETA de paises.js antes de clasificar: filas = ny, cada fila texto entero de tramos que suma exactamente nx, total ny*nx, polígonos y listas de frontera bien formados; si algo no cuadra, mismo cierre que J5b (0 puntos + aviso con «Reintentar» + error en consola).
// CanterMaps v4.27 (2026-12-19, PRUEBAS rama ocultar-paises-v1, J5b): el filtro de países FALLA EN CERRADO: si paises.js no carga o llega roto no se pinta ningún punto, aviso visible con «Reintentar» (borra la copia de paises.js y recarga) y mensaje en la consola; los sitios nuevos aprobados (edicion.js) también pasan por paisVisible.
// CanterMaps v4.26 (2026-12-19, PRUEBAS rama ocultar-paises-v1, J5): SOLO ESPAÑA, PORTUGAL Y FRANCIA (decisión de Rafael 12:12): paisVisible() con paises.js filtra P, X, Y, EU, búsqueda de lugares y nombres; no se borra ninguna fila.
// CanterMaps v4.25 (2026-12-19, PRUEBAS rama junta-final-v4, J4-4 a): RESPALDO COMPLETO — sin trozos, el respaldo lee además respaldo-extra.json (70 filas visibles de datos-extra, regla oculta_web del generador). Antes v4.24 (2026-12-16, PRUEBAS rama dedup-barrancos-pirineo-v2 — corrige la auditoría de Dot de las 18:12): ALIAS anterior→canónico para fichas ocultadas por duplicadas (?id=, volver del GPS, Mis sitios), con trozos (indice.json «alias») y con datos.json entero; San Julián separado en datos (Gorgas ≠ lateral).
// CanterMaps v4.22 (2026-12-14, tarea Dot «Muestreo de fuentes» — QA): «🥾 Ruta en Wikiloc» agrupa por el ID de la ruta (fichaWikiloc, wlId) y conserva todas las atribuciones, para no repetir botones del mismo track con slugs o fuentes distintos (p. ej. Cautiecho: 5 botones → 3). Solo PRUEBAS.
// CanterMaps v4.02 (2026-12-13, tarea puntos oficiales barrancos — Rafael por voz 10:09–10:12): bloque «📍 Puntos de la fuente (OpenCanyon)» (fichaOfc, ofcDe; verPk con «o:<papel>»); el parking de la tabla a < 150 m de uno oficial no se repite. Solo PRUEBAS.
// CanterMaps v3.95 (2026-12-13 02:20, tarea icono barrancos al inicio — Rafael por voz 01:59 «Sí» a mover el icono al inicio que da la fuente; 02:00 «ubicación aproximada en AMARILLO; en cuanto tenga parking se quita todo»): icono del barranco en el inicio de la fuente (datos, herramientas/inicio_barrancos.py); barrancos apx en amarillo (icoTipo/apxDe), línea «📍 Ubicación aproximada…» con botón GPS en la ficha; al marcar parking en el navegador, rehaz() quita el amarillo.
// CanterMaps v3.79: ampliación parcial de Wikiloc desde Infobarrancos; tabla v172. Solo PRUEBAS.
// CanterMaps v3.78 (2026-12-12 14:01, tarea en la nube Wikiloc — petición de Rafael 10:46–10:55): apartado «🥾 Ruta en Wikiloc» en la ficha de barranco con el enlace OFICIAL (el que pone la ficha del barranco en su fuente: OpenCanyon, Descente-Canyon, mapa de Infobarrancos; columna wl, origen en propuestas/wikiloc-enlaces.json); si no hay, «➕ Añadir enlace a la ruta de Wikiloc» → propuesta tipo 'wikiloc' (solo https://*.wikiloc.com, nunca la descarga). Datos tabla v171. Solo PRUEBAS.
// CanterMaps v3.77 (2026-12-12 13:30, tarea en la nube «parking en todas las actividades» — Rafael 12:40–12:42): PARKING en TODAS las actividades: además de barrancos, ferratas, cuevas y refugios, también esquí nórdico y alpino y las capas aparte (escalada de todas las fuentes, Camptocamp —travesía, raquetas, alpinismo, escalada—, invierno OSM / Data ES, barrancos de OpenCanyon y refugios de Refuges.info) con «📍 Marcar parking» y propuesta (pseudo-puntos YP; límites: escalada 3 km, nórdico y alpino 10 km, travesía, raquetas y alpinismo 15 km). En el «¿Fuiste?», pregunta del parking: con parking «¿Está bien el parking?» Sí / No, está mal / Hay otro; sin parking «¿Dónde aparcaste?» con «📍 Marcarlo en el mapa» (lo marcado va como propuesta; la respuesta va en el item como pkq). El «¿Fuiste?» se arma también en refugios, nórdico, alpino y montaña/invierno/refugios de las capas aparte. Ningún parking deducido ni dato nuevo.
// CanterMaps v3.76b (2026-12-12 12:40, chat principal — Rafael 12:35): al duplicar parking se PREGUNTA qué es el que había: «Sí, es el contrario» / «No, está mal» (se propone quitarlo) / «No lo sé» (los dos sin asignar), en vez de darlo por hecho. Solo PRUEBAS.
// CanterMaps v3.76 (2026-12-12 10:35, chat principal — Rafael 10:29): parkings SIN ASIGNAR — dos parkings de un barranco sin saber cuál es el de arriba y cuál el de abajo («[sin asignar]» en ps_fu/pi_fu; bit 2 de ps_d/pi_d en los trozos): «Parking (opción 1/2)», iconos P1/P2, botones «El de arriba / El de abajo» → propuesta. Datos: 6 barrancos (tabla v170). Solo PRUEBAS.
// CanterMaps v3.75 (2026-12-12 10:30, chat principal — petición de Rafael 10:22 y 10:24): barranco con UN solo parking → casilla «Duplicar parking (superior / inferior)», desmarcada al principio; al marcarla se elige si el nuevo es el de arriba o el de abajo y el que había pasa a la otra posición (mismo sitio); una sola propuesta (campo «tambien»); «Deshacer» deshace los dos; el parking único se corrige como «P» sin flecha. Solo PRUEBAS.
// CanterMaps v3.74 (2026-12-12 09:35, agente Fable — revisión de propuestas, corrección de Rafael 09:32): solo datos — 20 posibles parkings (marcados [deducido], naranja) donde se deja el coche en el carril o al inicio de la senda, en 20 barrancos (tabla v169; propuestas/revision-2026-12-12.json). Sin cambios de código.
// CanterMaps v3.73 (2026-12-12 03:00, tarea en la nube FUSIÓN FICHAS DE FERRATAS; encargo de Rafael 2026-12-11 22:07): datos de las 6 zonas (propuestas/ferratas-fichas/) fusionados en datos.json (tabla v168; solo campos con fuente; choques en propuestas/ferratas-fichas/fusion-2026-12-12.json) y la ficha de ferrata enseña además desnivel, longitud equipada, altitud del inicio, orientación, precio, web oficial y el grado tal como lo da la fuente.
// CanterMaps v3.72 (2026-12-12 00:16, agente Fable — revisión de propuestas; encargo de Rafael 2026-12-11 23:51): solo datos — parkings confirmados por la fuente en 28 barrancos (tabla v167; lista y pruebas en propuestas/revision-2026-12-12.json). Sin cambios de código.
// CanterMaps v3.70 (2026-12-11 18:50, tarea en la nube esquí alpino; encargo de Rafael 2026-12-11 18:04): tipo nuevo ESQUÍ ALPINO (t = u): casilla «⛷️ Esquí alpino» en Actividades con «Filtros ▾» (km de pistas, cota máxima, con pistas negras), icono propio (esquiador bajando, añil), leyenda, contador de la cabecera, buscador (alpino/pistas) y ficha con pistas por color, remontes y cotas; 63 estaciones de España, Andorra y el Pirineo francés de OpenStreetMap vía OpenSkiMap (ODbL) — herramientas/esqui_alpino.py; el botón ❄️ y «Aludes y meteo en esta zona» también con esquí alpino.
// CanterMaps v3.69 (2026-12-11 15:33, chat duchas ampliadas; encargo de Rafael 2026-12-11 13:20–13:23): DUCHAS PROBABLES — al filtrar por ducha salen TODOS los campings (España: 1.567 de la tabla en capas.json, con Camping Canfranc; fuera de España: los ~107.000 campings de eu/c/ como ducha probable generada en el navegador, salvo shower=no y áreas de vivac) y polideportivos/pabellones, piscinas (cubiertas todo el año; de verano «solo verano»), spas/balnearios, gimnasios y sitios con shower=* de OpenStreetMap en España (Overpass 2026-12-11), en morado «ducha probable (pagando la entrada o la estancia; confirmar)», con tipo, precio (real o ≈ESTIMADO), temporada, fuente y fecha; casilla «Duchas probables» (marcada) en 🚿 Duchas. herramientas/duchas_probables.py (idempotente).
// CanterMaps v3.68 (2026-12-11 15:20, chat aludes capa + fuentes + filtros nieve; encargo y decisión de Rafael 14:38–14:47): ALUDES más fáciles — capa de peligro por microrregión (colores EAWS) que se pone y quita, explicación sencilla, TODAS las fuentes del punto con la ⭐ recomendada y selector de fuente (aludes-meteo.js), todo desde UN paquete aludes-hoy.json que genera un workflow sin IA cada 1–2 h (herramientas/aludes_paquete.py, aludes-fuentes.json, estado.json para Home Assistant, workflow «Mantener vivo»; LEEME-ALUDES.md). FILTROS DE NIEVE: explicación de la orientación, «⚠️ Evitar las orientaciones peligrosas del boletín de hoy», raquetas y esquí con los mismos filtros básicos (+ «Solo de un día» en raquetas) y filtros con datos en < 20 % de rutas ocultos (nvCob).
// CanterMaps v3.96 (2026-12-13 02:35, tarea guías en papel — Rafael por voz 01:44–01:50): GUÍAS EN PAPEL en las fichas de barrancos (también los de OpenCanyon), escalada, ferratas, montaña e invierno: +192 guías en guias-papel.json; «idsz» = guías de toda la provincia/comarca, que la ficha enseña aparte como «Guías de la zona» (sin comprobar el sitio concreto); menú ☰ «📚 Guías en papel» (guias-papel.js: filtros por actividad y provincia, buscador y «Ver en el mapa» con guias-papel-puntos.json). Cruce: herramientas/guias_papel_cruce.py.
// CanterMaps v3.67 (2026-12-11 14:25, piloto 1 Claude Code E-119; orden de Rafael 13:10): GUÍAS EN PAPEL DE CUEVAS Y SIMAS — +26 guías (25 verificadas en Librería Desnivel o web de la editorial, Puch 1998 sin ISBN; 166 en total) en guias-papel.json con actividad «cuevas»; cruzadas con las fichas por nombre propio o municipio que cita la ficha (Nerja, Sorbas, Valnera, Urbasa, Hundidero-Gato, Matienzo, Boquerón…); las de zona general van a propuestas/guias-papel-propuestas.json. Solo datos del libro y enlace; SHELL +1, DATOS sin cambio.
// CanterMaps v3.66 (2026-12-11 14:30, chat mapa sin cobertura; encargo de Rafael 12:16): ☰ «🗺️ Guardar mapa de esta zona» (fondo-offline.js): descarga el mapa normal (IGN España / Plan IGN Francia, NO OpenStreetMap: su política prohíbe la descarga masiva) en 10/25/50 km alrededor de tu ubicación, caché 'fondo-offline-v1'; sin conexión se pinta encima y en satélite se ofrece cambiar.
// CanterMaps v3.65 (2026-12-11 13:55, chat paso a estable v3.64→v3.65; batería de pruebas): vuelve el crédito «PNOA cedido por © Instituto Geográfico Nacional» en la vista satélite (desde la v3.59 la línea había quedado dentro de un comentario y no salía; el PNOA es CC BY 4.0 y exige citarlo).
// CanterMaps v3.64 (2026-12-11 13:30, chat paso a estable v3.64; decisión de Rafael 13:12): la encuesta de escalada ya NO pide «Enlace a un croquis» y se borra la cola local de croquis cm-enc-pend-v1 sin enviarla (CanterMaps no guarda croquis; a futuro, que los guarden las webs externas). El resto de la encuesta sigue igual.
// CanterMaps v3.63 (2026-12-11 12:22, chat arreglos revisión Codex (autorizado por Rafael 12:14)): trozos de datos — índice y trozos en una caché fija compartida con sw.js (cm-trozos-v1); el índice solo se guarda con todos sus trozos de base y detalle; trozosFin no borra trozos del índice guardado. Además: aludes-meteo.js no deja fallos cacheados y fallo.js permite «Enviar de todas formas».
// CanterMaps v3.62 (2026-12-11 11:40, chat CanterMaps menú; encargo de Rafael 11:09): MENÚ ☰ — la barra de arriba queda en buscador + ☰; el menú (panel lateral, botones grandes con descripción) tiene Actualizar, Proponer, Compartir, Guardar sin cobertura, Información, Idioma, Boletín de nieve (sección «Aludes y meteo») y Material a retirar (sección «Avisos de material», con nº y punto rojo en ☰ si hay avisos de los últimos 6 meses). Se cierra con ✕, tocando fuera, Esc o atrás. Los botones de antes quedan ocultos y el menú los pulsa (mismos manejadores).
// CanterMaps v4.21 (2026-12-14, PRUEBAS; tarea climbing-history — decisión de Rafael: alcance MUNDIAL): se integran en la capa 🧗 Escalada las 1.254 crags (escuelas de escalada) NUEVAS del mundo de climbing-history.org, en archivo de fuente propio climbing-history.json (crédito EXACTO «climbing-history.org contributors»). Cableado: YURL h, cascada desde 'z', rama del loader (y.ch, y.y='z', c=5 gris), ficha propia (solo nombre + enlace), pkCapa 'escalada-climbing-history', crédito en #licCH (index.html). No se asigna municipio (sin índice geo/). Los 204 «mismo punto» + 458 dudosos quedan en propuestas/ sin integrar. Sube APP_V/sw VERSION v4.20→v4.21, SHELL v340→v341 e index app.js?v=4.21.
// CanterMaps v4.20 (2026-12-14, PRUEBAS; tarea traducción, arreglo): el encabezado de filtros «Servicios y condiciones» no se traducía porque su clave lleva un badge opcional {0} (DATOS INVENTADOS) que normalmente va vacío y el patrón con hueco no casaba; se añade la forma sin placeholder a en/fr/pt. Se sube i18n.js V 4.20→4.21 (rompe la caché de lang/*.js por URL), APP_V/sw VERSION v4.19→v4.20, SHELL v339→v340 e index app.js?v=4.20, i18n.js?v=4.21.
// CanterMaps v4.19 (2026-12-14, PRUEBAS; tarea traducción): se completa la traducción propia a inglés, francés y portugués — lang/en.js, fr.js y pt.js quedan con el MISMO juego de claves (1969 cada uno; antes en 1904 / fr 1895 / pt 1714) y se traducen a mano las cadenas propias que faltaban (incluidos formularios de proponer/editar, tipos de aproximación, avisos de material). i18n.js y lang/*.js entran en ARCHIVOS del SW para uso sin cobertura. Cambia APP_V; sw VERSION v4.17 → v4.19, SHELL cm-app-v338 → v339 e index.html app.js?v=4.18 → v4.19.
// CanterMaps v4.18 (2026-12-14, PRUEBAS; tarea ?id= marcador que no se dibuja): al abrir con ?id= un punto de un tipo con el filtro apagado (pernocta, refugios, nieve) se enciende el filtro de SU tipo. Arreglo del selector: antes `#side input.t[value="X"], #side input.act[value="X"]` cogía el primero del DOM, y para refugios (input.act[value="r"]=raquetas va antes que input.t[value="r"]=Refugios) y cuevas marcaba el tipo equivocado; ahora input.t primero. Mismo arreglo en fueraFilVer(). Si aun así otro subfiltro lo deja fuera, el marcador temporal (fueraFil, v3.99) lo dibuja igual. Cambia APP_V; SHELL cm-app-v337 → v338 e index.html app.js?v=4.17 → v4.18 (el ?v= no cambió al añadir v4.17 y la CDN servía app.js stale).
// CanterMaps v4.14 (2026-12-13 20:05, piloto 1 Claude Code; encargo 19:38 de seguridad): «Comprueba tu material»: la búsqueda mira siempre en todos los avisos y en las referencias completas expandidas (campo refs), avisa de coincidencias fuera del filtro y el cero resultados ya no dice ✅; en app.js solo cambia APP_V.
// CanterMaps v4.13 (2026-12-13 18:05, piloto 1 Claude Code; encargo 17:15): avisos de material: textos más amplios (deporte, montaña y trabajos en altura) y RappelConso (datos abiertos) en la revisión semanal; en app.js solo cambia APP_V.
// CanterMaps v3.61 (2026-12-11 11:05, chat CanterMaps fotos reales avisos): FOTOS REALES en «⚠️ Avisos de material» (avisos-material.js/.json, img/material/avisos/); en app.js solo cambia APP_V.
// CanterMaps v3.60 (2026-12-11 02:24, chat CanterMaps nieve filtros): FILTROS DE NIEVE en «Filtros ▾» de raquetas (nivel R, iniciación/familias, desnivel, km, horas, circular, altitud, exposición, orientación, regulación), esquí de travesía (nivel, Toponeige, desnivel, cumbre, orientación, exposición, un día), hielo y mixto (WI, M, global, cascada/goulotte, compromiso), alpinismo y crestas (global F–ED, desnivel, cumbre, compromiso, exposición) y esquí nórdico (km, altitud, alquiler, raquetas, escuela, skating, iluminado, gratis); «Incluir las que no tienen el dato» marcada de serie (propuestas/filtros-nieve.md).
// CanterMaps v3.59 (2026-12-11 01:44, chat CanterMaps arreglo satélite; avisos de Rafael 2026-12-11 00:25–00:27): SATÉLITE nítido en las fronteras — cada ortofoto nacional (PNOA España y Canarias, IGN Francia, swisstopo, basemap.at, DGT Portugal) se pinta SOLO dentro del contorno de su país (geo/contornos-sat.json, Natural Earth); fuera queda Sentinel-2 de EOX. Antes el relleno borroso del PNOA tapaba Francia en el Pirineo. Aviso de fallo 🐞 sin duplicados (fallo.js: identificador único por aviso, sin reintento si el servidor tarda, «Enviando…/Enviado»).
// CanterMaps v3.58 (2026-12-11 01:20, chat CanterMaps botón nieve; encargo de Rafael 2026-12-11 00:33): botón fijo «❄️» en el mapa (arriba a la derecha, bajo el de satélite) que SOLO sale con algún deporte de nieve en los filtros (esquí de travesía, raquetas, alpinismo, crestas, hielo o esquí nórdico); color = peligro de aludes MÁXIMO de hoy de las microzonas EAWS que se ven en pantalla (gris/blanco si no hay dato); al tocarlo, panel de la zona del centro del mapa: nivel del día con fecha y boletín oficial, boletines, meteo de montaña, puertos y carreteras, partes de nieve, webcams, rescate y enlace a «Aludes y meteo» (reutiliza aludes-meteo.js)
// CanterMaps v3.57 (2026-12-11 01:30, chat CanterMaps fotos avisos; encargo de Rafael 2026-12-11 00:04): imagen en cada aviso de «⚠️ Avisos de material» — dibujo SVG propio del tipo de material (img/material/), con «Imagen orientativa, no es el modelo afectado…» y enlace al comunicado; se amplía al tocarla. Código en avisos-material.js; datos (imagenes_tipo, crédito y licencia) en avisos-material.json.
// CanterMaps v3.56 (2026-12-11 00:40, chat CanterMaps estado barrancos; encargo de Rafael 2026-12-10 23:25 y 23:28): ESTADO DE LAS FUENTES en la ficha del barranco, junto al «Último estado reportado» — observaciones de caudal con fecha de Descente-Canyon (estado-barrancos.json; > 2 años = antiguo) y «Caudal orientativo» de la estación de aforo del mismo río (caudal/, CEDEX ROEA) con gráficas por meses y por años; avisos oficiales (AEMET, Météo-France, ACA). Código en estado-barrancos.js.
// CanterMaps v3.55 (2026-12-11 00:08, chat CanterMaps aludes y meteo; encargo de Rafael 2026-12-10 23:17): «❄️ Aludes y meteo en esta zona» en las fichas de invierno (esquí de travesía, raquetas, alpinismo, crestas, hielo y esquí nórdico) con las fuentes de SU zona ordenadas por fiabilidad (AEMET como una fuente más) y el NIVEL DE PELIGRO DEL DÍA (1–5, datos abiertos de EAWS) donde se publica; sección «❄️ Aludes y meteo de montaña» por zonas (botón del panel, #aludes-meteo) — aludes-meteo.js + aludes-zonas.json (microrregiones EAWS)
// CanterMaps v3.54 (2026-12-10 23:53, chat CanterMaps avisos de material; encargo de Rafael 2026-12-10 23:14): sección «⚠️ Avisos de material» — avisos de seguridad y retiradas de material de montaña (solo fuentes oficiales) con buscador «Comprueba tu material», navegación por tipo y marca y los de los últimos 6 meses destacados (botón en el panel y línea en la bienvenida). Código en avisos-material.js; datos en avisos-material.json; propuestas en propuestas/avisos-material-nuevos.json.
// CanterMaps v3.53 (2026-12-10 23:50, chat CanterMaps bienvenida y guías; Rafael 23:12): BIENVENIDA con el texto «¿Qué es CanterMaps?» y GUÍAS EN PAPEL — sección «📚 Guías en papel» en la ficha (título, autores, editorial, año y «dónde conseguirla») con guias-papel.json (cada guía con los ids de filas que cubre; cruces dudosos en propuestas/guias-papel-propuestas.json).
// CanterMaps v3.52 (2026-12-10 23:55, Rafael 23:01 y 23:25, chat CanterMaps encuesta): ENCUESTAS en el «¿Fuiste?» — escalada (solo lo que falta o es estimado: tipo, roca, orientación, vías, grados, altura, equipada, parking, aproximación, restricciones, croquis) y barrancos (estado con fecha: acceso, salida, agua, mojarse, caudal, instalaciones + parkings, combinación y tiempos si faltan); «🌊 Último estado reportado» en la ficha del barranco, según usuarios y aparte de la fuente. Los datos van como propuesta (no cambian el mapa); el croquis espera en el móvil al tipo «encuesta» del servidor.
// CanterMaps v3.51 (2026-12-10, chat CanterMaps estimaciones, encargo de Rafael 23:01): ROCA y ORIENTACIÓN ESTIMADAS en las zonas de escalada de España que no las traían: la ficha dice «Roca (estimada por el mapa geológico IGME)» / «Orientación (estimada por el relieve, MDT IGN)», con «≈», enlace a la fuente y «estimación automática, compruébala». Datos: ro_est / ori_est (otras fuentes y Camptocamp) y columnas 30-31 de escalada.json.
// CanterMaps v3.50 (2026-12-10 23:36, CanterMaps invierno — deportista local): rutas de invierno y montaña de OTRAS FUENTES (fu = 'o': Visit Andorra, OSM…; fuente y enlace en x.fn/x.fu, qué es el punto en x.pt, duración x.du, época x.ep, acceso x.ac, más fuentes x.fx) y AVISO DE REGULACIÓN (x.reg + x.ru) en las fichas de invierno y en las de Camptocamp (columna 18 de su capa); el hielo/mixto de otras fuentes se reconoce por x.gr.
// CanterMaps v3.49 (2026-12-10, chat CanterMaps continuación): en las fichas de escalada, el «Origen del punto» de La Zona Sucia y otros blogs ya no sale como «portal oficial» (sale «blog La Zona Sucia» o el dominio).
// CanterMaps v3.48 (2026-12-10 19:55, Rafael 19:48): las filas de otras fuentes de escalada se pueden ocultar (extra.oc / extra.mo, p. ej. «Duplicado de …»): salen solo con «Zonas sin datos» y la ficha dice por qué.
// CanterMaps v3.47 (2026-12-10 18:30, decisión de Rafael 18:25): POSIBLE PARKING — los parkings deducidos (ps_fu/pi_fu empieza por «[deducido…]»; la base de los trozos trae ps_d/pi_d) salen en NARANJA (#ef6c00) con borde discontinuo y «?» en el mapa, «Posible parking (deducido …)» en naranja en la ficha y línea en la leyenda; primeros: 7 barrancos de Aragón deducidos de la reseña de Descente-Canyon; ver «v3.47».
// CanterMaps v3.46 (2026-12-10 18:30, coordinador): nº de vías aproximado («≈ 50 (aproximado)») cuando viene de ClimbingAway, que lo redondea.
// CanterMaps v3.45 (2026-12-10 14:17, petición de Rafael 13:38): en la ficha de un barranco CON combinación de coches y sin parking de abajo (P↓), aviso «⚠️ Combinación de coches: falta el parking de abajo, márcalo si lo conoces» con el botón de marcarlo (antes salía «sin verificar — mira la reseña o Wikiloc»).
// CanterMaps v3.44 (2026-12-10 13:43, decisión de Rafael 13:29): tipo nuevo ESQUÍ NÓRDICO (t = n): casilla «🎿 Esquí nórdico» en Actividades, icono propio (fondista, turquesa), leyenda, contador de la cabecera, buscador (nórdico/fondo) y ficha con km de circuitos, altitud y servicios; 14 estaciones de España y Andorra (OpenStreetMap, ODbL) y 166 domaines nordiques de Francia (Data ES, Licence Ouverte 2.0)
// CanterMaps v3.43 (2026-12-10 13:50, Rafael 13:31): FILTROS DE ESCALADA en el panel «🧗 Escalada»: tipo de escalada, grado desde/hasta, nº de vías mínimo, roca, orientación (sol/sombra), vía más larga / varios largos, regulación (ocultar prohibidas o con fechas / solo reguladas) y «solo con croquis»; valen para OSM, otras fuentes y Camptocamp; «Incluir las que no tienen el dato» marcada por defecto.
// CanterMaps v3.42 (2026-12-10 13:35, coordinador): los grados que solo vienen de 27crags se marcan aproximados («≈ 6a a 7b+ (aproximados, 27crags)»); antes de crear una zona nueva se buscan duplicados también en las escuelas de Camptocamp.
// CanterMaps v3.41 (2026-12-10 13:40, decisión de Rafael 13:16): las zonas de escalada que faltaban entran con la posición de theCrag o 27crags (u otra fuente), y la ficha lo dice en «Origen del punto: posición: theCrag/27crags» con su enlace.
// CanterMaps v3.40 (2026-12-10 13:20, Rafael 13:04): AVISO DE REGULACIÓN DE ESCALADA visible en ficha, marcador (insignia ⛔/⚠) y lista: prohibido todo el año = rojo; por fechas = naranja con las fechas; resoluciones de zona (p. ej. BOJA) = aviso neutro; enlaces a la fuente oficial. Lo que no es escalar (acceso, acampada, equipar) no pone rojo. Datos de escalador también en las escuelas de Camptocamp; roca en castellano.
// CanterMaps v3.39 (2026-12-10 13:15, aprobado por Rafael 12:44): la FUENTE también se parte: las cuevas ocultas por defecto viven en datos-extra/<PREF>.json (herramientas/recoloca.py, LEEME-DATOS.md); los trozos x/xd van por fichero fuente con desplazamiento g0 y todos llevan el municipio de cada fila (_g), así que la web ya no baja geo/T.json.
// CanterMaps v3.38 (2026-12-10 13:30, petición de Rafael 12:47): ficha de ESCALADA útil para un escalador — botón «🧗 Web de escaladores» y «📄 Croquis», el portal oficial solo como «Origen del punto», tipo de escalada, roca, orientación, nº de vías, grados, longitud, aproximación, parking y aviso visible de regulación (prohibida / temporal); ver «v3.38».
// CanterMaps v3.37 (2026-12-10 12:58, PRUEBAS): «🛖 Refugios libres» también enseña los refugios LIBRES de la tabla (aunque «Refugios» esté desmarcado) y oculta los de Refuges.info que coinciden (< 150 m) con un refugio visible de la tabla. Fallo de usuario: Refugio la Cantina y Guarrinza (Selva de Oza) no salían.
// CanterMaps v3.36 (2026-12-10, aprobado por Rafael 12:29): las cuevas ocultas por defecto (sin interés deportivo / sin información, ~2/3 de la tabla) van en trozos aparte (trozos/xNN) y no se bajan al arrancar; ver «v3.36» abajo.
// CanterMaps v3.35 (2026-12-10 11:55, Rafael por voz 11:51): datos por trozos (rama partir-datos) metidos en la web de PRUEBAS.
// CanterMaps v3.34 (2026-12-10 11:33, agente-deportista invierno: la ficha de las RUTAS DE INVIERNO dice la fuente y licencia de cada punto —OpenStreetMap, Data ES o Camptocamp— con su enlace; + 72 itinerarios de raquetas del censo oficial Data ES de Francia; + 15 itinerarios de esquí de montaña nuevos de Camptocamp en su capa).
// CanterMaps v3.33t RAMA «partir-datos» (2026-12-10): datos por trozos —trozos/ generado de datos.json por herramientas/partir_datos.py—; ver «partir-datos» abajo.
// CanterMaps v3.33 (2026-12-10, Rafael 11:25: el «¿Fuiste?» también se arma al pasar a < 300 m con la ubicación ya encendida, al copiar
// coordenadas o compartir la ficha, al abrir la ficha en 2 o más días y con «📍 Estuve aquí» —abre ya sus preguntas—; cada sitio guarda y enseña su motivo.
// Rafael 11:15 y 11:20: «¿Fuiste?» con «ⓘ Más información» en cada sitio —qué es, zona, cuándo pulsaste «Cómo llegar», coordenadas,
// fuente, qué significa cada pregunta y «Ver en el mapa» con botón para volver— y «ⓘ» junto a cada pregunta corta; textos «pulsaste Cómo llegar»). Antes:
// CanterMaps v3.32 (2026-12-10, Rafael 09:13: COMENTARIOS de otros usuarios en la ficha —los de «¿Fuiste?», ya filtrados por el servidor v5.3— con botón
// «Denunciar» junto a cada uno: una denuncia por dispositivo y comentario; con 2 el servidor lo oculta y pasa a revisión en el panel). Antes:
// CanterMaps v2.57 (2026-12-08, E-114 cola 14:19: burbujas que se quedaban invisibles al cambiar filtros varias veces; ver «E-114 v2.57» abajo).
// CanterMaps v2.47 (2026-12-07, E-114 cola 15:05–17:11, DEPURACIÓN: contador «Ver mapa» con fuera de España, radio con casilla editable
// y barra de 1 km, «Ver mapa» encuadra el grueso de puntos sin aislados, icono roto del punto añadido, nombre opcional en pernocta y
// servicios, foto con cámara, GPS con varias lecturas, 🐞 visible, etiqueta del filtro de lugar, «🧭 Cómo llegar» grande con aviso). Antes:
// CanterMaps v2.46 (2026-12-07, E-114 cola 11:49-11:53: ferratas dudosas del My Maps «Vías Ferratas en España» resueltas por el agente
// «ferratista»: las distintas se añaden y el punto genérico «Río Mijares» se oculta; solo datos). Antes:
// CanterMaps v2.45 (2026-12-07, E-114 cola 09:44: «Alrededor de mí» se queda en la pantalla de filtros con la lista y un «Ver mapa» que
// encaja el radio; botón verde «➕ Más km»). Antes:
// CanterMaps v2.44 (2026-12-07, E-114 colas 09:51 y 10:05: fuera de España, áreas y campings del My Maps de Mapareas y ferratas de
// Deandar de Andorra, Francia y Portugal, con su enlace y crédito en la ficha). Antes:
// CanterMaps v2.43 (2026-12-07, E-114 cola 10:05: ferratas de España que solo estaban en Deandar, publicadas por la norma de fuentes
// por confianza (Deandar = fuente fiable); solo datos). Antes:
// CanterMaps v2.42 (2026-12-07, E-114 cola 07:36–07:39: rápel máximo y rangos de cuevas con barras de 1 en 1 junto a las casillas
// «desde/hasta» y lista de los puntos que cumplen, en caja de alto limitado con «Ampliar»). Antes:
// CanterMaps v2.41 (2026-12-07, E-114 cola 19:25: áreas y parkings de pernocta de España del My Maps «mapa areas gratis y de pago»
// (Mapareas): nuevas y gratis/pago/servicios en las que ya estaban; solo datos). Antes:
// CanterMaps v2.40 (2026-12-07, E-114 cola 21:22: 80 ferratas nuevas del My Maps «Vías Ferratas en España» —53 confirmadas también por Deandar—
// y avisos de cierres/permisos/reservas en las que ya estaban; solo datos). Antes:
// CanterMaps v2.39 (2026-12-07, E-114 orden de Rafael 2026-12-06 22:21–22:30: PREGUNTAS CORTAS en el «¿Fuiste?» —de una en una, botones
// grandes, «Saltar», 2/4— también para barrancos, cuevas, ferratas y pernocta; la ficha muestra «Según N usuarios…»). Antes:
// CanterMaps v2.38 (2026-12-07, E-114 Deandar: ferratas enlazadas con su «Ficha en deandar.com», solo enlace). Antes:
// CanterMaps v2.37 (2026-12-07, E-114 órdenes de Rafael 2026-12-06 21:37–21:46 y 22:34: INSTALAR EN iPHONE/iPAD —botón «Instalar» y pantalla
// con los dos pasos de Safari y una animación en bucle (SVG/CSS) con pausa y repetir; iPad, Chrome de iPhone y navegador de otra app—). Antes:
// CanterMaps v2.36 (2026-12-06, E-114 órdenes de Rafael 21:36 y 22:33: REDISEÑO DE FILTROS —al abrir, solo el mapa; botón naranja «Filtros»
// arriba que abre una vista de pantalla completa solo con filtros: Lugar, Actividades y Servicios, «Seleccionar todos / Quitar todos» y el
// detalle de cada tipo al lado; «Ver mapa» o «atrás» vuelven al mapa filtrado—). Antes:
// CanterMaps v2.35 (2026-12-06, E-114 orden de Rafael 08:26 punto B: ESTRELLAS 1–5 en el «¿Fuiste?» al contestar «Sí»; la ficha muestra
// ★ media (votos) desde 3 votos; un voto por dispositivo y punto, contado al publicar). Antes:
// CanterMaps v2.34 (2026-12-06, E-114 orden de Rafael 08:43: FILTROS DE CUEVAS —desnivel, desarrollo y pozo más largo desde/hasta; cuerda, agua o
// sifones, permiso, topografía y travesía sí/no; las «sin dato» salen salvo «Ocultar…»— y esos datos en la ficha). Antes:
// CanterMaps v2.33 (2026-12-06, E-114 orden de Rafael 08:26: «¿Fuiste?» a las 48 h de mirar el punto, respuestas Sí / No fui / Todavía no,
// y con «No fui» o «Todavía no» UNA repregunta a los 15 días; después nunca más por ese punto). Antes:
// CanterMaps v2.32 (2026-12-06, E-114 órdenes de Rafael 08:33/08:34/08:42: burbujas que se separan en cada zoom —radio 40–50 px—,
// primera visita y cada 30 días el mapa abre con el MUNDO entero —si no, la última vista—, y rápel máximo «desde/hasta» a mano). Antes:
// CanterMaps v2.31 (2026-12-06, E-114 revisión del panel por Rafael 08:54/08:55: panel /admin arreglado —CSP, buzón aprobable, aviso de estadísticas,
// usuario vacío— y el mapa aplica los parkings aprobados). Antes:
// CanterMaps v2.30 (2026-12-06, E-114: piscinas públicas de la provincia de Badajoz (Diputación); solo datos).
// Antes: CanterMaps v2.29 (2026-12-06, E-114: piscinas públicas de la Comunidad de Madrid (EIEL 2023); solo datos).
// Antes: CanterMaps v2.28 (2026-12-06, E-114: piscinas públicas de Tenerife (censo de instalaciones deportivas del Cabildo); solo datos).
// Antes: CanterMaps v2.27 (2026-12-06, E-114 encargo de Rafael 2026-12-05 23:55: «🐞 Avisar de un fallo» —fallo.js— en el aviso del café y en el menú,
// con versión, dispositivo, lo abierto y los últimos errores internos; va al Apps Script (pestaña «Fallos» del panel)). Antes:
// CanterMaps v2.26 (2026-12-06, E-114 ORDEN de Rafael 2026-12-05 23:05: RÁPEL MÁXIMO de los barrancos en la ficha y filtro «Rápel máx. hasta»;
// dato de OpenCanyon —World.kmz, CC BY-NC-SA 4.0— en la tabla de España, columna rm). Antes:
// CanterMaps v2.25 (2026-12-06, E-114 FALLO de Rafael 2026-12-05 23:51: al recargar ya no vuelve al último punto abierto por enlace;
// abreDesdeEnlace() quita ?id/?ll/?k de la barra de direcciones en cuanto abre la ficha). Antes:
// CanterMaps v2.24 (2026-12-05, E-114 PANEL + EDICIONES (Rafael 16:36–16:59 y 21:55): «✏️ Editar ficha» y «➕ Añadir» con aprobación en el panel
// privado (cantermaps.com/admin/), conectados al Apps Script de Rafael; edicion.js + esquema-edicion.json; FICHA_X para agua/servicios).
// Antes: CanterMaps v2.23 (2026-12-05, E-114 ERROR GRAVE de Rafael 21:12/21:15: «Compartir» manda SOLO el enlace de CanterMaps con el nombre —sin
// coordenadas ni Google Maps— y el enlace abre la ficha de cualquier punto: España, agua/servicios, capas y fuera de España; vista previa con el logo).
// Antes: CanterMaps v2.22 (2026-12-05, E-114: 25.000 CAVIDADES DE BRASIL del CANIE —ICMBio/CECAV, uso permitido citando la fuente—; sin desarrollo ni desnivel,
// así que todas van tras «Solo interés deportivo», que desde ahora vale también fuera de España (f[16].nd, clase 'cn' del resumen)).
// Antes: CanterMaps v2.21 (2026-12-05, E-114: solo versión; el cambio está en csp.js —detección de bots de Cloudflare compatible con la CSP—).
// Antes: CanterMaps v2.20 (2026-12-05, E-114 seguridad 17:01: sin código JS en línea —onclick → data-on/data-a + manejador delegado con lista blanca— para la CSP de csp.js).
// Antes: CanterMaps v2.19 (2026-12-05, E-114 encargos 16:20/16:30/17:01: más estadísticas sin datos personales —gcEv— y robots.txt/ai.txt).
// Antes: CanterMaps v2.18 (2026-12-05, E-114: polideportivos públicos con piscina cubierta de Aragón (censo del Gobierno de Aragón) y Navarra/Pamplona; solo datos).
// Antes: CanterMaps v2.17 (2026-12-05, E-114: polideportivos públicos con piscina cubierta de Cataluña (censo CEEC de la Generalitat) y piscinas municipales de Vigo; solo datos).
// Antes: CanterMaps v2.16 (2026-12-05, E-114 ORDEN 09:46: la primera vez y cada FIL_DIAS días se vuelven a mostrar todas las capas, con aviso y «Volver a mis filtros»).
// Antes: CanterMaps v2.15 (2026-12-05, E-114: polideportivos públicos con piscina cubierta de Euskadi, con teléfono y tarifas oficiales; solo datos).
// Antes: CanterMaps v2.14 (2026-12-05, E-114: polideportivos de Málaga con datos abiertos, teléfono y pase de día de la web oficial; solo datos).
// Antes: CanterMaps v2.13 (2026-12-05, E-114: polideportivos con datos abiertos municipales —Zaragoza con tarifas 2026, Barcelona y Valencia con teléfono—; solo datos).
// Antes: CanterMaps v2.12 (2026-12-05, E-114 ORDEN 2026-12-05 01:39: POLIDEPORTIVOS como ducha con entrada de un día —Madrid con precios públicos 2026, resto de España de OSM—, con TELÉFONO pulsable en la ficha).
// Antes: CanterMaps v2.11 (2026-12-05, E-114 ORDEN 2026-12-05 02:14–02:17: VALIDACIÓN DE SERVICIOS por los usuarios —«¿Fuiste a estos sitios?» como mucho una vez al día, otro día que el de la consulta; respuestas al Google Form de propuestas; validaciones.json con la última confirmación en la ficha—).
// Antes: CanterMaps v2.10 (2026-12-05, E-056 ORDEN 2026-12-04 23:52: «☕ Invítame a un café» muy visible —aviso al abrir, una vez por visita, y botón grande junto al título—; E-114 ORDEN 2026-12-05 01:41: duchas AZULES si consta que se pueden usar y MORADAS si no consta, en todo el mundo, con el motivo en la ficha).
// Antes: CanterMaps v2.09 (2026-12-05, E-114 ORDEN 2026-12-04 20:10 DUCHAS: depuradas —sin repetidas ni privadas; las de playa juntas y ocultas por defecto con «Incluir duchas de playa»—, ficha con tipo de sitio, agua caliente, horario y PRECIO real o ESTIMADO, + 253 gasolineras Repsol con duchas). Antes: CanterMaps v2.08 (2026-12-04, E-114 ORDEN 20:16 My Maps: barrancos de Castilla-La Mancha del My Maps público de la FCME —nuevos, avisos de prohibido y parkings—, tabla v52). Antes: CanterMaps v2.07 (2026-12-04, E-056: botón «☕ Invítame a un café» con el PayPal.me de Rafael y la cabecera dice «España:» y «Fuera de España: …»). Antes: CanterMaps v2.06 (2026-12-04, E-056: icono y logo nuevos —mosaico B—, contador «X puntos nuevos en la última semana» y botón de café preparado y oculto). Antes: CanterMaps v2.05 (2026-12-04, E-114 orden de Rafael 2026-12-03 16:09/16:23: PERÚ, BOLIVIA, ECUADOR, COLOMBIA y URUGUAY de OpenStreetMap (Overpass API) en las celdas eu/; con ellos Sudamérica queda entera; índices geo/ regenerados).
// Antes: CanterMaps v2.04 (2026-12-04, E-114 órdenes de Rafael 2026-12-03 16:23 y 16:46: BASE DE AMÉRICA de OpenStreetMap —Norteamérica, Centroamérica-Caribe y Sudamérica: campings, áreas, refugios, vaciados, cuevas, ferratas, esquí/raquetas, agua y duchas— en las celdas eu/; índices geo/ regenerados).
// Antes: CanterMaps v2.03 (2026-12-04, E-114 orden de Rafael 2026-12-03 16:09: BASE DE ÁFRICA de OpenStreetMap —campings, áreas, refugios, vaciados, cuevas, ferratas, agua y duchas de 56 países— en las celdas eu/ de «Fuera de España»; índices geo/ regenerados).
// Antes: CanterMaps v2.02 (2026-12-04: el aviso de mudanza solo sale si cantermaps.com ya sabe traer los datos). Antes: CanterMaps v2.01 (2026-12-04, E-056: órdenes de Rafael 2026-12-03 16:15 y 20:27 y 2026-12-04 09:05 y 09:57 — NOMBRE «CanterMaps» (título, cabecera, icono al instalar) y MUDANZA a https://cantermaps.com/: la dirección antigua sigue funcionando y avisa de la mudanza con un botón que abre la nueva llevando tus datos (parkings marcados, propuestas, selección); idioma, compartir y estadísticas también en el dominio nuevo; datos iguales que la v2.00).
// Mapa de actividades v2.00 (2026-12-04, E-114: ORDEN de Rafael 2026-12-03 17:57 punto 3 — ESCUELAS DE ESCALADA DE CAMPTOCAMP DEL MUNDO (5.341) en cc-by-sa/escuelas-camptocamp.json; las que son la misma zona que una de OpenStreetMap ya publicada siguen sin duplicarse; país según los índices geo/).
// Antes v1.99 (2026-12-04, E-114: ORDEN de Rafael 2026-12-03 17:57 — ESCUELAS DE ESCALADA DE CAMPTOCAMP de España, Portugal, Andorra y Marruecos en cc-by-sa/escuelas-camptocamp.json (CC BY-SA, aparte): se bajan con «🧗 Escalada»; las que son la misma zona que una de OpenStreetMap no se duplican: sus vías, grados y enlace salen en la ficha de esa zona como segunda fuente; descripción redactada por el mapa; índices geo/).
// Antes v1.98 (2026-12-04, E-114: NOTA de Rafael 18:26 — las cuevas pequeñas o sin interés deportivo de las demás fuentes (OSM, Wikidata, Karsteau, Karstexplo, Catálogo Andaluz) también salen al desmarcar «Solo interés deportivo», salvo Matienzo y duplicados; tabla v51 e índices geo/).
// Antes v1.97 (2026-12-04, E-114: 4.664 cavidades de Cataluña de Espeleoíndex —datos técnicos CC BY-NC 4.0, enlace a su ficha— y casilla general «Solo interés deportivo», marcada de fábrica: las cuevas que no llegan a 100 m de desarrollo ni 50 m de desnivel salen solo al desmarcarla, atenuadas y con aviso en la ficha; tabla v50 e índices geo/ regenerados).
// Antes v1.96 (2026-12-04, E-114 EUROPA: vías ferratas y barrancos con nombre de OpenStreetMap que faltaban; índices geo/ regenerados).
// Antes v1.95 (2026-12-04, E-114 EUROPA: duchas de OpenStreetMap en 45 países con «🚿 Duchas», y ducha, precio, aseos, agua, luz, vaciado y horario en las fichas de campings y áreas de Europa; índices geo/ regenerados).
// Antes v1.94 (2026-12-04, E-114 EUROPA: rutas de invierno —esquí de travesía y raquetas con nombre— de OpenStreetMap en 21 países, con «Esquí de travesía» y «Raquetas»; ficha con «País» y boletines de aludes de EAWS; índices geo/ regenerados).
// Antes v1.93 (2026-12-04, E-056: BUZÓN DE SUGERENCIAS / CONTACTO —en «ⓘ», al final del panel y en cada ficha—).
// Antes v1.92 (2026-12-03, E-114: ARREGLOS de la orden 21:47 —«Dónde estoy» ya no oculta los puntos; la app instalada se actualiza sola y avisa «Hay una versión nueva»—).
// Antes v1.91 (2026-12-03, E-114: arreglo del botón redondo de instalar de la v1.90 —repetía el id del botón del panel y salía con texto—; ahora «btnTopInst»).
// Antes v1.90 (2026-12-03, E-114: TOQUE FÁCIL —zona táctil de 44 px en el móvil y, con varios puntos cerca, se abre el más cercano— e ICONOS por tipo —grifo, descensor en ocho, casco con frontal, casa, tienda, vaciado, ducha—, órdenes de Rafael 20:23; «Compartir» redondo y botón de INSTALAR al lado, orden 19:15).
// Antes v1.89 (2026-12-03, E-114: una casilla por ACTIVIDAD en «Tipo» —🧗 escalada de todas las fuentes, ⛷ esquí de travesía, 🥾 raquetas, 🏔 alpinismo, crestas y hielo—, fuera el bloque «Montaña (Camptocamp)» y ICONOS por actividad —mosquetón, esquiador, raquetas, crampón, crestas, hielo, escalera en ferratas— con el color de dificultad de siempre; orden de Rafael 18:52).
// Antes v1.88 (2026-12-03, E-114: la SELECCIÓN de capas y filtros del panel se GUARDA en este navegador —recargar, volver, cerrar y abrir, versión nueva— y «↺ Restablecer» vuelve a la de fábrica; orden de Rafael 18:50).
// Antes v1.87 (2026-12-03, E-114 EUROPA v3: 🧗 ZONAS DE ESCALADA de OpenStreetMap también en 47 países de Europa —escalada-eu/, celdas de 2° que se bajan al acercar el mapa con «🧗 Escalada» encendida—, misma ficha y casillas que en España; índices geo/ regenerados).
// Antes v1.86 (2026-12-03, E-114 REPASO GENERAL DE ESPAÑA, 4.ª parte: RUTAS DE INVIERNO de OpenStreetMap —esquí de travesía, raquetas y fondo con nombre— dentro de «⛰ Montaña» y sus casillas, en archivo aparte invierno.json (ODbL); índices geo/ regenerados).
//   Arreglo: los grupos de la montaña van en y.gg (el índice geo/ de la v1.79 los pisaba en y.g y fallaban su ficha y sus filtros).
// Antes v1.85 (2026-12-03, E-114 REPASO GENERAL DE ESPAÑA, 3.ª parte: CAMPINGS Y ÁREAS de OpenStreetMap que faltaban en la pernocta («gratis» solo si OSM lo dice; servicios, estrellas, capacidad y horario en la ficha); datos.json v49 e índices geo/ regenerados).
// Antes v1.84 (2026-12-03, E-114 REPASO GENERAL DE ESPAÑA, 2.ª parte: CAPAS NUEVAS 🧗 «Escalada (zonas)» —zonas de escalada de OpenStreetMap con sus vías y grados, enlace a OpenClimbing.org; las que no tienen datos, ocultas por defecto con casilla— y 🚿 «Duchas» de OpenStreetMap —gratis o de pago, precio, agua caliente y horario—; escalada.json nuevo, capas.json con duchas e índices geo/ regenerados).
// Antes v1.83 (2026-12-03, E-114 REPASO GENERAL DE ESPAÑA, orden de Rafael 14:57: con OpenStreetMap a 2026-12-03, ferratas y barrancos que faltaban, cuevas de OSM con más de 100 m o 50 m que estaban ocultas ahora visibles y algunas nuevas, 5 abrigos/yacimientos ocultados sin interés deportivo, ducha, precio y horario en las fichas de pernocta; datos.json v48 e índices geo/ regenerados).
// Antes v1.82 (2026-12-03, E-114: CONTADOR DE VISITAS visible otra vez —«Visitas: N» en la bienvenida también cuando se abre sola, y el último número leído si goatcounter.com está bloqueado por un filtro de anuncios o no hay cobertura—).
// Antes v1.81 (2026-12-03, E-114: cavidades del «Inventario de Cavidades en Espacios Naturales Protegidos» del Principado de Asturias —SITPA-IDEAS, CC BY 4.0, inventario de la FESPA con la Universidad de Oviedo; solo > 100 m de desarrollo o > 50 m de desnivel— en la tabla de España (datos.json v47), con su plano oficial; botón «SITPA-IDEAS» en los enlaces; índices geo/ regenerados).
// Antes v1.80 (2026-12-03, E-114: 13 cuevas de IRLANDA de la base de datos de karst de Geological Survey Ireland —CC BY 4.0; solo las de más de 100 m de desarrollo o 50 m de desnivel según el propio GSI— en la capa normal de cuevas de fuera de España; las de OSM repetidas, quitadas; índices geo/ regenerados).
// Antes v1.79 (2026-12-03, E-114, orden de Rafael 2026-12-02 17:01: FILTRO POR PAÍS → PROVINCIA / REGIÓN → MUNICIPIO para todas las capas —España y fuera de España—, con búsqueda de municipio y contador; índices geo/ calculados sin conexión con Natural Earth y geoBoundaries; el municipio sale también en la ficha).
// Antes v1.78 (2026-12-02, E-114: cuevas del catálogo oficial «Cuevas y cavidades de La Rioja» —IDErioja, CC BY 4.0, datos del Grupo Espeleológico Cameros; solo > 100 m de recorrido o > 50 m de desnivel, sin turísticas, minas ni galerías artificiales— en la tabla de España (datos.json v46), con su croquis oficial; botón «IDErioja» en los enlaces).
// Antes v1.77 (2026-12-02, E-114: cuevas del catastro de la Regione Autonoma della Sardegna —SIRA, CC BY 4.0, datos de la Federazione Speleologica Sarda; solo las de más de 100 m en planta según el dibujo oficial, sin turísticas— en la capa normal de cuevas de fuera de España; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.76 (2026-12-02, E-114: cuevas del «Catasto cavità naturali» de la Regione Emilia-Romagna —WFS oficial, CC BY 4.0, solo > 100 m de desarrollo o > 50 m de desnivel, sin destruidas, ocluidas ni las turísticas Onferno y Tanaccia; una fila por cueva— en la capa normal de cuevas de fuera de España; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.75 (2026-12-02, E-114: cuevas del catastro de la Regione del Veneto —«Grotte. PTRC 2020», WFS oficial, IODL 2.0, solo > 100 m de desarrollo o > 50 m de desnivel, sin la turística Cogol dei Siori— en la capa normal de cuevas de fuera de España; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.74 (2026-12-02, E-114: cuevas del Catasto Speleologico de la Regione Liguria —WFS oficial, CC BY 4.0, solo > 100 m de desarrollo o > 50 m de desnivel, sin las turísticas de Toirano— en la capa normal de cuevas de fuera de España; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.73 (2026-12-02, E-114: 213 cuevas de «Jaskinie Polski» del Polish Geological Institute – NRI (PIG-PIB) —WFS oficial, solo > 100 m de longitud o > 50 m de desnivel— en la capa normal de cuevas de fuera de España, con la atribución del PIG-PIB en cada ficha; las de OSM repetidas a < 150 m, quitadas. OK de Rafael 2026-12-02 06:06).
// Antes v1.72 (2026-12-02, E-114: cuevas del Catasto delle cavità naturali del Lazio (Regione Lazio; CC BY 4.0) —solo > 100 m de desarrollo o > 50 m de desnivel, sin turísticas; posición aproximada en celda de 250 m, o la boca de OSM si coincide el nombre— en la capa normal de cuevas de fuera de España. La v1.69 de Polonia sigue sin publicar).
// Antes v1.71 (2026-12-02, E-114: cuevas de la JESO de la AOPK ČR (Chequia; CC BY 4.0) —solo > 100 m de desarrollo o > 50 m de desnivel, sin turísticas ni destruidas, con su ficha oficial— en la capa normal de cuevas de fuera de España; las de OSM repetidas (a < 25 m, o a < 150 m con nombre parecido) quitadas. La v1.69 de Polonia sigue sin publicar).
// Antes v1.70 (2026-12-02, E-114: 308 cuevas del «Atlas du Karst Wallon» del SPW (Valonia, Bélgica; CC BY 4.0) —solo > 100 m de desarrollo o > 50 m de desnivel, con su ficha oficial— en la capa normal de cuevas de fuera de España; las de OSM repetidas (a < 25 m, o a < 150 m con nombre parecido) quitadas. La v1.69 de Polonia sigue sin publicar).
// Antes v1.68 (2026-12-01, E-114: 120 cuevas del CATASTO DELLE GROTTE de la Provincia autonoma di Trento —CC BY 4.0, solo > 100 m de desarrollo o > 50 m de desnivel— en la capa normal de cuevas de fuera de España; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.67 (2026-12-01, E-114: 704 cuevas del CATASTO SPELEOLOGICO REGIONALE del Friuli Venezia Giulia —IODL 2.0, solo > 100 m de desarrollo o > 50 m de desnivel— en la capa normal de cuevas de fuera de España, con su ficha oficial; las de OSM repetidas a < 150 m, quitadas).
// Antes v1.66 (2026-12-01, E-115 F1b-2: el buscador encuentra la montaña y los refugios de fuera de España aunque su celda no esté bajada —cc-by-sa/eu-nombres.json—; al elegir uno se baja su celda y se abre la ficha).
// Antes v1.65 (2026-12-01, E-115 F1b: ⛰ montaña de Camptocamp y 🛖 refugios de Refuges.info también FUERA DE ESPAÑA —46 países de Europa, sin Rusia ni Turquía—, por celdas de 2° que se bajan al acercarse (zoom ≥ 7), en las mismas casillas y capas CC BY-SA aparte).
// Antes v1.64 (2026-11-30, E-126: cuevas del MATIENZO CAVES PROJECT con su permiso —solo >100 m de desarrollo o >50 m de profundidad, como pidió Juan Corrin—, en la capa normal de cuevas, con crédito y enlaces; sus poligonales dentro de cada cueva al acercarse o al abrir la ficha, sin capa ni casilla). Antes v1.63 (2026-11-30, E-124: FUERA DE ESPAÑA IGUAL QUE ESPAÑA — burbujas agrupadas por cercanía que se dividen al acercarse, celdas visibles y vecinas sin pantalla vacía, mismos iconos, colores y filtros que España, sin casilla aparte y en el buscador). Antes v1.62 (2026-11-29): v1.61 (E-114b barrancos de Europa de OpenCanyon, E-114a cuevas sin información ocultas) + E-111 F3 de la v1.59 (fuera de España, el resto de Europa: 45 países, sin Rusia ni Turquía). Antes:
// Mapa de actividades v1.61 (2026-11-29, E-114b: capa APARTE «Barrancos de Europa» de OpenCanyon —CC BY-NC-SA 4.0, mapa siempre no comercial (Rafael)— con los filtros de barrancos). Antes:
// Mapa de actividades v1.60 (2026-11-29, E-114a: cuevas de España sin topografía ni datos —solo catálogo— OCULTAS POR DEFECTO, casilla «Cuevas sin información»; criterio de Rafael). Antes:
// Mapa de actividades v1.58 (2026-11-29, E-111 F2: fuera de España también Italia, Suiza, Austria, Eslovenia y Alemania). Antes v1.57 (2026-11-29, E-111 F1: FUERA DE ESPAÑA — Portugal, Andorra y Francia con datos de OpenStreetMap (cuevas, ferratas, barrancos, refugios guardados y libres, campings, áreas AC, vaciado, agua y esquí de travesía), por celdas que se bajan al acercarse; burbujas con el número de puntos de cada celda desde lejos). Antes v1.56 (2026-11-29, E-113: en Android sin instalación directa, botón «Abrir en Chrome» para cuando no hay menú ⋮ —mapa abierto dentro de otra app—; la hoja se actualiza si Chrome ofrece instalar; contador público también con el contador de la página). Antes v1.55 (2026-11-29, E-112: GUARDAR EL MAPA casi obligatorio —botón grande en la bienvenida, franja naranja de recordatorio hasta que se guarde, hoja con los pasos según el dispositivo: instalar como app, iPhone/iPad, navegadores dentro de otras apps, marcadores—). Antes v1.54 (2026-11-29, E-110: BIENVENIDA con todo lo que hay ahora —vuelve a salir una vez— y BOTÓN 🌐 DE IDIOMA: traducción automática con el Traductor de Google (solo si el usuario lo elige; la página se abre por translate.goog), aviso en el idioma del navegador dentro de la bienvenida). Antes v1.53 (2026-11-29, E-109: estadísticas ENCENDIDAS —código de GoatCounter «mapa-actividades»—). Antes v1.52 (2026-11-29, E-102: estadísticas de visitas sin cookies con GoatCounter —estadisticas.js—: visitas, fichas abiertas, búsquedas elegidas y Compartir; contador público en «ⓘ»; «Actualizado el … · N puntos»). Antes v1.51 (2026-11-28, E-101: CAPAS CC BY-SA APARTE —⛰ montaña de Camptocamp.org: esquí de travesía, raquetas, alpinismo/crestas/hielo y escalada; 🛖 refugios libres de Refuges.info— en archivos propios cc-by-sa/*.json con su licencia, que se bajan al encenderlas y se guardan con «Guardar zona»; enlace al BOLETÍN DE ALUDES oficial en las fichas de nieve). Antes v1.50 (2026-11-28, E-097: parking DEMASIADO LEJOS de la actividad = descartado —límite en línea recta por tipo: barrancos, cuevas y refugios 15 km, ferratas 6 km— al marcarlo y al enviarlo; BIENVENIDA de una pantalla la primera vez, que luego se abre con «ⓘ» en la franja de arriba). Antes v1.49 (2026-11-28, E-096: buscador en una franja fina arriba —nada flotando sobre el mapa—, botón «Compartir» el mapa siempre visible y «Compartir» en cada ficha con enlace que abre esa ficha (?id=) o ese punto (?ll=)). Antes v1.48 (2026-11-28, E-079: PROPUESTAS de los usuarios sin datos personales —parking de barrancos, cuevas y ferratas (inicio y fin), sitio de pernocta nuevo o corrección de uno a < 100 m con tipo, pago, servicios y descripción—, recuadro de confirmación con resumen y minimapa, envío a un Google Form con campo trampa, límite por dispositivo y cola sin cobertura, «Mis propuestas»; E-073: tabla v44 con gratis/pago de 51 áreas AC de las tandas 1–12).
// Mapa de actividades v1.47 (2026-11-28, E-092: 9 sitios de pernocta de Park4Night aprobados por Rafael en la tabla v43 —solo nombre, coordenadas y enlace; gratis/pago sin dato—; E-094: BUSCADOR GENERAL siempre visible encima del mapa —lupa arriba, también en «solo mapa»—, sin tildes ni mayúsculas y con erratas; sugerencias con icono y color del tipo; elegir = centrar y abrir la ficha; un pueblo = centrar allí y enseñar lo cercano; sin servicios externos).
// Mapa de actividades v1.46 (2026-11-28, E-093: fallos hallados probando en el realme — 235 barrancos SIN GRADO no se veían nunca (casilla «Sin dato» en Compromiso); el contador ya no pone «0» de una capa apagada; el service worker ya no borra al actualizarse la copia sin cobertura guardada por «Guardar zona» y por las capas de agua/servicios).
// Mapa de actividades v1.45 (2026-11-28, E-073: capas aparte de AGUA y de SERVICIOS furgo/AC de OpenStreetMap en capas.json —se descargan al encenderlas—; los 46 puntos de servicio salen de la pernocta (tabla v42); E-087: la ficha va en un panel propio y ya no se cierra sola; E-088: tres vistas —mapa y filtros, solo mapa, solo filtros—).
// Mapa de actividades v1.44 (2026-11-27, E-077: sin LEEME publicado, página de condiciones de uso, meta noai; código y datos iguales que la v1.43).
// Mapa de actividades v1.43 (2026-11-26, E-072: solo datos — +46 puntos de servicio GRATIS de OpenStreetMap para autocaravanas/furgonetas (vaciado y a veces agua; pernocta no confirmada), tabla v41; código igual que la v1.42).
// Mapa de actividades v1.42 (2026-11-26, E-056: solo datos — campings de los registros oficiales de Mallorca y Menorca, tabla v40; código igual que la v1.41).
// Mapa de actividades v1.41 (2026-11-26, E-070: ENLACES DE LAS FUENTES ARRIBA en cada ficha, como botones cortos con nombre (Infobarrancos, Descente-Canyon, OpenCanyon, Karsteau, Viana, Wikiloc…); en barrancos de Infobarrancos, botón «Wikiloc» el primero (directo si el mapa lo trae; si no, a la ficha de Infobarrancos, que no se puede leer automáticamente); tabla v39: ~338 simas de Wikidata sin datos VISIBLES).
// Mapa de actividades v1.40 (2026-11-26, E-069: botón «Solo pernocta gratis» de un toque; Wikiloc de Infobarrancos primero en la ficha; E-066: cuevas de Wikidata con el criterio de Rafael y Karsteau del Pirineo francés; tabla v38). Antes: Mapa de actividades v1.39 (2026-11-25 21:27, E-056: solo datos, tabla v37 — campings del registro de alojamientos turísticos de la Comunidad de Madrid). Antes: Mapa de actividades v1.38 (2026-11-25 20:27, E-056: solo datos, tabla v36 — campings del registro de turismo de Galicia, REAT). Antes: Mapa de actividades v1.37 (2026-11-25 19:30, E-056: solo datos, tabla v35 — campings del registro de la Región de Murcia). Antes: Mapa de actividades v1.36 (2026-11-25 18:30, E-067: solo datos, tabla v34 — PRUG de Picos en Cantabria, Decreto 57/2026, y 25 topografías de Wikimedia Commons). Antes: Mapa de actividades v1.35 (2026-11-25 17:45, E-067: solo datos, tabla v33 — Catálogo Andaluz de Cavidades 2000, FAE/REDIAM, CC BY 4.0). Antes: Mapa de actividades v1.34 (2026-11-25 16:35, E-067: solo datos, tabla v32 — Karsteau (FFS) y PRUG de Picos en Castilla y León). Antes: Mapa de actividades v1.33 (2026-11-25 15:28, E-067: solo datos, tabla v31 — normativa del P.N. de los Picos de Europa, PRUG Decreto 21/2026 de Asturias). Antes: Mapa de actividades v1.32 (2026-11-25 14:36, E-067: solo datos, tabla v30 — Catálogo de Cuevas de la Comunitat Valenciana, GVA CC BY; nota del Decreto 65/2006).
// Mapa de actividades v1.31 (2026-11-25 14:30, E-067: solo datos, tabla v29 — normativa del P.N. de Ordesa y Monte Perdido como restricciones).
// Mapa de actividades v1.30 (2026-11-25 13:25, E-067: solo datos, tabla v28 — lista oficial completa de Tenerife: resolución del Cabildo E2024003725).
// Mapa de actividades v1.29 (2026-11-25 12:26, E-067: solo datos, tabla v27 — normativa oficial como restricciones: Guara, Torrent de Pareis y Tenerife).
// Mapa de actividades v1.28 (2026-11-25 11:36, E-067: solo datos, tabla v26 — ferratas de Camptocamp.org (CC BY-SA 3.0): 15 nuevas, 8 unidas, 10 parkings desde sus puntos de acceso).
// Mapa de actividades v1.27 (2026-11-25 11:30, E-067: solo datos, tabla v25 — cuevas del Alto Asón de Karstexplo (CC BY-SA 4.0): 1.378 nuevas C-KX (552 visibles), 34 unidas, 86 con topografía en PDF).
// Mapa de actividades v1.26 (2026-11-25, E-067: barrancos de OpenCanyon.org —CC BY-NC-SA 4.0—: parkings de entrada y salida, inicio y fin del barranco, graduación y tiempos donde faltaban, 422 barrancos nuevos; E-062: criterio de calidad de la furgoneta ya aprobado por Rafael, sin «propuesta»). Antes: v1.25 (2026-11-25, E-066 y E-067: cuevas solo de fuentes espeleológicas —las de OSM sin fuente, ocultas—, + catálogo de cavidades de Navarra (IDENA, CC BY 4.0) con su topografía, TODOS los enlaces del Espeleoclub Viana; «📍 Marcar parking»: marcador en tu GPS que se arrastra con el dedo, «✔ Confirmar», «Cancelar» y «↩ Deshacer»). Antes: v1.24 (2026-11-25 09:32: solo datos, tabla v22 — Registre de Turisme de Catalunya, Generalitat, dades obertes: 294 campings y áreas AC unidos a los que ya estaban, 0 nuevos). Antes: v1.23 (2026-11-25 08:28: solo datos, tabla v21 — Registro de Turismo de Andalucía y campings de Euskadi, CC BY 4.0: 79 unidos, 31 nuevos). Antes: v1.22 (2026-11-25 07:50: solo datos, tabla v20 — campings de los registros oficiales de la Comunitat Valenciana y de Navarra, CC BY 4.0: 136 unidos). Antes: v1.21 (2026-11-25 06:32: solo datos, tabla v19 — campings del Registro de campings turísticos de Aragón, Aragón Open Data, CC BY 4.0: 92 unidos). Antes:
// Mapa de actividades v1.20 (2026-11-25 05:25: solo datos, tabla v18 — campings del Registro de Turismo de Castilla y León, CC BY 4.0). Antes:
// Mapa de actividades v1.19 (2026-11-25 03:30: solo datos, tabla v17 — 12 de las 27 cavidades del Espeleoclub Viana sin punto ubicadas: topos de Viana en 9 cuevas existentes y 3 nuevas con la boca del GPX del club). Antes v1.18 (2026-11-25 01:45: E-063 parte 2 — TODAS las topografías de cada cueva aunque se repitan, varias fuentes = varios enlaces, Espeleoclub Viana primero y después Matienzo Caves Project y G.E.C.; cabecera con el número de topografías). Antes v1.17 (2026-11-25 00:52: E-063 topografías y accesos de cuevas —Espeleoclub Viana, solo enlaces—; E-062 pernocta con furgoneta por calidad —propuesta—; E-064 filas ocultas por la actualización mensual). Antes v1.16 (2026-11-25 00:00: + REFUGIOS —tipo nuevo, magenta, filtro libres/guardados/cerrados/sin dato—: 14 del My Maps «Refugios de Castilla-La Mancha ++» con su inicio a pie como parking y 1.410 del resto de España de OSM; enlaces a los 2 My Maps de pernocta que no se pueden descargar). Antes v1.15 (2026-11-24 23:55, E-065 y E-062.3/4: DOS PARKINGS en barrancos —superior/inicio e inferior/salida—, cada uno con su icono en el mapa, su origen y su «Cómo llegar»; marcar/corregir eligiendo superior o inferior con aviso visible y botón Cancelar; textos largos del panel plegados). Antes v1.14 (2026-11-24 20:35: botón «Marcar / corregir parking» en cada barranco y ferrata —se toca el mapa donde se aparca—, guardado en este móvil y exportable en CSV para pegarlo en la tabla online y que llegue a todos; decisión d de Rafael). Antes v1.13 (2026-11-24 20:30: MAPA BASE DE ESPAÑA SIN COBERTURA, archivo PMTiles propio mapa-base/espana.pmtiles —OpenStreetMap vía Protomaps, ODbL—, zoom 0–9 con Canarias y Baleares, dibujado con protomaps-leaflet; se descarga una vez con el botón y se usa solo cuando no hay conexión o si se elige en el selector de capas). Antes v1.12 (2026-11-24 19:27: datos tabla v13, parkings de OpenStreetMap QUITADOS por no fiables —corrección de Rafael—; parking solo de fuentes con punto propio, con su origen; enlace «Buscar en Wikiloc»). Antes v1.11 (2026-11-24 18:35: datos tabla v12, V/A/C, tiempos, combinación y parking de Descente-Canyon también en 129 barrancos de Francia, Portugal y Andorra). Antes v1.10 (2026-11-24 17:25: datos tabla v11, 5 barrancos repetidos de Descente-Canyon unidos a su ficha de Infobarrancos y unión equivocada Uixo I/II corregida; 2026-11-24 16:40: datos tabla v10, V/A/C, compromiso, tiempos, combinación y parking de Descente-Canyon en barrancos de España; 2026-11-24 13:23: datos tabla v9, parking OSM aproximado en 1.206 barrancos/ferratas; 2026-11-24 11:04: buscar alrededor de mí o de un punto, radio 5–100 km, lista por distancia; v1.6 parking OSM aproximado en la ficha; antes v1.5 desplegables Comunidad/país y Provincia) — E-056 (2026-11-24). Datos: datos.json (por defecto) o la URL de ?datos=
// (sirve también el CSV de la Google Sheet «publicada como CSV»: misma cabecera que la tabla v2).
'use strict';
const DATOS_PARAM = new URLSearchParams(location.search).get('datos'), DATOS_URL = DATOS_PARAM || 'datos.json';
const COL = {verde:'#2e9e4f',azul:'#2f6fd0',rojo:'#d23a2f',morado:'#8a3fc4',negro:'#111',gris:'#8a8f8c'};
const PCOL = {ac:'#e08a00',cam:'#a0632a',nat:'#3aa6a0'}, CUEVA = '#4a4f55', REFU = '#c2185b', NORD = '#0097a7', ALP = '#1f2a7a';   // v3.42: NORD = esquí nórdico (turquesa)   // v3.70: ALP = esquí alpino (añil oscuro, para no confundirlo con el azul de las rutas de travesía)
const LV = ['I','II','III','IV','V','VI'], LVC = {I:'verde',II:'verde',III:'azul',IV:'rojo',V:'morado',VI:'negro'};
const KS = ['K1','K2','K3','K4','K5','K6',''], KC = {K1:'verde',K2:'verde',K3:'azul',K4:'rojo',K5:'morado',K6:'negro','':'gris'};
const CSVMAP = {tipo:'t',zona_provincia:'zona',parking_lat:'plat',parking_lon:'plon',compromiso_I_VI:'lv',t_aprox_min:'ta',t_actividad_min:'td',t_retorno_min:'tr',combinacion_coches:'comb',restricciones:'restr',pernocta_tipo:'pt',pago:'pg',descripcion:'desc',provincia:'prov',comunidad:'ccaa',parking_nota:'pnota',parking_fuente:'pfu',enlace_fuente:'url',enlace_caudales:'caudal'};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const encA = (...a) => esc(JSON.stringify(a));   // v2.20: argumentos de data-a (JSON escapado para atributo)
const num = v => { if (v == null || v === '') return null; const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };

// ---------- interfaz de filtros ----------
$('lv').innerHTML = LV.map(l => `<label><input type="checkbox" class="lv" value="${l}" checked><span class="dot" style="background:${COL[LVC[l]]}"></span>${l}</label>`).join('') + `<label title="Barrancos sin grado de compromiso en la fuente"><input type="checkbox" class="lv" value="?" checked><span class="dot" style="background:${COL.gris}"></span>Sin dato</label>`;   // E-093 (v1.46): antes los barrancos sin grado no se veían nunca
$('kk').innerHTML = KS.map(k => `<label><input type="checkbox" class="k" value="${k}" checked><span class="dot" style="background:${COL[KC[k]]}"></span>${k || 'sin K'}</label>`).join('');
$('vmax').innerHTML = '<option value="">Cualquiera</option>' + [1,2,3,4,5,6,7].map(v => `<option>${v}</option>`).join('');
$('amax').innerHTML = $('vmax').innerHTML;
// v2.32 (Rafael 2026-12-06 08:40–08:41): rápel máximo como RANGO escrito a mano «desde __ m» «hasta __ m» (sustituye al desplegable de la v2.26).
// Vacías = sin límite; si «desde» > «hasta» se avisa y no se filtra por rápel; los barrancos sin dato salen salvo «Ocultar…».
function rapRango() { let d = num($('rdesde').value), h = num($('rhasta').value); if (d != null && d < 0) d = null; if (h != null && h < 0) h = null;
  const mal = d != null && h != null && d > h; const av = $('rAviso'); if (av) av.hidden = !mal; return mal ? [null, null] : [d, h]; }
// ---------- E-114 v2.42 (Rafael 2026-12-07 07:36–07:39): FILTROS NUMÉRICOS MÁS FINOS ----------
// Cada rango en metros (rápel máximo; desnivel, desarrollo y pozo más largo de las cuevas) lleva, además de las casillas «desde/hasta»,
// dos BARRAS que se mueven de 1 en 1 (barra «desde» del todo a la izquierda = sin mínimo; «hasta» del todo a la derecha = sin máximo;
// la casilla admite cualquier número, también por encima del final de la barra). En cuanto hay un número, debajo sale la LISTA de los
// puntos que cumplen TODOS los filtros y tienen el dato en ese rango: caja de alto limitado con scroll propio y botón «Ampliar / Reducir»;
// tocar un elemento abre su ficha y centra el mapa. Fuera de España: barrancos de OpenCanyon cargados sí; cuevas, solo en el mapa al acercar.
var NF_YB = [], NF_MON = false, NF_IT = {}, NF_SIG = {};
var NF = [
  {id: 'r', D: 'rdesde', H: 'rhasta', t: 'b', cap: 200, que: 'barrancos', lab: 'Rápel máximo', v: p => p.rm},
  {id: 'cpr', D: 'cprD', H: 'cprH', t: 'c', cap: 1500, que: 'cuevas', lab: 'Desnivel / profundidad', v: p => cvP(p).pr},
  {id: 'cde', D: 'cdeD', H: 'cdeH', t: 'c', cap: 5000, que: 'cuevas', lab: 'Desarrollo', v: p => cvP(p).de},
  {id: 'cpz', D: 'cpzD', H: 'cpzH', t: 'c', cap: 300, que: 'cuevas', lab: 'Pozo más largo', v: p => cvP(p).pz}];
function nfMonta() {
  if (NF_MON) return true; if (!$('rdesde') || !$('side')) return false; NF_MON = true;
  for (const f of NF) {
    const fila = $(f.D) && $(f.D).closest('.rrango'); if (!fila) continue;
    const w = document.createElement('div'); w.className = 'nfw';
    w.innerHTML = `<label class="nfs"><span>desde</span><input type="range" id="${f.id}SlD" min="0" max="${f.cap}" step="1" value="0" aria-label="${esc(f.lab)} desde (barra de 1 en 1 m)"></label>` +
      `<label class="nfs"><span>hasta</span><input type="range" id="${f.id}SlH" min="0" max="${f.cap}" step="1" value="${f.cap}" aria-label="${esc(f.lab)} hasta (barra de 1 en 1 m)"></label>` +
      `<div id="${f.id}Lis" class="nfl" hidden></div>`;
    fila.after(w);
    const sD = $(f.id + 'SlD'), sH = $(f.id + 'SlH');
    // v4.71: al arrastrar (f.arr) el tope no se mueve; el tope ampliado (f.top) se olvida al teclear en la casilla.
    for (const c of [f.D, f.H]) $(c).addEventListener('input', () => { f.top = 0; });
    // La barra escribe en su casilla ANTES de que el «input» llegue a #side (que llama a aplicar()).
    sD.addEventListener('input', () => { f.arr = 1; $(f.D).value = +sD.value > 0 ? sD.value : ''; });
    sH.addEventListener('input', () => { f.arr = 1; $(f.H).value = +sH.value < +sH.max ? sH.value : ''; });
  }
  $('side').addEventListener('click', e => {
    const b = e.target.closest('.nfamp');
    if (b) { const L = $(b.dataset.nf + 'Lis'), big = L.dataset.big !== '1'; L.dataset.big = big ? '1' : '';
      const bx = L.querySelector('.nfbox'); if (bx) bx.classList.toggle('big', big);
      b.textContent = big ? '⤡ Reducir' : '⤢ Ampliar'; b.setAttribute('aria-expanded', String(big)); return; }
    const el = e.target.closest('.nfi'); if (el) nfAbre(el); });
  $('side').addEventListener('keydown', e => { const el = e.target.closest && e.target.closest('.nfi');
    if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); nfAbre(el); } });
  return true;
}
function nfAbre(el) {
  const x = (NF_IT[el.dataset.nf] || [])[+el.dataset.k]; if (!x) return;
  if ($('app').classList.contains('m-filtros')) ponModo('normal', false);   // como la lista de «cerca»
  if (x.y) abreFicha(fichaY(x.y), [x.y.la, x.y.lo], null); else fichaDe(x.p);
  setTimeout(() => { map.invalidateSize(); map.setView(FICHA_LL, Math.max(map.getZoom(), 13)); }, 80);
}
function nfPinta() {
  if (!NF || !nfMonta()) return;
  for (const f of NF) {
    const sD = $(f.id + 'SlD'), sH = $(f.id + 'SlH'), L = $(f.id + 'Lis'); if (!sD || !sH || !L) continue;
    if (!f.mx && P.length) { let m = 0; for (const p of P) if (p.t === f.t) { const v = f.v(p); if (v != null && v > m) m = v; }
      f.mx = Math.max(10, Math.min(f.cap, Math.ceil(m))); sD.max = sH.max = f.mx; }
    let d = num($(f.D).value), h = num($(f.H).value); if (d != null && d < 0) d = null; if (h != null && h < 0) h = null;
    if (!f.arr && d == null && h == null) f.top = 0;
    const mx = f.arr ? +sH.max : Math.max(f.mx || f.cap, Math.ceil(d || 0), Math.ceil(h || 0), f.top || 0); f.top = mx; f.arr = 0; sD.max = sH.max = mx; sD.value = d == null ? 0 : Math.min(d, mx); sH.value = h == null ? mx : Math.min(h, mx);
    if ((d == null && h == null) || (d != null && h != null && d > h)) { if (!L.hidden) { L.hidden = true; L.innerHTML = ''; } NF_SIG[f.id] = ''; NF_IT[f.id] = []; continue; }
    const it = [], ok = v => v != null && (d == null || v >= d) && (h == null || v <= h);
    for (const p of VIS) if (p.t === f.t) { const v = f.v(p); if (ok(v)) it.push({v, n: p.n || '', z: p.pr || p.z || '', p}); }
    if (f.t === 'b') for (const j of NF_YB) { const y = Y[j]; if (y && ok(y.rm)) it.push({v: y.rm, n: y.n || '', z: [y.pr, y.cc].filter(Boolean).join(', '), y}); }
    it.sort((a, b) => a.v - b.v || a.n.localeCompare(b.n, 'es'));
    const big = L.dataset.big === '1', sig = [d, h, big, it.length, it.length ? it[0].n + it[it.length - 1].n : ''].join('|');
    NF_IT[f.id] = it; if (sig === NF_SIG[f.id] && !L.hidden) continue; NF_SIG[f.id] = sig;
    const M = 300;
    L.innerHTML = `<div class="nfh"><span><b>${it.length.toLocaleString('es-ES')}</b> ${f.que} en el rango</span><button type="button" class="nfamp" data-nf="${f.id}" aria-expanded="${big}">${big ? '⤡ Reducir' : '⤢ Ampliar'}</button></div>` +
      `<div class="nfbox${big ? ' big' : ''}" role="list">` + (it.length ? it.slice(0, M).map((x, k) =>
        `<div class="nfi" role="listitem" tabindex="0" data-nf="${f.id}" data-k="${k}">${esc(x.n || '(sin nombre)')} · <b>${x.v.toLocaleString('es-ES')} m</b>${x.z ? ' · <small>' + esc(x.z) + '</small>' : ''}</div>`).join('') +
        (it.length > M ? `<small class="nfmas">… y ${(it.length - M).toLocaleString('es-ES')} más: afina el rango</small>` : '')
        : `<small class="nfmas">Ninguno con estos filtros.</small>`) + '</div>' +
      (f.t === 'c' ? '<small class="nfmas">Lista de las cuevas de España; fuera de España se filtran en el mapa al acercar.</small>' : '');
    L.hidden = false;
  }
}
function rapOk() { const [d, h] = rapRango(), s = $('rSin').checked; return v => v == null ? !s : (d == null || v >= d) && (h == null || v <= h); }

// ---------- E-114 v2.34 (Rafael 2026-12-06 08:43): FILTROS DE CUEVAS ----------
// Los datos se sacan de los textos que ya publica cada fuente (catálogos con «Desarrollo 513 m. Profundidad 203 m.», «28 m de recorrido y 3 m
// de desnivel», «hace falta: cuerdas», «Sifones: 1», «Topografía: …», campo de topografía, restricciones…). Lo que no dice el texto = sin dato.
// La cuerda se ESTIMA si no lo dice: sima de ≥ 10 m de desnivel → sí; cueva (no sima) de ≤ 5 m de desnivel → no (y la ficha lo avisa).
// cuevas-reglas-v3b: extractor de MEDIDA UNIFICADO cliente↔generador (MISMO algoritmo que herramientas/cuevas_metricas.py):
// cifra REAL anclada a término (desarrollo/profundidad/pozo), ES/FR/PT, EN AMBOS ÓRDENES (término→número y número→término),
// con separador de miles (punto o espacio/nbsp) y decimal con coma. Exige unidad «m», así que NO cuentan años/fechas; tampoco
// cifras negadas («sin desarrollo…»), «no consta», «desconocido» ni el cero. Es el RESPALDO de texto para fichas sin campo
// numérico estructurado; el paquete servido usa _cde/_cpr/_cpz (agnóstico al idioma). Respaldo ES/FR/PT a extinguir (ver importador).
// cuevas-reglas-v3c: la cifra ENTERA va anclada por los dos lados (no detrás de dígito/punto/coma ni seguida de dígito), así «10.5 m de
// desarrollo» = 10,5 (antes cogía el sufijo «5»); decimal con coma O punto (punto seguido de 3 cifras = miles, convención ES/FR/PT).
const CVN = '(?<![\\d.,])(\\d{1,3}(?:[.\\u00a0\\u202f ]\\d{3})+(?!\\d)|\\d+(?:[.,]\\d+)?)(?![\\d.,]\\d)';
// Calificadores permitidos entre término y cifra («Longitud total ~5.150 m», «desarrollo aprox. 300 m»); signo opcional («Desnivel: -120 m»).
const CVQ = '(?:(?:total|totale|aprox(?:imad[oa]s?)?\\.?|approx\\.?|environ|cerca\\s+de|unos|unas|ca\\.|~|≈)\\s*)*';
const CVSG = {de: '', pr: '[+\\u2212-]?', pz: ''};   // signo solo en desnivel/profundidad («Desnivel -14 m»); en pozo/desarrollo no se amplía
// Orden número→término: unidad SIN punto final, para que «Desarrollo 134 m. Desnivel …» no dé desnivel=134 (la cifra de otra frase).
const CVUNIB = '(?:m|metros?|m[eè]tr[eo]s?|metri)';
const CVUNI = '(?:m|metros?|m[eè]tr[eo]s?|metri)\\.?';
const CVNEG = '(?:sin|sem|sans|senza|no|non|n[ãa]o)\\s+';
const CVT = {de: '(?:desarrollo|desenvolvimento|d[eé]veloppement|recorrido|recorregut|percurso|longitud|longitude|longueur|comprimento|extens[ai][oó]n|extens[ãa]o|lunghezza)',
             pr: '(?:profundidad|profundidade|profondeur|desnivel|desnivell|desn[íi]vel|d[eé]nivel[ée]?e?|dislivello|profondit[àa])',
             pz: '(?:pozos?|puits|pozzo|sima|shaft|pitch)'};
const CVTOPE = {de: 1e6, pr: 3000, pz: 1000}, CVRE = {};
for (const k in CVT) CVRE[k] = [new RegExp('\\b(' + CVNEG + ')?(?:' + CVT[k] + ')\\s*:?\\s*(?:de\\s+|of\\s+|d[eo]\\s+)?' + CVQ + CVSG[k] + CVN + '\\s*' + CVUNI + '\\b', 'gi'),
                                new RegExp(CVN + '\\s*' + CVUNIB + '\\s+(?:de\\s+|of\\s+|d[eo]\\s+)?(' + CVNEG + ')?(?:' + CVT[k] + ')\\b', 'gi')];
// cuevas-reglas-v3c: desnivel MIXTO «Desnivel: +30/-50 m» = 80 (rango total) en cvMide, cvSaca Y el generador (antes 80 solo en cvSaca).
const CV_MIX = /(?<!\w)(?:desnivel|desnivell|desn[íi]vel|d[eé]nivel[ée]?e?|dislivello)\s*:?\s*\+\s*(\d+(?:[.,]\d+)?)\s*\/\s*[\u2212-]\s*(\d+(?:[.,]\d+)?)\s*m\b/i;
// cuevas-reglas-v3c: CAMPO estructurado validado con la MISMA regla en todos los caminos (bloques _cde/_cpr/_cpz o datos.json completo
// m_de/m_pr/m_pz): número > 0 y ≤ tope; si no, null (desconocido ≠ 0). Prioridad _c* (normalizado por el generador) y, si falta, m_*.
function cvCampo(v, k) { const n = typeof v === 'number' ? v : cvNum(v); return n != null && n > 0 && n <= CVTOPE[k] ? n : null; }
function cvEst(o, k) { const a = cvCampo(o['_c' + k], k); return a != null ? a : cvCampo(o['m_' + k], k); }
function cvMide(txt) { txt = ' ' + String(txt || '') + ' '; const o = {};
  for (const k in CVRE) { let v = null;
    if (k === 'pr') { const mx = CV_MIX.exec(txt); if (mx) { const n = cvNum(mx[1]) + cvNum(mx[2]); if (n > 0 && n <= CVTOPE.pr) { o.pr = n; continue; } } }
    for (const [rgx, gneg, gnum] of [[CVRE[k][0], 1, 2], [CVRE[k][1], 2, 1]]) { rgx.lastIndex = 0; let m;
      while ((m = rgx.exec(txt))) { if (m[gneg]) continue; const n = cvNum(m[gnum]); if (n == null || !(n > 0) || n > CVTOPE[k]) continue; v = n; break; }
      if (v != null) break; }
    o[k] = v; }
  return o; }
const CV_CU = /hace falta: [^.]*cuerda|técnica vertical|\bSRT\b|con cuerda|\bcuerdas?\b/i, CV_AG = /sif[oó]n|sifones|(?<![a-záéíóúüñ])lagos?\b|\bsump|siphon|inundable|se inunda|neopreno|río subterráneo|\bbuceo\b|sumergid[ao]/i;
// v4.64 (Dot 2027-01-01 18:23): «No se necesita cuerda» es afirmación; «sin cuerda» suelto solo cuenta como «no hace falta» si la frase lo afirma;
// «Evitar entrar sin cuerda» o «Sin cuerda hay riesgo» piden cuerda; si es ambiguo, sin dato.
const CV_NOCU = /(?:\b(?:no (?:se )?(?:hacen? falta|necesitan?|requieren?|precisan?|es (?:necesari[ao]|precis[ao]))(?: de)?(?: usar| llevar)?(?: una)?|sin (?:necesidad de|precisar|necesitar)(?: usar| llevar)?(?: una)?) cuerdas?\b(?! (?:fija|instalad|en |para ))(?![^.;!?]*\b(?:pero|salvo|excepto)\b)|\bsin cuerdas?\b(?! (?:fija|instalad|en |para )))/gi;
// v4.62 (Dot 2027-01-01 17:23): «No entrar sin cuerda» o «Sin cuerda no se puede bajar» son prohibiciones, no «no hace falta cuerda».
const CV_SINPROH = /(?<![a-záéíóúüñ])(?:no|imposible|nunca|jam[aá]s|ni|prohibid[oa]|peligros[oa]|evit\p{L}*|riesgo)(?![a-záéíóúüñ])[^.;:,()!?]*$/iu;
const CV_SINPOST = /^\s*,?\s*(?:prohibid[oa]|peligros[oa](?!\s+(?:en caso|en [eé]poca|cuando|si|tras|despu[eé]s|con (?:crecida|lluvia|agua))(?!\p{L}))|no se (?:puede|debe)|no (?:es posible|bajar|entrar)|es (?:imposible|peligroso)|imposible|prohibido|(?:hay|existe|corres?) (?:riesgo|peligro))/i;
// v4.67 (Dot 2027-01-01 19:50): si la afirmación solo vale para una parte («solo hasta el primer pozo»), no prueba nada: sin dato.
const CV_PARTEPOST = /^[^.;!?]{0,40}?(?<!\p{L})(?:(?:s[oó]lo|solamente|[uú]nicamente)(?!\s+(?:(?:el|un|con)\s+)?(?:casco|frontal|luz|linterna|botas|calzado))|hasta (?:el|la) (?:primer[oa]?|segund[oa]|tercer[oa]?|cuart[oa]|quint[oa]|[uú]ltim[oa]|pozo|resalte))(?!\p{L})/iu;
const CV_PARTEANT = /(?<!\p{L})(?:s[oó]lo|solamente|[uú]nicamente)(?!\p{L})[^.;!?]*$/iu;
const CV_SINAF = /(?:(?:recorr|visit|accesib|accede|f[aá]cil|horizontal|practicable|pase[ao]|se (?:puede )?(?:entra|baja|anda|camina))[^.;:!?]{0,40}|sin pozos\s*(?:,|y|ni)\s*)$/i;
// ' ' = afirma que no hace falta · m = la frase pide cuerda · ' ¿? ' = ambiguo (no prueba nada)
const cvSinCuerda = (m, i, s) => { const a = s.slice(0, i), z = s.slice(i + m.length), parte = CV_PARTEANT.test(a) || CV_PARTEPOST.test(z);
  if (!/^sin cuerda/i.test(m)) return parte ? ' ¿? ' : ' ';
  if (CV_SINPROH.test(a) || CV_SINPOST.test(z)) return m;
  return CV_SINAF.test(a) && !parte ? ' ' : ' ¿? '; };
// v4.70: cierre al público CON fuente y fecha entre paréntesis = restricción (no cierre permanente: no toca el GPS). Horarios, negaciones y reaperturas no cuentan.
const CV_CERR = /(?<!(?<!\p{L})no (?:(?:est[aá]|se encuentra) )?)(?<!\p{L})cerrad[ao] al p[uú]blico \([^()]{0,60}?\d{1,2}-\d{1,2}-\d{4}\)(?![\s\S]*(?:reabiert[ao]|actualmente abiert[ao]))/iu;
const CV_PE = /permiso|autorizaci|(?:con|tras) (?:una |la )?reja\b|\breja\b[^.]{0,40}(?:acceso|entrada|boca|llave|candado|cierra|cerrad)|(?:acceso|entrada|boca|cierre|cerrad[ao]|protegid[ao])[^.]{0,40}\breja\b|cancela|prohibid|restringid|CUEVA CATALOGADA|espacio protegido/i, CV_TV = /traves[ií]a|travers[eé]e|through[- ]trip|travessa|traversata/i;
// cuevas-reglas-v3 (auditoría 2026-12-15): el CIERRE ya NO se pesca del texto con un regex (CV_CC, retirado). Es un ESTADO DE ACCESO
// EXPLÍCITO Y VERIFICADO por cueva (columna cvac → base cvac): "estado|fecha|fuente|url", estado ∈ cerrado/estacional/guiada/condiciones/abierto.
// Así «Cerrada los lunes» (horario), «No está cerrada al público» (negación) y «Cerrada hasta 2022, actualmente abierta» (reapertura)
// NO producen cierre. Solo «cerrado» (cierre confirmado permanente) suprime el GPS a la boca; «estacional» = cierre de temporada (no
// permanente); «guiada»/«condiciones» NO son cierre (visita guiada ≠ espeleología libre). url = enlace a la fuente oficial del estado.
const CV_ACC = new Set(['cerrado', 'estacional', 'guiada', 'condiciones', 'abierto']);
function cvAcc(s) { s = String(s || '').trim(); if (!s) return null; const p = s.split('|'), e = p[0].trim().toLowerCase();
  return CV_ACC.has(e) ? {estado: e, fecha: (p[1] || '').trim(), fuente: (p[2] || '').trim(), url: (p[3] || '').trim()} : null; }
const CV_TO = /Topografía: (?:sí|[A-ZÁÉÍÓÚ])|con topografía/, CV_TON = /[Ss]in topografía/, CV_BOIL = /comprobar acceso y si está protegida(?: o cerrada)?/gi;
const CV_SIMA = /^(?:Sima|Avenc|Torca|Gouffre|Aven|Abisso|Pozzo|Pozo|Jaskinia|Propast|Schacht)\b/i;
function cvNum(s) { if (s == null || s === '') return null; const n = +String(s).trim().replace(/[.   ](?=\d{3}(?!\d))/g, '').replace(',', '.'); return isNaN(n) ? null : n; }
// cuevas-reglas-v3: de0/pr0/pz0 = MEDIDA por CAMPO NUMÉRICO ESTRUCTURADO (preferente, agnóstico al idioma); el parseo de texto
// (cvMide, ES/FR/PT, unificado con el generador) queda SOLO de respaldo para fichas sin campo (p. ej. carga de datos.json completa, sin trozos).
// acc = estado de acceso explícito ("estado|fecha|fuente"); decide el cierre (nunca el texto). MEDIDA y CIERRE son independientes.
// v3c: mtxt = texto de MEDIDA, el MISMO que usa el generador (desc + acceso + restr + nombre; cuevas_metricas._texto_ficha). El motivo nd
// («no llega a 100 m de desarrollo ni a 50 m de desnivel») ya NO cuenta como medida; el nombre sí («Puits 6 m …»), como en Python.
function cvSaca(txt, nom, topo, restr, de0, pr0, pz0, acc, mtxt) {
  txt = String(txt || '').replace(CV_BOIL, ''); const o = {}; let m;
  const mt = cvMide(mtxt != null ? mtxt : txt);   // respaldo de texto UNIFICADO con el generador (solo si falta el campo estructurado)
  o.de = de0 > 0 ? +de0 : mt.de;
  o.pr = pr0 > 0 ? +pr0 : mt.pr;   // v3c: el desnivel mixto (+a/−b) ya lo resuelve cvMide (misma regla que el generador)
  o.pz = pz0 > 0 ? +pz0 : mt.pz;
  const sima = CV_SIMA.test(nom || '') || /^Sima\b/.test(txt);
  let libre = 0; const tc = txt.replace(CV_NOCU, (m, i, s) => { const r = cvSinCuerda(m, i, s); if (r === ' ') libre = 1; return r; });   // v4.59 (Dot 2027-01-01 15:23)
  if (CV_CU.test(tc) || (o.pz || 0) >= 4) o.cu = 1;
  else if (libre) o.cu = 0;
  else if (sima && (o.pr || 0) >= 10) { o.cu = 1; o.ce = 1; }
  // v4.57: un desnivel pequeño NO prueba que no haga falta cuerda (Gruta dos Sapinhos, P4): sin evidencia = desconocido.
  if (CV_AG.test(txt)) o.ag = 1;
  if (restr || CV_PE.test(txt) || CV_CERR.test(txt)) o.pe = 1;
  const a = cvAcc(acc);   // ESTADO DE ACCESO explícito y verificado (no regex sobre el texto)
  if (a) { o.ac = a; if (a.estado === 'cerrado') { o.cc = 1; o.pe = 1; } }
  if (topo || CV_TO.test(txt)) o.to = 1; else if (CV_TON.test(txt)) o.to = 0;
  if (CV_TV.test(txt + ' ' + (nom || ''))) o.tv = 1;
  return o;
}
function cvP(p) { return p.cv || (p.cv = cvSaca([p.de, p.nd, ...p.acc.map(x => x.t)].join(' '), p.n, p.nt, p.restr, p.mde, p.mpr, p.mpz, p.cae,
  [p.de, p.acr != null ? p.acr : p.acc.map(x => x.fu + '|' + x.t + '|' + x.u).join(' ‖ '), p.restr, p.n].map(x => x || '').join(' '))); }   // partir-datos: sin detalle aún, se recalcula al llegar (detalleAplica borra p.cv)
const CVW = new WeakMap();
function cvF(f) { let c = CVW.get(f); if (!c) { c = cvSaca(f[13], f[3], 0, '', f[11], f[12], null, ''); CVW.set(f, c); } return c; }   // cuevas fuera de España: medida estructurada f[11]/f[12]; sin estado de acceso curado (nunca cierre falso)
// v4.34.4 (E-141, Rafael 2026-12-29 21:37): «Solo interés deportivo» enseña SOLO las cuevas de las que CONSTA: 100 m o más de
// desarrollo, 50 m o más de desnivel, o instalación del censo deportivo francés (C-DES). Sin dato = no sale con la casilla marcada.
const cvInteres = c => (c.de || 0) >= 100 || (c.pr || 0) >= 50;
const sinInteres = p => !!p.nd || (!/^C-DES-/.test(String(p.id || '')) && !cvInteres(cvP(p)));
function cvRango(a, b) { let d = num($(a).value), h = num($(b).value); if (d != null && d < 0) d = null; if (h != null && h < 0) h = null; return d != null && h != null && d > h ? null : [d, h]; }
function cvFiltro() {
  let mal = false;
  const R = [['de', 'cde'], ['pr', 'cpr'], ['pz', 'cpz']].map(([k, id]) => { const r = cvRango(id + 'D', id + 'H'); if (!r) mal = true;
    return {k, d: r ? r[0] : null, h: r ? r[1] : null, s: $(id + 'S').checked}; }).filter(x => x.d != null || x.h != null || x.s);
  const B = [['cu', 'ccu'], ['ag', 'cag'], ['pe', 'cpe'], ['to', 'cto'], ['tv', 'ctv']].map(([k, id]) => ({k, v: $(id).value, s: $(id + 'S').checked})).filter(x => x.v || x.s);
  if ($('cvAviso')) $('cvAviso').hidden = !mal;
  const ok = c => { for (const x of R) { const v = c[x.k]; if (v == null) { if (x.s) return false; continue; } if ((x.d != null && v < x.d) || (x.h != null && v > x.h)) return false; }
    for (const x of B) { const v = c[x.k]; if (x.v === 'x') { if (v != null) return false; continue; }   // v4.60: «Sin dato»
      if (v == null) { if (x.s || (x.k === 'cu' && x.v === 'n')) return false; continue; } if (x.v && (x.v === 's') !== (v === 1)) return false; } return true; };   // v4.60: sin dato de cuerda NO es «horizontal»
  return {activo: R.length + B.length > 0, ok, sig: R.map(x => [x.k, x.d, x.h, x.s]).concat(B.map(x => [x.k, x.v, x.s])).join(';')};
}
function cvTexto(c, conMedidas) {
  const m = v => v.toLocaleString('es-ES') + ' m', t = [];
  if (conMedidas && c.de != null) t.push('desarrollo ' + m(c.de)); if (conMedidas && c.pr != null) t.push('desnivel ' + m(c.pr));
  if (c.pz != null) t.push('pozo más largo ' + m(c.pz));
  if (c.cu != null) t.push((c.cu ? 'necesita cuerda' : 'sin cuerda (horizontal)') + (c.ce ? ' (estimado por el desnivel)' : ''));
  if (c.ag) t.push('agua o sifones');
  if (c.cc) t.push('⚠️ cerrada al público (no practicable)' + (c.ac && (c.ac.fecha || c.ac.fuente) ? ': ' + [c.ac.fecha, c.ac.fuente].filter(Boolean).join(' · ') : ': mira la ficha y la fuente'));
  else if (c.ac && c.ac.estado === 'estacional') t.push('⚠️ cierre estacional (temporada; no es cierre permanente)' + (c.ac.fecha ? ': ' + c.ac.fecha : '') + (c.ac.fuente ? ' · ' + c.ac.fuente : ''));
  else if (c.ac && c.ac.estado === 'guiada') t.push('solo visita guiada (no acceso libre de espeleología)' + (c.ac.fuente ? ' · ' + c.ac.fuente : ''));
  else if (c.ac && c.ac.estado === 'condiciones') t.push('acceso con condiciones' + (c.ac.fecha ? ': ' + c.ac.fecha : '') + (c.ac.fuente ? ' · ' + c.ac.fuente : ''));
  else if (c.pe) t.push('permiso o restricciones de acceso: mira la ficha de la fuente');
  if (c.to === 1) t.push('con topografía'); else if (c.to === 0) t.push('sin topografía en la fuente'); if (c.tv) t.push('travesía');
  return t.length ? t.join(' · ') : '';
}

// ---------- mapa ----------
const map = L.map('map', {preferCanvas: true}).setView([40.6, -2.5], 6);
const TILE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const osm = L.tileLayer(TILE, {maxZoom: 18, attribution: '© colaboradores de OpenStreetMap'}).addTo(map);
// Mapa base propio sin cobertura (PMTiles, vectorial, zoom 0–9; más allá se amplía).
const BASE_URL = new URL('mapa-base/espana.pmtiles', location.href).href, BASE_CACHE = 'mapabase-v1';
const oscuro = matchMedia('(prefers-color-scheme: dark)').matches;
const base = null;   // v2.53: sin mapa base descargable (descargas de mapa quitadas)
if (base) L.control.layers({'OpenStreetMap (con cobertura)': osm, 'España sin cobertura (propio)': base}, null, {position: 'topright'}).addTo(map);
async function baseGuardada() { try { return !!(await (await caches.open(BASE_CACHE)).match(BASE_URL)); } catch (e) { return false; } }
async function eligeBase() {
  if (!base) return;
  const sinRed = !navigator.onLine;
  if (sinRed && await baseGuardada()) { if (map.hasLayer(osm)) { map.removeLayer(osm); map.addLayer(base); } }
  else if (!sinRed && map.hasLayer(base) && !base._elegidaAMano) { map.removeLayer(base); map.addLayer(osm); }
}
map.on('baselayerchange', e => { if (base) base._elegidaAMano = (e.layer === base); });
// v2.32 (Rafael 2026-12-06 08:32): burbujas por distancia EN PANTALLA con radio pequeño, recalculado en cada zoom (markercluster lo hace por
// nivel): se van partiendo en cada paso; en zoom alto (≥ 12 actividades, ≥ 14 servicios) nunca hay burbujas. Igual en España y fuera.
const RADIO_BUR = z => z <= 4 ? 50 : z <= 8 ? 45 : 40;
// ---------- E-114 v2.36 (fallo de iPhone, Rafael 2026-12-06 22:34): CARRERA AL CAMBIAR FILTROS MIENTRAS EL MAPA AÚN PINTA ----------
// Las capas de puntos cargan por tandas (chunkedLoading). Si se cambiaban los filtros a mitad de una tanda, clearLayers() vaciaba la capa
// pero la tanda anterior SEGUÍA añadiendo sus puntos: en un móvil lento quedaban miles de puntos que no tocaban (p. ej. cuevas en las
// burbujas con solo «Ferratas» marcado) y la ferrata buscada quedaba escondida en una burbuja ajena hasta recargar. Ahora, mientras una
// tanda está en marcha, lo que se pide se pone en cola y se hace al terminar; un clearLayers() en cola descarta lo anterior.
(function () {
  const pr = L.MarkerClusterGroup.prototype, add0 = pr.addLayers, clr0 = pr.clearLayers, rem0 = pr.removeLayers;
  function fin(g) { g._e114run = false; const q = g._e114q; g._e114q = null;
    if (q) q.forEach(([op, a, s]) => op === 'c' ? g.clearLayers() : op === 'r' ? g.removeLayers(a) : g.addLayers(a, s)); }
  pr.addLayers = function (a, s) {
    if (this._e114run) { (this._e114q = this._e114q || []).push(['a', a, s]); return this; }
    if (!this.options.chunkedLoading || !this._map || !Array.isArray(a) || !a.length) return add0.call(this, a, s);
    const g = this, p0 = this.options.chunkProgress;
    this.options.chunkProgress = function (d, t, e) { if (p0) p0(d, t, e); if (d >= t) { g.options.chunkProgress = p0; setTimeout(() => fin(g), 0); } };
    this._e114run = true; try { return add0.call(this, a, s); } finally { if (this.options.chunkProgress !== p0 && !this._e114run) this.options.chunkProgress = p0; }
  };
  pr.clearLayers = function () { if (this._e114run) { this._e114q = [['c']]; return this; } return clr0.call(this); };
  pr.removeLayers = function (a) { if (this._e114run) { (this._e114q = this._e114q || []).push(['r', a]); return this; } return rem0.call(this, a); };
})();
// ---------- E-114 v2.57 (Rafael 2026-12-07 14:19: «al cambiar varias veces de filtros desaparecen los puntos») ----------
// Leaflet.markercluster oculta las burbujas (opacity 0) mientras anima un zoom o un encuadre y las enseña al terminar. Si en ese rato se
// vacía y se rellena la capa (cambiar filtros y «Ver mapa», que encuadra), las burbujas nuevas se quedaban en el mapa con opacity 0: estaban
// y contaban, pero NO SE VEÍAN hasta el siguiente zoom (en iPhone, más lento, pasaba mucho). Ahora, al acabar cada zoom, movimiento o tanda de
// pintado y sin animación en marcha, se vuelve a enseñar cualquier burbuja o marcador que se haya quedado invisible. No cambia qué puntos salen.
let E114_REP = null, E114_REPN = 0;
function e114Repara() {
  E114_REP = null; let n = 0, ocupado = !!map._animatingZoom;
  map.eachLayer(g => { if (!(g instanceof L.MarkerClusterGroup) || !g._featureGroup) return;
    if (g._inZoomAnimation || g._e114run) { ocupado = true; return; }
    if (ocupado || g._spiderfied) return;   // una burbuja abierta en abanico se deja como está
    try {   // si el mapa se movió o hizo zoom mientras esta capa animaba, markercluster no se enteró: la zona nueva quedaba sin puntos
      if (g._zoom !== Math.round(map._zoom)) { g._zoomEnd(); if (g._inZoomAnimation) { ocupado = true; return; } }
      const eb = g._getExpandedVisibleBounds(); if (!g._currentShownBounds || !g._currentShownBounds.equals(eb)) { g._moveEnd(); n++; }
    } catch (e) { console.warn('v2.57', e); }
    g._featureGroup.eachLayer(l => { const i = l._icon; if (i && i.style.opacity === '0') { if (l.clusterShow) l.clusterShow(); else l.setOpacity(1); n++; } }); });
  if (ocupado) { e114Pide(250); return 0; }
  if (n) { E114_REPN += n; console.info('v2.57: burbujas que estaban invisibles, enseñadas:', n); }
  return n;
}
function e114Pide(ms) { if (!E114_REP) E114_REP = setTimeout(e114Repara, ms || 450); }   // una ya pedida NO se retrasa (con eventos seguidos no llegaba nunca)
map.on('zoomend moveend viewreset', () => e114Pide(450));
(function () {   // también al acabar cada tanda de pintado (y su cola) y cada animación de las burbujas
  const pr = L.MarkerClusterGroup.prototype, add1 = pr.addLayers, clr1 = pr.clearLayers;
  // los métodos de animación de markercluster se copian en CADA capa al crearla: se escucha su evento «animationend»
  L.MarkerClusterGroup.addInitHook(function () { this.on('animationend unspiderfied', () => e114Pide(450)); });
  pr.addLayers = function () { const r = add1.apply(this, arguments); e114Pide(600); return r; };
  pr.clearLayers = function () { const r = clr1.apply(this, arguments); e114Pide(600); return r; };
})();
const cl = L.markerClusterGroup({chunkedLoading: true, disableClusteringAtZoom: 12, maxClusterRadius: RADIO_BUR});
map.addLayer(cl);

let P = [];  // puntos normalizados
// J5 (2026-12-19, decisión de Rafael 12:12; rama ocultar-paises-v1): SOLO se ven los países de paises.js (estable: España, Portugal y Francia europea con islas).
// Lo demás NO se borra: ninguna fila se toca, simplemente no se pinta ni entra en búsqueda, listados, filtros, contadores ni respaldo.
// El país sale de la POSICIÓN (rejilla 0,05° + polígonos de Natural Earth, paises.js) y de una lista de dudosos de frontera (mo = se muestra, oc = se oculta;
// clave lat,lon a 4 decimales) sacada del índice geo/ para no decidir a ciegas. PAIS_FILTRO = false devuelve el mundo entero.
// J5d (2026-12-20, Rafael 11:38): «no quitar nada del mapa; si alguien lo quiere mirar, que lo mire». Por defecto sigue el filtro (cerrado, J5b); la casilla «Mostrar otros países» (#otrosPaises, apagada)
// guarda 'cm-otros-paises' = 1 en localStorage y recarga la página: con ella encendida paisVisible devuelve el mundo entero (los datos se filtran al cargar, por eso se recarga).
const OTROS_K = 'cm-otros-paises';
const PAIS_FILTRO = (() => { try { return localStorage.getItem(OTROS_K) !== '1'; } catch (e) { return true; } })();
// J5b (2026-12-19 14:31, Director): FALLA EN CERRADO. Si paises.js no se carga o llega roto, NO se pinta nada que no se haya podido clasificar (0 puntos), sale un aviso visible con botón de reintentar y queda en la consola.
let PAISV_FALLO = null;
const paisAvisoFallo = motivo => { PAISV_FALLO = motivo; try { console.error('[CanterMaps J5b] paises.js no disponible (' + motivo + '): no se muestra ningún punto hasta poder clasificar los países'); } catch (x) {}
  const pon = () => { if (document.getElementById('paisFalloAv')) return; const d = document.createElement('div'); d.id = 'paisFalloAv'; d.setAttribute('role', 'alert');
    d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:100000;background:#7a1f1f;color:#fff;padding:10px 12px;border-radius:8px;font:14px/1.3 system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.4);display:flex;gap:10px;align-items:center;flex-wrap:wrap';
    const t = document.createElement('span'); t.style.flex = '1 1 200px'; t.textContent = 'No se ha podido cargar la lista de países (paises.js). Por seguridad no se muestra ningún punto hasta que cargue.'; d.appendChild(t);
    const b = document.createElement('button'); b.type = 'button'; b.id = 'paisFalloBtn'; b.textContent = 'Reintentar'; b.style.cssText = 'padding:6px 12px;border:0;border-radius:6px;background:#fff;color:#7a1f1f;font-weight:700;cursor:pointer';
    b.addEventListener('click', async () => { b.disabled = true; b.textContent = 'Reintentando…'; try { if (window.caches) for (const k of await caches.keys()) { const c = await caches.open(k); for (const q of await c.keys()) if (/\/paises\.js(\?|$)/.test(q.url)) await c.delete(q); } } catch (x) {} location.reload(); });
    d.appendChild(b); document.body.appendChild(d); };
  if (document.body) pon(); else document.addEventListener('DOMContentLoaded', pon); };
const paisVisible = (() => { if (!PAIS_FILTRO) return () => true; const V = window.PAISV;
  const valido = V && typeof V === 'object' && Array.isArray(V.rej) && V.rej.length === 5 && V.rej.every(Number.isFinite) && Array.isArray(V.g) && V.g.length === V.rej[3] && Array.isArray(V.p) && V.p.length > 0;
  if (!valido) { paisAvisoFallo(V ? 'datos incompletos o rotos' : 'no cargado'); return () => false; }
  try { return paisVisibleCrea(V); } catch (x) { paisAvisoFallo('error al preparar: ' + (x && x.message)); return () => false; } })();
function paisVisibleCrea(V) {
  const [la0, lo0, st, ny, nx] = V.rej, g = new Uint8Array(ny * nx); let k = 0;
  // J5c (2026-12-19, Dot 15:45): VALIDACIÓN COMPLETA antes de clasificar. Cada fila debe ser texto entero de tramos «letra+número» (a/b/c) que sumen EXACTAMENTE nx (una fila vacía, corta, larga o con basura NO vale); filas = ny; y cada polígono con caja y anillos de pares numéricos. Si algo no cuadra se lanza error y se cierra en cerrado (0 puntos + aviso + consola), igual que J5b.
  if (!(Number.isInteger(ny) && Number.isInteger(nx) && ny > 0 && nx > 0 && V.g.length === ny && st > 0 && st <= 1)) throw new Error('rejilla: dimensiones o paso');   /* v4.32 (Dot 19-12 17:45): paso 0 dejaba el mapa vacío sin aviso */
  V.g.forEach((row, f) => { if (typeof row !== 'string' || !/^(?:[abc]\d+)+$/.test(row)) throw new Error('rejilla: fila ' + f + ' vacía o mal formada'); let sf = 0; for (const m of row.matchAll(/([abc])(\d+)/g)) { const n = +m[2]; g.fill(m[1].charCodeAt(0) - 97, k, k + n); k += n; sf += n; } if (sf !== nx) throw new Error('rejilla: fila ' + f + ' suma ' + sf + ' y debe sumar ' + nx); });
  if (k !== ny * nx) throw new Error('rejilla: total ' + k + ' distinto de ' + ny * nx);
  const par = a => Array.isArray(a) && a.length >= 6 && a.length % 2 === 0 && a.every(Number.isFinite);
  V.p.forEach((p, i) => { if (!p || !Array.isArray(p.b) || p.b.length !== 4 || !p.b.every(Number.isFinite) || !par(p.e) || !Array.isArray(p.h) || !p.h.every(par)) throw new Error('polígono ' + i + ' mal formado'); });
  if (!Array.isArray(V.mo) || !Array.isArray(V.oc) || ![...V.mo, ...V.oc].every(s => typeof s === 'string' && /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/.test(s))) throw new Error('listas de frontera mal formadas');
  const num = (la, lo) => (Math.round(+la.toFixed(4) * 1e4) + 1e6) * 1e7 + Math.round(+lo.toFixed(4) * 1e4) + 2e6, sn = a => new Set((a || []).map(s => { const q = s.split(','); return num(+q[0], +q[1]); }));   // toFixed(4) = el mismo redondeo que el generador (Python %.4f)
  const mo = sn(V.mo), oc = sn(V.oc), ocC = new Set((V.oc || []).map(s => { const q = s.split(','); return Math.floor((+q[0] - la0) / st) * nx + Math.floor((+q[1] - lo0) / st); }));   // celdas con algún «ocultar» (para no formatear todos los puntos)
  const dentro = (r, la, lo) => { let d = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const yi = r[i], xi = r[i + 1], yj = r[j], xj = r[j + 1]; if ((xi > lo) !== (xj > lo) && la < (yj - yi) * (lo - xi) / (xj - xi) + yi) d = !d; } return d; };
  return (la, lo) => { if (la == null || lo == null) return true;
    const j = Math.floor((la - la0) / st), i = Math.floor((lo - lo0) / st), c = j < 0 || i < 0 || j >= ny || i >= nx ? 0 : g[j * nx + i];
    if (c === 1) return !(ocC.has(j * nx + i) && oc.has(num(la, lo)));
    const q = num(la, lo); if (mo.has(q)) return true; if (oc.has(q)) return false;
    if (c === 0) return false;
    for (const p of V.p) { const b = p.b; if (la >= b[0] && la <= b[2] && lo >= b[1] && lo <= b[3] && dentro(p.e, la, lo) && !p.h.some(h => dentro(h, la, lo))) return true; }
    return false; }; }
const paisFiltra = l => PAIS_FILTRO ? l.filter(y => paisVisible(y.la, y.lo)) : l;   // J5: lista de puntos {la, lo}
{ const c = document.getElementById('otrosPaises'); if (c) { c.checked = !PAIS_FILTRO; c.addEventListener('change', () => { try { if (c.checked) localStorage.setItem(OTROS_K, '1'); else localStorage.removeItem(OTROS_K); } catch (e) {} location.reload(); }); } }   // J5d
// E-114a (v1.60, criterio de Rafael 2026-11-29): cueva «sin información» = sin topografía y sin desarrollo, profundidad, desnivel, recorrido
// ni longitud en la ficha (solo «cueva del catálogo, cota X»). Siguen en la tabla, pero ocultas por defecto: casilla #sinInfo para verlas.
const SI_RE = /(?:(?:desarrollo|desenvolvimento|d[eé]veloppement|recorrido|recorregut|longitud|longueur|comprimento|extensi[oó]n|extens[aã]o|profundidad|profundidade|profondeur|desnivel|desnivell|desn[ií]vel|d[eé]nivel[ée]?)[^0-9]{0,14}\d|\d[^a-z0-9]{0,8}m?[^a-z0-9]{0,4}(?:de\s+)?(?:desarrollo|desenvolvimento|recorrido|recorregut|longitud|longueur|comprimento|profundidad|profundidade|profondeur|desnivel|desnivell|desn[ií]vel))/i; let NSI = 0, NND = 0;
// C-DES (censo oficial francés Data ES, Ministère des Sports): instalación deportiva registrada → interés deportivo seguro; NUNCA «sin información» aunque falten desarrollo/profundidad en la fuente (criterio de Rafael 2026-12-15).
// cuevas-reglas-v3: «con información» si hay MEDIDA en el campo numérico estructurado (_cde/_cpr/_cpz, agnóstico al idioma); SI_RE queda
// SOLO de respaldo ES/FR/PT para la carga de datos.json completa (sin trozos), donde aún no viene el campo. C-DES = siempre con interés.
// v3c: la medida estructurada se lee de AMBAS familias (_cde/_cpr/_cpz de los bloques y m_de/m_pr/m_pz de datos.json completo) con cvEst.
function sinInfo(o, t) { if (t !== 'c' || (cvAcc(o.cvac) || {}).estado === 'cerrado' || /^C-DES-/.test(String(o.id || '')) || String(o.topo || '').trim() || cvEst(o, 'de') != null || cvEst(o, 'pr') != null || cvEst(o, 'pz') != null) return false;
  const mt = cvMide([o.desc, o.acceso, o.restr, o.nombre].map(x => x || '').join(' '));   // mismo extractor que el generador: cifra real anclada (no SI_RE)
  return mt.de == null && mt.pr == null && mt.pz == null; }
// v4.43: correcciones.js (ver allí). Nunca toca la fila original.
const CORR = new Map((window.CM_CORRECCIONES || []).map(c => [c.id, c]));
const CORR_CAMPOS = {ps: ['ps_lat', 'ps_lon', 'ps_fu', 'ps_d', 'ps_z'], pi: ['pi_lat', 'pi_lon', 'pi_fu', 'pi_d', 'pi_z'], p: ['plat', 'plon', 'pfu']};
function corrige(o) { const c = CORR.get(o.id); if (!c) return o; const r = Object.assign({}, o);
  for (const q of c.quita || []) for (const k of CORR_CAMPOS[q] || []) delete r[k];
  if ((c.quita || []).length) delete r.pnota;   // el texto repite las coordenadas quitadas
  // v4.44: los parkings oficiales (campo ofc: pa, pb, pu, p, o1, o2) que repiten un punto quitado (< 30 m) tampoco salen
  const fuera = (c.quita || []).map(q => q === 'p' ? [o.plat, o.plon] : [o[q + '_lat'], o[q + '_lon']]).filter(x => x[0] != null && x[0] !== '').map(x => x.map(Number));
  if (r.ofc && fuera.length) r.ofc = String(r.ofc).split(';').filter(t => { const m = /^(pa|pb|pu|p|o1|o2)=([-\d.]+),([-\d.]+)/.exec(t);
    return !m || !fuera.some(([a, b]) => Math.hypot((m[2] - a) * 111320, (m[3] - b) * 111320 * Math.cos(a * Math.PI / 180)) < 30); }).join(';');
  if (r._si != null && c.pon && (c.pon.m_de ?? c.pon.m_pr ?? c.pon.m_pz) != null) r._si = 0;   // v4.46: con medida ya no es «sin datos», aunque no haya llegado el detalle
  return Object.assign(r, c.pon || {}); }
function normal(o) {
  o = corrige(o);
  const t = ({barranco:'b',ferrata:'f',pernocta:'p',cueva:'c',refugio:'r'})[o.t] || o.t;
  const est = t === 'r' ? String(o.pt || '') : '', ek = !est ? '?' : /cerrad|privad/i.test(est) ? 'x' : /guardad/i.test(est) ? 'g' : /^libre/i.test(est) ? 'l' : '?';
  let pt = String(o.pt || '').toLowerCase(), pg = String(o.pg || '').toLowerCase();
  pt = pt.startsWith('camp') ? 'cam' : pt.startsWith('área') || pt.startsWith('area') || pt === 'ac' ? 'ac' : pt ? 'nat' : '';
  pg = pg.startsWith('no') || pg === 'g' ? 'g' : /^s[ií](?![a-záéíóúñ])/.test(pg) || pg === 'p' ? 'p' : '?';   // v4.58: «sin dato» no es «sí»
  let lv = String(o.lv || o.dificultad_fuente || '').trim().toUpperCase();
  return {id:o.id, gi:o._gi, t, n:o.nombre || '', z:o.zona || '', la:num(o.lat), lo:num(o.lon), pla:num(o.plat), plo:num(o.plon), lv,
    V:num(o.V), A:num(o.A), C:o.C || '', K:String(o.K || '').toUpperCase(), ta:num(o.ta), td:num(o.td), tr:num(o.tr),
    comb:String(o.comb || '').toLowerCase(), restr:o.restr || '', ep:o.epoca || '', pt, pg, de:o.desc || '', url:o.url || '', cau:o.caudal || '', fu:o.fuente || '', pr:o.prov || '', cc:o.ccaa || '', pn:o.pnota || '', pf:o.pfu || '', est, ek,
    ps: num(o.ps_lat) != null ? {la: num(o.ps_lat), lo: num(o.ps_lon), fu: o.ps_fu || '', d: !!(o.ps_d & 1) || pkDedRe.test(o.ps_fu || ''), a: !!(o.ps_d & 2) || pkSARe.test(o.ps_fu || '')}
      : t === 'f' && num(o.plat) != null && num(o.plon) != null ? {la: num(o.plat), lo: num(o.plon), fu: 'Coordenadas del parking según la fuente, sin verificar en el terreno' + ((String(o.pfu || '').match(/https?:\/\/[^\s|;‖]+/) || [''])[0] ? ' · ' + String(o.pfu).match(/https?:\/\/[^\s|;‖]+/)[0].replace(/[).,]+$/, '') : ''), d: false, a: false} : null,   // v3.47: d = POSIBLE parking (deducido); v4.27 (M12-ver): ferrata con plat/plon de la fuente → su parking, distinto del GPS de inicio (lat/lon)
    pi: num(o.pi_lat) != null ? {la: num(o.pi_lat), lo: num(o.pi_lon), fu: o.pi_fu || '', d: !!(o.pi_d & 1) || pkDedRe.test(o.pi_fu || ''), a: !!(o.pi_d & 2) || pkSARe.test(o.pi_fu || '')} : null,
    topo: enl(o.topo), acc: enl(o.acceso), si: o._si != null ? !!o._si : sinInfo(o, t), nt: o._nt != null ? +o._nt : enl(o.topo).length, det: o._si == null, g: o._g, nd: t === 'c' ? String(o.nd || '') : '', cae: t === 'c' ? String(o.cvac || '') : '', acr: t === 'c' ? String(o.acceso || '') : '', mde: t === 'c' ? cvEst(o, 'de') : null, mpr: t === 'c' ? cvEst(o, 'pr') : null, mpz: t === 'c' ? cvEst(o, 'pz') : null,   /* v3c: bloques o respaldo */ rm: t === 'b' ? num(o.rm) : null, apx: t === 'b' && !!+o.apx, fa: t === 'f' ? (+o.apx || 0) : 0,   // v4.24: fa = estado del GPS de la ferrata (1 aprox., 2 lat/lon = parking, 3 cerrada)
    ofc: t === 'b' ? ofcDe(o.ofc) : null, cie: t === 'f' ? cieDe(o.cie) : null,   // v4.26: fuente/fecha/periodo/tramo del cierre de una ferrata
    wl: t === 'b' ? enl(o.wl).filter(x => wlOk(x.u)) : [],   // v3.77: wl = rutas de Wikiloc enlazadas por la fuente
    ...(t === 'f' ? {kf: o.kf || '', desn: num(o.desn), lonm: num(o.lonm), ori: o.ori || '', alt0: num(o.alt0), prc: o.precio || '', web: /^https?:\/\//.test(o.web || '') ? o.web : ''} : {})};   // v3.73: ficha de ferrata completa (kf grado de la fuente, desnivel, longitud, orientación, altitud de inicio, precio, web oficial)   // v2.26: rm = rápel máximo (m)   // v1.97: nd = motivo de «sin interés deportivo»
}
// E-063: enlaces «fuente|texto|url ‖ …» (topografías y accesos; solo enlaces a la web de origen, en el orden de la tabla: Espeleoclub Viana primero)
function enl(v) { return String(v || '').split(' ‖ ').map(x => x.split('|')).filter(x => x.length >= 3 && /^https?:/.test(x[2])).map(x => ({fu: x[0], t: x[1], u: x.slice(2).join('|')})); }
function fichaEnlaces(p, sinAcc) {
  // cuevas-reglas-v3b: enlace PULSABLE a la fuente oficial del ESTADO DE ACCESO (cierre/guiada/estacional/restricción) en las cuevas;
  // antes solo se renderizaba el campo «web» en ferratas, así que en cuevas el origen del cierre no era clicable (solo salía Wikipedia).
  const ac = !sinAcc && p.t === 'c' ? cvP(p).ac : null;
  const accFu = ac && ac.url ? `<div><b>${ac.estado === 'cerrado' ? '🚫' : ac.estado === 'estacional' ? '🗓️' : 'ℹ️'} Estado de acceso (fuente oficial)</b><br><a href="${esc(ac.url)}" target="_blank" rel="noopener">${esc(ac.fuente || ac.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>${ac.fecha ? ' <small>· ' + esc(ac.fecha) + '</small>' : ''}</div>` : '';
  if (p.det === false) return `<div class="pks">${accFu}<small>⏳ Cargando descripción, topografías y enlaces…</small></div>`;   // partir-datos: el detalle de este punto aún no ha llegado
  if (p.si) return `<div class="pks">${accFu}<small>ℹ️ Sin topografía ni datos espeleológicos en las fuentes (solo catálogo). Sale porque está marcada «Cuevas sin información».</small></div>` + (p.acc.length ? fichaEnlaces({...p, si: false, topo: []}, true) : '');   // E-114a
  const web = p.t === 'f' && p.web ? `<div><b>🌐 Web oficial</b><br><a href="${esc(p.web)}" target="_blank" rel="noopener">${esc(p.web.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a></div>` : '';   // v3.73
  if (!p.topo.length && !p.acc.length) return (accFu || p.t === 'c') ? `<div class="pks">${accFu}${p.t === 'c' ? '<small>Topografía: sin enlace todavía.</small>' : ''}</div>` : web ? `<div class="pks">${web}</div>` : '';
  const li = (l, cab) => l.length ? `<div><b>${cab}</b><br>${l.map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a> <small>(${esc(x.fu)})</small>`).join('<br>')}</div>` : '';
  return `<div class="pks">${accFu}${web}${li(p.topo, p.topo.length > 1 ? `📐 Topografías (${p.topo.length}, por fuente; Viana primero)` : '📐 Topografía (fuente)')}${li(p.acc, '🥾 Acceso / ficha de la fuente')}</div>`;
}
function parseCSV(txt) {
  const out = []; let row = [], cur = '', q = false;
  for (let i = 0; i < txt.length; i++) { const c = txt[i];
    if (q) { if (c === '"') { if (txt[i+1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); out.push(row); row = []; cur = ''; } else if (c !== '\r') cur += c; }
  if (cur || row.length) { row.push(cur); out.push(row); }
  const h = out.shift().map(k => CSVMAP[k] || k);
  return out.filter(r => r.length > 1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
async function cargar() {
  if (!DATOS_PARAM && await cargarTrozos()) return;   // partir-datos: base pequeña primero y el detalle después
  geoArranca();
  let txt, desdeCache = false;
  try { const r = await fetch(DATOS_URL, {cache: 'no-cache'}); if (!r.ok) throw new Error(r.status); txt = await r.clone().text(); if ('caches' in window) caches.open('datos-v1').then(c => c.put(DATOS_URL, r)).catch(() => {}); }
  catch (e) { const c = await caches.match(DATOS_URL, {ignoreSearch: false}).catch(() => null) || await caches.match(new URL(DATOS_URL, location.href).href).catch(() => null); if (!c) { $('fuente').innerHTML = '<small>No se han podido cargar los datos (sin cobertura y sin copia guardada).</small>'; return; } txt = await c.text(); desdeCache = true; }
  let filas, info = {};
  if (txt.trim().startsWith('{')) { const j = JSON.parse(txt); info = j; filas = j.rows.map((r, gi) => Object.assign(Object.fromEntries(j.cols.map((k, i) => [k, r[i]])), {_gi: gi})); }
  else filas = parseCSV(txt);
  if (!DATOS_PARAM && info.rows) filas.push(...await respaldoExtra());   // v4.25 (J4-4 a): el respaldo también lee las filas VISIBLES de datos-extra (hoy 70 cerradas)
  arranca(filas, info, desdeCache);
}
// v4.25: respaldo-extra.json (raíz; lo genera partir_datos.py con la MISMA regla oculta_web que los trozos visibles): filas con _gi (= g0 + posición) y _g (municipio) como en la
// carga normal. Solo corre sin trozos. Si falta o falla, el respaldo queda como antes, sin error a la vista.
async function respaldoExtra() {
  try {
    let r = null; try { r = await fetch('respaldo-extra.json', {cache: 'no-cache'}); if (!r.ok) r = null; } catch (e) { r = null; }
    if (r) { if ('caches' in window) caches.open('datos-v1').then(c => c.put('respaldo-extra.json', r.clone())).catch(() => {}); }
    else r = await caches.match('respaldo-extra.json').catch(() => null);
    if (!r) return [];
    const j = await r.json(); if (!j || !Array.isArray(j.cols) || !Array.isArray(j.rows)) return [];
    return j.rows.map(f => Object.fromEntries(j.cols.map((k, i) => [k, f[i]])));
  } catch (e) { return []; }
}
// v4.24 (2026-12-16, dedup barrancos v2 — auditoría Dot 18:12): ALIAS anterior→canónico. Una ficha ocultada por DUPLICADA (columna
// «oculto» con «… su enlace pasa a <ID>» o «Duplicado de «…» (<ID>)…») sigue abriéndose desde enlaces viejos (?id=, Mis sitios, volver del
// GPS): se abre la ficha canónica. Con trozos el mapa llega en trozos/indice.json («alias», lo genera herramientas/partir_datos.py con la
// MISMA regla); con datos.json entero (?datos= o sin trozos) se calcula aquí de las filas ocultas. Cadenas A→B→C se siguen (máx. 8 saltos).
let ALIAS = {};
const ALIAS_RE1 = /enlace pasa a ([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+)/, ALIAS_RE2 = /\(([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+)\)/;
function aliasDeFilas(filas) { const a = {};
  for (const o of filas) { if (!o || !o.oculto || !o.id) continue; const s = String(o.oculto);
    const m = ALIAS_RE1.exec(s) || (/^\s*Duplicad/i.test(s) ? ALIAS_RE2.exec(s) : null); if (m && m[1] !== o.id) a[o.id] = m[1]; }
  return a; }
// v4.68: las repetidas que oculta correcciones.js («Repetida de <ID> …») abren la ficha que queda.
function aliasDeCorr() { const a = {};
  for (const [id, c] of CORR) { const m = /^Repetida de ([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+)/.exec(String((c.pon && c.pon.oculto) || '')); if (m && m[1] !== id) a[id] = m[1]; }
  return a; }
function idCanonico(id) { let x = id; for (let i = 0; i < 8 && x && ALIAS[x] && ALIAS[x] !== x; i++) x = ALIAS[x]; return x; }
function puntoPorId(id) { if (!id) return null; const p = P.find(x => x.id === id); if (p) return p; const c = idCanonico(id); return c !== id ? P.find(x => x.id === c) || null : null; }
function arranca(filas, info, desdeCache) {
  ALIAS = Object.assign(aliasDeFilas(filas), (info && info.alias) || {}, aliasDeCorr());   // v4.24: alias de duplicados ocultos; v4.68: también los de correcciones.js
  P = filas.filter(o => !o.oculto && !CORR.get(o.id)?.pon?.oculto).map(normal).filter(p => p.la != null && p.lo != null && paisVisible(p.la, p.lo));   // J5: solo países visibles
     // E-064: los ocultados por la actualización mensual (con motivo) no se pintan
  const n = {b:0,f:0,c:0,p:0,r:0,n:0,u:0}; P.forEach(p => n[p.t] = (n[p.t] || 0) + 1); NSI = P.filter(p => p.si).length; NND = P.filter(p => p.nd && !p.si).length;   // E-114a; v1.97 NND
  const nx = (!EXTRA.hecho && info.nx) || {si: 0, nd: 0}; NSI += nx.si; NND += nx.nd; n.c += nx.si + nx.nd;   // v3.36: cuevas ocultas aún sin bajar (recuento de indice.json)
  $('fuente').innerHTML = `<small><b>España:</b> ${n.b} barrancos · ${n.f} ferratas · ${n.c - NSI - NND} cuevas${NND ? ` (+${NND} sin interés deportivo)` : ''}${NSI ? ` (+${NSI} sin información, ocultas)` : ''} · ${n.p} pernocta · ${n.r} refugios${n.n ? ' · ' + n.n + ' esquí nórdico' : ''}${n.u ? ' · ' + n.u + ' esquí alpino' : ''}${info.version ? ' · datos ' + esc(String(info.version).split(' (')[0]) : ''}${desdeCache ? ' · <b>copia sin conexión</b>' : ''}</small>`;
  $('lic').textContent = info.licencias || '';
  { const fs = (String(info.version || '').split(' · antes')[0] + ' ' + String(info.generado || '')).match(/\d{4}-\d{2}-\d{2}/g) || []; const f1 = fs.sort().pop(); const ft = f1 ? f1.split('-').reverse().map((x, i) => i < 2 ? +x : x).join('-') : '';   // la fecha más reciente de la tabla   // E-102
    const t = (ft ? 'Actualizado el ' + ft + ' · ' : '') + novMiles(P.length + nx.si + nx.nd) + ' puntos en la tabla de España'; if ($('actu')) $('actu').textContent = t;
    $('fuente').insertAdjacentHTML('beforeend', `<br><small>${esc(t)}</small>`); }
  const conR = P.filter(p => p.t === 'b' && p.rm != null).length, conV = P.filter(p => p.t === 'b' && p.V != null).length, conT = P.filter(p => p.t === 'b' && p.tr != null).length;
  $('notaB').textContent = `Con V/A: ${conV} de ${n.b}; con tiempos: ${conT}. Graduación, compromiso y tiempos de Descente-Canyon (CC BY-NC-SA) donde existen; en el resto, el compromiso es provisional (dificultad de Infobarrancos). Rápel máximo: ${conR} de ${n.b}, de OpenCanyon (CC BY-NC-SA).`;
  aplicaMios(); rellenaCC(); construir(); selRestaura(); indiceBusca(); aplicar();   // E-094: índice del buscador; E-114 v1.88: selección guardada
  abreDesdeEnlace();   // E-096: ?id= o ?ll= del enlace compartido
}
// ---------- partir-datos (2026-12-10): DATOS POR TROZOS. datos.json sigue siendo la única fuente (la editan los agentes); ----------
// herramientas/partir_datos.py (workflow «Trozos de datos» en cada push a main) genera trozos/: indice.json (pequeño, siempre de la red
// si hay), base-<hash>.json (pintar, filtrar y buscar; por columnas) y dNN-<hash>.json (detalle de las fichas por tramos de 2.000
// posiciones). Se pinta con la base y el detalle llega en segundo plano (o antes, el de la ficha que se abre). Los <hash> no cambian
// de contenido: se leen primero de la copia guardada. Sin trozos (404) o con ?datos=, se baja datos.json entero como antes.
const TROZOS = {ix: null, total: 0, cargados: 0, hechos: new Set(), prom: {}, porGi: null, base: null, cola: null, corre: false};
let FICHA_PEND = null;
const trozoUrl = f => new URL('trozos/' + f, location.href).href;
// v3.63 (revisión Codex): índice y trozos se leen y escriben en UNA caché fija, la misma que usa sw.js (TROZOS_C). El índice solo se
// guarda cuando ya están todos sus trozos de base y detalle (trozosIndiceGuarda, desde trozosFin); hasta entonces vale el guardado antes.
const TROZOS_C = 'cm-trozos-v1';
const trozosCache = () => caches.open(TROZOS_C);
async function trozoCopia(f) {   // copia guardada; un trozo con hash (contenido fijo) puede venir de una caché de datos antigua y se pasa a TROZOS_C
  if (!('caches' in window)) return null;
  try { const u = trozoUrl(f), c = await trozosCache(); let m = await c.match(u);
    if (!m && f !== 'indice.json') { m = await caches.match(u); if (m) c.put(u, m.clone()).catch(() => {}); }
    return m ? await m.json() : null; } catch (e) { return null; }
}
async function trozoLee(f, red) {   // red: primero la red (indice.json, que NO se guarda aquí); si no, primero la copia (archivos con hash)
  const u = trozoUrl(f), copia = () => trozoCopia(f);
  if (!red) { const c = await copia(); if (c) return c; }
  try { const r = await fetch(u, {cache: red ? 'no-cache' : 'default'}); if (!r.ok) throw new Error(r.status);
    const j = await r.clone().json(); if (f !== 'indice.json' && 'caches' in window) trozosCache().then(c => c.put(u, r)).catch(() => {}); return j; }
  catch (e) { return red ? await copia() : null; }
}
async function trozosIndiceGuarda() {   // el índice en uso pasa a ser el guardado (todos sus trozos de base y detalle ya están)
  if (!('caches' in window) || !TROZOS.ix) return null;
  try { const c = await trozosCache(), u = trozoUrl('indice.json'), g = await c.match(u).then(r => r && r.json()).catch(() => null);
    // si mientras tanto el service worker guardó otro índice (más nuevo, bajado con todos sus trozos), se respeta
    if (g && g.base !== (TROZOS.ixG && TROZOS.ixG.base) && g.base !== TROZOS.ix.base) return g;
    if (!g || g.base !== TROZOS.ix.base || g.fuente_sha1 !== TROZOS.ix.fuente_sha1) {
      const fs = [TROZOS.ix.base, ...TROZOS.ix.detalle.map(d => d.f)];
      for (const f of fs) if (!(await c.match(trozoUrl(f)))) return g;   // falta alguno en la caché: no se toca el guardado
      await c.put(u, new Response(JSON.stringify(TROZOS.ix), {headers: {'Content-Type': 'application/json'}}));
    }
    return TROZOS.ix;
  } catch (e) { return null; }
}
async function cargarTrozos() {
  const ixG = await trozoCopia('indice.json');   // el índice guardado (último completo)
  let ix = await trozoLee('indice.json', true), base = ix && await trozoLee(ix.base);
  if (ix && !base && ixG && ixG.base !== ix.base) { const b = await trozoLee(ixG.base); if (b) { ix = ixG; base = b; } }   // índice nuevo y base sin bajar: la copia anterior entera
  TROZOS.ixG = ixG;
  if (!ix || !base) return false;
  geoArranca();
  TROZOS.ix = ix; TROZOS.total = ix.detalle.length;
  const filas = filasColumnas(base);
  TROZOS.base = new Map(filas.map(o => [o._gi, o]));
  const desdeCache = !navigator.onLine;
  arranca(filas, ix, desdeCache);
  TROZOS.porGi = new Map(P.map(p => [p.gi, p]));
  P.forEach(p => { p.ps0 = p.ps; p.pi0 = p.pi; });   // los parkings de la fuente (aplicaMios/edición pueden poner otros encima)
  setTimeout(trozosSigue, 300);   // detalle en segundo plano, uno detrás de otro, sin estorbar al primer pintado
  return true;
}
// v3.36: lista de detalle pendiente = el de la base y, si ya se bajaron las cuevas ocultas (xNN), también el suyo (xdNN).
const trozosLista = () => TROZOS.ix.detalle.concat(EXTRA.hecho ? TROZOS.ix.xdetalle || [] : []);
function trozosSigue() {
  if (TROZOS.corre) return; TROZOS.corre = true;
  const sigue = () => { const t = trozosLista().find(d => !TROZOS.hechos.has(d.f)); if (!t) { TROZOS.corre = false; return trozosFin(); }
    trozoCarga(t).then(ok => { if (ok) { if (window.requestIdleCallback) requestIdleCallback(sigue, {timeout: 1500}); else setTimeout(sigue, 50); }
      else { TROZOS.corre = false; addEventListener('online', trozosSigue, {once: true}); } }); };   // sin red: sigue al volver
  sigue();
}
function trozoDe(gi, x) { const t = TROZOS.ix && (x ? TROZOS.ix.xdetalle || [] : TROZOS.ix.detalle).find(d => gi >= d.desde && gi < d.hasta); return t ? trozoCarga(t) : Promise.resolve(); }
function trozoCarga(t) {
  if (TROZOS.prom[t.f]) return TROZOS.prom[t.f];
  return (TROZOS.prom[t.f] = trozoLee(t.f).then(j => { if (!j) { TROZOS.prom[t.f] = null; return false; } if (t.g0) j.rows.forEach(r => { r[0] += t.g0; }); detalleAplica(j, t.f.startsWith('xd')); TROZOS.hechos.add(t.f); TROZOS.cargados = TROZOS.hechos.size; return true; }));
}
// ---------- v3.36 (2026-12-10, aprobado por Rafael 12:29): CUEVAS OCULTAS POR DEFECTO EN TROZOS APARTE (trozos/xNN-<hash>.json) ----------
// Las cuevas «sin interés deportivo» (nd) y «sin información» (sinInfo) eran ~2/3 de la tabla y no se ven por defecto: ya no van en la base.
// Se bajan (una vez, y quedan guardadas para usar sin conexión) solo al desmarcar «Solo interés deportivo» o marcar «Cuevas sin
// información» (aplicar()), al buscar con esas casillas así (pintaBusca) o al abrir un enlace ?id=/?ll= a una de ellas. La cabecera
// cuenta las que faltan con indice.json (nx). Su detalle (xdNN) se baja después, en segundo plano, o al abrir su ficha.
const EXTRA = {hecho: false, prom: null};
const extraHay = () => !!(TROZOS.ix && TROZOS.ix.extra && TROZOS.ix.extra.length && !EXTRA.hecho);
const extraFalta = () => extraHay() && ($('sinInfo').checked || !$('soloDep').checked);
function filasColumnas(base, g0) { const C = base.c, ks = Object.keys(C), filas = new Array(base.n); let gi = -1 + (g0 || 0);   // g0: desplazamiento del fichero fuente (datos-extra/)
  for (let i = 0; i < base.n; i++) { gi += base.gi[i]; const o = {_gi: gi}; for (const k of ks) { const v = C[k][i]; if (v != null) o[k] = v; } filas[i] = o; }
  return filas; }
function extraCarga() {
  if (!extraHay()) return Promise.resolve(EXTRA.hecho);
  if (EXTRA.prom) return EXTRA.prom;
  const nx = TROZOS.ix.nx || {}; estado(`Cargando ${novMiles((nx.si || 0) + (nx.nd || 0))} cuevas ocultas…`);
  return (EXTRA.prom = (async () => {
    const js = await Promise.all(TROZOS.ix.extra.map(t => trozoLee(t.f)));
    if (js.some(j => !j)) { EXTRA.prom = null; estado('Sin conexión: las cuevas ocultas aún no están guardadas en este móvil.'); addEventListener('online', () => { if (extraFalta()) aplicar(); }, {once: true}); return false; }
    const filas = [].concat(...js.map((j, k) => filasColumnas(j, TROZOS.ix.extra[k].g0))); filas.forEach(o => TROZOS.base.set(o._gi, o));
    const nuevos = filas.map(normal).filter(p => p.la != null && p.lo != null && paisVisible(p.la, p.lo)), T = GEO.idx.T;   // J5
    nuevos.forEach(p => { p.x = true; p.ps0 = p.ps; p.pi0 = p.pi; if (!geoPorFila() && T && p.gi != null) p.g = T[p.gi]; TROZOS.porGi.set(p.gi, p); });
    P.push(...nuevos); MK.push(...nuevos.map(marcador));   // MK[i] sigue siendo el marcador de P[i]
    EXTRA.hecho = true; TROZOS.total = trozosLista().length;
    aplicaMios(); indiceBusca(); estado(''); aplicar(); trozosSigue();
    return true; })());
}
function detalleAplica(j, x) {
  const cs = j.cols; let siCambia = false, cuevas = false;
  for (const r of j.rows) { const p = TROZOS.porGi.get(r[0]), b = TROZOS.base.get(r[0]); if (!p || !b) continue;
    const o = Object.assign({}, b); delete o._si; delete o._nt; for (let i = 1; i < cs.length; i++) if (r[i] != null) o[cs[i]] = r[i];
    const q = normal(o);
    p.de = q.de; p.url = q.url; p.cau = q.cau; p.fu = q.fu; p.pf = q.pf; p.ep = q.ep; p.topo = q.topo; p.acc = q.acc; p.nt = q.nt; p.wl = q.wl; if (p.t === 'b') p.ofc = q.ofc;   // v4.02: puntos oficiales de OpenCanyon
    if (p.t === 'f') { p.cie = q.cie; p.kf = q.kf; p.desn = q.desn; p.lonm = q.lonm; p.ori = q.ori; p.alt0 = q.alt0; p.prc = q.prc; p.web = q.web; }   // v3.73
    if (p.si !== q.si) { p.si = q.si; siCambia = true; }
    if (p.ps0 && q.ps) { p.ps0.fu = q.ps.fu; p.ps0.d = q.ps.d; } if (p.pi0 && q.pi) { p.pi0.fu = q.pi.fu; p.pi0.d = q.pi.d; }
    if (p.t === 'c') { p.acr = q.acr; delete p.cv; cuevas = true; } p.det = true; }   // v3c: acceso crudo para el texto de medida
  for (const p of TROZOS.porGi.values()) if (!p.det && !p.x === !x && j.rows.length && p.gi >= j.rows[0][0] && p.gi <= j.rows[j.rows.length - 1][0]) p.det = true;   // sin nada de detalle en el tramo
  vedaRepasa();   // E-148: el detalle trae el periodo de cierre de las ferratas y el acceso de las cuevas
  if (siCambia || (cuevas && cvFiltro().activo)) aplicar();
  if (FICHA_PEND && FICHA_PEND.det && FICHA === FICHA_PEND) { const p = FICHA_PEND, ll = FICHA_LL; abreFicha(ficha(p), ll, p); setTimeout(() => { try { comPinta(); } catch (e) {} try { valFichaBotones(); } catch (e) {} try { estPinta(); } catch (e) {} }, 0); }   // v3.50: al llegar el detalle del trozo la ficha se repintaba sin «Estuve aquí», comentarios ni estado
}
async function trozosFin() {   // todo el detalle está: puntos sin fila de detalle quedan completos; se guarda el índice y se limpian copias de trozos viejos
  P.forEach(p => { p.det = true; });
  if (!('caches' in window)) return;
  const g = await trozosIndiceGuarda();
  if (!navigator.onLine) return;
  // v3.63: no se borra nada a lo que apunte el índice en uso NI el guardado en TROZOS_C (el que se usará sin conexión)
  let gc = null; try { gc = await (await trozosCache()).match(trozoUrl('indice.json')).then(r => r && r.json()); } catch (e) {}
  const vale = new Set(['indice.json'].map(trozoUrl));
  for (const x of [TROZOS.ix, g, gc]) if (x) [x.base, ...[...x.detalle || [], ...x.extra || [], ...x.xdetalle || []].map(d => d.f)].forEach(f => vale.add(trozoUrl(f)));   // v3.36: las ocultas ya guardadas se conservan
  try { for (const k of await caches.keys()) { const c = await caches.open(k); for (const q of await c.keys()) if (q.url.includes('/trozos/') && !vale.has(q.url.split('?')[0])) await c.delete(q); } } catch (e) {}
}
// ---------- E-114 (v1.79, orden de Rafael 2026-12-02 17:01): FILTRO POR PAÍS → PROVINCIA / REGIÓN → MUNICIPIO ----------
// geo/lugares-admin.json: países [iso, nombre, n], regiones [país, nombre, n, celdas de 1°], municipios [región, nombre, n].
// geo/<capa>.json (T = tabla de España en el orden de datos.json, X, m, r, b, er) y geo/a|c|em/<celda>.json: {"i": [...]}, un entero por fila
// en el mismo orden: >= 0 municipio; < 0 región = -(i+1). Calculado sin conexión (Natural Earth, dominio público; geoBoundaries gbOpen, ver
// geo/LICENCIAS.txt). Se baja al arrancar (≈0,5 MB comprimido) y queda guardado para usar sin cobertura; las capas, con cada capa o celda.
const GEO_DIR = 'geo/', GEO_MAXC = 60, GEO = {L: null, idx: {}, pidx: {}, regP: [], munR: [], fit: false, celdas: null, csig: ''};
let GS = null;   // selección: null (todo) o {p, r, m}: conjuntos de índices de países, regiones y municipios (v2.63)
const GSEL = {p: new Set(), r: new Set(), m: new Set()};
function geoIdx(n) {   // baja una vez el índice de una capa o celda; null si no hay (sin cobertura y sin copia)
  if (GEO.idx[n]) return Promise.resolve(GEO.idx[n]);
  if (!GEO.pidx[n]) GEO.pidx[n] = leeY(GEO_DIR + n + '.json').then(t => { GEO.pidx[n] = null; if (!t) return null; return (GEO.idx[n] = JSON.parse(t).i); }).catch(() => (GEO.pidx[n] = null));
  return GEO.pidx[n];
}
function geoAsigna(lista, n) { geoIdx(n).then(i => { if (!i) return; lista.forEach(o => { o.g = i[o.gi]; }); if (GS) aplicar(); }); }
const geoReg = g => g == null ? -1 : g >= 0 ? GEO.munR[g] : -g - 1;
function geoOk(g) { if (!GS) return true; if (g == null) return false;
  if (GS.m.size) return GS.m.has(g); const r = geoReg(g); if (GS.r.size) return GS.r.has(r); return GS.p.has(GEO.regP[r]); }
const geoSig = () => GS ? [[...GS.p].join('+'), [...GS.r].join('+'), [...GS.m].join('+')].join(',') : '';
// v2.56 (Rafael 2026-12-08 00:41): VARIOS PAÍSES a la vez. El desplegable elige el primero; «➕ Añadir otro país» suma más (chips con ✕).
// Con varios países, provincia y municipio no se usan (se vacían). PAISX = índices de los países añadidos además del del desplegable.
let PAISX = [];
function geoTexto(g) { if (g == null || !GEO.L) return ''; const R = GEO.L.regiones[geoReg(g)], Pa = R && GEO.L.paises[R[0]];
  return [g >= 0 ? GEO.L.municipios[g][1] : '', R ? R[1] : '', Pa ? Pa[1] : ''].filter(Boolean).join(', '); }
function geoCeldas() {   // celdas de 1° de lo elegido (para bajar solo eso fuera de España)
  const s = geoSig(); if (GEO.csig === s) return GEO.celdas;
  const RS = GS.m.size ? new Set([...GS.m].map(m => GEO.munR[m])) : GS.r.size ? GS.r : null, c = new Set();
  GEO.L.regiones.forEach((r, i) => { if (RS ? RS.has(i) : GS.p.has(r[0])) r[3].forEach(k => c.add(k)); });
  GEO.csig = s; GEO.celdas = c; return c; }
const geoPorFila = () => !!(TROZOS.ix && TROZOS.ix.geo);   // v3.36: los trozos ya traen el municipio de cada fila (_g): sin geo/T.json
function geoP() { if (geoPorFila()) return; const T = GEO.idx.T; if (T) P.forEach(p => { if (p.gi != null && p.gi < 1000000) p.g = T[p.gi]; }); }   // v4.25: las filas de datos-extra (gi ≥ 1e6) traen su municipio (_g)
const geoN = n => n.toLocaleString('es-ES');
function geoRellena() {
  const L0 = GEO.L, ip = $('cc').value, ir = $('pr').value, im = $('mu').value, qm = fold($('muq').value.trim());
  const ps = L0.paises.map((p, i) => [p, i]).filter(([p]) => p[0] && p[2]).sort((a, b) => ord(a[0][1], b[0][1]));   // v2.60: sin España fija arriba
  $('cc').innerHTML = '<option value="">Todos</option>' + ps.map(([p, i]) => `<option value="${i}">${esc(p[1])} (${geoN(p[2])})</option>`).join(''); $('cc').value = ip;
  const rs = L0.regiones.map((r, i) => [r, i]).filter(([r]) => r[2] && r[1] && (ip === '' || r[0] === +ip)).sort((a, b) => ord(a[0][1], b[0][1]));
  $('pr').innerHTML = '<option value="">Todas</option>' + rs.map(([r, i]) => `<option value="${i}">${esc(r[1])}${ip === '' ? ' · ' + esc(L0.paises[r[0]][1]) : ''} (${geoN(r[2])})</option>`).join(''); $('pr').value = ir;
  let ms = [];   // municipios: los de la región elegida; sin región, los que coinciden con lo escrito (3 letras o más)
  if (ir !== '' || qm.length >= 3) { ms = L0.municipios.map((m, i) => [m, i]).filter(([m, i]) => m[2] && (ir !== '' ? m[0] === +ir : (ip === '' || GEO.regP[m[0]] === +ip)) && (!qm || fold(m[1]).includes(qm)) || String(i) === im);
    ms.sort((a, b) => ord(a[0][1], b[0][1])); }
  const lim = 400, mas = ms.length > lim; if (mas) ms = ms.slice(0, lim);
  $('mu').innerHTML = `<option value="">${ir === '' && qm.length < 3 ? 'Elige provincia o escribe 3 letras' : 'Todos'}</option>` +
    ms.map(([m, i]) => `<option value="${i}">${esc(m[1])}${ir === '' ? ' · ' + esc(L0.regiones[m[0]][1]) : ''} (${geoN(m[2])})</option>`).join('') + (mas ? '<option disabled>… escribe más letras para ver el resto</option>' : '');
  $('mu').value = im; try { paisxPinta(); } catch (e) {}
}
function geoLee() {   // v2.63: selección múltiple en los tres niveles (GSEL); GS = null si no hay nada elegido
  GS = GSEL.p.size || GSEL.r.size || GSEL.m.size ? {p: GSEL.p, r: GSEL.r, m: GSEL.m} : null;
  try { geoUIPinta(); } catch (e) {} }
function paisxPinta() { const z = $('ccMas'); if (!z || !GEO.L) return; const a = $('cc').value, uno = a !== '' && $('pr').value === '' && $('mu').value === '';
  const nom = i => GEO.L.paises[i][1];
  z.innerHTML = (PAISX.length ? PAISX.map(i => `<span class="ccchip">${esc(nom(i))} <button type="button" data-ccx="${i}" aria-label="Quitar ${esc(nom(i))}">✕</button></span>`).join('') : '')
    + (uno ? `<select id="ccAdd" aria-label="Añadir otro país"><option value="">➕ Añadir otro país…</option>${[...$('cc').options].filter(o => o.value !== '' && o.value !== a && !PAISX.includes(+o.value)).map(o => `<option value="${o.value}">${esc(o.textContent)}</option>`).join('')}</select>` : '');
  $('pr').disabled = $('mu').disabled = $('muq').disabled = PAISX.length > 0; try { ccBtnPinta(); } catch (e) {} }
// v2.63 (Rafael 2026-12-08 10:06): SELECTORES CON CASILLAS en País, Provincia/región y Municipio: se marcan varios, todos o ninguno,
// con «Marcar todos · Desmarcar todos» en la línea del título y un buscador. Manda lo más concreto: municipios > regiones > países.
// País: «Tus países» (los más usados en este dispositivo) arriba y el resto por orden alfabético, sin España fija.
const USO_K = 'e114-paises-uso';
const usoLee = () => { try { return JSON.parse(localStorage.getItem(USO_K) || '{}'); } catch (e) { return {}; } };
function usoSuma(iso) { const u = usoLee(); u[iso] = (u[iso] || 0) + 1; try { localStorage.setItem(USO_K, JSON.stringify(u)); } catch (e) {} }
const GNIV = {p: 'paises', r: 'regiones', m: 'municipios'}, GLIM = 400;
function geoNom(k, i) { const L0 = GEO.L; return k === 'p' ? L0.paises[i][1] : k === 'r' ? L0.regiones[i][1] : L0.municipios[i][1]; }
function geoNombres() { if (!GEO.L) return ''; const k = GSEL.m.size ? 'm' : GSEL.r.size ? 'r' : GSEL.p.size ? 'p' : ''; if (!k) return '';
  const n = [...GSEL[k]].map(i => geoNom(k, i)).filter(Boolean); return n.length > 3 ? n.slice(0, 3).join(', ') + ` y ${n.length - 3} más` : n.join(', '); }
function geoCands(k, q) {   // [nombre, índice, cuenta] que se pueden elegir en ese nivel, según lo elegido arriba
  const L0 = GEO.L; let a;
  if (k === 'p') a = L0.paises.map((p, i) => [p[1], i, p[2], p[0]]).filter(x => x[3] && x[2]);
  else if (k === 'r') a = L0.regiones.map((r, i) => [r[1] ? r[1] + (GSEL.p.size === 1 ? '' : ' · ' + L0.paises[r[0]][1]) : '', i, r[2], r[0]]).filter(x => x[2] && x[0] && (!GSEL.p.size || GSEL.p.has(x[3])));   // v2.82: las «regiones» sin nombre (puntos sin provincia) salían como «· Alemania», parecían países
  else { if (!GSEL.r.size && q.length < 3 && !GSEL.m.size) return null;
    a = L0.municipios.map((m, i) => [m[1] + ' · ' + L0.regiones[m[0]][1], i, m[2], m[0]]).filter(x => x[2] && (GSEL.m.has(x[1]) || (GSEL.r.size ? GSEL.r.has(x[3]) : !GSEL.p.size || GSEL.p.has(GEO.regP[x[3]])))); }
  if (q) a = a.filter(x => fold(x[0]).includes(q));
  return a.sort((x, y) => ord(x[0], y[0])); }
function geoBtnTxt(k) { const n = GSEL[k].size; if (!n) return k === 'p' ? 'Todos' : k === 'r' ? 'Todas' : 'Todos';
  const v = [...GSEL[k]].map(i => geoNom(k, i)).filter(Boolean); return v.length > 2 ? v.slice(0, 2).join(', ') + ` y ${v.length - 2} más` : v.join(', '); }
function geoUIPinta() { if (!GEO.L) return; ['p', 'r', 'm'].forEach(k => { const b = $('gb-' + k); if (b) b.textContent = geoBtnTxt(k) + ' ▾'; const x = $('gx-' + k); if (x && !x.hidden) geoLista(k); }); try { lugChip(); } catch (e) {} }
function geoLista(k) { const q = fold($('gq-' + k).value.trim()), sel = GSEL[k], cands = geoCands(k, q), z = $('gl-' + k);
  if (cands === null) { z.innerHTML = '<small>Elige antes una provincia o escribe 3 letras.</small>'; return; }
  const fila = x => `<label><input type="checkbox" data-gk="${k}" data-gi="${x[1]}"${sel.has(x[1]) ? ' checked' : ''}> ${esc(x[0])} <small>(${geoN(x[2])})</small></label>`;
  let h = '';
  if (k === 'p' && !q) { const u = usoLee(), tus = cands.filter(x => u[x[3]]).sort((a, b) => u[b[3]] - u[a[3]] || ord(a[0], b[0])).slice(0, 6);
    if (tus.length) h += '<div class="cct">⭐ Tus países</div>' + tus.map(x => fila(x).replace('</label>', `<button type="button" class="gfx" data-gfx="${x[3]}" title="Quitar de «Tus países»" aria-label="Quitar ${esc(x[0])} de Tus países">✕</button></label>`)).join('') + '<div class="cct">Todos los países</div>'; }
  const mas = cands.length > GLIM; h += cands.slice(0, GLIM).map(fila).join('') + (mas ? `<small>… ${geoN(cands.length - GLIM)} más: escribe para afinar.</small>` : '') + (cands.length ? '' : '<small>Ninguno con ese nombre.</small>');
  z.innerHTML = h; }
function geoCambia() {   // al cambiar un nivel, lo de abajo que ya no cabe se quita
  if (GSEL.p.size) [...GSEL.r].forEach(r => { if (!GSEL.p.has(GEO.regP[r])) GSEL.r.delete(r); });
  if (GSEL.r.size) [...GSEL.m].forEach(m => { if (!GSEL.r.has(GEO.munR[m])) GSEL.m.delete(m); });
  else if (GSEL.p.size) [...GSEL.m].forEach(m => { if (!GSEL.p.has(GEO.regP[GEO.munR[m]])) GSEL.m.delete(m); });
  geoLee(); geoEncuadra(); aplicar(); }
// v2.65 (Rafael 2026-12-08 10:26): ✕ para quitar un país de «Tus países» (solo lo saca de favoritos; no lo desmarca).
document.addEventListener('click', e => { const x = e.target.closest && e.target.closest('[data-gfx]'); if (!x) return; e.preventDefault(); e.stopPropagation();
  const u = usoLee(); delete u[x.dataset.gfx]; try { localStorage.setItem(USO_K, JSON.stringify(u)); } catch (er) {} geoLista('p'); }, true);
document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-gab],[data-gall],[data-gnone],[data-gok]'); if (!t || !GEO.L) return; e.preventDefault();
  if (t.dataset.gab) { const k = t.dataset.gab, x = $('gx-' + k), abre = x.hidden; ['p', 'r', 'm'].forEach(o => { $('gx-' + o).hidden = true; }); x.hidden = !abre; if (abre) geoLista(k);   /* v3.05 (Rafael 14:38): ya no se borra lo escrito al abrir o al marcar */ return; }
  if (t.dataset.gok) { $('gx-' + t.dataset.gok).hidden = true; return; }
  const k = t.dataset.gall || t.dataset.gnone;
  if (t.dataset.gnone) GSEL[k].clear(); else { const c = geoCands(k, k === 'm' ? fold(($('gq-' + k) || {value: ''}).value.trim()) : ''); /* «Marcar todos» = todos (municipios: los de la lista) */ if (c) c.slice(0, k === 'm' ? 5000 : 1e6).forEach(x => GSEL[k].add(x[1])); }
  geoCambia(); });
document.addEventListener('change', e => { const c = e.target.closest && e.target.closest('[data-gk]'); if (!c) return; e.stopPropagation();
  const k = c.dataset.gk, i = +c.dataset.gi; if (c.checked) { GSEL[k].add(i); if (k === 'p') usoSuma(GEO.L.paises[i][0]); } else GSEL[k].delete(i); geoCambia(); }, true);
document.addEventListener('input', e => { const q = e.target.closest && e.target.closest('[data-gq]'); if (!q) return; e.stopPropagation(); geoLista(q.dataset.gq); }, true);
document.addEventListener('change', e => { if (e.target.id !== 'ccAdd' || e.target.value === '') return; PAISX.push(+e.target.value); geoLee(); geoEncuadra(); aplicar(); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ccx]'); if (!b) return; PAISX = PAISX.filter(i => i !== +b.dataset.ccx); geoLee(); geoEncuadra(); aplicar(); });
function geoEncuadra() {   // país o región: a sus celdas; municipio: a sus puntos cuando estén pintados
  if (!GS) return; GEO.fit = false;
  if (typeof alrMapaVisible === 'function' && !alrMapaVisible()) { GEO_PEND = true; return; }   // v2.47: con el mapa oculto Leaflet mide 0 px
  if (GS.m.size) { GEO.fit = true; setTimeout(geoEncuadraFin, 300); return; }
  const c = [...geoCeldas()].map(k => k.split('_').map(Number)); if (!c.length) return;
  const la = c.map(x => x[0]), lo = c.map(x => x[1]);
  const bg = bbGrueso(c.map(x => [x[0] + .5, x[1] + .5, 1]), .5);   // v2.47: sin ultramar ni islas lejanas (Francia, España + Canarias…)
  map.fitBounds(bg || [[Math.min(...la), Math.min(...lo)], [Math.max(...la) + 1, Math.max(...lo) + 1]], {padding: [10, 10], maxZoom: 11});
}
function geoEncuadraFin() { if (!GEO.fit) return; let b = null;   // fuera de España solo cuenta si ya se ha pintado lo elegido
  [cl, clA, clS, clM, clR, clB].concat(EUSIG.startsWith('G' + geoSig() + '|') ? [clEU, clEUa, clEUs, clEUh] : []).forEach(g => { const x = g.getLayers().length ? g.getBounds() : null; if (x && x.isValid()) b = b ? b.extend(x) : L.latLngBounds(x.getSouthWest(), x.getNorthEast()); });
  if (b) { GEO.fit = false; map.fitBounds(b, {padding: [30, 30], maxZoom: 13}); } }
$('cc').addEventListener('change', () => { $('pr').value = ''; $('mu').value = ''; $('muq').value = ''; PAISX = PAISX.filter(i => String(i) !== $('cc').value); geoRellena(); geoLee(); geoEncuadra(); });
$('pr').addEventListener('change', () => { const ir = $('pr').value; if (ir !== '' && $('cc').value === '') $('cc').value = String(GEO.regP[+ir]);
  $('mu').value = ''; $('muq').value = ''; geoRellena(); geoLee(); geoEncuadra(); });
$('mu').addEventListener('change', () => { const im = $('mu').value; if (im !== '') { const ir = GEO.munR[+im]; $('cc').value = String(GEO.regP[ir]); geoRellena(); $('pr').value = String(ir); geoRellena(); $('mu').value = im; }
  geoLee(); geoEncuadra(); });
$('muq').addEventListener('input', e => { e.stopPropagation(); if (GEO.L) geoRellena(); });
$('geoX').addEventListener('click', () => { PAISX = []; GSEL.p.clear(); GSEL.r.clear(); GSEL.m.clear(); $('cc').value = $('pr').value = $('mu').value = $('muq').value = ''; geoRellena(); geoLee(); aplicar(); });
async function geoInicio() {
  const t = await leeY(GEO_DIR + 'lugares-admin.json');
  if (!t) { $('cc').title = 'Sin cobertura y sin copia guardada: el filtro por país aún no está disponible.'; return; }
  GEO.L = JSON.parse(t); GEO.regP = GEO.L.regiones.map(r => r[0]); GEO.munR = GEO.L.municipios.map(m => m[0]); geoRellena(); selGeoIni();
  if (geoPorFila()) { if (GS) aplicar(); } else if (await geoIdx('T')) { geoP(); if (GS) aplicar(); }
}
function rellenaCC() { geoP(); }   // los desplegables ya no salen de la tabla: los rellena geoInicio()
const ord = (x, y) => x.localeCompare(y, 'es');
function encuadra() { setTimeout(() => { const b = cl.getBounds(); if (b.isValid()) map.fitBounds(b, {padding: [20, 20], maxZoom: 12}); }, 0); }
// partir-datos: lugares-admin.json (≈0,5 MB) ya no compite con la base de datos al arrancar: se pide en cuanto llega la base (o al
// momento si hay un lugar guardado, para no pintar toda España y filtrar después, o si se lee datos.json entero).
let GEO_PEDIDO = false;
function geoArranca() { if (GEO_PEDIDO) return; GEO_PEDIDO = true; geoInicio().catch(e => console.warn('GEO', e)); }
function geoGuardado() { try { const v = JSON.parse(localStorage.getItem('e114-seleccion-v1') || 'null'), g = v && v.g;   // = SEL_K (aún no definida aquí)
  return !!(g && Object.values(g).some(x => Array.isArray(x) ? x.length : x != null && x !== '')); } catch (e) { return true; } }
if (DATOS_PARAM || geoGuardado()) geoArranca();
setTimeout(geoArranca, 20000);   // por si la base tarda muchísimo


// ---------- marcadores y ficha ----------
let MK = [];
function color(p) { if (p.t === 'n') return NORD; if (p.t === 'u') return ALP; if (p.t === 'r') return REFU; if (p.t === 'p') return PCOL[p.pt] || PCOL.nat; if (p.t === 'c') return CUEVA; if (p.t === 'f') return COL[KC[p.K] || 'gris']; return COL[LVC[p.lv]] || COL.gris; }
function ficha(p) {
  const min = v => v == null ? null : v === 0 ? 'inmediato' : v + ' min';
  const R = [['Zona', p.z], p.g != null && GEO.L ? ['Municipio', geoTexto(p.g)] : null, p.pr && !String(p.z).includes(p.pr) ? ['Provincia', p.pr + (p.cc ? ' (' + p.cc + ')' : '')] : null,
    p.t === 'b' ? ['Compromiso / dificultad', p.lv] : null,
    p.t === 'b' && (p.V != null || p.A != null) ? ['Graduación', `V${p.V ?? '?'} A${p.A ?? '?'} ${p.C}`] : null,
    p.t === 'b' ? ['Rápel máx.', p.rm != null ? p.rm + ' m' : 'sin dato'] : null,   // v2.26 (Rafael 23:05)
    p.t === 'c' && cvTexto(cvP(p), true) ? ['Datos de la cueva', cvTexto(cvP(p), true) + ' (según ' + (p.fu || 'la fuente').split(/[(·,]/)[0].trim() + ')'] : null,   // v2.34
    p.t === 'f' ? ['K', (p.K || 'sin dato') + (p.kf ? ' (según la fuente: ' + p.kf + ')' : '')] : null,
    p.t === 'f' && p.desn != null ? ['Desnivel', p.desn.toLocaleString('es-ES') + ' m'] : null,   // v3.73: fichas de ferratas completadas (fuente de cada dato en propuestas/ferratas-fichas/)
    p.t === 'f' && p.lonm != null ? ['Longitud equipada', p.lonm.toLocaleString('es-ES') + ' m'] : null,
    p.t === 'f' && p.alt0 != null ? ['Altitud del inicio', p.alt0.toLocaleString('es-ES') + ' m'] : null,
    p.t === 'f' && p.ori ? ['Orientación', p.ori] : null,
    min(p.ta) ? ['Aproximación', min(p.ta)] : null, p.tap ? ['Tipo de aproximación', {sencilla: 'Sencilla', empinada: 'Empinada', dificil: 'Difícil', machete: 'Con machete'}[p.tap] || p.tap] : null, min(p.td) ? [p.t === 'b' ? 'Descenso' : 'Actividad', min(p.td)] : null, min(p.tr) ? ['Retorno', min(p.tr)] : null,
    p.comb ? ['Combinación de coches', p.comb] : null, p.restr ? ['Restricciones', p.restr] : null, p.t === 'f' && p.prc ? ['Precio', p.prc] : null,
    p.t === 'r' ? ['Estado', p.est || 'sin dato'] : null,
    p.t === 'n' ? ['Circuitos de fondo', p.V != null ? p.V.toLocaleString('es-ES') + ' km' : 'sin dato de km'] : null,   // v3.42: esquí nórdico (V = km de pistas, A = altitud, C = servicios)
    p.t === 'n' && p.A != null ? ['Altitud', p.A.toLocaleString('es-ES') + ' m'] : null,
    p.t === 'n' ? ['Servicios', p.C || 'sin dato (alquiler, raquetas…)'] : null,
    p.t === 'u' ? ['Pistas de descenso', p.V != null ? p.V.toLocaleString('es-ES') + ' km' : 'sin dato de km'] : null,   // v3.70: esquí alpino (V = km de pistas, A = cota máxima de las pistas, C = pistas por color, remontes y cotas)
    p.t === 'u' && p.A != null ? ['Cota máxima de las pistas', p.A.toLocaleString('es-ES') + ' m'] : null,
    p.t === 'u' ? ['Pistas y remontes', p.C || 'sin dato'] : null,
    p.t === 'p' ? ['Tipo', {ac:'Área de autocaravanas', cam:'Camping', nat:'Zona natural / acampada'}[p.pt]] : null,
    p.t === 'p' ? ['Pago', {g:'Gratis', p:'De pago', '?':'Sin dato'}[p.pg]] : null,
    p.t === 'p' ? ['Calidad', ['0/5 negro', '1/5 morado', '2/5 rojo', '3/5 azul', '4/5 verde', '5/5 verde'][calidad(p)] + ' — nota por servicios y gratuidad'] : null,
    p.t === 'p' && p.pn ? ['Parking', p.pn.replace(/\s*https?:\/\/\S+$/, '')] : null, p.ep ? ['Época', p.ep] : null, p.de ? ['Nota', p.de] : null, VQ[p.t] ? valFilaQ(p.id, p.t) : null].filter(Boolean);   // v2.39
  const urls = '<small>Enlaces de las fuentes: arriba</small>';
  return `<div class="pop"><b>${esc(p.n || '(sin nombre)')}</b>${p.nd && !(p.t === 'c' && cvP(p).cc) ? `<div class="ndav">⚠️ <b>Sin interés deportivo</b>: ${esc(p.nd)}. Sale porque has desmarcado «Solo interés deportivo» (para investigación o exploración).</div>` : ''}${fichaFuentes(p)}<table>${R.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>${fichaEnlaces(p)}${fichaWikiloc(p)}${fichaMZ(p)}${PKT_P.has(p.t) ? fichaParkings(p) : ''}${urls}
  
  ${p.t === 'b' || p.t === 'f' ? ` · <a href="https://www.google.com/search?q=${encodeURIComponent('site:wikiloc.com ' + (p.n || '') + ' ' + (p.pr || ''))}" target="_blank" rel="noopener">${wikilocs(p).length || (p.wl || []).length ? 'Otras rutas en Wikiloc' : 'Buscar en Wikiloc'}</a>` : ''}
  ${(p.t === 'b' || p.t === 'f' || p.t === 'r') ? '' : ((p.t === 'c' && cvP(p).cc) ? ` · <span class="cerrada">🚫 Cueva cerrada al público: no practicable; respeta la restricción y la fuente.${(() => { const a = cvP(p).ac; return a && (a.fecha || a.fuente) ? ' <small>(' + esc([a.fecha, a.fuente].filter(Boolean).join(' · ')) + ')</small>' : ''; })()}</span>` : '') + ` · <a href="https://www.google.com/maps/dir/?api=1&destination=${p.la},${p.lo}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS ${gpsQue(p.t)}</a>`}
  ${p.t === 'p' ? ` · <a href="#" data-on="corrigePernocta" data-a="${encA(p.id)}">✏ Proponer corrección de este sitio</a>` : ''}
  · <a href="#" data-on="alrededor" data-a="${encA(p.la, p.lo, String(p.n || 'este punto').replace(/'/g, ''))}">Buscar alrededor</a></div>`;
}

// ---------- E-070: enlaces de TODAS las fuentes, arriba y en primer plano, como botones cortos con nombre ----------
const FU_NOM = [[/deandar\.com/i, 'Ficha en deandar.com'], [/infobarrancos/i, 'Infobarrancos'], [/descente-canyon/i, 'Descente-Canyon'], [/opencanyon/i, 'OpenCanyon'], [/wikiloc/i, 'Wikiloc'],
  [/karsteau/i, 'Karsteau'], [/karstexplo/i, 'Karstexplo'], [/matienzocaves/i, 'Matienzo'], [/clubviana|espeleoclubviana/i, 'Espeleoclub Viana'],
  [/navarra\.es/i, 'IDENA Navarra'], [/larioja\.org/i, 'IDErioja'], [/asturias\.es/i, 'SITPA-IDEAS'], [/rediam|juntadeandalucia/i, 'Junta de Andalucía'], [/wikidata/i, 'Wikidata'], [/wikipedia/i, 'Wikipedia'],
  [/commons\.wikimedia/i, 'Wikimedia Commons'], [/camptocamp/i, 'Camptocamp'], [/openstreetmap/i, 'OpenStreetMap'], [/google\.com\/maps\/d\//i, 'Mapa de origen (My Maps)'],
  [/drive\.google/i, 'Drive'], [/visor\.gva|dogv\.gva/i, 'Generalitat Valenciana'], [/feec\.cat/i, 'FEEC'], [/tenerifeon|tenerife\.es/i, 'Cabildo de Tenerife'],
  [/saih|chtajo|chebro/i, 'Caudales (SAIH)'], [/xunta|turismo\.gal/i, 'Xunta / Turismo de Galicia'], [/aragon\.es/i, 'Gobierno de Aragón'], [/campaments\.cat|catalunya\.com/i, 'Turisme de Catalunya'], [/park4night/i, 'Park4Night'],
  [/nec-espeleo\.org/i, 'NEC Condeixa'], [/necasesimbra/i, 'NECA Sesimbra'], [/gpspombal/i, 'GPS Pombal'], [/\/\/(www\.)?gem\.pt/i, 'GEM']];
function fuNombre(u) { for (const [re, n] of FU_NOM) if (re.test(u)) return n;
  try { const h = new URL(u).hostname.replace(/^www\./, '').split('.'); const s = h.length > 2 ? h[h.length - 3] : h[0]; return s.charAt(0).toUpperCase() + s.slice(1); } catch (e) { return 'Enlace'; } }
const urlsDe = v => (String(v || '').match(/https?:\/\/[^\s|;‖]+/g) || []).map(u => u.replace(/[).,]+$/, ''));
function enlacesFuente(p) {
  const out = [], vistos = new Set(), pon = (u, n, cls) => { if (!u || vistos.has(u) || /google\.[a-z.]+\/maps(\?|\/dir|\/search)/i.test(u)) return; vistos.add(u); out.push({u, n: n || fuNombre(u), cls: cls || ''}); };
  const urls = String(p.url).split(/\s*;\s*/).filter(Boolean), ib = urls.find(u => /infobarrancos/i.test(u)), w = wikilocs(p);
  if (p.t === 'b' || p.t === 'f') {           // Wikiloc primero: el directo del mapa de origen; si no, la ficha de Infobarrancos (lo trae dentro)
    w.forEach((u, i) => pon(u, 'Wikiloc' + (/^B-IB-/.test(p.id) ? ' (Infobarrancos)' : '') + (i ? ' ' + (i + 1) : ''), 'wl'));
    (p.wl || []).forEach((x, i) => pon(x.u, 'Wikiloc (' + x.fu + ')' + (i ? ' ' + (i + 1) : ''), 'wl'));   // v3.77
    if (!w.length && !(p.wl || []).length && ib) { out.push({u: ib, n: 'Wikiloc (dentro de Infobarrancos)', cls: 'wl'}); }
  }
  urls.forEach(u => pon(u));
  const nt = {}, tn = x => (x.fu ? x.fu.replace(/\s*\(.*$/, '') : fuNombre(x.u)); p.topo.forEach(x => { nt[tn(x)] = (nt[tn(x)] || 0) + 1; });
  const it = {}; p.topo.forEach(x => { const n = tn(x); it[n] = (it[n] || 0) + 1; pon(x.u, '📐 Topo ' + n + (nt[n] > 1 ? ' ' + it[n] : ''), 'tp'); });
  p.acc.forEach(x => pon(x.u, (x.fu ? x.fu.replace(/\s*\(.*$/, '') : fuNombre(x.u)) + (/gpx/i.test(x.t) ? ' · GPX' : /track/i.test(x.t) ? ' · track' : '')));
  [p.fu, p.ps && p.ps.fu, p.pi && p.pi.fu, p.pf, p.pn].forEach(v => urlsDe(v).forEach(u => pon(u)));
  if (p.cau) pon(p.cau, 'Caudales');
  return out;
}
function fichaFuentes(p) {
  const l = enlacesFuente(p); if (!l.length) return '';
  return `<div class="fts">${l.map(x => `<a class="ft ${x.cls}" href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>`).join('')}</div>`;
}
// ---------- E-069: PREFERENCIA a la ruta de Wikiloc que trae el mapa de origen de Rafael (Infobarrancos: probadas y corregidas) ----------
// Solo enlace (Wikiloc no permite copiar sus tracks). Si el My Maps de Infobarrancos trae el enlace, va el primero; si no, se manda a la
// ficha de Infobarrancos, que suele llevar su ruta de Wikiloc, antes de la búsqueda genérica.
function wikilocs(p) { return String(p.url).split(/\s*;\s*/).filter(u => /wikiloc\.com/i.test(u)); }
// v3.77 (petición de Rafael 2026-12-12 10:46): apartado «Ruta en Wikiloc» del barranco = el enlace OFICIAL, el que ya pone la ficha del barranco
// en su fuente (columna wl: «fuente|página de la fuente|enlace de Wikiloc ‖ …»; de dónde sale cada uno en propuestas/wikiloc-enlaces.json) o el
// mapa de origen de Infobarrancos (columna url). Solo la página de la ruta, nunca la descarga. Si no hay, botón para proponerlo (tipo 'wikiloc').
const wlOk = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && /(^|\.)wikiloc\.com$/i.test(x.hostname) && !/download/i.test(x.pathname + x.search); } catch (e) { return false; } };
// v4.22: la misma ruta de Wikiloc puede venir con varias URLs (slug de idioma, view.do?id=…) y desde varias fuentes; se agrupan por el
// ID de la ruta (el último número largo de la URL) para no repetir botones, conservando TODAS las atribuciones (p. ej. OpenCanyon e Infobarrancos).
const wlId = u => { const m = String(u).match(/\d{4,}/g); return m && m.length ? m[m.length - 1] : String(u).toLowerCase(); };
function fichaWikiloc(p) {
  if (p.t !== 'b' || p.det === false) return '';
  const L0 = [], byId = new Map(), pon = (u, fu, pag) => {
    const id = wlId(u), ex = byId.get(id);
    if (ex) { if (fu && !ex.ats.some(a => a.fu === fu && a.pag === pag)) ex.ats.push({fu, pag}); return; }
    const e = {u, ats: [{fu, pag}]}; byId.set(id, e); L0.push(e);
  };
  wikilocs(p).filter(wlOk).forEach(u => pon(u, /^B-IB-/.test(p.id) ? 'mapa de Infobarrancos' : 'mapa de origen', ''));
  (p.wl || []).forEach(x => pon(x.u, x.fu, /^https?:\/\//.test(x.t) ? x.t : ''));
  if (!L0.length) return `<div class="pks"><b>🥾 Ruta en Wikiloc</b><br><small>Ninguna fuente enlaza todavía su ruta de Wikiloc.</small><br><button type="button" data-on="proponWikiloc" data-a="${encA(p.id)}">➕ Añadir enlace a la ruta de Wikiloc</button></div>`;
  const att = e => e.ats.filter(a => a.fu).map(a => a.pag ? `<a href="${esc(a.pag)}" target="_blank" rel="noopener">${esc(a.fu)}</a>` : esc(a.fu)).join(', ');
  return `<div class="pks"><b>🥾 Ruta en Wikiloc</b><br>${L0.map((x, i) => `<a href="${esc(x.u)}" target="_blank" rel="noopener">Ruta en Wikiloc${L0.length > 1 ? ' ' + (i + 1) : ''}</a> <small>(enlazada en ${att(x) || '—'})</small>`).join('<br>')}</div>`;
}
// ---------- dos parkings: superior (inicio) e inferior (salida / coche de la combinación) — E-065 ----------
const PK = {s: {t: 'Parking superior', sub: 'inicio, aproximación', col: '#1565c0', ic: 'P↑'}, i: {t: 'Parking inferior', sub: 'salida, coche de la combinación', col: '#2e7d32', ic: 'P↓'}};
// v3.47 (decisión de Rafael 18:25): POSIBLE PARKING = parking deducido (la fuente no lo marca como punto de ESTE barranco; p. ej. la reseña
// de Descente-Canyon dice «se aparca en el parking de X» y la posición es el punto «parking» de X). En la tabla, ps_fu/pi_fu empieza por
// «[deducido]» o «[deducido: texto]» (el texto va en la etiqueta, p. ej. «de la reseña de Descente-Canyon»); la base de los trozos trae ps_d/pi_d.
// En el mapa sale en NARANJA con borde discontinuo y «?»; en la ficha, «Posible parking (deducido …)» en naranja. Vale para cualquier parking deducido que se apruebe.
const PKDED_COL = '#ef6c00', pkDedRe = /^\s*\[deducido[^\]]*\]/i;
// v3.76 (Rafael 2026-12-12 10:29): dos parkings de un barranco SIN ASIGNAR (no se sabe cuál es el de arriba y cuál el de abajo): ps_fu y pi_fu llevan «[sin asignar]».
// Salen como «Parking (opción 1 / 2)», iconos P1/P2, sin flecha, con botones «Es el de arriba / Es el de abajo» para que quien lo conozca lo asigne (va como propuesta).
var pkSARe = /\[sin asignar\]/i;
const pkSA = p => !!(p && p.ps && p.pi && p.ps.a && p.pi.a);
const pkDedTxt = x => { const m = String(x && x.fu || '').match(/^\s*\[deducido(?::\s*([^\]]*))?\]/i); return 'Posible parking (deducido' + (m && m[1] ? ' ' + m[1].trim() : '') + ')'; };
const icoP = (k, uno, ded, sa, dx = 0) => L.divIcon({className: 'pk' + (ded ? ' pkded' : ''), html: `<span style="background:${ded ? PKDED_COL : PK[k].col}">${sa ? (k === 's' ? 'P1' : 'P2') : uno ? 'P' : PK[k].ic}${ded ? '?' : ''}</span>`, iconSize: [34, 20], iconAnchor: [17 - dx, 10]});
// v3.29 (lote de comentarios de los probadores): si el punto tiene UN SOLO parking (y no es un barranco con combinación de coches,
// que necesita el de salida), se llama simplemente «Parking», sin «superior / inferior / de inicio», en la ficha y en el mapa.
const pkUno = p => !!p && (!!p.ps !== !!p.pi) && !(p.t === 'b' && String(p.comb || '').startsWith('s'));
// v2.55 (Rafael 2026-12-08 00:39): «Cómo llegar» pasa a ser un símbolo de GPS (flecha de navegación) con «GPS»; el texto completo queda en title/aria-label.
const GPSI = '<span class="gpsi" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2 4.5 20.3l.7.7L12 18l6.8 3 .7-.7z"/></svg></span>';
const ir = (la, lo) => `https://www.google.com/maps/dir/?api=1&destination=${la},${lo}`;
function origen(fu) { fu = String(fu).replace(pkDedRe, '').replace(pkSARe, '').trim(); const u = (String(fu).match(/https?:\/\/\S+/) || [''])[0]; const t = String(fu).replace(/\s*·?\s*https?:\/\/\S+/, '');   // v3.47: sin la marca «[deducido]»
  return esc(t || 'sin dato') + (u ? ` · <a href="${esc(u)}" target="_blank" rel="noopener">ver ficha</a>` : ''); }
// v4.39 (Dot 2026-12-31 23:19): accesos de la fuente sin confirmar como aparcamiento (id → [lat, lon] del punto). La lista va DENTRO de app.js:
// está siempre antes de pintar cualquier ficha; no depende de otra descarga, de palabras ni del idioma. Un parking guardado por el usuario cuenta como comprobado.
const ACD = {"F-OSM-0024":[42.621913,0.538058],"F-OSM-0092":[42.830034,-5.172998],"F-OSM-0123":[42.731941,-0.311134],"F-OSM-0126":[42.300575,2.16635],"F-C2C-1938627":[42.47309,2.66986],"F-C2C-1451556":[42.955916,-0.213445],"F-C2C-1431911":[42.798053,2.498603],"F-C2C-916028":[42.768643,1.498087],"F-C2C-907395":[42.649151,-0.061206],"F-C2C-871508":[42.5322,1.69664]};
function acDud(p, x) { const c = p && x && ACD[p.id]; return !!c && !(MIOS[p.id] && MIOS[p.id].s) && Math.abs(x.la - c[0]) < 1e-5 && Math.abs(x.lo - c[1]) < 1e-5; }
function fichaParkings(p) {
  const comb = String(p.comb || '').startsWith('s'), kinds = p.t === 'b' || p.t === 'f' ? ['s', 'i'] : ['s'];   // E-079 (v1.48): ferratas con parking de inicio y de fin
  const uno = pkUno(p);
  // v3.75 (Rafael 2026-12-12 10:22): parking único de un barranco → «➕ Añadir otro parking»; si el nuevo es el de abajo, el que había pasa a ser el de arriba (y al revés)
  const otro = uno && p.t === 'b' ? `<br><label class="pkdupl"><input type="checkbox" class="pkdup"> Duplicar parking (superior / inferior)</label><span class="pkdupb" hidden> · El nuevo es el: <button type="button" data-on="otroPk" data-a="${encA(p.id, 's')}">⬆ superior (inicio)</button> <button type="button" data-on="otroPk" data-a="${encA(p.id, 'i')}">⬇ inferior (salida)</button></span>` : '';   // v3.75 (Rafael 10:24): casilla desmarcada al principio
  const sa = pkSA(p);
  if (sa) { const f2 = k => { const x = p[k === 's' ? 'ps' : 'pi'], n = k === 's' ? 1 : 2;
      return `<div class="pkr${x.d ? ' pkdedr' : ''}"><span class="pkb${x.d ? ' pkdedb' : ''}" style="background:${x.d ? PKDED_COL : '#546e7a'}">P${n}${x.d ? '?' : ''}</span> <b${x.d ? ' class="pkdedt"' : ''}>Parking (opción ${n})</b><br><a class="navb" href="${ir(x.la, x.lo)}" target="_blank" rel="noopener" title="Cómo llegar a este parking (GPS)" aria-label="Cómo llegar a este parking (GPS)">${GPSI} GPS al parking (opción ${n})</a> <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, k)}">🗺 Mapa</button> · ¿Cuál es? <button type="button" data-on="asignaPk" data-a="${encA(p.id, k, 's')}">⬆ El de arriba</button> <button type="button" data-on="asignaPk" data-a="${encA(p.id, k, 'i')}">⬇ El de abajo</button><br><small>Origen: ${origen(x.fu)}</small></div>`; };
    return `<div class="pks">${fichaOfc(p)}<div class="pkr"><small>Hay dos parkings para este barranco y no se sabe cuál es el de arriba (inicio) y cuál el de abajo (salida). ${p.ps.d || p.pi.d ? 'Son posibles parkings: compruébalo antes de ir. ' : ''}Si lo sabes, dilo con los botones.</small></div>${f2('s')}${f2('i')}${gpsPuntos(p)}${marcaIF(p)}</div>`; }
  const fila = k => { const x = p[k === 's' ? 'ps' : 'pi'], nom = uno && x ? 'Parking' : p.t === 'b' ? PK[k].t : (p.t === 'r' || p.t === 'c' || PK_PIE[p.t]) ? 'Parking / inicio a pie' : p.t === 'f' ? (k === 's' ? 'Parking de inicio' : 'Parking de fin') : 'Parking';
    const marca = `<br><span class="pkbt"><button type="button" data-on="marcaParking" data-a="${encA(p.id, k)}">📍 ${x ? 'Corregir' : 'Marcar'} ${uno && x ? 'parking' : nomPk(p, k)}</button></span>` + (MIOS[p.id] && MIOS[p.id][k] ? (yaPropuesto(p.id, k) ? ' <small>📤 propuesto</small>' : ` <button type="button" data-on="proponParking" data-a="${encA(p.id, k)}">📤 Enviar propuesta</button>`) + ` <a href="#" data-on="quitaParking" data-a="${encA(p.id, k)}">Quitar el mío</a>` : '') + (x && !(MIOS[p.id] && MIOS[p.id][k]) && !p.yo ? ` <button type="button" data-on="pideQuitar" data-a="${encA(p.id, k)}">🗑 Quitar este parking</button>` : '');
    if (!x && k === 'i' && p.t === 'f') return `<div class="pkr"><span class="pkb" style="background:${PK[k].col}">${PK[k].ic}</span> <b>${nom}</b> <small>(solo si es distinto del de inicio)</small> · ${marca}</div>`;
    // v2.77 (Rafael 2026-12-08 11:52): sin parking inferior conocido ya no se pinta como un segundo parking (P↓ «sin dato» parecía que había dos)
    if (!x && k === 'i' && p.t === 'b' && !comb) return `<div class="pkr pkno"><small>Combinación de coches: ${p.comb ? 'no hace falta' : 'sin dato'}${p.comb ? '' : ' (si la hay, puedes marcar el parking de salida)'}</small>${p.comb ? '' : marca}</div>`;
    // v3.45 (Rafael 2026-12-10 13:38): barranco CON combinación de coches y sin parking de abajo → aviso claro para que lo marque quien lo conozca
    if (!x && k === 'i' && p.t === 'b' && comb) return `<div class="pkr pkfalta"><span class="pkb" style="background:${PK[k].col}">${PK[k].ic}</span> <b>⚠️ Combinación de coches: falta el parking de abajo, márcalo si lo conoces</b> · ${marca}</div>`;
    if (!x) return false ? ''
      : `<div class="pkr"><span class="pkb" style="background:${PK[k].col}">${PK[k].ic}</span> <b>${nom}</b> <small>(${PK[k].sub})</small>: sin verificar — mira la reseña o Wikiloc · ${marca}</div>`;
    if (p.t === 'b' && pkCoincide(p, x)) return `<div class="pkr pkno"><small>${nom}${uno ? '' : ` (${PK[k].sub})`}: es el mismo punto que el de «Puntos de la fuente» (a menos de 150 m) · </small>${marca}</div>`;   // v4.02: no duplicar
    if (x.d) return `<div class="pkr pkdedr"><span class="pkb pkdedb" style="background:${PKDED_COL}">${uno ? 'P' : PK[k].ic}?</span> <b class="pkdedt">${pkDedTxt(x)}</b>${uno ? '' : ` <small>(${PK[k].sub})</small>`}<br><small>No es un parking marcado para este barranco por la fuente: compruébalo antes de ir.</small><br><a class="navb" href="${ir(x.la, x.lo)}" target="_blank" rel="noopener" title="Cómo llegar a este posible parking (GPS)" aria-label="Cómo llegar a este posible parking (GPS)">${GPSI} GPS al posible parking</a> <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, k)}">🗺 Mapa</button> · ${marca}${otro}<br><small>Origen: ${origen(x.fu)}</small></div>`;   // v3.47
    // v9 (Dot 2026-12-18 15:16): si la fuente dice que este parking es el de la ficha del AFLUENTE y SIN COMPROBAR para este tramo, el propio rótulo del botón lo dice (el destino no cambia)
    const pkAf = /afluente/i.test(String(x.fu || '')) && /sin comprobar para este tramo/i.test(String(x.fu || '')), pkTx = pkAf ? 'al parking del afluente · sin comprobar para este tramo' : uno ? 'al parking' : k === 's' ? 'al parking de arriba' : 'al parking de abajo';
    return `<div class="pkr"><span class="pkb" style="background:${PK[k].col}">${uno ? 'P' : PK[k].ic}</span> <b>${nom}</b>${uno ? '' : ` <small>(${PK[k].sub})</small>`}<br>${acDud(p, x) ? '<small class="sinver">⚠️ Acceso sin confirmar: puede ser el pueblo y no el aparcamiento</small><br>' : ''}<a class="navb" href="${ir(x.la, x.lo)}" target="_blank" rel="noopener" title="Cómo llegar ${pkAf ? 'al parking del afluente (sin comprobar para este tramo)' : 'a este parking'} (GPS)" aria-label="Cómo llegar ${pkAf ? 'al parking del afluente (sin comprobar para este tramo)' : 'a este parking'} (GPS)">${GPSI} GPS ${pkTx}</a> <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, k)}">🗺 Mapa</button> · ${marca}${otro}<br><small>Origen: ${origen(x.fu)}</small></div>`; };
  return `<div class="pks">${apxLinea(p)}${fichaOfc(p)}${pkNotaF(p)}${kinds.map(fila).join('')}${gpsPuntos(p)}${marcaIF(p)}</div>`;
}
// v4.27 (M12-ver, aviso de Dot 2026-12-18 03:17): la nota de parking de una ferrata (pnota, parafraseada de la fuente) con su fuente (pfu) y la marca «sin verificar en el terreno»
function pkNotaF(p) {
  if (p.t !== 'f' || !p.pn) return '';
  const txt = String(p.pn).replace(/\s*https?:\/\/\S+$/, '').replace(/^\s*Aparcamiento \(según la fuente, sin verificar en el terreno\):\s*/i, '').trim();
  if (!txt) return '';
  const us = urlsDe(p.pf).slice(0, 2).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>`);
  return `<div class="pkr pknota"><span class="pkb" style="background:#546e7a">P</span> <b>Aparcamiento</b><br>${esc(txt)}<br><small>Según la fuente, sin verificar en el terreno${us.length ? ' · Fuente: ' + us.join(' · ') : ''}</small></div>`;
}
// v3.93 (Rafael 2026-12-13 01:57): NUNCA «GPS al punto del mapa» (no dice qué es). Solo botones con nombre: inicio / final del barranco
// (coordenadas que da la fuente, p. ej. OpenCanyon «Inicio del Cañón» / «Final del Cañón»), boca de la cueva, refugio, etc.
// Si en un barranco no se sabe qué es el punto, no hay botón (quedan los parkings y los enlaces de la fuente).
function gpsQue(t) { return {c: 'a la boca de la cueva', r: 'al refugio', f: 'al inicio de la ferrata', p: 'al sitio de pernocta', a: 'al punto de agua', v: 'al punto de vaciado', n: 'a la estación de esquí nórdico', u: 'a la estación de esquí', d: 'a las duchas', w: 'al área', l: 'al pueblo'}[t] || ('a: ' + String(BNOM[t] || 'este sitio').toLowerCase()); }
function gpsQueY(y) { return {z: 'a la zona de escalada', k: 'a la escuela de escalada', r: 'al refugio', b: 'al barranco (punto de OpenCanyon)', m: 'al punto de la ruta (Camptocamp)', n: 'al punto de la ruta (OpenStreetMap)'}[y.y] || 'a este sitio'; }
function gpsDeEnlace(x) { const m = /[?&]q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/.exec(x.u || '') || /(-?\d{1,2}\.\d{3,}),\s*(-?\d{1,3}\.\d{3,})/.exec(x.t || ''); return m ? [+m[1], +m[2]] : null; }
// v3.95: línea de UBICACIÓN APROXIMADA, la primera del bloque de parkings (bien visible); desaparece sola en cuanto hay parking (apxDe)
function apxLinea(p) { return apxDe(p) ? `<div class="pkr pkapx"><b>📍 Ubicación aproximada del barranco: compruébala en la reseña</b><br><small>No es un inicio dado por la fuente y no hay parking conocido. Si lo conoces, márcalo abajo.</small><br><a class="navb" href="${ir(p.la, p.lo)}" target="_blank" rel="noopener" title="Cómo llegar a la ubicación aproximada del barranco (GPS)" aria-label="Cómo llegar a la ubicación aproximada del barranco (GPS)">${GPSI} GPS a la ubicación aproximada del barranco</a></div>` : ''; }
// v4.02 (2026-12-13, tarea puntos oficiales barrancos — Rafael por voz 10:09–10:12): «📍 Puntos de la fuente (OpenCanyon)» con SOLO lo que da
// la ficha de OpenCanyon (columna «ofc» de la tabla, la pone herramientas/opencanyon_puntos.py): Inicio del barranco, Final del barranco,
// Parking arriba (Aparcamiento Entrada), Parking abajo (Aparcamiento Salida) o «Parking (arriba y abajo)» (Aparcamiento Entrada y Salida).
// Si la fuente da dos aparcamientos sin decir cuál es cuál: por la ALTITUD (> 100 m de desnivel → arriba/abajo; si no, opción 1/2).
const OFC_N = {i: ['Inicio del barranco', 'al inicio del barranco'], f: ['Final del barranco', 'al final del barranco'], pa: ['Parking arriba', 'al parking de arriba'],
  pb: ['Parking abajo', 'al parking de abajo'], pu: ['Parking (arriba y abajo)', 'al parking (arriba y abajo)'], p: ['Parking', 'al parking'],
  o1: ['Parking (opción 1)', 'al parking (opción 1)'], o2: ['Parking (opción 2)', 'al parking (opción 2)']};
const OFC_K = ['i', 'f', 'pa', 'pb', 'pu', 'p', 'o1', 'o2'];
function ofcDe(v) { if (!v) return null; const o = {};
  String(v).split(';').forEach(x => { const m = /^(\w+)=(.*)$/.exec(x); if (!m) return; if (m[1] === 'u' || m[1] === 'alt') { o[m[1]] = m[2]; return; }
    const c = m[2].split(',').map(Number); if (c.length >= 2 && isFinite(c[0]) && isFinite(c[1])) o[m[1]] = {la: c[0], lo: c[1], z: c.length > 2 && isFinite(c[2]) ? c[2] : null}; });
  return OFC_K.some(k => o[k]) ? o : null; }
const ofcPks = p => p && p.ofc ? ['pa', 'pb', 'pu', 'p', 'o1', 'o2'].filter(k => p.ofc[k]).map(k => p.ofc[k]) : [];
// el parking de la tabla que coincide (< 150 m) con uno oficial no se repite (Rafael: «si coinciden, no duplicar»)
const pkCoincide = (p, x) => x && ofcPks(p).some(q => distKm(x.la, x.lo, q.la, q.lo) < 0.15);
// v4.16 (Rafael 22:18): inicio y final puestos por quien propuso el sitio (aprobados): «📍 Puntos añadidos por usuarios»
function fichaUsr(p) { const u = p && p.upt; if (!u || !(u.ini || u.fin)) return '';
  const N = {ini: p.t === 'b' ? ['Inicio del barranco', 'al inicio'] : ['Inicio', 'al inicio'], fin: p.t === 'b' ? ['Final del barranco', 'al final'] : ['Final', 'al final']};
  return `<div class="pkr pkofc"><b>📍 Puntos añadidos por usuarios</b> <small>(revisados)</small></div>` + ['ini', 'fin'].filter(k => u[k]).map(k => `<div class="pkr"><b>${N[k][0]}</b><br><a class="navb" href="${ir(u[k].la, u[k].lo)}" target="_blank" rel="noopener" title="Cómo llegar: ${N[k][1]} (GPS)" aria-label="Cómo llegar: ${N[k][1]} (GPS)">${GPSI} GPS ${N[k][1]}</a></div>`).join(''); }
function fichaOfc(p) { const o = p && p.t === 'b' ? p.ofc : null; if (!o) return fichaUsr(p);
  const bt = (x, txt) => `<a class="navb" href="${ir(x.la, x.lo)}" target="_blank" rel="noopener" title="Cómo llegar: ${txt} (GPS)" aria-label="Cómo llegar: ${txt} (GPS)">${GPSI} GPS ${txt}</a>`;
  const filas = OFC_K.filter(k => o[k]).map(k => { const x = o[k], n = OFC_N[k];
    const nota = (k === 'pa' || k === 'pb') && o.alt ? `<br><small>La fuente da dos aparcamientos sin decir cuál es cuál: ${k === 'pa' ? 'el más alto' : 'el más bajo'} (${x.z} m; altitud de Copernicus GLO-90).</small>`
      : (k === 'o1' || k === 'o2') ? `<br><small>La fuente da dos aparcamientos sin decir cuál es cuál y su desnivel es de 100 m o menos (${x.z} m).</small>`
      : k === 'p' ? '<br><small>La fuente no dice si es el de arriba o el de abajo.</small>' : '';
    return `<div class="pkr"><b>${n[0]}</b>${nota}<br>${bt(x, n[1])} <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, 'o:' + k)}">🗺 Mapa</button></div>`; });
  return fichaUsr(p) + `<div class="pkr pkofc"><b>📍 Puntos de la fuente (OpenCanyon)</b> <small>(CC BY-NC-SA 4.0${o.u ? ` · <a href="https://www.opencanyon.org/es/canyon/${esc(o.u)}" target="_blank" rel="noopener">ver ficha</a>` : ''})</small></div>${filas.join('')}`; }
const FE_CIERRE = /^\s*(cerrada|clausurad[ao]|fuera de servicio|cierre definitiv)/i;
// v4.25 (decisión de Rafael 2026-12-17 12:19): una ferrata CERRADA CONSERVA SU GPS y lleva un aviso de cierre visible. fa: 3 definitivo, 4 temporal, 5 estacional (con fechas), 6 parcial, 7 no verificado
const FE_CIE = {3: ['⛔ CERRADA (cierre definitivo o desequipada)', 'Cierre definitivo según la fuente'], 4: ['⛔ CERRADA TEMPORALMENTE', 'Cierre temporal según la fuente'], 5: ['⚠ CIERRE ESTACIONAL', 'Cerrada en ciertas fechas'], 6: ['⚠ CIERRE PARCIAL', 'Un tramo cerrado'], 7: ['⚠ CIERRE SIN VERIFICAR', 'Una fuente la da por cerrada; no está confirmado']};
function ferrataCierre(p) { const k = +p.fa >= 3 ? +p.fa : FE_CIERRE.test(p.restr || '') ? (/temporal/i.test(p.restr) ? 4 : 3) : 0; return k ? {k, t: FE_CIE[k]} : null; }
// v4.26 (auditoría Dot 2026-12-17 18:17): el aviso de cierre enlaza a la FUENTE DEL CIERRE (p.cie.u, enlace propio sin cortar), no al primer enlace general; separa
// fecha del AVISO, fecha de CONSULTA (nunca es reapertura), PERIODO que rige (estacional: se evalúa con la fecha de hoy) y TRAMO.
function cieDe(v) { if (!v) return null; try { const o = typeof v === 'string' ? JSON.parse(v) : v; return o && typeof o === 'object' ? o : null; } catch (e) { return null; } }
const CIE_MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const cieFecha = f => { const m = /^(\d{4})(?:-(\d\d)-(\d\d))?$/.exec(String(f || '')); return m ? (m[2] ? m[3] + '-' + m[2] + '-' + m[1] : m[1]) : ''; };
const cieHoy = () => window.__HOY_CIE ? new Date(window.__HOY_CIE) : new Date();   // __HOY_CIE solo lo usan las pruebas
function ciePeriodo(c) { const q = c && c.p; return Array.isArray(q) && q.length === 4 ? q.map(Number) : null; }
function cieDentro(c, hoy) { const q = ciePeriodo(c); if (!q) return null; const h = (hoy || cieHoy()), a = (h.getMonth() + 1) * 100 + h.getDate(), i = q[0] * 100 + q[1], f = q[2] * 100 + q[3];
  return i <= f ? a >= i && a <= f : a >= i || a <= f; }
function cieAviso(p, ci) {
  const c = p.cie || {}, q = ciePeriodo(c), dentro = cieDentro(c), k = ci.k;
  let tit = ci.t[0];
  if (k === 5 && q) tit = dentro ? '⛔ CERRADA AHORA (cierre estacional)' : '⚠ CIERRE ESTACIONAL (hoy fuera del periodo de cierre)';
  const txt = String(p.restr || '').replace(/\s*(Fuente: )?https?:\/\/\S+(\s*\([^)]*\))?\s*$/i, '').slice(0, 700);
  const f = []; const nom = c.s ? esc(c.s) : '';
  if (c.u && /^https:\/\//.test(c.u)) f.push('Fuente del cierre: <a class="cieu" href="' + esc(c.u) + '" target="_blank" rel="noopener">' + (nom || esc(c.u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60))) + '</a>');
  else f.push('Fuente del cierre: ' + (nom || 'no consta') + ' (sin enlace propio)');
  if (c.f) f.push('Aviso del ' + cieFecha(c.f) + (k === 5 ? '' : ' (la fuente no dice si se ha reabierto)'));
  else if (!q && !c.c) f.push('La fuente no da fecha del aviso');
  if (c.c) f.push('Consultado el ' + cieFecha(c.c) + ' (fecha de consulta, no de reapertura)');
  if (q) f.push('Cierre del ' + q[1] + ' ' + CIE_MES[q[0] - 1] + ' al ' + q[3] + ' ' + CIE_MES[q[2] - 1]);
  if (c.tr) f.push('Tramo: ' + esc(c.tr));
  if (c.n) f.push(esc(c.n));
  return '<div class="pkr pkapx"><b>' + tit + '</b><br><small>' + esc(txt) + '<br>' + f.join(' · ') + ' · El GPS se conserva: comprueba el estado antes de ir.</small></div>'; }
function ferrataGps(p) { return p.fa === 2 ? 2 : p.fa === 1 ? 1 : 0; }   // 0 = inicio fiable; el cierre va aparte (ferrataCierre) y ya NO quita el GPS
function gpsPuntos(p) {
  const bt = (la, lo, txt) => `<a class="navb" href="${ir(la, lo)}" target="_blank" rel="noopener" title="Cómo llegar: ${txt} (GPS)" aria-label="Cómo llegar: ${txt} (GPS)">${GPSI} GPS ${txt}</a>`;
  if (p.t === 'b') { if (p.ofc && (p.ofc.i || p.ofc.f)) return '';   // v4.02: ya están en «Puntos de la fuente»
    const acc = p.acc || []; let ini = null, fin = null;
    // v6 (Director 2026-12-18 08:40, Dot 08:15): el rótulo sale de la PROCEDENCIA del enlace (x.fu), no solo del texto: si la fuente avisa de que la
    // coordenada es de otro tramo o «sin contrastar», el botón no se llama «inicio/final» de este barranco y lleva la nota al lado.
    // v4 (Director 2026-12-18 15:50): TRES casos por procedencia (x.fu), siempre con pin y GPS: (ii) la fuente demuestra que la coordenada es de OTRO tramo o ficha
    // («sin contrastar», «otro tramo», «tramo superior/inferior/medio»); (iii) «zona alternativa»; (i) coordenada propia sin confirmar («inicio/final sin comprobar»,
    // también un punto compartido que no se ha probado que sea de la otra ficha): «GPS orientativo · inicio sin comprobar».
    const dud = x => /sin contrastar|otro tramo|tramo (superior|inferior|medio)/i.test(String(x.fu || ''));
    const alt = x => !dud(x) && /zona alternativa/i.test(String(x.fu || ''));
    const sinc = x => !dud(x) && !alt(x) && /(inicio|final) sin comprobar/i.test(String(x.fu || ''));
    const tr = x => { const m = /tramo (superior|inferior|medio)/i.exec(String(x.fu || '')); return m ? m[1].toLowerCase() : ''; };
    acc.forEach(x => { const t = String(x.t || ''); const c = gpsDeEnlace(x); if (!c) return;
      if (!ini && /inicio|cabecera|entrada al (barranco|ca[ñn][oó]n)/i.test(t)) ini = {c, x}; else if (!fin && /\bfin(al)?\b|salida del (barranco|ca[ñn][oó]n)/i.test(t)) fin = {c, x}; });
    const bz = (o, txt, txtD, cual) => !o ? '' : dud(o.x) ? bt(o.c[0], o.c[1], txtD + (tr(o.x) ? ' del tramo ' + tr(o.x) : ' de otra ficha')) + ' <small>(coordenada ' + (tr(o.x) ? 'del tramo ' + tr(o.x) : 'de otra ficha') + ', sin verificar para este tramo)</small> '
      : alt(o.x) ? bt(o.c[0], o.c[1], 'alternativo ' + txtD) + ' <small>(zona alternativa, sin verificar)</small> '
      : sinc(o.x) ? bt(o.c[0], o.c[1], 'orientativo · ' + cual + ' sin comprobar') + ' <small>(coordenada de esta ficha, sin comprobar sobre el terreno)</small> '
      : bt(o.c[0], o.c[1], txt) + ' ';
    const h = bz(ini, 'al inicio del barranco', 'al inicio', 'inicio') + bz(fin, 'al final del barranco', 'al final', 'final');
    return h ? `<div class="pkr">${h} <small>(según la fuente)</small></div>` : ''; }
  if (p.t === 'f') {   // v4.24 (auditoría Dot 2026-12-16): el GPS al «inicio» solo si el inicio es fiable; cerrada = sin GPS; parking/encuentro = se dice; aproximado = se dice
    const fe = ferrataGps(p), ci = ferrataCierre(p);
    const aviso = ci ? cieAviso(p, ci) : '';
    const da = p.cie && p.cie.da;
    const txt = fe === 2 ? 'al parking / punto de encuentro (el pie del cable no consta)' : fe === 1 || da ? (da ? 'a un punto APROXIMADO del inicio (comparte coordenada con otro tramo de la misma vía; no consta el pie de este)' : 'a un punto APROXIMADO del inicio (las fuentes no coinciden)') : fe === 1 ? 'a un punto APROXIMADO del inicio (las fuentes no coinciden)' : gpsQue('f');
    return aviso + `<div class="pkr">${bt(p.la, p.lo, txt)} <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, 'a')}">🗺 Mapa</button></div>`; }
  const que = p.t === 'r' ? gpsQue(p.t) : '';
  return que ? `<div class="pkr">${bt(p.la, p.lo, que)} <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, 'a')}">🗺 Mapa</button></div>` : '';
}
// v3.77 (Rafael 2026-12-12 12:40): PARKING EN TODAS LAS ACTIVIDADES. Además de barrancos, ferratas, cuevas y refugios, ahora también esquí nórdico (n)
// y alpino (u) de la tabla y las actividades de las CAPAS APARTE (Y: escalada de todas las fuentes, Camptocamp —travesía, raquetas, alpinismo,
// escalada—, invierno de OSM / Data ES, barrancos de OpenCanyon y refugios de Refuges.info). Las de Y no están en P: se crea un «pseudo-punto»
// (YP[id]) con su id estable, tipo, nombre, posición y el parking que da SU fuente (si lo da); el marcado a mano (MIOS) manda igual que en P.
// No se mete ningún parking deducido: solo el de la fuente o el que marque el usuario (que va como propuesta).
const PKT_P = new Set(['b', 'f', 'r', 'c', 'n', 'u']);
const PK_PIE = {tr: 1, rq: 1, al: 1};   // travesía, raquetas y alpinismo: «Parking / inicio a pie»
const TACT = {b: 'barranco', f: 'ferrata', c: 'cueva', r: 'refugio', n: 'esquí nórdico', u: 'esquí alpino', z: 'escalada', tr: 'esquí de travesía', rq: 'raquetas', al: 'alpinismo'};
const tipoAct = p => TACT[p.t] || p.t;
const YP = Object.create(null); let YPK_AB = null;
function yPkT(y) { if (y.y === 'z' || y.y === 'b' || y.y === 'r') return y.y;
  const g = String(y.gg || ''); return g.includes('e') ? 'tr' : g.includes('a') ? 'al' : g.includes('r') ? 'rq' : g.includes('f') ? 'f' : g.includes('s') ? 'z' : 'al'; }
function yPkId(y) { return y.y === 'z' ? zVid(y) : y.y === 'b' ? 'OC' + y.id : y.y === 'm' ? 'C2C:' + y.id : y.y === 'n' ? 'INV:' + (y.fu || '') + ':' + (y.osm || [''])[0] : y.y === 'r' ? 'RI:' + y.id : ''; }
function yPkOrig(y) {   // el parking que da la fuente de la capa (nada deducido)
  const v = a => Array.isArray(a) && a.length >= 2 && isFinite(+a[0]) && isFinite(+a[1]) && (+a[0] || +a[1]);
  if (y.y === 'z') { const d = zDat(y); return {ps: v(d.pk) ? {la: +d.pk[0], lo: +d.pk[1], fu: 'Fuente de la zona' + (d.web ? ' · ' + d.web : d.og ? ' · ' + d.og : '')} : null, pi: null}; }
  if (y.y === 'b') { const u = ' · https://www.opencanyon.org/es/canyon/' + y.id; return {ps: v(y.ps) ? {la: +y.ps[0], lo: +y.ps[1], fu: 'OpenCanyon' + u} : null, pi: v(y.pi) ? {la: +y.pi[0], lo: +y.pi[1], fu: 'OpenCanyon' + u} : null}; }
  return {ps: null, pi: null}; }
function pkAplica(q) { const m = MIOS[q.id] || {};
  ['s', 'i'].forEach(k => { const c = k === 's' ? 'ps' : 'pi';
    q[c] = m[k] && m[k].x ? null : m[k] ? {la: m[k].la, lo: m[k].lo, a: !!m[k].sa, fu: `Marcado a mano en la web el ${String(m[k].f || '').slice(0, 10)}${m[k].sa ? ' [sin asignar]' : ''} (manda sobre la fuente)`} : q.o[c]; }); return q; }
function yPk(y) { const id = yPkId(y); if (!id) return null;
  const q = YP[id] || (YP[id] = {id, yo: 1, comb: ''}); Object.assign(q, {y, t: yPkT(y), n: y.n || '', la: y.la, lo: y.lo, o: yPkOrig(y)}); return pkAplica(q); }
const pkP = id => (typeof P !== 'undefined' && P.find(x => x.id === id)) || (YP[id] ? pkAplica(YP[id]) : null);
function pkFicha(p) { if (!p) return; if (!p.yo) return fichaDe(p); if (p.y) abreFicha(fichaY(p.y), [p.y.la, p.y.lo], null); }
function yPkHtml(y) { const q = yPk(y); if (!q) return ''; YPK_AB = q; return fichaParkings(q); }
const capaP = L.layerGroup().addTo(map);
// ---------- E-126 (v1.64): POLIGONALES del Matienzo Caves Project DENTRO de cada cueva ----------
// Líneas centrales de su caves.kmz (con permiso de Juan Corrin, 2026-11-30), en matienzo/poligonales.json (se baja solo la primera vez que hace falta).
// Se ven al acercarse (zoom >= 15) sobre las cuevas visibles y siempre en la cueva con la ficha abierta; sin capa ni casilla propia.
const capaMZ = L.layerGroup().addTo(map); let POLMZ = null, POLMZ_CARGA = null;
function cargaPoliMZ() { if (!POLMZ_CARGA) POLMZ_CARGA = fetch('matienzo/poligonales.json').then(r => r.ok ? r.json() : {cuevas: {}})
  .then(j => { POLMZ = j.cuevas || {}; pintaParkings(VIS); }).catch(() => { POLMZ_CARGA = null; }); return POLMZ_CARGA; }
function pintaPoliMZ(vis) {
  capaMZ.clearLayers();
  const z = map.getZoom(), b = map.getBounds().pad(.3), ab = FICHA && /^C-MZ-/.test(FICHA.id || '') ? FICHA : null;
  const lista = z >= 15 ? vis.filter(p => /^C-MZ-/.test(p.id) && b.contains([p.la, p.lo])) : [];
  if (ab && !lista.includes(ab)) lista.push(ab);
  if (!lista.length) return;
  if (!POLMZ) { cargaPoliMZ(); return; }
  lista.forEach(p => { const pl = POLMZ[p.id]; if (!pl) return; const s = p === ab;
    L.polyline(pl, {color: s ? '#ff1744' : '#6d4c41', weight: s ? 3 : 2, opacity: .85}).bindTooltip('Poligonal de «' + p.n + '» · © Matienzo Caves Project', {sticky: true})
      .on('click', () => fichaDe(p)).addTo(capaMZ); });
}
function fichaMZ(p) {
  if (!/^C-MZ-/.test(p.id)) return '';
  const pol = POLMZ && !POLMZ[p.id] ? '' : ' 🧭 Su poligonal (línea central) se ve sobre la cueva en el mapa.';
  return `<div class="pks"><small>Datos: <a href="https://www.matienzocaves.org.uk/" target="_blank" rel="noopener">© Matienzo Caves Project</a>, con su permiso (2026-11-30). Fotos, topografías y vídeos son de sus autores: aquí solo hay enlaces.${pol} · <a href="https://www.matienzocaves.org.uk/Leaflet/Leaflet-latest.html" target="_blank" rel="noopener">Mapa del Matienzo Caves Project</a></small></div>`;
}
function pintaParkings(visibles) {
  pintaPoliMZ(visibles); capaP.clearLayers();   // v2.49: los parkings de la ficha abierta se ven siempre
  const z = map.getZoom(), b = map.getBounds().pad(.2);
  const lista = !$('verP').checked ? [] : z >= 11 ? visibles.filter(p => (p.ps || p.pi) && p !== FICHA && (b.contains([p.la, p.lo]) || (p.ps && b.contains([p.ps.la, p.ps.lo])) || (p.pi && b.contains([p.pi.la, p.pi.lo])))) : [];
  if (!FICHA && YPK_AB && FICHA_LL && YPK_AB.la === FICHA_LL[0] && YPK_AB.lo === FICHA_LL[1] && (YPK_AB.ps || YPK_AB.pi)) lista.unshift(YPK_AB);   // v3.77: parkings de la ficha abierta de una capa aparte
  if (FICHA && (FICHA.ps || FICHA.pi)) lista.unshift(FICHA);   // v2.74 (Rafael 11:42): los parkings de la ficha abierta no desaparecen al acercarse aunque el punto quede fuera de la pantalla
  lista.slice(0, 400).forEach(p => ['s', 'i'].forEach(k => { const x = p[k === 's' ? 'ps' : 'pi']; if (!x) return;
    L.polyline([[p.la, p.lo], [x.la, x.lo]], {color: x.d ? PKDED_COL : PK[k].col, weight: 2, dashArray: '4 6', opacity: .8, interactive: false}).addTo(capaP);
    const uno = pkUno(p), sa = pkSA(p), nomM = sa ? `Parking (opción ${k === 's' ? 1 : 2}${x.d ? ', posible' : ''})` : x.d ? pkDedTxt(x) : uno ? 'Parking' : PK[k].t;   // v3.47: posible parking (deducido) en naranja
    // v4.06 (Rafael voz 2026-12-13 11:26): si el parking cae encima del icono de la actividad (o del otro parking), se dibuja AL LADO
    // (el de arriba a la derecha, el de abajo a la izquierda) para que se puedan tocar los dos; una línea fina marca su sitio exacto.
    const px = map.latLngToContainerPoint([x.la, x.lo]), pa = map.latLngToContainerPoint([p.la, p.lo]), o = p[k === 's' ? 'pi' : 'ps'];
    const pegado = px.distanceTo(pa) < 30 || (o && px.distanceTo(map.latLngToContainerPoint([o.la, o.lo])) < 24), dx = pegado ? (k === 's' ? 34 : -34) : 0;
    L.marker([x.la, x.lo], {icon: icoP(k, uno, x.d, sa, dx), title: nomM + ' — ' + p.n}).on('click', () => abreFicha(`<div class="pop"><b${x.d ? ' class="pkdedt"' : ''}>${nomM}</b>${uno || sa ? '' : ` <small>(${PK[k].sub})</small>`}<br>${esc(p.n)}<br><a href="${ir(x.la, x.lo)}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS ${x.d ? 'al posible parking' : 'a ' + String(nomM || 'este parking').toLowerCase()}</a><br><small>Origen: ${origen(x.fu)}</small><br><a href="#" data-on="verFicha" data-a="${encA(p.id)}">← Ficha de «${esc(p.n)}»</a></div>`, [x.la, x.lo], p.yo ? null : p)).addTo(capaP); }));
}
// ---------- v2.49 (Rafael 2026-12-07 23:29): «🗺 Mapa» junto a cada parking de la ficha ----------
// Centra el mapa en ESE parking (o en el punto de la actividad) en la parte que deja libre la ficha, con zoom para que se vean
// también los demás parkings de la ficha y el punto; el elegido va resaltado. La ficha sigue abierta para elegir otro o «Cómo llegar».
const pkSel = L.circleMarker([0, 0], {radius: 19, color: '#ff6d00', weight: 4, fill: false, interactive: false});
window.verPk = (id, k) => { const p = pkP(id); if (!p) return;
  const x = k === 'a' ? {la: p.la, lo: p.lo} : String(k).startsWith('o:') ? (p.ofc || {})[k.slice(2)] : p[k === 's' ? 'ps' : 'pi']; if (!x) return;   // v4.02: «o:<papel>» = punto oficial de OpenCanyon
  const pts = [[p.la, p.lo]].concat(['ps', 'pi'].filter(c => p[c]).map(c => [p[c].la, p[c].lo]), OFC_K.filter(c => p.ofc && p.ofc[c]).map(c => [p.ofc[c].la, p.ofc[c].lo]));
  const bb = L.latLngBounds([[x.la, x.lo], [x.la, x.lo]]); pts.forEach(q => { bb.extend(q); bb.extend([2 * x.la - q[0], 2 * x.lo - q[1]]); });   // simétrico: el elegido queda en medio
  const fi = $('ficha'), mov = innerWidth <= 700, fh = !fi.hidden && mov ? fi.offsetHeight : 0, fw = !fi.hidden && !mov ? fi.offsetWidth + 12 : 0;
  const zz = Math.min(17, map.getBoundsZoom(bb, false, L.point(70 + fw, 70 + fh)));
  map.setView([x.la, x.lo], zz, {animate: false}); if (fh || fw) map.panBy([fw / 2, fh / 2], {animate: false});
  pkSel.setLatLng([x.la, x.lo]); if (!map.hasLayer(pkSel)) pkSel.addTo(map); pintaParkings(VIS);
};
// ---------- E-087 (v1.45): la FICHA va en un PANEL PROPIO, fuera del mapa ----------
// Antes era un popup de Leaflet y se cerraba sola: al abrirla, el mapa se desplazaba para enseñarla y el agrupador (clúster) quitaba
// el marcador del mapa (en el móvil no deja margen fuera de la pantalla), y Leaflet cierra el popup de un marcador que sale del mapa;
// las fichas de los parkings se cerraban también al mover el mapa porque esa capa se rehace. Ahora la ficha solo se cierra con ✕,
// con Esc o al abrir otra; se desplaza por dentro si es larga y no mueve el mapa.
const selMk = L.circleMarker([0, 0], {radius: 13, color: '#ff1744', weight: 3, fill: false, interactive: false});
let FICHA = null, FICHA_LL = null, VIS = [], FICHA_X = null;   // FICHA_X: agua/vaciado/ducha abierta (edición)   // FICHA: actividad abierta (para pintar sus parkings); FICHA_LL: dónde está lo que se enseña
// v2.88 (Rafael 2026-12-08 12:21–12:22): «⭐ Tu nota» de 1 a 5 en la ficha de CUALQUIER sitio (actividades, pernocta, fuentes, servicios,
// refugios, escalada, fuera de España…), sin tener que haber ido; puede votar cualquiera. Se envía por la misma cola que el «¿Fuiste?»
// (tipo «nota»); tu nota queda guardada en el móvil y se puede cambiar. La media sale en la ficha cuando haya votos sumados (≥ 3).
const NOTA_K = 'e114-mis-notas';
function notaLee() { try { return JSON.parse(localStorage.getItem(NOTA_K) || '{}') || {}; } catch (e) { return {}; } }
function notaId(ll, p) { return p && p.id ? p.id : 'LL' + (+ll[0]).toFixed(5) + ',' + (+ll[1]).toFixed(5); }
function notaHtml(ll, p, html) { if (!ll) return ''; const id = notaId(ll, p), mia = notaLee()[id] || 0, v = VAL[id];
  const media = v && Array.isArray(v.st) && v.st[1] >= VAL_MINV ? `<small class="nmed">Media: ★ ${String(v.st[0]).replace('.', ',')} (${v.st[1]} votos)</small>` : '';
  return `<div class="nota" data-nid="${esc(id)}"><b>⭐ ${mia ? 'Tu nota' : '¿Qué nota le das?'}</b> <span class="nest">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-nv="${n}" class="${n <= mia ? 'on' : ''}" aria-label="${n} de 5" title="${n} de 5">★</button>`).join('')}</span>${media}</div>`; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.nota [data-nv]'); if (!b) return; e.preventDefault();
  const box = b.closest('.nota'), id = box.dataset.nid, nota = +b.dataset.nv, ll = FICHA_LL || [0, 0], p = FICHA && notaId(ll, FICHA) === id ? FICHA : null;
  const N = notaLee(); N[id] = nota; try { localStorage.setItem(NOTA_K, JSON.stringify(N)); } catch (er) {}
  box.querySelectorAll('[data-nv]').forEach(x => x.classList.toggle('on', +x.dataset.nv <= nota)); box.querySelector('b').textContent = '⭐ Tu nota';
  const nom = p ? p.n : (($('fichaC0').querySelector('b') || {}).textContent || '').slice(0, 120);
  const c = valColaLee(); c.push({v: 1, app: APP_V, fecha: new Date().toISOString(), disp: dispositivo(), tipo: 'validacion', items: [{id, k: p ? 'P' + p.t : 'X', n: nom, la: +ll[0], lo: +ll[1], visto: valDia(Date.now()), est: 'nota', nota}]});
  try { localStorage.setItem(VAL_COLA, JSON.stringify(c.slice(-20))); } catch (er) {}
  cafeTrasAporte(); gcEv('nota/' + nota, 'Nota ' + nota);   // v3.24: «enviada» solo si salió
  valManda().then(ok => aviso(ok ? `⭐ Gracias: tu nota (${nota} de 5) se ha enviado.` : navigator.onLine ? '⚠️ No se ha podido enviar tu nota ahora. Queda guardada y se enviará sola más tarde.' : '📴 Sin conexión: tu nota se enviará sola al volver la cobertura.', 3500)); }, true);
// v4.79 (Rafael, voz 2027-01-02 09:28): todo aviso de CERRADO o PROHIBIDO va ARRIBA, justo bajo el nombre, en cualquier ficha.
const CIERRE_RE = /cerrad|clausur|prohib|cierre|\bvedad|no se permite|fuera de servicio/i;
function cierresArriba(cuerpo, p) {
  const pop = cuerpo.querySelector('.pop'); if (!pop) return;
  const tit = pop.querySelector(':scope > b'); if (!tit) return;
  const caja = document.createElement('div'); caja.className = 'cierreT';
  const avisa = (titulo, texto) => { const d = document.createElement('div'); d.className = 'cierreAv'; const b = document.createElement('b'); b.textContent = titulo; d.append(b);
    if (texto) { const s = document.createElement('span'); s.className = 'cm-ext'; s.lang = 'es'; s.textContent = texto; d.append(document.createElement('br'), s); } caja.append(d); };
  const ferrata = [...pop.querySelectorAll('.pkapx')].filter(e => { const b = e.querySelector('b'); return b && /CERRAD|CIERRE/.test(b.textContent); });
  ferrata.forEach(e => { if (e.textContent.includes('⛔')) e.classList.add('cierreAv'); caja.append(e); });
  pop.querySelectorAll('span.cerrada').forEach(e => { const t = e.previousSibling; if (t && t.nodeType === 3) t.textContent = t.textContent.replace(/\s*·\s*$/, ' '); const d = document.createElement('div'); d.className = 'cierreAv'; d.append(e); caja.append(d); });
  pop.querySelectorAll('.zreg.r, .zreg.n').forEach(e => caja.append(e));
  pop.querySelectorAll('.alud').forEach(e => { const b = e.querySelector('b'); if (b && /Regulaci/.test(b.textContent) && CIERRE_RE.test(e.textContent)) caja.append(e); });
  const vedadoP = !!p && vedado(p);
  if (!ferrata.length && !pop.querySelector('.cerrada') && !caja.querySelector('.cerrada')) pop.querySelectorAll('table tr').forEach(tr => { const c = tr.cells; if (c.length !== 2 || !/^(Restricciones|Acceso)$/.test(c[0].textContent) || !CIERRE_RE.test(c[1].textContent)) return;
    avisa(vedadoP ? '⛔ Cerrado o prohibido' : '⚠️ Restricciones o cierres', c[1].textContent); tr.remove(); });
  const ac = p && p.t === 'c' ? cvP(p).ac : null;
  if (ac && ac.estado === 'estacional') avisa('⚠️ Cierre estacional', [ac.fecha, ac.fuente].filter(Boolean).join(' · '));
  if (vedadoP && !caja.childElementCount && !cuerpo.querySelector('.avf')) avisa('⛔ Cerrado o prohibido', '');
  if (caja.childElementCount) tit.after(caja);
}
(function () { const st = document.createElement('style'); st.textContent = '.cierreT{margin:6px 0}.cierreT>*{margin:0 0 6px;overflow-wrap:anywhere}.cierreT .cierreAv{border:2px solid #d50000;border-radius:8px;background:#ffebee;color:#5f0000;padding:6px 8px;font-size:14px}.cierreAv .cerrada{color:inherit}@media (prefers-color-scheme:dark){.cierreT .cierreAv{background:#3a1214;color:#ffcdd2}}'; document.head.appendChild(st); })();
function abreFicha(html, ll, p) {   // E-056 v1.93: botón del buzón al final de cada ficha
  FICHA_PEND = null;
  const estabaCerrada = $('ficha').hidden;
  const gk = p ? p.id : GUIA_K; GUIA_K = null;   // v3.53
  const fuente = document.createElement('template'); fuente.innerHTML = html;
  fuente.content.querySelectorAll('a[href]').forEach(a => {
    const u = a.getAttribute('href');
    if (!/^https?:/i.test(u)) return;
    if (ENF) { aplicaEnlaceFuente(a, u); return; }
    // v3.19 (Rafael 2026-12-08): los enlaces se arreglan en los DATOS (verificador/aplica_enlaces.py); sin la lista, la ficha
    // enseña los enlaces normal (ya no los desactiva todos). Si la lista llega después, se aplica igual sobre la ficha abierta.
    a.dataset.enfOriginal = u;
  });
  const cuerpo = $('fichaC0');
  cuerpo.innerHTML = avisoFuente(html, p);
  cuerpo.append(fuente.content);
  cuerpo.insertAdjacentHTML('beforeend', (p && ATF[p.t] ? atFicha(p, p.t) : '') + (p && p.t === 'b' ? '<div id="estbF"></div>' : '') + '<div id="guiasF"></div>' + (window.CM_LISTAS ? window.CM_LISTAS.fichaHtml(ll, p) : '') + notaHtml(ll, p, html) + '<p class="fbuz"><button type="button" id="fichaBuz">✏️ Sugerir / informar de un error</button></p>'); try { cierresArriba(cuerpo, p); } catch (e) { console.error(e); } $('ficha').hidden = false; $('ficha').scrollTop = 0;
  if (estabaCerrada) fichaHistAbre();
  guiasFicha(gk); try { if (p && p.t === 'b' && window.CM_ESTB) window.CM_ESTB(p); } catch (e) {} /* v3.56: estado de las fuentes y caudal orientativo (estado-barrancos.js) */ FICHA_LL = ll; if (p !== FICHA) pkSel.remove(); FICHA = p; FICHA_X = null;   // p: la actividad (también al abrir uno de sus parkings) o null (agua/servicios)
  selMk.setLatLng(ll); if (!map.hasLayer(selMk)) selMk.addTo(map);
  // v3.99 (Rafael 2026-12-13 10:32): si lo abierto (p. ej. desde el buscador) NO entra en los filtros, su icono no está en el mapa y
  // parecía roto: se pinta igualmente mientras la ficha está abierta y la ficha lo avisa.
  fueraFil.clearLayers();
  if (p && p.la != null && !VIS.includes(p)) { try { const m = marcador(p); m.on('click', () => pkFicha(p)); fueraFil.addLayer(m); fueraFil._p = p; if (!map.hasLayer(fueraFil)) fueraFil.addTo(map);
    const cj = $('fichaC0'), av = document.createElement('p'); av.className = 'fueraFil'; av.innerHTML = '👁️ <b>No entra en tus filtros</b>: se muestra solo mientras tienes abierta su ficha. <button type="button" class="mb" data-on="fueraFilVer">Mostrar este tipo</button>'; cj.prepend(av); } catch (e) {} }
  pintaParkings(VIS);
}
// v3.53: GUÍAS EN PAPEL (guias-papel.json, solo datos del libro y enlace de compra): se descarga al abrir la primera ficha
let GUIAS_P = null, GUIA_K = null;
function guiasCarga() {
  if (!GUIAS_P) GUIAS_P = fetch('guias-papel.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(j => { const ix = {};
    (j && j.guias || []).forEach(g => { (g.ids || []).forEach(i => (ix[i] = ix[i] || []).push(g)); (g.idsz || []).forEach(i => (ix[i] = ix[i] || []).push({g, z: 1})); }); window.CM_GUIAS = j; return ix; }).catch(() => { GUIAS_P = null; return null; });   // v3.96: idsz = guías de la provincia/comarca
  return GUIAS_P; }
function guiasHtml(gs0) {
  const gs = gs0.filter(g => !g.z), gz = gs0.filter(g => g.z).map(g => g.g);
  const una = g => { const ds = (g.donde || []).filter(d => d && /^https?:\/\//i.test(d.u));
    return `<p><i>${esc(g.titulo)}</i>${(g.autores || []).length ? ' · ' + esc(g.autores.join(', ')) : ''}${g.editorial ? ' · ' + esc(g.editorial) : ''}${g.anio ? ' · ' + esc(g.anio) : ''}${g.nota ? ` <small>(${esc(g.nota)})</small>` : ''}`
      + (ds.length ? `<br><a href="${esc(ds[0].u)}" target="_blank" rel="noopener">dónde conseguirla</a>${ds[0].t ? ` <small>(${esc(ds[0].t)})</small>` : ''}${ds.slice(1).map(d => ` · <a href="${esc(d.u)}" target="_blank" rel="noopener">${esc(d.t || 'otra tienda')}</a>`).join('')}` : '') + '</p>'; };
  return `<div class="gpap"><b>📚 Guías en papel</b>${gs.map(una).join('')}`
    + (gz.length ? (gs.length ? `<details class="gpz"><summary>Guías de la zona (${gz.length})</summary>` : '<div class="gpz">') + `<small class="gpzn">Guías de la provincia o comarca: es probable que traigan este sitio, pero no lo hemos comprobado.</small>` + gz.map(una).join('') + (gs.length ? '</details>' : '</div>') : '')
    + `<p class="gpm"><a href="#guias-papel">Ver todas las guías en papel</a></p><small>Solo los datos del libro y dónde conseguirlo: el contenido es de sus autores y editoriales. ¿Falta una guía? Cuéntanoslo desde la ficha.</small></div>`; }
function guiasFicha(k) { const el = $('guiasF'); if (!el || !k) return;
  try { const f = el.closest('#ficha') || document, pk = f.querySelector('.pks'); if (pk && pk !== el && !pk.contains(el)) pk.after(el); } catch (e) {}   // v3.92 (Rafael 2026-12-13 01:51): ARRIBA, justo debajo de los enlaces de información (topografía/acceso/web) de la actividad
  guiasCarga().then(ix => { if (ix && ix[k] && el.isConnected) el.innerHTML = guiasHtml(ix[k]); }); }
function gcEv(r, t, u) { try { if (window.GC && window.GC.activo && window.GC.evento) window.GC.evento(r, t, u); } catch (e) {} }   // v2.19: estadísticas sin datos personales
function fichaDe(p) { abreFicha(ficha(p), [p.la, p.lo], p); if (p && !p.det && TROZOS.ix) { FICHA_PEND = p; trozoDe(p.gi, p.x); } if (p && p.id && (VQ[p.t] || PKT_P.has(p.t)) && p.la != null) valCand(p.id, 'P' + p.t, p.n, VQ_T[p.t] || BNOM[p.t], p.la, p.lo);   /* v3.77: también refugios, nórdico y alpino (pregunta del parking) */ /* v2.39; v2.53: se apunta al pulsar «Cómo llegar» */ try { window.GC && GC.ficha(p.id, p.n); } catch (e) {} gcEv('tipo/' + (BNOM[p.t] || p.t), 'Ficha de ' + (BNOM[p.t] || p.t)); }   // E-102: cuenta la ficha abierta; v2.19: y su tipo
window.verFicha = id => { const p = pkP(id); if (p) pkFicha(p); };   // v3.77: también actividades de las capas aparte
const fueraFil = L.layerGroup();   // v3.99: icono temporal de lo abierto que no entra en los filtros
window.fueraFilVer = function () { const p = fueraFil._p; if (!p) return; const e = document.querySelector('#side input.t[value="' + p.t + '"]') || document.querySelector('#side input.act[value="' + p.t + '"]');   // v4.18: input.t primero (Refugios ≠ raquetas, Cuevas ≠ crestas)
  if (e && !e.checked) { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); }
  setTimeout(() => { if (!VIS.includes(p)) aviso('Ya está marcado su tipo, pero otro filtro (dificultad, zona…) lo deja fuera: revisa los filtros.', 5000); else { const x = document.querySelector('#fichaC0 .fueraFil'); if (x) x.remove(); fueraFil.clearLayers(); } }, 900); };
function cierraFicha() { fueraFil.clearLayers(); pkSel.remove(); $('ficha').hidden = true; $('fichaC0').innerHTML = ''; FICHA = null; FICHA_LL = null; selMk.remove(); pintaParkings(VIS); fichaHistCierra(); }
// v4.77: «atrás» del móvil cierra la ficha abierta sin salir de la web. FICHA_HIST = hay una entrada nuestra en el historial.
let FICHA_HIST = false, FICHA_SALTO = false;
if (history.state && history.state.cmFicha) try { history.back(); } catch (e) {}   // recarga con la ficha abierta: retira su entrada (v4.78)
// v4.78: ventanas encima de la ficha (Guías en papel, Avisos de material): tienen su entrada en el historial y «atrás» las cierra primero.
window.cmVent = {
  abre(hash, porHash) { try { const u = location.pathname + location.search + hash;
    if (location.hash !== hash) history.pushState({cmVent: 1}, '', u);
    else if (porHash === true && !history.state) history.replaceState({cmVent: 1}, '', u); } catch (e) {} },
  cierra(hash) { if (location.hash !== hash) return;
    try { if (history.state && history.state.cmVent) history.back(); else history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
};
function fichaHistAbre() { try { if (!(history.state && history.state.cmFicha)) history.pushState({cmFicha: 1}, ''); FICHA_HIST = true; } catch (e) {} }
function fichaHistCierra() { if (!FICHA_HIST) return;
  setTimeout(() => { if (FICHA_HIST && $('ficha').hidden && history.state && history.state.cmFicha) { FICHA_HIST = false; FICHA_SALTO = true; history.back(); } }, 0); }
addEventListener('popstate', () => {
  if (FICHA_SALTO) { FICHA_SALTO = false; if (!$('ficha').hidden) fichaHistAbre(); return; }
  if (!FICHA_HIST || $('ficha').hidden || (history.state && history.state.cmFicha)) return;   // se cerró el menú o los filtros de encima
  if (/^#(guias-papel|avisos-material)$/.test(location.hash)) return;   // sección abierta desde la ficha
  FICHA_HIST = false; cierraFicha(); });
$('fichaX').onclick = cierraFicha;
$('fichaCen').onclick = () => { if (FICHA_LL) map.setView(FICHA_LL, Math.max(map.getZoom(), 13)); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('ficha').hidden && !document.querySelector('#gpD:not([hidden]),#amD:not([hidden])')) cierraFicha(); });
map.on('zoomend moveend', () => pintaParkings(VIS));
// ---------- E-062: pernocta con icono de FURGONETA coloreada por CALIDAD (criterio APROBADO por Rafael el 2026-11-25 10:10) ----------
// 1 punto por cada servicio que dé la fuente (agua, vaciado, electricidad, aseos/duchas) + 1 si es gratis.
// 4–5 verde (la mejor) · 3 azul · 2 rojo · 1 morado · 0 negro (la peor o sin datos). Si un día hay nota de usuarios, mandará la nota.
const QCOL = ['negro', 'morado', 'rojo', 'azul', 'verde', 'verde'];
function calidad(p) { const d = (p.de + ' ' + p.pn).toLowerCase(); let q = 0;
  if (/agua/.test(d)) q++; if (/vaciado/.test(d)) q++; if (/electric|luz/.test(d)) q++; if (/aseo|ducha|wc/.test(d)) q++; if (p.pg === 'g') q++; return q; }
const VAN = c => `<svg viewBox="0 0 26 18" width="24" height="17"><path d="M2 4h13l5 4h3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="${c}" stroke="#fff" stroke-width="1.2"/><rect x="4" y="6" width="5" height="3" fill="#fff" opacity=".85"/><rect x="11" y="6" width="4" height="3" fill="#fff" opacity=".85"/><circle cx="7" cy="15" r="2.2" fill="#222" stroke="#fff"/><circle cx="19" cy="15" r="2.2" fill="#222" stroke="#fff"/></svg>`;
const ICOVAN = {}; Object.keys(COL).forEach(k => ICOVAN[k] = L.divIcon({className: 'van', html: VAN(COL[k]), iconSize: [24, 17], iconAnchor: [12, 9]}));
function construir() { MK = P.map(marcador); }
// M10 (2026-12-17): zona de acampada SOLO con tienda (la ficha dice «no apta para pernocta en furgoneta») = icono de TIENDA, no de furgoneta.
const soloTienda = p => !!p && p.t === 'p' && (p.pt === 'cam' || (p.pt === 'nat' && /no apta para pernocta en furgoneta/i.test(p.restr || '')));
// E-148 (Rafael 2026-12-31 18:21 y 18:24): sitio PROHIBIDO o CERRADO = su icono de siempre con un círculo rojo cruzado encima.
// Cuenta: ferrata cerrada (definitiva, temporal o de temporada dentro de fechas), cueva con cierre confirmado, escalada prohibida entera,
// la lista revisada VEDADOS (texto de la fuente: barrancos, refugios… 1 = todo el año; [mes, día, mes, día] = solo en esas fechas) y lo
// que OpenStreetMap marca «cerrado» o «acceso prohibido». NO cuenta: cierre de un solo tramo o sector, dudosos ni avisos de usuarios.
const VEDADOS = {"B-IB-0004":1,"B-IB-0022":1,"B-IB-0029":[12,1,6,30],"B-IB-0032":[12,1,6,30],"B-IB-0087":1,"B-IB-0141":1,"B-IB-0144":1,"B-IB-0145":1,"B-IB-0146":1,"B-IB-0148":1,"B-IB-0149":1,"B-IB-0150":1,"B-IB-0152":1,"B-IB-0153":1,"B-IB-0154":1,"B-IB-0160":1,"B-IB-0162":1,"B-IB-0165":1,"B-IB-0192":1,"B-IB-0314":1,"B-IB-0393":1,"B-IB-0415":[1,1,7,15],"B-IB-0433":1,"B-IB-0807":1,"B-IB-0864":[12,1,6,30],"B-IB-0865":[12,1,6,30],"B-IB-0867":[12,1,6,30],"B-IB-0871":1,"B-IB-0872":1,"B-IB-1182":1,"B-IB-1422":1,"B-IB-1499":1,"B-IB-1500":1,"B-IB-1501":1,"B-IB-1544":1,"B-IB-1545":1,"B-IB-1664":1,"B-IB-1674":1,"B-IB-1704":1,"B-IB-1708":1,"B-IB-1712":1,"B-IB-1721":1,"B-IB-1727":1,"B-IB-1728":1,"B-IB-1733":1,"B-IB-1736":1,"B-IB-1737":1,"B-IB-1876":1,"B-IB-1877":1,"B-IB-1879":1,"B-IB-2041":1,"B-DC-0001":1,"B-DC-0017":[12,1,6,30],"P-OSM-1794":1,"R-OSM-1572":1,"R-OSM-1701":1,"R-OSM-1719":1,"R-OSM-1784":1,"R-OSM-1900":1,"B-OC-0114":1,"B-OC-0119":1,"B-OC-0222":1,"B-OC-0292":[12,1,6,30],"B-OC-0294":[12,1,6,30],"B-OC-0339":1,"B-OC-0343":1,"B-FC-0001":1,"B-FC-0002":1,"B-FC-0003":1,"B-FC-0004":1,"B-FC-0005":1,"B-FC-0006":1,"B-FC-0007":1,"B-FC-0008":1,"B-FC-0009":1,"B-FC-0010":1,"B-FC-0011":1,"B-FC-0012":1,"B-FC-0013":1,"B-FC-0047":1,"B-FC-0048":1,"B-FC-0049":1,"B-FC-0050":1,"R-OMA-008":1,"R-OMA-016":1,"R-OMA-020":1,"R-OMA-033":1,"R-OMA-035":1,"R-OMA-037":1,"R-OMA-038":1,"R-OMA-069":1,"R-OMA-084":1,"R-OMA-095":1,"R-OMA-096":1,"R-OMA-097":1,"R-OMA-098":1,"R-OMA-106":1,"R-OMA-112":1,"R-OMA-129":1,"C-PT-0001":1,"C-PT-0004":1,"F-MMD-0022":[12,1,5,31],"F-CEEC-0001":[1,1,6,30],"F-MMD-0004":[1,1,6,30],"F-MM-0008":1};
const VEDA_SVG = "<svg class='veda' viewBox='0 0 20 20' aria-hidden='true'><g fill='none' stroke='#fff' stroke-width='3'><circle cx='10' cy='10' r='8.6'/><path d='M3.9 3.9l12.2 12.2'/></g><g fill='none' stroke='#d50000' stroke-width='1.7'><circle cx='10' cy='10' r='8.6'/><path d='M3.9 3.9l12.2 12.2'/></g></svg>";
const VEDA_ICO = new WeakMap();
function icoVeda(ic) { let v = VEDA_ICO.get(ic); if (!v) { v = L.divIcon(Object.assign({}, ic.options, {html: ic.options.html + VEDA_SVG, className: (ic.options.className || '') + ' vedado'})); VEDA_ICO.set(ic, v); } return v; }
const vedaFechas = q => q === 1 || (Array.isArray(q) && cieDentro({p: q}) === true);
const vedaOSM = id => { const a = id && AVF && AVF.avisos && AVF.avisos[id]; return !!a && /(^|, )(cerrado|acceso prohibido)(,|$)/.test(a); };
function vedado(p) {
  if (p.t === 'f') { const c = ferrataCierre(p); if (c && (c.k === 3 || c.k === 4 || (c.k === 5 && cieDentro(p.cie || {}) === true))) return true; }
  if (p.t === 'c' && cvP(p).cc) return true;
  return vedaFechas(VEDADOS[p.id]) || vedaOSM(p.id);
}
// Escalada: solo si el texto prohíbe la zona ENTERA hoy (no un sector, unas vías o una pared).
const VEDA_MES = {ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12};
function zCerrada(reg) {
  if (/bloque (solo|permitido|autorizado)/i.test(String(reg || ''))) return false;   // queda el bloque: no está cerrada entera
  return String(reg || '').replace(/https?:\/\/\S+/g, ' ').split(/[.;·]\s+|\s‖\s/).some(f => {
    if (!/escalada (con cuerda )?prohibida|prohibid[oa] (escalar|la escalada|toda la escalada|la actividad en todo)|^\W*prohibida todo el año|marcada como cerrada/i.test(f)) return false;
    if (!/todo el sector|toda la escalada|toda la zona|actividad en todo/i.test(f) && /sector|\bvías?\b|parte\b|pared|muralla|algun|tramo|cueva|abrigo|reserva|zona I\b|resto|fuera de|salvo|primer|por zonas|bloque|pasarela|polígono/i.test(f)) return false;
    if (/todo el año|zona de prohibición|indefinid|permanente|marcada como cerrada|actividad en todo/i.test(f)) return true;
    const m = /\b(?:del )?(\d{1,2})(?:º)?(?: de |[-\/ ])(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|\d{1,2})[a-z]* al (\d{1,2})(?:º)?(?: de |[-\/ ])(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|\d{1,2})/i.exec(f);
    if (!m) return false;
    const mes = x => VEDA_MES[x.toLowerCase()] || +x;
    return vedaFechas([mes(m[2]), +m[1], mes(m[4]), +m[3]]);
  });
}
// repasa los marcadores ya creados cuando llega el detalle o el aviso de OpenStreetMap
function vedaPon(m, si) { if (!m || !m.setIcon) return; const ic = m.options.icon, base = m._vbase || ic, v = si ? icoVeda(base) : base; m._vbase = base; if (ic !== v) m.setIcon(v); }
function vedaRepasa() {
  if (typeof MK === 'undefined') return;
  P.forEach((p, i) => { if (MK[i]) vedaPon(MK[i], vedado(p)); });
  XMK.forEach((m, j) => { if (m && X[j]) vedaPon(m, vedaOSM(X[j].osm)); });
}
(function () { const st = document.createElement('style'); st.textContent = '.leaflet-marker-icon .veda{position:absolute;left:50%;top:50%;width:25px;height:25px;transform:translate(-50%,-50%);pointer-events:none;overflow:visible;filter:none}.leaflet-marker-icon.ypeq .veda{width:19px;height:19px}'; document.head.appendChild(st); })();
function marcador(p) { const m = p.t === 'p' ? L.marker([p.la, p.lo], {icon: soloTienda(p) ? icoAct('T', COL[QCOL[calidad(p)]]) : ICOVAN[QCOL[calidad(p)]], title: p.n}) : p.t === 'f' ? L.marker([p.la, p.lo], {icon: icoAct('f', color(p)), title: p.n}) : L.marker([p.la, p.lo], {icon: icoTipo(p), title: p.n + (p.nd ? ' (sin interés deportivo)' : ''), opacity: p.nd ? 0.5 : 1});   // v1.97: atenuada si no tiene interés deportivo
  if (vedado(p)) vedaPon(m, true);   // E-148
    tq(m, () => fichaDe(p)); m._p = p; return m;   // E-087: panel propio, no popup de Leaflet
}

// ---------- E-073 (v1.45): CAPAS APARTE de AGUA y de SERVICIOS para furgonetas/autocaravanas (OpenStreetMap) ----------
// Van en capas.json (≈1 MB comprimido) y solo se descargan al encender la capa. No son pernocta: no cuentan en «Solo pernocta gratis».
const CAPAS_URL = 'capas.json';
const XK = {f: {n: 'Fuente de agua potable', c: '#1e88e5', r: 5}, g: {n: 'Grifo', c: '#29b6f6', r: 5}, d: {n: 'Llenado de depósito (punto de agua)', c: '#0d47a1', r: 6},
  m: {n: 'Manantial potable', c: '#00897b', r: 5}, x: {n: 'Manantial (potabilidad sin confirmar)', c: '#80cbc4', r: 4.5}, v: {n: 'Vaciado para furgonetas y autocaravanas', c: '#6d4c41', r: 7},
  h: {n: 'Ducha', c: '#8e24aa', r: 5}};   // E-114 v1.84: duchas de OpenStreetMap
const DU_AZ = '#1565c0';   // v2.10: ducha AZUL = consta que se puede usar (la morada XK.h.c = sin constancia)
const FLN = {A: 'agua', G: 'aguas grises', N: 'WC químico / aguas negras', E: 'electricidad', C: 'solo clientes', T: 'de temporada', P: 'potable según OSM'};
let X = [], XMK = [], XCARGA = null, XSIG = '';
const clX = cls => L.markerClusterGroup({chunkedLoading: true, disableClusteringAtZoom: 14, maxClusterRadius: RADIO_BUR, showCoverageOnHover: false,
  iconCreateFunction: c => { const n = c.getChildCount(); return L.divIcon({html: `<div><span>${n >= 10000 ? Math.round(n / 1000) + 'k' : n}</span></div>`, className: 'marker-cluster ' + cls, iconSize: L.point(36, 36)}); }});
const clA = clX('clag'), clS = clX('clsv'), clH = clX('clsh'); map.addLayer(clA); map.addLayer(clS); map.addLayer(clH);   // E-114 v1.84: clH duchas
const xCap = k => k === 'v' ? 's' : k === 'h' ? 'h' : 'a';   // casilla de Tipo que enciende cada clase (v1.84)
function cargaCapas() {
  if (XCARGA) return XCARGA;
  XCARGA = (async () => {
    estado('Cargando agua, servicios y duchas (≈1,8 MB)…'); let txt;
    try { const r = await fetch(CAPAS_URL, {cache: 'no-cache'}); if (!r.ok) throw new Error(r.status); txt = await r.clone().text();
      if ('caches' in window) caches.open('datos-v1').then(c => c.put(CAPAS_URL, r)).catch(() => {}); }
    catch (e) { const c = await caches.match(CAPAS_URL).catch(() => null) || await caches.match(new URL(CAPAS_URL, location.href).href).catch(() => null);
      if (!c) { estado('No se han podido cargar el agua y los servicios (sin cobertura y sin copia guardada).'); XCARGA = null; return false; } txt = await c.text(); }
    const j = JSON.parse(txt), pv = j.prov.map(s => s.split('|'));
    X = j.rows.map((r, gi) => ({gi, la: r[0], lo: r[1], k: r[2], n: r[3] || '', osm: r[4], fl: r[5] || '', pg: r[6] || '', pr: pv[r[7]][0], cc: pv[r[7]][1], ex: r[8] || null}));
    // v4.58: duchas «probables» de fichas ocultas por correcciones.js (campo sinDucha: [lat, lon])
    const sd = new Set([...CORR.values()].filter(c => c.sinDucha).map(c => String(c.sinDucha)));
    X = X.filter(x => !(x.k === 'h' && sd.has(x.la + ',' + x.lo)));
    X = paisFiltra(X);   // J5
    XMK = X.map(x => { const s = XK[x.k], m = L.marker([x.la, x.lo], {icon: x.k === 'h' ? icoDu(x) : icoX(x.k), title: x.n || s.n, opacity: valMal(valIdX(x)) ? .45 : 1});
      tq(m, () => { abreFicha(fichaX(x), [x.la, x.lo], null); FICHA_X = x; }); m._x = x; return m; });
    const n = {}; X.forEach(x => n[x.k] = (n[x.k] || 0) + 1);
    const nDY = X.filter(x => x.k === 'h' && x.ex && x.ex[6] === 'y').length; if (n.h) n.h -= nDY;   // v2.09: «Duchas» sin las de playa
    if ($('nDuY')) $('nDuY').textContent = '(' + nDY.toLocaleString('es-ES') + ')';
    if ($('nDuP')) $('nDuP').textContent = '(' + X.filter(duP).length.toLocaleString('es-ES') + ' en España; fuera, todos los campings)';   // v3.68
    document.querySelectorAll('.xk').forEach(e => { const s = e.parentNode.querySelector('.n'); if (s) s.textContent = '(' + (n[e.value] || 0).toLocaleString('es-ES') + ')'; });
    $('licX').textContent = j.licencias || ''; geoAsigna(X, 'X'); estado(''); return true;
  })();
  return XCARGA;
}
// v2.10 (ORDEN 2026-12-05 01:41): ¿consta que la ducha se puede usar? -> [azul, motivo]. Vale para España (ex de 11) y fuera (ex de 6 o null).
// v3.68 (Rafael 2026-12-11 13:20): DUCHAS PROBABLES — campings, polideportivos/pabellones, piscinas, spas/balnearios, gimnasios y áreas de
// camioneros. ex[14] = 'P' (probable: pagando la entrada o la estancia; confirmar) o 'S' (OpenStreetMap dice que el sitio tiene ducha);
// ex[15] = temporada, ex[16] = fecha del dato. Van en morado («sin constancia»). Fuera de España, los campings de eu/c/ salen como ducha
// probable sin descargar nada más (duEU), salvo los que OSM marca sin ducha (shower=no) y las áreas de vivac.
const duP = x => !!(x && x.ex && x.ex[14] === 'P');
const duProbOn = () => !$('duProb') || $('duProb').checked;
const DUP_OJO = {c: 'Camping: lo normal es que tenga duchas con agua caliente para los clientes; muchos dejan ducharse sin dormir pagando la entrada o una tarifa de servicio. Pregunta en recepción antes.',
  p: 'Polideportivo, pabellón o piscina: con la entrada de un día (o de la piscina) se usan el vestuario y la ducha. Llama antes para confirmar horario y que te dejen entrar solo a ducharte.',
  v: 'Piscina de verano al aire libre: SOLO abre en temporada (más o menos de junio a septiembre). Con la entrada se usan vestuario y duchas.',
  s: 'Spa o balneario: con la entrada al circuito o de un día hay vestuario y duchas; suele ser caro. Confirma precio y horario.',
  f: 'Gimnasio: algunos venden pase de un día (con vestuario y ducha) y otros solo abonos. Pregunta antes.',
  g: 'Gasolinera o área de camioneros: OpenStreetMap dice que tiene ducha; pregunta en la tienda precio y horario.',
  o: 'OpenStreetMap dice que este sitio tiene ducha; no consta si la dejan usar a cualquiera. Pregunta en el sitio.'};
function duAzul(x) {
  const ex = x.ex || [], ac = ex[3] || '', duN = ex.length > 7;
  if (ex[14] === 'P') return [false, 'Ducha probable (pagando la entrada o la estancia; confirmar)' + (ex[13] ? '. ' + ex[13] : '.')];   // v3.68
  if (ex[14] === 'S') return [false, 'Sin constancia de que se pueda usar sin ser cliente' + (ex[13] ? '. ' + ex[13] : '.')];   // v3.68
  if (ex.length > 11) return ex[13] ? [true, ex[13]] : [false, 'Sin constancia de que vendan entrada de un día a cualquiera, pero lo normal en un polideportivo municipal es que sí. Llama antes (teléfono en la ficha).'];   // v2.12: polideportivos
  if (duN && /Repsol/.test(ex[8] || '')) return [true, 'Sí: Repsol la anuncia en su buscador como servicio de la estación (para viajeros y transportistas).'];
  const lim = ac && ac !== 'público' && ac !== 'permitido';   // solo clientes, socios, con permiso, con llave…: no consta para cualquiera
  if (!lim && duN && ex[6] === 'y') return [true, 'Sí: ducha de playa de uso público.'];
  if (ac === 'público' || ac === 'permitido') return [true, 'Sí: OpenStreetMap la marca de acceso público.'];
  if (ex[0] && !ac) return [true, 'Sí: de pago, con precio publicado en OpenStreetMap (' + ex[0] + ') y sin restricción de acceso.'];
  return [false, 'Sin constancia de que se pueda usar sin más' + (ac ? ' (OpenStreetMap: «' + ac + '»)' : '') + ', pero lo normal es que sí' + (/client|huésped|campista|guest/.test(ac) ? ', pagando o consumiendo' : '') + '. Mejor preguntar en el sitio.'];
}
function icoDu(x) { return icoAct('D', duAzul(x)[0] ? DU_AZ : XK.h.c); }
function fichaX(x) {
  valCand(valIdX(x), x.k, x.n, XK[x.k] ? XK[x.k].n : '', x.la, x.lo);   // v2.11; v2.53: se apunta al pulsar «Cómo llegar»
  const s = XK[x.k], fl = [...x.fl].map(c => FLN[c]).filter(Boolean);
  const osm = x.osm ? `https://www.openstreetmap.org/${({n: 'node', w: 'way', r: 'relation'})[x.osm[0]]}/${x.osm.slice(1)}` : '';
  const ex9 = (x.ex || [])[9] || '', duN = x.k === 'h' && (x.ex || []).length > 7;   // v2.09: duchas depuradas [.., tipo, precio, fuente, url, nota]
  const ex = x.ex || [], HAC = {s: 'Sí', n: 'No (fría)'};   // E-114 v1.84: duchas [precio, caliente, horario, acceso, dónde, operador]
  const R = [['Tipo', duN && ex[4] ? ex[4][0].toUpperCase() + ex[4].slice(1) : s.n + (x.k === 'h' && ex[4] ? ' (' + ex[4] + ')' : '')], duN && ex[7] ? ['Precio', ex[7]] : null, duN && ex[10] ? ['Cerca', ex[10]] : null, x.k === 'h' ? ['¿Se puede usar?', duAzul(x)[1]] : null, valFila(valIdX(x)),
    x.k === 'h' && ex[15] ? ['Temporada', ex[15]] : null, x.k === 'h' && ex[14] ? ['Dato', (ex[14] === 'P' ? 'Ducha probable' : 'Consta que tiene ducha') + ' · ' + (ex[8] || 'OpenStreetMap') + (ex[16] ? ' (' + ex[16] + ')' : '')] : null,   // v3.68
    x.k === 'h' && ex.length > 11 && (ex[11] || !ex[14]) ? ['Teléfono', ex[11] || 'No consta (ni en la fuente ni en OpenStreetMap): búscalo en la web del ayuntamiento'] : null,   // v2.12
    x.k === 'h' && !(duN && ex[7]) ? ['Pago', ({g: 'Gratis (según OSM)', p: 'De pago', '?': 'Sin dato'}[x.pg] || 'Sin dato') + (ex[0] ? ' · ' + ex[0] : '')] : null,
    x.k === 'h' && ex[1] ? ['Agua caliente', HAC[ex[1]] || ex[1]] : null, x.k === 'h' && ex[2] ? ['Horario', ex[2]] : null,
    x.k === 'h' && ex[3] ? ['Acceso', ex[3]] : null, x.k === 'h' && ex[5] ? ['Gestiona', ex[5]] : null,
    x.k === 'v' || x.k === 'd' ? ['Pago', {g: 'Gratis (según OSM)', p: 'De pago', '?': 'Sin dato'}[x.pg] || 'Sin dato'] : null,
    fl.length ? ['Tiene', fl.join(', ')] : null, /^[A-Z]{2,3}$/.test(x.cc || '') ? ['País', x.pr] : ['Provincia', x.pr + (x.cc ? ' (' + x.cc + ')' : '')],   // v1.95: duchas de Europa
    ['Ojo', x.k === 'x' ? 'OpenStreetMap no dice si es potable: no la bebas sin comprobarlo.' : x.k === 'v' ? 'Es un punto de servicio, NO un sitio de pernocta: mira las señales y la ordenanza municipal.' : x.k === 'h' ? (ex[14] ? (DUP_OJO[ex[6]] || DUP_OJO.o) : ex.length > 11 ? 'Polideportivo: con la entrada de un día se usan el vestuario y la ducha. Llama antes para confirmar el horario y que te dejen entrar solo a ducharte.' : duN && /Repsol/.test(ex[8]) ? 'Dato del buscador de Repsol (servicio «Duchas»): pregunta precio y horario en la tienda; puede haber cambiado.' : duN && ex[6] === 'y' ? 'Ducha de playa al aire libre (agua fría): sirve para quitarse la arena, no para asearse; suele cerrarse fuera de temporada.' : 'Dato de OpenStreetMap: puede estar cerrada fuera de temporada o haber cambiado.') + (duN && ex[7] && ex[7][0] === '≈' ? ' El precio con «≈» es una ESTIMACIÓN por tipo de sitio, no un dato del sitio.' : '') : 'Dato de OpenStreetMap: puede estar seco, cerrado o haber cambiado.']].filter(Boolean);
  return `<div class="pop"><b>${esc(x.n || s.n)}</b><div class="fts">${osm ? `<a class="ft" href="${osm}" target="_blank" rel="noopener">OpenStreetMap</a>` : ''}${ex9 ? `<a class="ft" href="${esc(ex9)}" target="_blank" rel="noopener">${esc(ex[12] || 'Repsol')}</a>` : ''}</div><table>${R.map(r => `<tr><td>${esc(r[0])}</td><td>${r[0] === 'Teléfono' && ex[11] ? `<a class="tel" href="tel:${esc(ex[11].replace(/[^\d+]/g, ''))}">📞 ${esc(ex[11])}</a>` : esc(r[1])}</td></tr>`).join('')}</table>
  <a href="https://www.google.com/maps/dir/?api=1&destination=${x.la},${x.lo}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS a ${esc(String(x.n || s.n || 'este sitio'))}</a> · <a href="#" data-on="alrededor" data-a="${encA(x.la, x.lo, String(x.n || s.n).replace(/'/g, ''))}">Buscar alrededor</a></div>`;
}
document.querySelectorAll('.cap').forEach(e => e.addEventListener('change', () => { if (e.checked) cargaCapas().then(ok => { if (ok) aplicar(); }); }));

// ---------- E-101 (v1.51): CAPAS CC BY-SA APARTE — ⛰ Montaña de Camptocamp.org y 🛖 refugios libres de Refuges.info ----------
// Cada una va en su propio archivo (cc-by-sa/*.json) con su licencia y atribución dentro: NO se mezclan con datos.json ni capas.json,
// para que la licencia CC BY-SA (compartir igual) no alcance al resto del mapa. Solo se descargan al encender la capa y «Guardar zona» las guarda.
const YURL = {m: 'cc-by-sa/montana-camptocamp.json', r: 'cc-by-sa/refugios-refuges-info.json', b: 'cc-by-nc-sa/barrancos-opencanyon.json', z: 'escalada.json', n: 'invierno.json', k: 'cc-by-sa/escuelas-camptocamp.json', g: 'otras-fuentes-escalada.json', h: 'climbing-history.json'};   // v4.21: h = crags (escuelas de escalada) del mundo de climbing-history.org (climbing-history.org contributors), va con «🧗 Escalada»   // v1.99: k = escuelas de escalada de Camptocamp (CC BY-SA), va con «🧗 Escalada»   // v1.86: n = invierno de OSM (ODbL), va con «⛰ Montaña»   // v1.84: z = escalada de OSM (ODbL)   // E-114b: b = CC BY-NC-SA (aparte)
const PAISN = {AD: 'Andorra', AL: 'Albania', AT: 'Austria', BA: 'Bosnia y Herzegovina', BG: 'Bulgaria', CH: 'Suiza', DE: 'Alemania', FR: 'Francia', GB: 'Reino Unido', GE: 'Georgia', GR: 'Grecia', HR: 'Croacia',
  IT: 'Italia', LI: 'Liechtenstein', MC: 'Mónaco', ME: 'Montenegro', MK: 'Macedonia del Norte', PL: 'Polonia', PT: 'Portugal', RO: 'Rumanía', RS: 'Serbia', RU: 'Rusia', SI: 'Eslovenia', SK: 'Eslovaquia', TR: 'Turquía'};
const YCOL = ['#2e9e4f', '#2f6fd0', '#d23a2f', '#8a3fc4', '#111', '#8a8f8c'];   // verde, azul, rojo, morado, negro, gris (sin grado)
const YGN = {e: 'Esquí de travesía', r: 'Raquetas', a: 'Alpinismo / crestas / hielo', s: 'Escalada', f: 'Vía ferrata'};
const YGI = {e: '⛷', r: '🥾', a: '🏔', s: '🧗', f: '🪜'};
const YTL = {e: 'esquí de travesía', r: 'raquetas', a: 'alpinismo', s: 'escalada', f: 'ferrata'};
const RFL = {A: 'agua a < 100 m', C: 'chimenea', E: 'estufa', M: 'mantas', L: 'letrina', B: 'leña / bosque a < 100 m'};
const RPREC = {t: 'tomadas en el terreno', f: 'sobre foto aérea', m: 'leídas en un mapa', a: 'aproximadas'};
const RTP = {l: 'Refugio libre / cabaña no guardada', g: 'Refugio guardado', e: 'Gîte d\'étape (albergue de etapa)', a: 'Abrigo'};   // E-115 F1b
let Y = [], YMK = [], YLIC = {}, YSIG = '';
const YCARGA = {};
const triIco = c => L.divIcon({className: 'ytri', html: `<svg viewBox="0 0 16 14" width="16" height="14"><path d="M8 1 15 13H1z" fill="${c}" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`, iconSize: [16, 14], iconAnchor: [8, 9]});
const YICO = YCOL.map(triIco);
const casaIco = L.divIcon({className: 'ytri', html: '<svg viewBox="0 0 16 15" width="17" height="16"><path d="M8 1.2 15 7.6h-2.2V14H3.2V7.6H1z" fill="#ad1457" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>', iconSize: [17, 16], iconAnchor: [8, 9]});
const clM = clX('clmt'), clR = clX('clri'), clB = clX('clbo'), clZ = clX('clzs'); map.addLayer(clM); map.addLayer(clR); map.addLayer(clB); map.addLayer(clZ);
// E-114 v1.84: 🧗 zonas de escalada (OpenStreetMap): rombo con el color del grado máximo; las ocultas (sin datos), más pequeñas y claras.
const romboIco = (c, o) => L.divIcon({className: 'ytri', html: `<svg viewBox="0 0 16 16" width="${o ? 12 : 16}" height="${o ? 12 : 16}"><path d="M8 1 15 8 8 15 1 8z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"${o ? ' opacity=".75"' : ''}/></svg>`, iconSize: o ? [12, 12] : [16, 16], iconAnchor: o ? [6, 6] : [8, 8]});
// E-114 v1.89 (orden de Rafael 18:52): ICONOS POR ACTIVIDAD, con el color de dificultad de siempre (verde…negro, gris sin grado) y borde blanco.
// s escalada = mosquetón abierto · e esquí de travesía = esquiador · r raquetas = par cruzado · a alpinismo = crampón · c crestas · h hielo = carámbanos · f ferrata = escalera
const ACT_SVG = {
  s: c => `<path d='M7.2 3.2h4.6a4 4 0 0 1 4 4v5.6a4 4 0 0 1-4 4H8.2a4 4 0 0 1-4-4V9.4' fill='none' stroke='#fff' stroke-width='5' stroke-linecap='round'/><path d='M4.4 12.6 8.4 6.6' stroke='#fff' stroke-width='4.6' stroke-linecap='round'/>`
    + `<path d='M7.2 3.2h4.6a4 4 0 0 1 4 4v5.6a4 4 0 0 1-4 4H8.2a4 4 0 0 1-4-4V9.4' fill='none' stroke='${c}' stroke-width='2.8' stroke-linecap='round'/><path d='M4.4 12.6 8.4 6.6' stroke='${c}' stroke-width='2.4' stroke-linecap='round'/>`,
  e: c => `<g stroke='#fff' stroke-width='4.4' stroke-linecap='round' stroke-linejoin='round' fill='none'><path d='M11.6 6.8 9.2 10.6l3 2-2 3.8M11.4 7.4l3.8 2.2M2.6 15.2l15 3.2'/></g><circle cx='13' cy='3.8' r='2.6' fill='#fff'/>`
    + `<g stroke='${c}' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' fill='none'><path d='M11.6 6.8 9.2 10.6l3 2-2 3.8M11.4 7.4l3.8 2.2M2.6 15.2l15 3.2'/></g><circle cx='13' cy='3.8' r='1.8' fill='${c}'/>`,
  r: c => [-27, 27].map(a => `<g transform='rotate(${a} 10 10)'><ellipse cx='10' cy='10' rx='4.3' ry='8.9' fill='${c}' stroke='#fff' stroke-width='1.4'/><path d='M7 7.4h6M6.6 10h6.8M7 12.6h6' stroke='#fff' stroke-width='1'/></g>`).join(''),
  a: c => `<path d='M2.4 5.6h15.2v3.2L16.2 15l-1.5-5.6-1.5 5.6-1.5-5.6-1.5 5.6-1.5-5.6-1.5 5.6-1.5-5.6-1.5 5.6-1.5-5.6-1.4 5.6L2.4 8.8z' fill='${c}' stroke='#fff' stroke-width='1.2' stroke-linejoin='round'/>`,
  c: c => `<path d='M1 17.2 5 8.4l2.5 3.2 3-8.2 2.6 5.8 2-2.4 3.9 10.4z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/>`,
  h: c => `<path d='M2 2.6h16v3.2h-2.4L14.2 15l-1.6-9.2h-1.4L10 18.4 8.8 5.8H7.4L6 13 4.6 5.8H2z' fill='${c}' stroke='#fff' stroke-width='1.2' stroke-linejoin='round'/>`,
  f: c => `<g stroke='#fff' stroke-width='4.4' stroke-linecap='round'><path d='M6 2.4v15.2M14 2.4v15.2M6 5.6h8M6 10h8M6 14.4h8'/></g><g stroke='${c}' stroke-width='2.4' stroke-linecap='round'><path d='M6 2.4v15.2M14 2.4v15.2'/><path d='M6 5.6h8M6 10h8M6 14.4h8' stroke-width='2'/></g>`};
// E-114 v1.90 (orden de Rafael 20:23): ICONOS POR TIPO, SVG propios, con el color de siempre y borde blanco.
// G agua = grifo con gota · B barranco = descensor en ocho con la cuerda · K cueva = casco con frontal · Q refugio = casa · T camping = tienda
// V vaciado = flecha al desagüe · D ducha = alcachofa con gotas
Object.assign(ACT_SVG, {
  U: c => `<circle cx='10' cy='10' r='8.8' fill='${c}' stroke='#fff' stroke-width='1.3'/><g stroke='#fff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' fill='none'><path d='M3.4 11.6l13 5.2M6.6 9.4l3.4 1.6 1.4-3.6-2.8-1.4-2 1.6M11.4 7.4l1.2 3.4 2.6.6M5 8.4l1.4 6'/></g><circle cx='13.4' cy='4.6' r='1.6' fill='#fff'/>`,   // v3.70: esquí alpino = esquiador bajando en diagonal
  N: c => `<circle cx='10' cy='10' r='8.8' fill='${c}' stroke='#fff' stroke-width='1.3'/><g stroke='#fff' stroke-width='1.6' stroke-linecap='round' fill='none'><path d='M3.6 14.6h12.8M4.4 16.6h12.8M12 6.4 9.8 9.6l2.4 1.8-1.4 3.2M8.2 8.2l1.6 1.4M13.6 8 14.4 14'/></g><circle cx='12.6' cy='4.4' r='1.6' fill='#fff'/>`,   // v3.42: esquí nórdico = fondista con sus dos esquís
  G: c => `<path d='M2.4 7.4H9V5.9H7V3.6h6v2.3h-2v1.5h3.4a3.2 3.2 0 0 1 3.2 3.2v1.8h-3.2v-1.6H2.4z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/>`
    + `<path d='M16 13.4c0 0-1.8 2.3-1.8 3.4a1.8 1.8 0 0 0 3.6 0c0-1.1-1.8-3.4-1.8-3.4z' fill='${c}' stroke='#fff' stroke-width='1.1'/>`,
  BA: c => `<g fill='none' stroke='#5d4a00' stroke-width='5.4'><circle cx='10' cy='12.4' r='4.6'/><circle cx='10' cy='4.3' r='2.3'/></g>`   // v3.95: barranco de ubicación aproximada (amarillo con halo oscuro)
    + `<g fill='none' stroke='${c}' stroke-width='2.8'><circle cx='10' cy='12.4' r='4.6'/><circle cx='10' cy='4.3' r='2.3'/></g>`,
  B: c => `<g fill='none' stroke='#fff' stroke-width='5'><circle cx='10' cy='12.4' r='4.6'/><circle cx='10' cy='4.3' r='2.3'/></g>`
    + `<g fill='none' stroke='${c}' stroke-width='2.6'><circle cx='10' cy='12.4' r='4.6'/><circle cx='10' cy='4.3' r='2.3'/></g>`
    + `<path d='M1.6 18.6C5 16 6.2 9.8 10 9.6s4.8 4 8.4.4' fill='none' stroke='#000a' stroke-width='3.4' stroke-linecap='round'/>`
    + `<path d='M1.6 18.6C5 16 6.2 9.8 10 9.6s4.8 4 8.4.4' fill='none' stroke='#ffd54f' stroke-width='1.8' stroke-linecap='round'/>`,
  K: c => `<path d='M3 13.6a7 7 0 0 1 14 0z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/>`
    + `<path d='M1.4 13.6h17.2V16H1.4z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/>`
    + `<circle cx='10' cy='9.8' r='2.4' fill='#ffeb3b' stroke='#fff' stroke-width='1'/>`
    + `<path d='M6.6 5.4 5 3.8M13.4 5.4 15 3.8M10 4.8V2.6' stroke='#f9a825' stroke-width='1.4' stroke-linecap='round'/>`,
  Q: c => `<path d='M10 1.8 18.4 9.4H16V18H4V9.4H1.6z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/><path d='M8.2 18v-4.6h3.6V18z' fill='#fff' opacity='.85'/>`,
  T: c => `<path d='M10 2.2 18.8 17.6H1.2z' fill='${c}' stroke='#fff' stroke-width='1.3' stroke-linejoin='round'/><path d='M10 8.4 6.9 17.6h6.2z' fill='#fff' opacity='.85'/>`,
  V: c => `<circle cx='10' cy='10' r='8.6' fill='${c}' stroke='#fff' stroke-width='1.3'/><path d='M10 4.4v6.4M7.2 8.2 10 11l2.8-2.8' fill='none' stroke='#fff' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/>`
    + `<path d='M5.6 14.4h8.8' stroke='#fff' stroke-width='1.7' stroke-linecap='round'/>`,
  D: c => `<circle cx='10' cy='10' r='8.6' fill='${c}' stroke='#fff' stroke-width='1.3'/><path d='M5 5.2h4.4A2.6 2.6 0 0 1 12 7.8v.6' fill='none' stroke='#fff' stroke-width='1.7' stroke-linecap='round'/>`
    + `<path d='M8.6 8.4h6.8l-1.2 2H9.8z' fill='#fff'/><path d='M10 12.6V14M12 12.6V15M14 12.6V14' stroke='#fff' stroke-width='1.3' stroke-linecap='round'/>`});
function icoX(k) { return icoAct(k === 'v' ? 'V' : k === 'h' ? 'D' : 'G', XK[k].c); }   // agua, vaciado y duchas (capas aparte)
// v3.95 (Rafael por voz 2026-12-13 02:00): UBICACIÓN APROXIMADA de un barranco = su icono NO está en un inicio dado por una fuente y NO
// tiene parking (la tabla trae apx = 1, lo calcula herramientas/inicio_barrancos.py). Se pinta en AMARILLO con halo oscuro. Regla automática:
// en cuanto tenga parking (de la fuente o marcado en este navegador) deja de ser aproximado: sin amarillo, sin la línea y con su parking.
const APX_COL = '#ffd600';
const apxDe = p => !!(p && p.t === 'b' && p.apx && !p.ps && !p.pi);
function icoTipo(p) { if (apxDe(p)) return icoAct('BA', APX_COL); return p.t === 'c' ? icoAct('K', CUEVA) : p.t === 'r' ? icoAct('Q', REFU) : p.t === 'n' ? icoAct('N', NORD) : p.t === 'u' ? icoAct('U', ALP) : icoAct('B', color(p)); }   // v3.42: N esquí nórdico   // barrancos, cuevas y refugios
// TOQUE FÁCIL (v1.90): en pantallas táctiles cada icono tiene ~44 px de zona de toque (CSS ::before) y, si caen varios puntos bajo el
// dedo, se abre el MÁS CERCANO al toque (tq). Si el toque cae en el mapa pero a menos de TQ_R px de un punto, se abre ese punto.
const TQ_R = (() => { try { return matchMedia('(pointer: coarse)').matches ? 28 : 12; } catch (e) { return 12; } })();
function cercano(cp, lim) {
  if (!cp) return null; let o = null, d0 = lim;
  map.eachLayer(l => { if (!l._latlng || !(l._p || l._x || l._y || l._eu) || !l._icon) return;
    const d = map.latLngToContainerPoint(l._latlng).distanceTo(cp); if (d <= d0) { d0 = d; o = l; } });
  return o; }
function tq(m, H) { m.on('click', e => {
  if (!e.tq && e.originalEvent) { let cp = null; try { cp = map.mouseEventToContainerPoint(e.originalEvent); } catch (x) {}
    const o = cercano(cp, TQ_R); if (o && o !== m) { o.fire('click', {tq: 1, latlng: o.getLatLng()}); return; } }
  H(); }); }
const actSvg = (k, c, px) => `<svg viewBox='0 0 20 20' width='${px}' height='${px}' aria-hidden='true'>${ACT_SVG[k](c)}</svg>`;
const ACTI = {};
function icoAct(k, c, peq) {   // icono de actividad k con color c (peq: zona de escalada sin datos, más pequeña y clara)
  const key = k + c + (peq ? 'p' : ''); if (ACTI[key]) return ACTI[key]; const px = peq ? 14 : k === 'f' ? 18 : 20;
  return (ACTI[key] = L.divIcon({className: 'ytri' + (peq ? ' ypeq' : ''), html: actSvg(k, c, px), iconSize: [px, px], iconAnchor: [px / 2, px / 2]})); }
const ACT_RE_H = /hielo|mixto/i, ACT_RE_C = /cresta|arista|arête|arete|ridge|grat\b|cresta|aresta/i;
function yKind(y, YG) {   // icono de un itinerario de montaña: su primera actividad encendida (alpinismo: hielo o crestas si lo dice)
  const gg = [...(y.gg || '')], g = (YG && gg.find(x => YG.has(x))) || gg[0] || 'a';
  if (g !== 'a') return g;
  if (y.ak == null) y.ak = ACT_RE_H.test(y.gr || '') ? 'h' : ACT_RE_C.test(y.n || '') ? 'c' : 'a';
  return y.ak; }
const ZICO = YCOL.map(c => romboIco(c, 0)), ZICO0 = romboIco('#9e9e9e', 1), ZEST = {d: 'deportiva', c: 'clásica / autoprotección', b: 'bloque', t: 'top-rope', l: 'varios largos', x: 'mixta', h: 'hielo', w: 'psicobloc'};
// E-114b: se baja al acercarse (zoom ≥ 7) o al mirar fuera de España (centro fuera del recuadro de España y Canarias)
function ocCerca() { const z = map.getZoom(), c = map.getCenter(); return z >= 7 || !(c.lat > 27 && c.lat < 44 && c.lng > -18.5 && c.lng < 3.4); }   // recuadro de España con Canarias (también el mar entre medias)
map.on('moveend zoomend', () => { if (!YCARGA.b && euOn() && vals('t').has('b') && ocCerca()) cargaY('b').then(ok => { if (ok) aplicar(); }); });
async function leeY(u) {   // red primero; sin cobertura, la copia guardada (como capas.json)
  try { const r = await fetch(u, {cache: 'no-cache'}); if (!r.ok) throw new Error(r.status); const t = await r.clone().text();
    if ('caches' in window) caches.open('datos-v1').then(c => c.put(u, r)).catch(() => {}); return t; }
  catch (e) { const c = await caches.match(u).catch(() => null) || await caches.match(new URL(u, location.href).href).catch(() => null); return c ? c.text() : null; }
}
function cargaY(k) {
  if (YCARGA[k]) return YCARGA[k];
  if (k === 'm') cargaY('n').then(ok => { if (ok) aplicar(); });   // v1.86: con la montaña, también el invierno de OSM
  if (k === 'z') cargaY('k').then(ok => { if (ok) aplicar(); });
  if (k === 'z') cargaY('g').then(ok => { if (ok) aplicar(); });   // v3.28: otras fuentes de escalada (lote del jueves 2026-12-10)   // v1.99: con la escalada, también las escuelas de Camptocamp
  if (k === 'z') cargaY('h').then(ok => { if (ok) aplicar(); });   // v4.21: con la escalada, también las crags de climbing-history.org (mundo)
  YCARGA[k] = (async () => {
    estado(k === 'm' ? 'Cargando montaña de Camptocamp (≈0,2 MB)…' : k === 'z' ? 'Cargando zonas de escalada (≈0,2 MB)…' : k === 'n' ? 'Cargando rutas de invierno de OpenStreetMap…' : k === 'b' ? 'Cargando barrancos de Europa de OpenCanyon (≈0,2 MB)…' : k === 'g' ? 'Cargando escalada y boulder de otras fuentes…' : k === 'k' ? 'Cargando escuelas de escalada de Camptocamp del mundo (≈0,3 MB)…' : k === 'h' ? 'Cargando escuelas de escalada de climbing-history.org (mundo)…' : 'Cargando refugios de Refuges.info…');
    const txt = await leeY(YURL[k]);
    if (!txt) { estado('No se ha podido cargar la capa (sin cobertura y sin copia guardada).'); YCARGA[k] = null; return false; }
    const j = JSON.parse(txt), pv = (j.prov || []).map(s => s.split('|')), nuevos = [];
    if (k === 'b') j.rows.forEach((r, gi) => nuevos.push({gi, y: 'b', la: r[0], lo: r[1], id: r[2], n: r[3], V: r[4], A: r[5], lv: r[6] || '', ta: r[7], td: r[8], tr: r[9], rm: r[10], val: r[11], ult: r[12], ni: r[13],
      pa: r[14], cc: PAISN[r[14]] || r[14], pr: r[15] || '', ps: r[16], pi: r[17], ini: r[18], fin: r[19]}));   // E-114b
    else if (k === 'z') j.rows.forEach((r, gi) => nuevos.push({gi, y: 'z', la: r[0], lo: r[1], osm: r[2], n: r[3], zn: r[4], nv: r[5], gmin: r[6], gmax: r[7], c: r[8], es: r[9], ro: r[10], ori: r[11],
      lm: r[12], web: r[13], wp: r[14], de: r[15], ac: r[16], pr: pv[r[17]][0], cc: pv[r[17]][1], oc: r[18], mo: r[19], vias: r[20] || [],
      wesc: r[21] || '', cq: r[22] || '', og: r[23] || '', reg: r[24] || '', pk: r[25] || null, ap: r[26] || '', ne: r[27] || '', gap: r[28] || '', nva: r[29] || 0, roe: r[30] || 0, ore: r[31] || 0}));   // E-114 v1.84   // v3.51: roe / ore = roca / orientación estimadas   // v3.38: datos de escalador (web, croquis, origen, regulación, parking, aproximación, nombre de escaladores)
    else if (k === 'k') { C2U = j.unir || {}; j.rows.forEach((r, gi) => nuevos.push({gi, y: 'z', c2c: 1, la: r[0], lo: r[1], osm: r[2], n: r[3], zn: r[4], ma: r[4], nv: r[5], gmin: r[6], gmax: r[7], c: r[8], es: r[9],
      ro: r[10], ori: r[11], lm: r[12], web: r[13], wp: r[14], de: r[15], ac: r[16], pr: pv[r[17]][0], cc: pv[r[17]][1], oc: r[18], mo: r[19], vias: [], x: r[21] || {}, roe: (r[21] || {}).ro_est || 0, ore: (r[21] || {}).ori_est || 0})); nuevos.forEach(y => { const x = y.x; if (x.web || x.cq || x.reg) Object.assign(y, {wesc: x.web || '', cq: x.cq || '', og: '', reg: x.reg || '', pk: x.pk || null, ap: x.ap || '', ne: x.ne || ''}); }); }   // v3.38: datos de escalador también en Camptocamp   // v1.99
    else if (k === 'g') { GGF = j.fuentes || []; GGU = j.unir || {}; j.rows.forEach((r, gi) => { const x = r[7] || {}; nuevos.push({gi, y: 'z', mmg: 1, la: r[0], lo: r[1], osm: r[2], n: r[3], tg: r[4], fu: r[5] || [], ln: r[6] || [],
      zn: '', nv: x.nv || 0, gmin: x.gmin || '', gmax: x.gmax || '', c: r[9] ?? 5, es: x.es || (r[4] === 'b' ? 'b' : ''), ro: x.ro || '', ori: x.ori || '', roe: x.ro_est || 0, ore: x.ori_est || 0, lm: x.hm || '', web: '', wp: '', de: '', ac: '', pr: r[8] || '', cc: '', oc: x.oc ? 1 : 0, mo: x.mo || '', vias: [], x,
      wesc: x.web || '', cq: x.cq || '', og: x.or || '', reg: x.reg || '', pk: x.pk || null, ap: x.ap || '', ne: x.ne || '', gap: x.gap || '', nva: x.nva || 0});
      const y = nuevos[nuevos.length - 1], i = y.pr.indexOf(' · ⚠ '); if (i >= 0) { if (!y.reg) y.reg = y.pr.slice(i + 5); y.pr = y.pr.slice(0, i); } }); }   // v3.38: datos de escalador; la regulación que venía pegada a la zona, aparte   // v3.28: otras fuentes de escalada (lote del jueves 2026-12-10)
    else if (k === 'h') j.rows.forEach((r, gi) => nuevos.push({gi, y: 'z', ch: 1, la: r[0], lo: r[1], osm: r[2], n: r[3], ln: r[4] || '', zn: '', nv: 0, gmin: '', gmax: '', c: 5, es: '', ro: '', ori: '', lm: '', web: '', wp: '', de: '', ac: '', pr: '', cc: '', oc: 0, mo: '', vias: [], x: {}}));   // v4.21: crags de climbing-history.org (solo nombre + posición + enlace); c = 5 (gris, sin grado)
    else if (k === 'n') j.rows.forEach((r, gi) => nuevos.push({gi, y: 'n', la: r[0], lo: r[1], osm: String(r[2]).split(';'), n: r[3], gg: r[4], tp: r[5], dif: r[6], c: r[7], web: r[8],
      pr: pv[r[9]][0], cc: pv[r[9]][1], av: r[10], fu: r[11] || '', x: r[12] || {}, gr: (r[12] || {}).gr || ''}));   // v3.50: gr para hielo/mixto   // E-114 v1.86   // v3.33: fu = fuente ('' OSM, 'd' Data ES, 'c' Camptocamp), x = datos extra
    else if (k === 'm') j.rows.forEach((r, gi) => nuevos.push({gi, y: 'm', la: r[0], lo: r[1], id: r[2], n: r[3], gg: r[4], gr: r[5], c: r[6], dn: r[7], am: r[8], or: r[9], du: r[10], rs: r[11], lg: r[12], pr: pv[r[13]][0], cc: pv[r[13]][1], av: r[14], ma: r[15], x: r[17] || {}}));   // v3.50: x = regulación
    else j.rows.forEach((r, gi) => nuevos.push({gi, y: 'r', la: r[0], lo: r[1], id: r[2], n: r[3], pl: r[4], al: r[5], fl: r[6] || '', pc: r[7], pr: pv[r[8]][0], cc: pv[r[8]][1], dup: r[9], u: r[10]}));
    for (let i = nuevos.length; i--;) if (!paisVisible(nuevos[i].la, nuevos[i].lo)) nuevos.splice(i, 1);   // J5
    const base = Y.length; Y = Y.concat(nuevos); if (k !== 'h') geoAsigna(nuevos, k);   // E-114 v1.79   // v4.21: climbing-history no tiene índice geo/ (solo nombre + posición), no se asigna municipio
    nuevos.forEach((y, i) => { const m = y.y === 'z' ? L.marker([y.la, y.lo], {icon: zIco(y), title: (zRegK(zDat(y).reg) === 'r' ? '⛔ ' : zRegK(zDat(y).reg) === 'n' ? '⚠ ' : '') + y.n}) : y.y === 'b' ? L.marker([y.la, y.lo], {icon: icoAct('B', COL[LVC[y.lv]] || COL.gris), title: y.n})
      : L.marker([y.la, y.lo], {icon: y.y === 'm' || y.y === 'n' ? icoAct(m_k(y), YCOL[y.c]) : casaIco, title: y.n}); if (y.y === 'm' || y.y === 'n') m._k = m_k(y); tq(m, () => abreFicha(fichaY(y), [y.la, y.lo], null)); m._y = y; YMK[base + i] = m; });
    if (k === 'z' || k === 'k') c2Une();   // v1.99
    if (k === 'z' || k === 'k' || k === 'g') ggUne();   // v3.28: otras fuentes de escalada (lote del jueves 2026-12-10)
    if (k === 'n') { const s = $('licN'); if (s) s.textContent = '⛷ ' + (j.licencias || ''); estado(''); return true; }   // v1.86: ODbL aparte
    if (k === 'g') { const s = $('licG'); if (s) s.textContent = '🧗 ' + (j.licencias || ''); estado(''); return true; }   // v3.28: otras fuentes de escalada (lote del jueves 2026-12-10)
    if (k === 'h') { const s = $('licCH'); if (s) s.textContent = '🧗 ' + (j.licencias || ''); estado(''); return true; }   // v4.21: crédito EXACTO «climbing-history.org contributors» (va en j.licencias)
    if (k === 'z') { const s = $('licZ'); if (s) s.textContent = '🧗 ' + (j.licencias || ''); const n0 = nuevos.filter(y => !y.oc).length;
      const a = $('nZ'); if (a) a.textContent = '(' + n0.toLocaleString('es-ES') + ' con datos)'; const b2 = $('nZ0'); if (b2) b2.textContent = '(' + (nuevos.length - n0).toLocaleString('es-ES') + ')';
      estado(''); return true; }   // ODbL: su licencia va aparte de las CC BY-SA
    YLIC[k] = j.licencias || ''; $('licY').innerHTML = Object.values(YLIC).map(esc).join('<br>') + ' · <a href="cc-by-sa/LICENCIA.html" target="_blank" rel="noopener">Licencia de las capas CC BY-SA</a>'
      + (YLIC.b ? ' · <a href="cc-by-nc-sa/LICENCIA.html" target="_blank" rel="noopener">Licencia de la capa CC BY-NC-SA</a>' : '');
    if (k === 'b' || k === 'k') {}
    else if (k === 'm') { const n = {}; nuevos.forEach(y => [...y.gg].forEach(g => n[g] = (n[g] || 0) + 1));
      document.querySelectorAll('.ym').forEach(e => { const s = e.parentNode.querySelector('.n'); if (s) s.textContent = '(' + (n[e.value] || 0).toLocaleString('es-ES') + ')'; }); }
    else { const s = $('nRI'); if (s) s.textContent = '(' + nuevos.length.toLocaleString('es-ES') + ')'; }
    estado(''); return true;
  })();
  return YCARGA[k];
}
function fichaY(y) {
  GUIA_K = y.y === 'z' ? y.osm : y.y === 'b' ? 'OC' + y.id : y.y === 'm' ? 'C2C:' + y.id : y.y === 'n' ? 'N:' + [].concat(y.osm || []).join(';') : null;   // v3.53: guías en papel; v3.96: también barrancos de OpenCanyon, montaña de Camptocamp e invierno de OSM
  if (y.y === 'z') valCand(zVid(y), 'Z', y.n, 'Zona de escalada', y.la, y.lo); else if (y.y === 'b') valCand('OC' + y.id, 'Yb', y.n, 'Barranco', y.la, y.lo);
  else if (y.y === 'm' || y.y === 'n' || y.y === 'r') { const q = yPk(y); if (q) valCand(q.id, 'Y' + q.t, y.n, y.y === 'r' ? 'Refugio' : (TACT[q.t] || 'Actividad').replace(/^./, c => c.toUpperCase()), y.la, y.lo); }   // v3.77: «¿Fuiste?» (con la pregunta del parking) también en montaña, invierno y refugios de las capas aparte   // v3.50: «¿Fuiste?» y encuesta
  const gm = `<a href="https://www.google.com/maps/dir/?api=1&destination=${y.la},${y.lo}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS ${gpsQueY(y)}</a> · <a href="#" data-on="alrededor" data-a="${encA(y.la, y.lo, String(y.n ?? '').replace(/'/g, ''))}">Buscar alrededor</a>`;
  const tabla = R => `<table>${R.filter(Boolean).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}${r[2] && r[2].h || ''}</td></tr>`).join('')}</table>`;   // v3.51: r[2] = {h: HTML} de la fuente (roca u orientación estimadas)
  if (y.y === 'b') {   // E-114b: barranco de OpenCanyon (CC BY-NC-SA 4.0)
    const u = `https://www.opencanyon.org/es/canyon/${y.id}`, mn = v => v == null ? null : v === 0 ? 'inmediato' : v >= 60 ? (Math.floor(v / 60) + ' h' + (v % 60 ? ' ' + v % 60 + ' min' : '')) : v + ' min';
    const gm2 = (p, q) => `<a href="https://www.google.com/maps/dir/?api=1&destination=${p[0]},${p[1]}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS ${q}</a>`;
    const R = [['Tipo', 'Barranco (OpenCanyon)'], ['Graduación', `V${y.V ?? '?'} A${y.A ?? '?'} ${y.lv || ''}`.trim()], y.lv ? ['Compromiso', y.lv] : null,
      mn(y.ta) ? ['Aproximación', mn(y.ta)] : null, mn(y.td) ? ['Descenso', mn(y.td)] : null, mn(y.tr) ? ['Retorno', mn(y.tr)] : null,
      y.rm ? ['Rápel máx.', y.rm + ' m'] : null, y.val ? ['Valoración', y.val + ' ⭐ (OpenCanyon)'] : null,
      y.ni ? ['Informes', y.ni + (y.ult ? ' (último ' + y.ult.split('-').reverse().join('-') + ')' : '')] : null,
      ['País', y.cc + (y.pr ? ' · ' + y.pr : '')], ['Ojo', 'Datos resumidos de OpenCanyon: lee la reseña completa, los informes recientes y el caudal antes de ir.']];
    const pk = [y.ini ? gm2(y.ini, 'al inicio del barranco') : '', y.fin ? gm2(y.fin, 'al final del barranco') : ''].filter(Boolean);
    return `<div class="pop"><b>${esc(y.n || 'Barranco')}</b><div class="fts"><a class="ft" href="${u}" target="_blank" rel="noopener">OpenCanyon</a></div>${tabla(R)}${yPkHtml(y)}${pk.length ? `<div class="pks">${pk.join('<br>')}</div>` : ''}
    ${gm}<p class="yat"><small>Fuente: <a href="${u}" target="_blank" rel="noopener">OpenCanyon.org</a> · © sus autores · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a> (resumen; uso no comercial)</small></p></div>`;
  }
  if (y.y === 'z' && y.ch) {   // v4.21: crag (escuela de escalada) de climbing-history.org — solo nombre, posición y enlace
    const u = y.ln || 'https://climbing-history.org/';
    const R = [['Tipo', 'Escuela / zona de escalada (climbing-history.org)'],
      ['Ojo', 'De climbing-history.org solo tenemos el nombre, la posición y el enlace a su ficha: mira su página y comprueba vías, accesos y restricciones (aves, propiedad) antes de ir.']];
    return `<div class="pop"><b>${esc(y.n || 'Escuela de escalada')}</b><div class="fts"><a class="ft" href="${esc(u)}" target="_blank" rel="noopener">climbing-history.org</a></div>${tabla(R)}
    ${gm}<p class="yat"><small>Fuente: <a href="${esc(u)}" target="_blank" rel="noopener">climbing-history.org</a> · climbing-history.org contributors</small></p></div>`;
  }
  if (y.y === 'z' && y.mmg) {   // v3.28: escalada o boulder de otras fuentes (My Maps públicos, Observatorio de la Montaña de Aragón)   // v3.38: ficha de escalador
    const gr = y.gmin && y.gmax ? (y.gmin === y.gmax ? y.gmin : y.gmin + ' a ' + y.gmax) : (y.gmax || y.gmin || ''), fs = (y.fu || []).map(i => GGF[i]).filter(Boolean), x = y.x || {}, d = zDat(y), ex = zExtra(y, d);
    const obs = fs.some(f => f[2] !== 'mm' && /Observatorio/.test(f[0])), lo = (y.ln || []).filter(u => ZOFI.test(u)), lc = (y.ln || []).filter(u => !ZOFI.test(u) && u !== d.web && u !== d.cq);
    const R = [['Tipo', y.tg === 'b' ? 'Zona de boulder (bloque)' : 'Escuela / sector de escalada'], ...ex.R, y.es ? ['Tipo de escalada', [...y.es].map(c => ZEST[c] || c).join(', ')] : null,
      zRoF(y), zOrF(y), y.nv ? ['Nº de vías', (y.nva ? '≈ ' : '') + y.nv + (y.nva ? ' (aproximado)' : '') + (obs && !d.web ? ' (según el Observatorio)' : '')] : null, gr ? ['Grados', (y.gap ? '≈ ' : '') + gr + (y.gap ? ' (aproximados, ' + y.gap + ')' : '')] : null,
      y.lm ? ['Altura / vía más larga', y.lm + ' m'] : null, y.pr ? ['Zona', y.pr] : null,
      y.oc ? ['Oculta', y.mo || 'oculta'] : null,
      ['Ojo', d.web || d.cq ? 'Resumen de webs de escaladores: mira su web y el croquis, y comprueba accesos y restricciones (aves, propiedad) antes de ir.' : y.nv || y.gmax ? 'Datos resumidos de la fuente: mira sus enlaces (reseñas, croquis) y comprueba accesos y restricciones (aves, propiedad) antes de ir.' : 'De esta fuente solo tenemos el sitio y el nombre: mira sus enlaces (reseñas, croquis) y el mapa de origen, y comprueba accesos y restricciones (aves, propiedad) antes de ir.']];
    const bt = zBot(d) + ggLn(lc), ori = [x.pos ? [x.pos[1] || d.web || '#', 'posición: ' + x.pos[0]] : null, d.og ? [d.og, zOgL(d.og)] : null, ...fs.filter(f => f[2] !== 'esc').map(f => [f[1], f[2] === 'mm' ? 'mapa de origen' : f[0].split(' (')[0].split(' — ')[0]]), ...lo.filter(u => u !== d.og).map(u => [u, ''])];   // v3.41: fuente de la posición (theCrag / 27crags…)
    return `<div class="pop"><b>${esc(d.ne && !/\(/.test(y.n || '') ? d.ne : y.n || 'Zona de escalada')}</b>${zReg(d)}${bt ? `<div class="fts">${bt}</div>` : ''}${tabla(R)}${yPkHtml(y)}${zOri(ori)}
    ${gm}<p class="yat"><small>Fuente: ${ggCred(y.fu || [])}${d.web || d.cq ? ' · web y croquis: solo enlace a sus autores' : ''}</small></p></div>`;
  }
  if (y.y === 'z' && y.c2c) {   // v1.99: escuela de escalada de Camptocamp (CC BY-SA 3.0)
    const u = `https://www.camptocamp.org/waypoints/${y.osm.slice(1)}`, x = y.x || {};
    const gr = y.gmin && y.gmax ? (y.gmin === y.gmax ? y.gmin : y.gmin + ' a ' + y.gmax) : (y.gmax || y.gmin || '');
    const R = [['Tipo', 'Escuela de escalada (Camptocamp)'], y.zn ? ['Macizo', y.zn] : null, ['Vías', y.nv ? y.nv + ' (según Camptocamp)' : 'sin número en Camptocamp'], gr ? ['Grados', (y.gap ? '≈ ' : '') + gr + (y.gap ? ' (aproximados, ' + y.gap + ')' : '')] : null,
      x.tp ? ['Tipo de vías', x.tp] : null, x.pf ? ['Perfil', x.pf] : null, zRoF(y), zOrF(y),
      y.lm ? ['Altura máxima', y.lm + ' m'] : null, x.am ? ['Altura media', x.am + ' m'] : null, x.eq ? ['Equipamiento', x.eq] : null, y.ac ? ['Aproximación', y.ac] : null,
      x.alt ? ['Altitud', x.alt + ' m'] : null, x.me ? ['Mejores meses', x.me] : null, x.ni ? ['Con niños', x.ni] : null, x.ll ? ['Lluvia', x.ll] : null, ['País', y.pr],
      y.oc ? ['Ojo', 'Ficha de Camptocamp sin vías, grados ni descripción'] : null,
      ['Ojo', 'Datos resumidos de Camptocamp: mira su ficha (sectores, croquis, accesos y restricciones de aves o propiedad) antes de ir.']];
    const d = zDat(y);   // v3.38
    return `<div class="pop"><b>${esc(y.n || 'Escuela de escalada')}</b>${zReg(d)}<div class="fts">${zBot(d)}<a class="ft" href="${u}" target="_blank" rel="noopener">Camptocamp</a></div>${y.de ? `<p class="yrs">${esc(y.de)}</p>` : ''}${tabla(R)}${yPkHtml(y)}${ggHtml(y)}
    ${gm}<p class="yat"><small>Fuente: <a href="${u}" target="_blank" rel="noopener">Camptocamp.org</a> · © sus colaboradores (autores en el historial de la ficha) · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0</a> · descripción redactada por el mapa con sus datos</small></p></div>`;
  }
  if (y.y === 'z') {   // E-114 v1.84: zona de escalada de OpenStreetMap (ODbL)
    const t = ({n: 'node', w: 'way', r: 'relation'})[y.osm[0]], u = `https://www.openstreetmap.org/${t}/${y.osm.slice(1)}`, oc = `https://openclimbing.org/${t}/${y.osm.slice(1)}`;
    const gr = y.gmin && y.gmax ? (y.gmin === y.gmax ? y.gmin : y.gmin + ' a ' + y.gmax) : (y.gmax || y.gmin || '');
    const d = zDat(y), ex = zExtra(y, d);   // v3.38
    const R = [['Tipo', 'Zona de escalada (OpenStreetMap)'], y.zn ? ['Zona / escuela', y.zn] : null, ...ex.R, y.es ? ['Tipo de escalada', [...y.es].map(c => ZEST[c] || c).join(', ')] : null, zRoF(y), zOrF(y),
      y.nv ? ['Nº de vías', (y.nva ? '≈ ' + y.nv + ' (aproximado)' : y.nv + (y.vias.length ? ' (en OSM)' : ''))] : ['Vías en OSM', 'ninguna cartografiada'], gr ? ['Grados', (y.gap ? '≈ ' : '') + gr + (y.gap ? ' (aproximados, ' + y.gap + ')' : '')] : null,
      y.lm ? ['Vía más larga', y.lm + (/m$/.test(y.lm) ? '' : ' m')] : null, y.ac ? ['Acceso', y.ac] : null, y.eu ? ['País', y.pr] : ['Provincia', y.pr + (y.cc ? ' (' + y.cc + ')' : '')],
      y.oc ? ['Ojo', 'Zona con pocos datos en OpenStreetMap (' + (y.mo || 'sin datos') + ')'] : null,
      ['Ojo', 'Datos de OpenStreetMap: comprueba la reseña, el estado del equipamiento y las restricciones (aves, propiedad) antes de ir.']];
    const V = y.vias.length ? `<details class="zvias"><summary>${y.vias.length} vías (OpenStreetMap)</summary><table>${y.vias.map(v => `<tr><td>${esc(v[0] || '(sin nombre)')}</td><td>${esc([v[1], v[2] ? v[2] + (/m$/.test(v[2]) ? '' : ' m') : '', v[3] ? v[3] + ' chapas' : '', v[4] ? v[4] + ' largos' : ''].filter(Boolean).join(' · '))}</td></tr>`).join('')}</table></details>` : '';
    const ws = [y.web && y.web !== d.web && y.web !== d.cq ? `<a class="ft" href="${esc(y.web)}" target="_blank" rel="noopener">Web</a>` : '', y.wp ? `<a class="ft" href="https://es.wikipedia.org/wiki/${encodeURIComponent(y.wp.replace(/^[a-z]{2}:/, ''))}" target="_blank" rel="noopener">Wikipedia</a>` : ''].join('');
    return `<div class="pop"><b>${esc(y.n || y.zn || 'Zona de escalada')}</b>${zReg(d)}<div class="fts">${zBot(d)}<a class="ft" href="${oc}" target="_blank" rel="noopener">OpenClimbing${d.cq ? '' : ' (croquis)'}</a><a class="ft" href="${u}" target="_blank" rel="noopener">OpenStreetMap</a>${ws}</div>${y.de ? `<p class="yrs">${esc(y.de)}</p>` : ''}${tabla(R)}${yPkHtml(y)}${V}${c2Html(y)}${ggHtml(y)}${zOri(d.og ? [[d.og, zOgL(d.og)]] : [])}
    ${gm}<p class="yat"><small>Fuente: © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL) · vías cartografiadas a menudo con <a href="https://openclimbing.org" target="_blank" rel="noopener">OpenClimbing.org</a></small></p></div>`;
  }
  if (y.y === 'n') {   // E-114 v1.86: ruta de invierno de OpenStreetMap (ODbL)   // v3.33: cada punto con SU fuente y licencia (OSM, Data ES o Camptocamp)
    const url = k => `https://www.openstreetmap.org/${({n: 'node', w: 'way', r: 'relation'})[k[0]]}/${k.slice(1)}`, x = y.x || {};
    const FU = y.fu === 'd' ? ['Data ES', `https://equipements.sports.gouv.fr/explore/dataset/data-es/table/?q=${encodeURIComponent(y.osm[0])}`, 'censo Data ES del Ministère des Sports (Francia)', 'Licence Ouverte 2.0', 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/']
      : y.fu === 'o' ? [x.fn || 'Otra fuente', x.fu || '', x.fn || 'otra fuente', 'datos factuales citados', x.fu || '']
      : y.fu === 'c' ? ['Camptocamp', `https://www.camptocamp.org/routes/${y.osm[0]}`, 'Camptocamp.org · © sus colaboradores', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/deed.es'] : null;
    const R = [['Tipo', y.tp[0].toUpperCase() + y.tp.slice(1) + ' (' + (FU ? FU[0] : 'OpenStreetMap') + ')'], ['Dificultad', y.dif ? y.dif + ' (según ' + (FU ? FU[0] : 'OSM') + ')' : 'sin dato en ' + (FU ? FU[0] : 'OSM')],
      x.dn ? ['Desnivel', '+' + x.dn + ' m'] : null, x.or ? ['Orientación', x.or] : null, x.gr ? ['Grados', x.gr] : null, x.km ? ['Longitud', x.km + ' km (declarada)'] : null, x.du ? ['Duración', x.du] : null, x.ep ? ['Época', x.ep] : null, x.ac ? ['Acceso', x.ac] : null, x.pt ? ['El punto', x.pt] : null,
      x.mu ? ['Inicio', x.mu + (x.dep ? ' (' + x.dep + ')' : '') + ' — el punto del mapa'] : null, x.ins && x.ins !== y.n ? ['Instalación', x.ins] : null,
      /^[A-Z]{2,3}$/.test(y.cc) ? ['País', y.pr] : [y.cc === y.pr ? 'Zona' : 'Provincia', y.pr + (y.cc && y.cc !== y.pr ? ' (' + y.cc + ')' : '')],   // v1.94: Europa
      ['Ojo', y.fu === 'o' ? 'Solo datos factuales de ' + (x.fn || 'la fuente') + ' (posición, dificultad, desnivel…): mira su ficha completa y las condiciones de nieve antes de salir.' : y.fu === 'd' ? 'Del censo oficial francés solo tenemos el punto (normalmente la salida), el nombre y el municipio: mira el trazado en la oficina de turismo o la estación y las condiciones de nieve antes de salir.' : FU ? 'Datos resumidos de ' + FU[0] + ': mira su ficha completa y las condiciones de nieve antes de salir.' : 'El punto es el inicio o el centro del trazado de OpenStreetMap: mira el trazado completo, una reseña y las condiciones de nieve antes de salir.']];
    const rg = regY(x);
    const ws = (FU ? `<a class="ft" href="${esc(FU[1])}" target="_blank" rel="noopener">${esc(FU[0])}</a>` + (x.fx || []).map(f => `<a class="ft" href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join('') : y.osm.slice(0, 3).map((k, i) => `<a class="ft" href="${url(k)}" target="_blank" rel="noopener">OpenStreetMap${y.osm.length > 1 ? ' ' + (i + 1) : ''}</a>`).join('')) + (y.web ? `<a class="ft" href="${esc(y.web)}" target="_blank" rel="noopener">Web</a>` : '');
    const fte = y.fu === 'o' ? `Fuente: <a href="${esc(FU[1])}" target="_blank" rel="noopener">${esc(FU[2])}</a> · solo datos factuales, sin textos ni imágenes` + (x.pf ? ` · posición: ${esc(x.pf)}` : '') : FU ? `Fuente: <a href="${FU[1]}" target="_blank" rel="noopener">${esc(FU[2])}</a> · <a href="${FU[4]}" target="_blank" rel="noopener">${FU[3]}</a> (datos resumidos)` : 'Fuente: © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL)';
    return `<div class="pop"><b>${esc(y.n || 'Ruta de invierno')}</b><div class="fts">${ws}</div>${tabla(R)}${yPkHtml(y)}${rg}
    ${gm}<p class="yat"><small>${fte}</small></p></div>`;
  }
  if (y.y === 'm') {
    const u = `https://www.camptocamp.org/routes/${y.id}`, hist = `https://www.camptocamp.org/routes/history/${y.id}/${y.lg || 'es'}`;
    const R = [['Tipo', [...y.gg].map(g => YGN[g]).join(' · ')], y.gr ? ['Grados', y.gr] : ['Grados', 'sin grado en Camptocamp'],
      y.dn ? ['Desnivel', '+' + y.dn + ' m'] : null, y.am ? ['Altitud máx.', y.am + ' m'] : null, y.or ? ['Orientación', y.or] : null,
      y.du ? ['Duración', y.du + (y.du === '1' ? ' día' : ' días')] : null, y.ma ? ['Macizo', y.ma] : null, [y.eu ? 'Zona' : 'Provincia', (y.pr ? y.pr + ' ' : '') + (y.cc ? '(' + y.cc + ')' : '')],
      ['Ojo', 'El punto es el que da Camptocamp (a menudo la cumbre o el inicio): mira la reseña, la traza y las condiciones antes de salir.']];
    return `<div class="pop"><b>${esc(y.n || 'Itinerario')}</b><div class="fts"><a class="ft" href="${u}" target="_blank" rel="noopener">Camptocamp</a></div>${y.rs ? `<p class="yrs">${esc(y.rs)}</p>` : ''}${tabla(R)}${yPkHtml(y)}${regY(y.x)}
    ${gm}<p class="yat"><small>Fuente: <a href="${u}" target="_blank" rel="noopener">Camptocamp.org</a> · © <a href="${hist}" target="_blank" rel="noopener">sus autores</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0</a> (resumen recortado)</small></p></div>`;
  }
  const fl = [...y.fl].map(c => RFL[c]).filter(Boolean);
  const R = [['Tipo', (RTP[y.tp] || 'Refugio libre / cabaña no guardada') + ' (Refuges.info)'], y.pl != null ? ['Plazas para dormir', y.pl === 0 ? '0 (solo abrigo)' : y.pl] : null, y.al ? ['Altitud', y.al + ' m'] : null,
    fl.length ? ['Tiene', fl.join(', ')] : null, y.fl.includes('X') ? ['Ojo', 'le falta una pared'] : null, y.fl.includes('K') ? ['Llave', 'hay que pedir la llave'] : null,
    y.pc ? ['Coordenadas', RPREC[y.pc] || ''] : null, y.eu ? (y.pr || y.cc ? ['Zona', (y.pr || '') + (y.cc ? ' (' + y.cc + ')' : '')] : null) : ['Provincia', y.pr + (y.cc ? ' (' + y.cc + ')' : '')],
    (y.eu ? y.dup : rlCerca(y)) ? ['También', 'hay otro refugio del mapa a menos de 150 m (puede ser el mismo)'] : null,
    ['Ojo', 'Datos de usuarios: puede estar en mal estado, ocupado o cerrado. Lleva saco y esterilla.']];
  return `<div class="pop"><b>${esc(y.n || 'Refugio')}</b><div class="fts"><a class="ft" href="${esc(y.u)}" target="_blank" rel="noopener">Refuges.info</a></div>${tabla(R)}${yPkHtml(y)}
  ${gm}<p class="yat"><small>Fuente: <a href="${esc(y.u)}" target="_blank" rel="noopener">Refuges.info</a> · ©Les contributeurs de Refuges.info · <a href="https://creativecommons.org/licenses/by-sa/2.0/fr/deed.es" target="_blank" rel="noopener">CC BY-SA 2.0</a> (traducido y resumido)</small></p></div>`;
}
document.querySelectorAll('.cy').forEach(e => e.addEventListener('change', () => { if (e.checked) cargaY(e.value).then(ok => { if (ok) aplicar(); }); else aplicar(); }));
// ---------- E-115 F1b (v1.65): ⛰ Camptocamp y 🛖 Refuges.info FUERA DE ESPAÑA — capas CC BY-SA aparte, celdas de 2° ----------
// cc-by-sa/eu-indice.json (licencia, zonas y celdas), cc-by-sa/eu-m-<lat>_<lon>.json (itinerarios) y cc-by-sa/eu-refugios-refuges-info.json.
// Con la casilla encendida y zoom ≥ 7 se bajan las celdas visibles (y un margen); se meten en Y como las de España y usan los mismos filtros.
const YEU_IDX = 'cc-by-sa/eu-indice.json', YEU_RI = 'cc-by-sa/eu-refugios-refuges-info.json';
const YEU = {idx: null, pidx: null, celdas: {}, ri: 0};
function yeuIdx() { if (YEU.idx) return Promise.resolve(YEU.idx);
  if (!YEU.pidx) YEU.pidx = leeY(YEU_IDX).then(t => { YEU.pidx = null; if (!t) return null; YEU.idx = JSON.parse(t);
    YLIC.eu = YEU.idx.licencias || ''; return YEU.idx; }).catch(() => (YEU.pidx = null));
  return YEU.pidx; }
function yeuMeter(nuevos) { for (let i = nuevos.length; i--;) if (!paisVisible(nuevos[i].la, nuevos[i].lo)) nuevos.splice(i, 1);   // J5
  const base = Y.length; Y = Y.concat(nuevos);
  nuevos.forEach((y, i) => { const m = L.marker([y.la, y.lo], {icon: y.y === 'm' ? icoAct(m_k(y), YCOL[y.c]) : casaIco, title: y.n}); if (y.y === 'm') m._k = m_k(y); tq(m, () => abreFicha(fichaY(y), [y.la, y.lo], null)); m._y = y; YMK[base + i] = m; }); }
function yeuZona(ix, i) { const p = (ix.prov[i] || '|').split('|'); return [p[0], p[1]]; }
function yeuClaves(ix) { const b = map.getBounds().pad(0.25), ks = [];
  for (let la = Math.floor(b.getSouth() / 2) * 2; la <= b.getNorth(); la += 2) for (let lo = Math.floor(b.getWest() / 2) * 2; lo <= b.getEast(); lo += 2) {
    const k = la + '_' + lo; if (ix.celdas[k]) ks.push(k); }
  return ks; }
async function yeuCelda(ix, k) {   // E-115 F1b-2: baja una celda de montaña (si no está) y la mete en Y
  if (YEU.celdas[k]) return false; YEU.celdas[k] = 1; estado('Cargando montaña de Europa (Camptocamp)…'); const t = await leeY('cc-by-sa/eu-m-' + k + '.json');
  if (!t) { delete YEU.celdas[k]; return false; }
  const nv = JSON.parse(t).rows.map((r, gi) => { const z = yeuZona(ix, r[13]); return {gi, y: 'm', eu: 1, la: r[0], lo: r[1], id: r[2], n: r[3], gg: r[4], gr: r[5], c: r[6], dn: r[7], am: r[8], or: r[9], du: r[10], rs: r[11], lg: r[12], pr: z[0], cc: z[1], av: r[14], ma: r[15]}; }); yeuMeter(nv); geoAsigna(nv, 'em/' + k);
  return true; }
async function yeuRefugios(ix) {   // E-115 F1b-2: baja los refugios de Europa (una vez)
  if (YEU.ri) return false; YEU.ri = 1; estado('Cargando refugios de Europa (Refuges.info)…'); const t = await leeY(YEU_RI);
  if (!t) { YEU.ri = 0; return false; }
  const nv = JSON.parse(t).rows.map((r, gi) => { const z = yeuZona(ix, r[8]); return {gi, y: 'r', eu: 1, la: r[0], lo: r[1], id: r[2], n: r[3], pl: r[4], al: r[5], fl: r[6] || '', pc: r[7], pr: z[0], cc: z[1], dup: r[9], u: r[10], tp: r[11]}; }); yeuMeter(nv); geoAsigna(nv, 'er');
  return true; }
// Buscador: nombres de la montaña y refugios de fuera de España (cc-by-sa/eu-nombres.json; se baja al buscar con la capa encendida)
const YEU_NOM = 'cc-by-sa/eu-nombres.json'; let YEUN = null, YEUNC = null;
function yeuNombres() { if (YEUNC) return YEUNC;
  YEUNC = (async () => { const t = await leeY(YEU_NOM); if (!t) { YEUNC = null; return false; }
    YEUN = JSON.parse(t).rows.filter(r => paisVisible(r[1], r[2])).map(r => ({r, n: fold(r[0])})); YEUN.forEach(e => e.w = e.n.split(' ')); return true; })();
  return YEUNC; }
async function yeuAbre(r) {   // r = fila de eu-nombres.json: baja lo que haga falta y abre la ficha
  const ix = await yeuIdx(); if (!ix) { estado('No se ha podido cargar la capa (sin cobertura y sin copia guardada).'); return; }
  const h = r[3] === 'm' ? await yeuCelda(ix, r[4]) : await yeuRefugios(ix); estado('');
  if (h) aplicar();
  const y = Y.find(y => y.eu && y.y === r[3] && y.id === r[5]);
  if (y) abreFicha(fichaY(y), [y.la, y.lo], null); else ponCentro([r[1], r[2]], r[0]); }
async function yeuCarga() {
  const YS = vals('cy'); if (!(YS.has('m') || YS.has('r')) || map.getZoom() < 7) return false;   // v1.84: la escalada (z) no tiene celdas de Europa
  const ix = await yeuIdx(); if (!ix) return false;
  let hay = false;
  if (YS.has('r') && !YEU.ri && await yeuRefugios(ix)) hay = true;
  if (YS.has('m')) { const ks = yeuClaves(ix).filter(k => !YEU.celdas[k]);
    for (const k of ks) if (await yeuCelda(ix, k)) hay = true; }
  if (hay) { estado(''); $('licY').innerHTML = Object.values(YLIC).map(esc).join('<br>') + ' · <a href="cc-by-sa/LICENCIA.html" target="_blank" rel="noopener">Licencia de las capas CC BY-SA</a>'
      + (YLIC.b ? ' · <a href="cc-by-nc-sa/LICENCIA.html" target="_blank" rel="noopener">Licencia de la capa CC BY-NC-SA</a>' : ''); }
  return hay; }
let yeuOcu = false, yeuOtra = false;
function yeuMirar() { if (yeuOcu) { yeuOtra = true; return; } yeuOcu = true;
  yeuCarga().catch(() => false).then(h => { yeuOcu = false; if (h) aplicar(); if (yeuOtra) { yeuOtra = false; yeuMirar(); } }); }
map.on('moveend zoomend', yeuMirar);
// ---------- E-114 v1.87: 🧗 ESCALADA DE EUROPA (OpenStreetMap, ODbL) — escalada-eu/indice.json + escalada-eu/<lat>_<lon>.json (celdas de 2°) ----------
// Con «🧗 Escalada» encendida y zoom >= 7 se bajan las celdas visibles (y un margen) y se meten en Y como las de España (y: 'z', eu: 1).
// v1.99: escuelas de Camptocamp que son la misma zona que una de OSM (España o Europa) -> segunda fuente en su ficha; si la de OSM no tenía datos, deja de estar oculta
let C2U = null;
let GGU = null, GGF = [];   // v3.28: otras fuentes de escalada (lote del jueves 2026-12-10)
function c2Une() {
  if (!C2U) return;
  Y.forEach((y, j) => { if (y.y !== 'z' || y.c2c || y.c2 || !C2U[y.osm]) return; const L2 = C2U[y.osm]; y.c2 = L2; y.ma = L2.map(e => e[1]).join(' ');
    let cambia = false; if (y.oc && L2.some(e => e[2] || e[3] || e[4])) { y.oc = 0; y.mo = ''; cambia = true; }
    const cc = Math.max(...L2.map(e => e[5] === 5 ? -1 : e[5])); if ((y.c === 5 || y.c == null) && cc >= 0) { y.c = cc; cambia = true; }
    if ((cambia || zDat(y).reg) && YMK[j]) YMK[j].setIcon(zIco(y)); });
}
// v3.38: ficha útil para un escalador — web de escaladores, croquis, regulación, aproximación y parking; el portal oficial solo como «origen del punto»
const ZOFI = /(\.gob\.es|gob\.es\/|comunidad\.madrid|madrid\.org|juntadeandalucia|navarra\.es|idena|sitna|aragon\.es|idearagon|euskadi\.eus|gencat\.cat|transparenciacatalunya|asturias\.es|gva\.es|xunta\.|jcyl\.es|castillalamancha|jccm\.es|carm\.es|larioja\.org|gobiernodecanarias|caib\.es|cantabria\.es|juntaex\.es|gouv\.fr|geopf\.fr|isere\.fr|boe\.es|datos\.gob|miteco|instalacionesdeportivasdearagon)/i;
function zDat(y) {   // datos de escalador de la zona y, si faltan, de sus otras fuentes unidas
  const o = {web: y.wesc || '', cq: y.cq || '', og: y.og || '', reg: y.reg || '', pk: y.pk || null, ap: y.ap || '', ne: y.ne || ''};
  (y.gg2 || []).forEach(e => { const x = e[3] || {}; ['web', 'cq', 'reg', 'pk', 'ap', 'ne'].forEach(k => { if (!o[k] && x[k]) o[k] = x[k]; }); if (!o.og && x.or) o.og = x.or; });
  return o; }
const zA = (u, t, c) => `<a class="ft${c ? ' ' + c : ''}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const zBot = d => (d.web ? zA(d.web, '🧗 Web de escaladores', 'wl') : '') + (d.cq ? zA(d.cq, '📄 Croquis', 'tp') : '');
// v3.38 (Rafael 13:04): prohibido todo el año = aviso ROJO; por fechas = NARANJA con las fechas; resto (p. ej. resoluciones BOJA de zona) = aviso NEUTRO
const ZMES = '(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)[a-z]*';
function zRegK(t) {
  t = String(t || ''); if (!t) return '';
  const pro = /prohib|no se permite|no está permitid|no se puede escalar|cerrad[oa]|vedad|debekat/i, sinPro = t.replace(/fuera de (ellas|estas|las \d+ zonas)[^.;]*/gi, '')
    .replace(/(prohibid\w* (acceder|el acceso|aparcar|pernoctar|acampar|equipar)|no se permite (equipar|acampar|aparcar|pernoctar)|acampada( libre)? prohibida|tampoco se permite)[^.;]*/gi, '');   // lo que no es escalar (acceso, acampada, equipar) no pone la zona en rojo
  const todo = /prohib\w*[^.;]{0,60}todo el año|todo el año[^.;]{0,25}prohib|prohib\w*[^.;]{0,40}(permanente|definitiv|en todo momento)/i.test(sinPro);
  const fech = new RegExp('\\b\\d{1,2}\\s*[-/]\\s*\\d{1,2}\\b|\\b\\d{1,2}[-\\s](de\\s)?' + ZMES + '\\b|\\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\\b|nidifica|temporal|época de cría', 'i').test(sinPro);
  if (todo) return 'r';
  if (pro.test(sinPro)) return fech ? 'n' : 'r';
  return fech && /restringid|cerrad[oa]|no se permite|limitad[oa] (del|de|entre|en)/i.test(sinPro) ? 'n' : 'i'; }
function zReg(d) {
  if (!d.reg) return '';
  const us = [...new Set((d.reg.match(/https?:\/\/[^\s)]+/g) || []).map(u => u.replace(/[.,;]+$/, '')))], k = zRegK(d.reg);
  const tx = us.reduce((t, u) => t.split(u).join(''), d.reg).replace(/\(\s*\)/g, '').replace(/(Fuente|Mapa oficial[^:]*):?\s*(?=[.;]|$)/gi, '').replace(/[\s(\[·:—-]+$/, '').trim();
  const ls = us.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${ZOFI.test(u) || /bizkaia\.eus|boja|bopa|bocm|dogv|dogc|boe\.es|caib|femecv|feec|fedme/i.test(u) ? 'fuente oficial' : esc(u.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0])}</a>`).join(' · ');
  const t = k === 'r' ? '⛔ Prohibido escalar (todo el año, al menos en parte de la zona)' : k === 'n' ? '⚠ Restricción por fechas' : 'ℹ️ Zona con regulación';
  return `<div class="zreg ${k}"><b>${t}</b>: ${esc(tx)}${ls ? ' · ' + ls : ''}<br><small>Compruébalo antes de ir: las restricciones cambian cada año.</small></div>`; }
function zIco(y) {   // marcador de escalada con insignia ⛔ / ⚠ si hay regulación prohibitiva
  if (y.oc) return icoAct('s', '#9e9e9e', 1);
  if (zCerrada(zDat(y).reg)) return icoVeda(icoAct('s', YCOL[y.c]));   // E-148
  const k = zRegK(zDat(y).reg); if (k !== 'r' && k !== 'n') return icoAct('s', YCOL[y.c]);
  const key = 'zr' + k + y.c; if (ACTI[key]) return ACTI[key];
  return (ACTI[key] = L.divIcon({className: 'ytri', html: actSvg('s', YCOL[y.c], 20) + `<span class="zbad ${k}">${k === 'r' ? '⛔' : '⚠'}</span>`, iconSize: [20, 20], iconAnchor: [10, 10]})); }
// v3.51 (Rafael 2026-12-10 23:01): ROCA Y ORIENTACIÓN ESTIMADAS en zonas de España que no las traían de ninguna fuente: roca del mapa geológico del IGME
// (MAGNA 50; si no, GEODE) en el punto y en la pared; orientación de la ladera más empinada a menos de 250 m en el MDT05 del IGN. Se ven con «≈» y «(estimada…)».
const ZE_IGME = 'https://info.igme.es/cartografiadigital/geologica/Magna50.aspx', ZE_MDT = 'https://centrodedescargas.cnig.es/CentroDescargas/modelos-digitales-elevaciones';
const zEstL = (u, t) => ({h: ` <small class="zest">(estimación automática, compruébala · <a href="${u}" target="_blank" rel="noopener">${t}</a>)</small>`});
const zRoF = y => y.ro ? (y.roe ? ['Roca (estimada por el mapa geológico IGME)', '≈ ' + zRo(y.ro), zEstL(ZE_IGME, 'origen de los datos: © CN IGME-CSIC, MAGNA 50 / GEODE')] : ['Roca', zRo(y.ro)]) : null;
const zOrF = y => y.ori ? (y.ore ? ['Orientación (estimada por el relieve, MDT IGN)', '≈ ' + y.ori, zEstL(ZE_MDT, 'MDT05 © IGN, CC BY 4.0 scne.es')] : ['Orientación', y.ori]) : null;
const ZROCA = {limestone: 'caliza', granite: 'granito', sandstone: 'arenisca', conglomerate: 'conglomerado', quartzite: 'cuarcita', gneiss: 'gneis', basalt: 'basalto', volcanic: 'volcánica', schist: 'esquisto', slate: 'pizarra', marble: 'mármol', dolomite: 'dolomía', gabbro: 'gabro', rhyolite: 'riolita', andesite: 'andesita', tuff: 'toba', porphyry: 'pórfido', serpentinite: 'serpentina', ophite: 'ofita', no: ''};
const zRo = r => String(r || '').split(/\s*[;,]\s*/).map(v => ZROCA[v.toLowerCase()] ?? v).filter(Boolean).join(', ');   // v3.38: roca en castellano (OSM la da en inglés)
const zRegLista = y => { const k = zRegK(zDat(y).reg); return k === 'r' ? ' · ⛔ prohibido (todo o parte)' : k === 'n' ? ' · ⚠ restricción por fechas' : ''; };
function zExtra(y, d) {   // filas y bloques comunes
  const pk = d.pk && d.pk.length === 2 ? `<div class="pks">🅿️ Parking: <a href="https://www.google.com/maps/dir/?api=1&destination=${+d.pk[0]},${+d.pk[1]}" target="_blank" rel="noopener" class="gps" title="Cómo llegar al parking (GPS)">${GPSI} GPS al parking</a></div>` : '';
  return {R: [d.ne && fold(d.ne) !== fold(y.n || '') ? ['Nombre entre escaladores', d.ne] : null, d.ap ? ['Aproximación', d.ap] : null], pk}; }
const zOgL = u => /lazonasucia/i.test(u) ? 'blog La Zona Sucia' : /blogspot|wordpress|onbloc|noawe|iespana|openstreetmap/i.test(u) ? '' : 'portal oficial';   // v3.49: el «origen del punto» de un blog no es un portal oficial ('' = se ve el dominio)
const zOri = ls => { ls = ls.filter(l => l && /^https?:\/\//i.test(l[0]));   // v3.41: «posición: theCrag» va la primera
 return ls.length ? `<p class="zor"><small>Origen del punto: ${ls.map(l => `<a href="${esc(l[0])}" target="_blank" rel="noopener">${esc(l[1] || l[0].replace(/^https?:\/\/(www\.)?/i, '').split('/')[0])}</a>`).join(' · ')}</small></p>` : ''; };
// v3.43 (Rafael 13:31): FILTROS DE ESCALADA — tipo, grado, nº de vías, roca, orientación, vía más larga / varios largos, regulación y croquis.
// Valen para escalada.json (OSM), otras-fuentes-escalada.json y las escuelas de Camptocamp. Sin el dato: la zona sale salvo que se desmarque «Incluir…».
const ZGR = ['3', '4', '5', '5+', '6a', '6a+', '6b', '6b+', '6c', '6c+', '7a', '7a+', '7b', '7b+', '7c', '7c+', '8a', '8a+', '8b', '8b+', '8c', '8c+', '9a', '9a+', '9b', '9b+', '9c'];
const ZROM = {I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9};
function zGn(g, alto) {   // grado → número comparable (6a = 60, 6a+ = 61, 6b = 63…); romanos UIAA aproximados; null si no se entiende
  g = String(g || '').trim(); if (!g) return null;
  const ps = g.split(/[\/\s–-]+/).filter(Boolean), p = alto ? ps[ps.length - 1] : ps[0];
  let m = /^([1-9])(?!\d)([abc])?(\+)?/i.exec(p);
  if (m) return +m[1] * 10 + (m[2] ? 'abc'.indexOf(m[2].toLowerCase()) * 3 : 0) + (m[3] ? 1 : 0);
  m = /^(VIII|VII|VI|IV|IX|V|III|II|I)(\+)?/.exec(p); if (m) { const n = ZROM[m[1]]; return n >= 6 ? 60 + (n - 6) * 6 : n * 10 + (m[2] ? 1 : 0); }
  return null; }
const ZORI = {N: 'N', NE: 'NE', E: 'E', SE: 'SE', S: 'S', SO: 'SO', SW: 'SO', O: 'O', W: 'O', NO: 'NO', NW: 'NO', NORTE: 'N', SUR: 'S', ESTE: 'E', OESTE: 'O'};
function zOris(t) { t = String(t || '').toUpperCase(); if (!t) return null; if (/TODAS|ALL|VARIAS/.test(t)) return new Set(Object.values(ZORI));
  const s = new Set(); t.split(/[^A-ZÑ]+/).forEach(w => { if (ZORI[w]) s.add(ZORI[w]); }); return s.size ? s : null; }
function zFil() {
  if (!$('zInc')) return null;
  const es = vals('zes'), or = vals('zor'), d = $('zgD').value, h = $('zgH').value, nv = num($('zNv').value), lm = num($('zLm').value);
  let gd = d ? zGn(d) : null, gh = h ? zGn(h, 1) : null; const mal = gd != null && gh != null && gd > gh; if ($('zfAviso')) $('zfAviso').hidden = !mal; if (mal) gd = gh = null;
  const f = {es, or, gd, gh, nv: nv > 0 ? nv : null, lm: lm > 0 ? lm : null, vl: $('zVl').checked, ro: $('zRoca').value, rg: $('zReg').value, cq: $('zCq').checked, inc: $('zInc').checked};
  return es.size || or.size || gd != null || gh != null || f.nv || f.lm || f.vl || f.ro || f.rg || f.cq ? f : null; }
const zFsig = f => f ? [[...f.es], [...f.or], f.gd, f.gh, f.nv, f.lm, f.vl, f.ro, f.rg, f.cq, f.inc].join(',') : '';
function zPasa(y, f) {
  const sin = f.inc, ok = (hay, cond) => hay ? cond : sin;
  if (f.es.size && !ok(y.es, [...String(y.es || '')].some(c => f.es.has(c)))) return false;
  if (f.vl && !ok(y.es || y.lm, String(y.es || '').includes('l') || parseFloat(y.lm) >= 60)) return false;
  if (f.gd != null || f.gh != null) { const a = zGn(y.gmin), b = zGn(y.gmax, 1) ?? a, a2 = a ?? b;
    if (!ok(a2 != null, (f.gh == null || a2 <= f.gh) && (f.gd == null || b >= f.gd))) return false; }
  if (f.nv && !ok(y.nv > 0, y.nv >= f.nv)) return false;
  if (f.lm && !ok(parseFloat(y.lm) > 0, parseFloat(y.lm) >= f.lm)) return false;
  if (f.ro) { const r = zRo(y.ro).toLowerCase(), re = f.ro === 'volcánica' ? /volc|basalt|toba|fonol|traqu|andes|riol/ : f.ro === 'gneis' ? /gneis|esquist|pizarr|metam/ : new RegExp(f.ro.slice(0, 5));
    if (!ok(r, re.test(r))) return false; }
  if (f.or.size) { const o = zOris(y.ori); if (!ok(o, [...o || []].some(x => f.or.has(x)))) return false; }
  if (f.rg) { const k = zRegK(zDat(y).reg); if (f.rg === 'sin' ? k === 'r' || k === 'n' : !k) return false; }
  if (f.cq && !zDat(y).cq) return false;
  return true; }
function c2Html(y) {
  if (!y.c2) return '';
  return `<div class="zc2"><b>🧗 Camptocamp (segunda fuente)</b>${y.c2.map(e => { const g = e[3] && e[4] ? (e[3] === e[4] ? e[3] : e[3] + ' a ' + e[4]) : (e[4] || e[3] || ''), u = 'https://www.camptocamp.org/waypoints/' + e[0];
    return `<p><a href="${u}" target="_blank" rel="noopener">${esc(e[1])}</a>: ${e[2] ? e[2] + ' vías' : 'sin número de vías'}${g ? ' · ' + esc(g) : ''}<br><small>${esc(e[6])}</small></p>`; }).join('')}`
    + `<small>© colaboradores de Camptocamp.org · <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-SA 3.0</a></small></div>`;
}
function ggUne() {   // v3.28: segunda fuente (My Maps / Observatorio de Aragón) en zonas y escuelas que ya estaban en el mapa
  if (!GGU) return;
  Y.forEach((y, j) => { if (y.y !== 'z' || y.mmg || y.gg2 || !GGU[y.osm]) return; y.gg2 = GGU[y.osm];
    if (y.oc) { y.oc = 0; y.mo = ''; } if (YMK[j]) YMK[j].setIcon(zIco(y)); });   // v3.38: también la insignia de regulación de sus otras fuentes
}
const ggLn = ls => (ls || []).filter(u => /^https?:\/\//i.test(u)).map(u => `<a class="ft" href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0])}</a>`).join('');
function ggCred(fis) {
  return [...new Set(fis)].map(i => GGF[i]).filter(Boolean).map(f => f[2] === 'esc' ? 'posición y datos resumidos de webs de escaladores (theCrag, 27crags, clubes, federaciones; enlaces en la ficha, © sus autores)' : f[2] === 'mm'
    ? `punto, nombre y enlaces del <a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a> (mapa público; gracias a su autor por compartirlo)`
    : `<a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a> · <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>`).join(' · ');
}
function ggHtml(y) {
  if (!y.gg2) return '';
  return `<div class="zc2"><b>🧗 Otras fuentes</b>${y.gg2.map(e => { const f = GGF[e[0]] || ['', '', ''], x = e[3] || {}, g = x.gmin && x.gmax ? x.gmin + ' a ' + x.gmax : (x.gmax || x.gmin || '');
    return `<p><a href="${esc(f[1])}" target="_blank" rel="noopener">${esc(f[0])}</a>: ${esc(e[1])}${x.nv ? ' · ' + x.nv + ' vías' : ''}${g ? ' · ' + esc(g) : ''}${(e[2] || []).length ? '<br>' + ggLn(e[2]) : ''}</p>`; }).join('')}<small>${ggCred(y.gg2.map(e => e[0]))}</small></div>`;
}
const ZEU = {idx: null, p: null, pv: [], celdas: {}, baja: {}};
function zeuIdx() { if (ZEU.idx) return Promise.resolve(ZEU.idx);
  if (!ZEU.p) ZEU.p = leeY('escalada-eu/indice.json').then(t => { ZEU.p = null; if (!t) return null; ZEU.idx = JSON.parse(t); ZEU.pv = ZEU.idx.prov.map(s => s.split('|')); return ZEU.idx; }).catch(() => (ZEU.p = null));
  return ZEU.p; }
function zeuCelda(k) {   // si la celda ya se está bajando (mapa moviéndose), quien la pida espera a la misma descarga
  if (ZEU.baja[k]) return ZEU.baja[k]; if (ZEU.celdas[k]) return Promise.resolve(false); ZEU.celdas[k] = 1;
  return (ZEU.baja[k] = zeuBaja(k).finally(() => { delete ZEU.baja[k]; })); }
async function zeuBaja(k) {
  estado('Cargando escalada de Europa…'); const t = await leeY('escalada-eu/' + k + '.json');
  if (!t) { delete ZEU.celdas[k]; return false; }
  const nv = JSON.parse(t).rows.map((r, gi) => ({gi, y: 'z', eu: 1, la: r[0], lo: r[1], osm: r[2], n: r[3], zn: r[4], nv: r[5], gmin: r[6], gmax: r[7], c: r[8], es: r[9], ro: r[10], ori: r[11],
    lm: r[12], web: r[13], wp: r[14], de: r[15], ac: r[16], pr: (ZEU.pv[r[17]] || ['', ''])[0], cc: (ZEU.pv[r[17]] || ['', ''])[1], oc: r[18], mo: r[19], vias: r[20] || []}));
  for (let i = nv.length; i--;) if (!paisVisible(nv[i].la, nv[i].lo)) nv.splice(i, 1);   // J5
  const base = Y.length; Y = Y.concat(nv);
  nv.forEach((y, i) => { const m = L.marker([y.la, y.lo], {icon: y.oc ? icoAct('s', '#9e9e9e', 1) : icoAct('s', YCOL[y.c]), title: y.n}); tq(m, () => abreFicha(fichaY(y), [y.la, y.lo], null)); m._y = y; YMK[base + i] = m; });
  geoAsigna(nv, 'ze/' + k); c2Une(); ggUne(); return true; }
async function zeuCarga() {
  if (!vals('cy').has('z') || map.getZoom() < 7) return false;
  const ix = await zeuIdx(); if (!ix) return false;
  const b = map.getBounds().pad(0.25); let hay = false;
  for (let la = Math.floor(b.getSouth() / 2) * 2; la <= b.getNorth(); la += 2) for (let lo = Math.floor(b.getWest() / 2) * 2; lo <= b.getEast(); lo += 2) {
    const k = la + '_' + lo; if (ix.celdas[k] && !ZEU.celdas[k] && await zeuCelda(k)) hay = true; }
  if (hay) { estado(''); const s = $('licZ'); if (s && !s.dataset.eu) { s.dataset.eu = '1'; s.textContent = (s.textContent ? s.textContent + ' · ' : '🧗 ') + ix.licencias; } }
  return hay; }
let zeuOcu = false, zeuOtra = false;
function zeuMirar() { if (zeuOcu) { zeuOtra = true; return; } zeuOcu = true;
  zeuCarga().catch(() => false).then(h => { zeuOcu = false; if (h) aplicar(); if (zeuOtra) { zeuOtra = false; zeuMirar(); } }); }
map.on('moveend zoomend', zeuMirar);
document.querySelectorAll('.cy').forEach(e => e.addEventListener('change', () => { if (e.checked && e.value === 'z') zeuMirar(); }));
document.querySelectorAll('.cy').forEach(e => e.addEventListener('change', () => { if (e.checked) yeuMirar(); }));

// v3.37: refugios de la tabla visibles ahora mismo, en rejilla de ~0,01° para ver si un refugio de Refuges.info está repetido (< 150 m).
let RLV = null;
function rlRejilla() { const g = new Map(); for (const p of (VIS || [])) { if (!p || p.t !== 'r' || p.la == null) continue;
  const k = Math.floor(p.la * 100) + '_' + Math.floor(p.lo * 100); (g.get(k) || g.set(k, []).get(k)).push(p); } RLV = g; }
function rlCerca(y) { if (!RLV) return false; const a = Math.floor(y.la * 100), b = Math.floor(y.lo * 100);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of (RLV.get((a + i) + '_' + (b + j)) || [])) if (distKm(y.la, y.lo, p.la, p.lo) < 0.15) return true;
  return false; }
// Llamada desde aplicar(): filtra y agrupa las capas CC BY-SA; devuelve los contadores.
function aplicarY(CC, PR, q, R, cerca, nRL) {
  rlRejilla();
  NF_YB = [];   // v2.42: barrancos de Europa que pasan (para la lista del rápel)
  const YS = vals('cy'), YG = vals('ym'), sinDup = $('ydup') && $('ydup').checked, onM = [], onR = [], onB = [], onZ = [], zSin = !!($('escSin') && $('escSin').checked); const ZF = zFil();   // v3.43
  const NVF = nvFil();   // v3.60: filtros de nieve
  // E-114b: barrancos de Europa de OpenCanyon con «Fuera de España» + tipo Barrancos y los mismos filtros de barrancos
  const OCB = !!(vals('t').has('b')), LVs = vals('lv'), inc = $('incSin').checked, sinComb = $('sinComb').checked || $('conComb').checked;
  const bf = ['vmax', 'amax', 'ret', 'apx', 'dsc'].map(k => num($(k).value)), okMax = (v, m) => m == null || (v == null ? inc : v <= m), okRet = (v, m) => m == null || (v == null ? inc : m === 0 ? v === 0 : v < m);
  const okR = rapOk(), pasaB = y => okR(y.rm) && LVs.has(y.lv || '?') && okMax(y.V, bf[0]) && okMax(y.A, bf[1]) && okRet(y.tr, bf[2]) && okMax(y.ta, bf[3]) && okMax(y.td, bf[4]) && !(sinComb && !inc);
  if (OCB && !YCARGA.b && ocCerca()) cargaY('b').then(ok => { if (ok) aplicar(); });
  if ((YS.size || OCB) && Y.length) Y.forEach((y, j) => {
    if (y.y === 'b') { if (!OCB || !pasaB(y)) return; } else if (!YS.has(y.y === 'n' ? 'm' : y.y)) return;   // v1.86: n va con «⛰ Montaña»
    if ((y.y === 'm' || y.y === 'n') && ![...y.gg].some(g => YG.has(g))) return;
    if ((y.y === 'm' || y.y === 'n') && ![...y.gg].some(g => g !== 'a' && YG.has(g)) && !alpPasa(y)) return;   // v3.10: alpinismo / crestas / hielo por separado
    if ((y.y === 'm' || y.y === 'n') && NVF && !nvPasa(y, NVF)) return;   // v3.60: filtros de nieve
    if (y.y === 'r' && sinDup && (y.eu ? y.dup : rlCerca(y))) return;   // v3.37: en España, repetido = hay un refugio VISIBLE de la tabla a < 150 m (así nunca se quedan los dos ni ninguno)
    if (y.y === 'z' && y.oc && !zSin) return;   // v1.84: zonas de escalada sin datos, ocultas por defecto
    if (y.y === 'z' && ZF && !zPasa(y, ZF)) return;   // v3.43: filtros de escalada
    if (GS && !geoOk(y.g)) return;   // E-114 v1.79
    if (q && !(y.n + ' ' + y.pr + ' ' + y.cc + ' ' + (y.ma || '') + (y.y === 'm' || y.y === 'n' ? [...y.gg].map(g => ' ' + YTL[g]).join('') : y.y === 'z' ? ' escalada ' + (y.zn || '') + ' ' + (y.ne || '') : ' refugio libre')).toLowerCase().includes(q)) return;
    if (CEN) { const d = distKm(CEN.lat, CEN.lng, y.la, y.lo); if (R != null && d > R) return; cerca.push([d, -1e6 - j]); }
    if ((y.y === 'm' || y.y === 'n') && y.gg && y.gg.length > 1) { const k = yKind(y, YG), mk = YMK[j]; if (mk && mk._k !== k) { mk._k = k; mk.setIcon(icoAct(k, YCOL[y.c])); } }   // v1.89
    if (y.y === 'b') NF_YB.push(j);   // v2.42
    (y.y === 'm' || y.y === 'n' ? onM : y.y === 'b' ? onB : y.y === 'z' ? onZ : onR).push(YMK[j]);
  });
  const sig = [[...YS], [...YG], sinDup, VIS ? VIS.length : 0, nRL || 0, [...vals('t')].join(''), [...vals('re')].join(''), geoSig(), q, CEN ? [CEN.lat, CEN.lng, R] : '', Y.length, OCB, [...LVs], bf, inc, sinComb, zSin, zFsig(ZF), nvSig(NVF), (NVF && window.cmAludes && cmAludes.gen ? cmAludes.gen() : ''), $('rdesde').value, $('rhasta').value, $('rSin').checked].join('|');   // v2.26 / v2.32 rango
  Y_N = onM.length + onR.length + onB.length + onZ.length;   // v2.47: para «Ver mapa (N puntos)»
  if (sig !== YSIG) { YSIG = sig; clM.clearLayers(); clM.addLayers(onM); clR.clearLayers(); clR.addLayers(onR); clB.clearLayers(); clB.addLayers(onB); clZ.clearLayers(); clZ.addLayers(onZ); }
  const t = (YS.has('m') ? (Y.some(y => y.y === 'm') ? ` · ⛰ ${onM.length.toLocaleString('es-ES')} de montaña` : ' · cargando montaña…') : '') +
    (YS.has('r') ? (Y.some(y => y.y === 'r') ? ` · 🛖 ${(onR.length + (nRL || 0)).toLocaleString('es-ES')} refugios libres` : ' · cargando refugios…') : '') +
    (YS.has('z') ? (Y.some(y => y.y === 'z') ? ` · 🧗 ${onZ.length.toLocaleString('es-ES')} zonas de escalada` : ' · cargando escalada…') : '') +
    (OCB && YCARGA.b ? (Y.some(y => y.y === 'b') ? ` · 🇪🇺 ${onB.length.toLocaleString('es-ES')} barrancos de Europa (OpenCanyon)` : ' · cargando barrancos de Europa…') : '');
  return t;
}

// ---------- E-124 (v1.63): FUERA DE ESPAÑA IGUAL QUE ESPAÑA — OpenStreetMap por celdas de 1°×1° (45 países) ----------
// Antes (E-111, v1.57–v1.62): burbujas fijas por celda y puntos grises. Ahora, como en España:
//  · De lejos (zoom < EU_Z): eu/sub.json, un resumen por subceldas de 0,5° con el CENTRO REAL de los puntos de cada clase; las burbujas se
//    agrupan POR CERCANÍA (markercluster, mismo estilo que España) y se van dividiendo poco a poco al acercarse.
//  · De cerca (zoom ≥ EU_Z): se bajan las celdas visibles Y LAS VECINAS (y desde un zoom antes se van bajando solas), y las burbujas no se
//    quitan hasta que los puntos están pintados: al acercarse nunca se queda la pantalla vacía.
//  · Mismos iconos y colores que España (ferratas por K, barrancos por compromiso, cuevas, refugios, furgoneta por calidad, agua y vaciado)
//    y mismas casillas y filtros (tipo, K, compromiso y tiempos, solo con topografía, refugios, tipo y pago de pernocta, agua y vaciado,
//    texto, alrededor). Sin casilla aparte: lo de fuera de España se ve siempre (si se elige comunidad o provincia, solo España).
//  · Buscador: eu/nombres.json (83.095 puntos con nombre) se baja la primera vez que se busca algo (≈1,3 MB comprimido).
const EU_IDX = 'eu/indice.json', EU_SUB = 'eu/sub.json', EU_NOM = 'eu/nombres.json', EU_Z = 8;
const EUT = {c: 'Cueva', f: 'Vía ferrata', b: 'Barranco', r: 'Refugio guardado', l: 'Refugio libre / cabaña', k: 'Camping',
  a: 'Área de autocaravanas', v: 'Vaciado para furgonetas y autocaravanas', w: 'Agua potable', e: 'Esquí de travesía', h: 'Ducha'};   // v1.95: h duchas
const EUB = {c: 'c', f: 'f', b: 'b', r: 'r', l: 'r', k: 'p', a: 'p', v: 'v', w: 'a', e: 'm', h: 'h'};   // tipo del buscador / del icono
let EUI = null, EUCARGA = null, EUSUB = null, EUSUBC = null, EUSIG = '', EUBSIG = '', EUN = null, EUNC = null, EUSEQ = 0;
const EUC = {}, EUCP = {}, EUGEO = new Set();   // filas, promesas de datos e índices geográficos completos
const euOn = () => true;     // E-124: sin casilla aparte
const HUS = {'A': 'K1', 'A/B': 'K1', 'B': 'K2', 'B/C': 'K2', 'C': 'K3', 'C/D': 'K4', 'D': 'K4', 'D/E': 'K5', 'E': 'K5', 'E/F': 'K6', 'F': 'K6'};
const euK = g => { g = String(g || '').trim().toUpperCase(); return g && '123456'.includes(g[0]) ? 'K' + g[0] : (HUS[g] || ''); };
const euPago = f => f[7] === 'g' ? 'g' : f[7] === 'p' ? 'p' : '?';
const euCal = f => calidad({de: String(f[13] || '') + ' ' + String(f[3] || ''), pn: '', pg: euPago(f)});   // misma calidad que en España
const euRE = t => t === 'l' ? 'l' : 'g';
// Grupos como los de España: actividades (mismo estilo que España), agua y vaciado (mismo estilo que sus capas); burbujas de lejos.
const clEU = L.markerClusterGroup({chunkedLoading: true, disableClusteringAtZoom: 12, maxClusterRadius: RADIO_BUR}), clEUa = clX('clag'), clEUs = clX('clsv'), clEUh = clX('clsh');   // v1.95: clEUh duchas
const sumaN = c => c.getAllChildMarkers().reduce((s, m) => s + (m.options.n || 1), 0);
const icoGrupo = (n, cls) => { const t = n >= 10000 ? Math.round(n / 1000) + 'k' : n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : n;
  return L.divIcon({html: `<div><span>${t}</span></div>`, className: 'marker-cluster ' + cls, iconSize: L.point(40, 40)}); };
const clsN = n => n < 10 ? 'marker-cluster-small' : n < 100 ? 'marker-cluster-medium' : 'marker-cluster-large';
const burX = cls => L.markerClusterGroup({maxClusterRadius: RADIO_BUR, showCoverageOnHover: false, chunkedLoading: true,
  iconCreateFunction: c => { const n = sumaN(c); return icoGrupo(n, cls || clsN(n)); }});
const bur = burX(), burA = burX('clag'), burS = burX('clsv'), burH = burX('clsh');
[clEU, clEUa, clEUs, clEUh, bur, burA, burS, burH].forEach(g => map.addLayer(g));
function euIndice() {
  if (EUCARGA) return EUCARGA;
  EUCARGA = (async () => { const t = await leeY(EU_IDX); if (!t) { EUCARGA = null; return false; } EUI = JSON.parse(t); return true; })();
  return EUCARGA;
}
function euSub() {
  if (EUSUBC) return EUSUBC;
  EUSUBC = (async () => { const t = await leeY(EU_SUB); if (!t) { EUSUBC = null; return false; }
    EUSUB = JSON.parse(t).rows.filter(r => paisVisible(r[0], r[1])).map(r => { const n = r[3], c = r[2], t0 = c[0], a = t0 === 'w', s = t0 === 'v', h = t0 === 'h';
      const m = L.marker([r[0], r[1]], {n, icon: icoGrupo(n, a ? 'clag' : s ? 'clsv' : h ? 'clsh' : clsN(n)), title: n + ' · ' + EUT[t0]});
      m.on('click', () => map.setView(m.getLatLng(), Math.max(EU_Z, map.getZoom() + 2))); m._c = c; return m; });
    for (const r of JSON.parse(t).rows) if (r[2][0] === 'k' && paisVisible(r[0], r[1])) { const m = L.marker([r[0], r[1]], {n: r[3], icon: icoGrupo(r[3], 'clsh'), title: r[3] + ' · campings (ducha probable)'});   // v3.68
      m.on('click', () => map.setView(m.getLatLng(), Math.max(EU_Z, map.getZoom() + 2))); m._c = 'hK' + r[2].slice(1); EUSUB.push(m); }
    return true; })();
  return EUSUBC;
}
function euCeldas(b) {   // celdas del índice que tocan unos límites
  const r = []; if (!EUI) return r;
  for (let la = Math.floor(b.getSouth()); la <= Math.floor(b.getNorth()); la++) for (let lo = Math.floor(b.getWest()); lo <= Math.floor(b.getEast()); lo++) {
    const k = la + '_' + lo; if (EUI.celdas[k]) r.push(k); }
  return r;
}
function euMarca(f) {
  const [la, lo, t] = f; let m;
  if (t === 'k' || t === 'a') m = L.marker([la, lo], {icon: t === 'k' ? icoAct('T', COL[QCOL[euCal(f)]]) : ICOVAN[QCOL[euCal(f)]], title: f[3] || EUT[t]});   // furgoneta por calidad, como en España
  else if (t === 'e') m = L.marker([la, lo], {icon: icoAct('e', YCOL[5]), title: f[3] || EUT[t]});
  else if (t === 'f') m = L.marker([la, lo], {icon: icoAct('f', COL[KC[euK(f[14])]] || COL.gris), title: f[3] || EUT[t]});   // v1.89: escalera
  else if (t === 'w') m = L.marker([la, lo], {icon: icoX('f'), title: f[3] || EUT[t]});
  else if (t === 'v') m = L.marker([la, lo], {icon: icoX('v'), title: f[3] || EUT[t]});
  else if (t === 'h') m = L.marker([la, lo], {icon: icoDu(euX(f)), title: f[3] || EUT[t]});   // v2.10: azul/morada   // v1.95
  else m = L.marker([la, lo], {icon: t === 'c' ? icoAct('K', CUEVA) : t === 'r' || t === 'l' ? icoAct('Q', REFU) : icoAct('B', COL.gris), title: f[3] || EUT[t]});
  if ((t === 'w' || t === 'v' || t === 'h') && valMal(valIdEU(f))) m.setOpacity(.45);
  if (t === 'c' && euND(f)) m.setOpacity(.5);   // v2.22: atenuada, como en España   // v2.11: dicen que está cerrado
  if (vedaOSM(f[4])) vedaPon(m, true);   // E-148
  m._eu = f; tq(m, () => { abreFicha(fichaEU(f), [la, lo], null); try { if (window.GC && GC.activo) GC.ficha('eu-' + f[4], f[3] || EUT[t]); } catch (e) {} gcEv('tipo/' + (EUT[t] || t), 'Ficha de ' + (EUT[t] || t)); });
  return m;
}
// Cada celda va en dos archivos: eu/c/ (actividades, refugios, pernocta, vaciado y esquí) y eu/a/ (agua potable, solo si «💧 Agua» está encendida).
// Clave interna: «c:la_lo» o «a:la_lo». euCarga(k) acepta la celda sin prefijo (= c:).
const euTiene = (k, a) => { const n = EUI && EUI.celdas[k] && EUI.celdas[k].n; return !!n && (a ? !!(n.w || n.h) : Object.keys(n).some(t => t !== 'w' && t !== 'h')); };   // v1.95: eu/a = agua y duchas
async function euCarga(k, a, geo = !!GS) {
  const id = (a ? 'a:' : 'c:') + k, path = (a ? 'a/' : 'c/') + k;
  if (!EUC[id]) {
    if (!euTiene(k, a)) { EUC[id] = []; EUGEO.add(id); return true; }
    if (!EUCP[id]) EUCP[id] = (async () => {
      const t = await leeY('eu/' + path + '.json'); if (!t) return false;
      EUC[id] = JSON.parse(t).rows.map(f => { if (!paisVisible(f[0], f[1])) return {f, m: null, g: null, h: 1};   // J5: país oculto (se deja el hueco: la posición vale para el índice geo y para euAbre)
      const e = {f, m: euMarca(f), g: null}, h = !a && duEU(f); if (h) e.d = {f: h, m: euMarca(h)}; return e; }); return true;   // v3.68: e.d = ducha probable del camping
    })().catch(() => false).finally(() => { delete EUCP[id]; });
    if (!(await EUCP[id])) return false;
  }
  if (!geo || EUGEO.has(id)) return true;
  const gi = await geoIdx(path);
  if (!Array.isArray(gi) || gi.length !== EUC[id].length) { if (gi) delete GEO.idx[path]; return false; }   // La geometría sigue disponible; reintentar el índice al recuperar red.
  EUC[id].forEach((e, i) => { e.g = gi[i]; }); EUGEO.add(id); return true;
}
// v3.68: camping de fuera de España -> ducha probable (fila 'h' sintética con el formato de las duchas de España, ex de 17).
const DUK_NO = /bivouac|bivacco|biwak|bivac|vivac|trekkingplaats|paalkampeer|wild ?camp|campement sauvage|\bnatural\b.*\bcamp/i;
function duEU(f) {
  if (f[2] !== 'k') return null; const z = euPz(f), d = z && z.d ? String(z.d) : '';
  if (/^(no|non?e?)\b/i.test(d) || DUK_NO.test(f[3] || '')) return null;   // OSM dice que no hay ducha, o es un área de vivac
  const si = /^(sí|si|yes|warm|hot)/i.test(d);
  const ex = ['', /caliente|warm|hot/i.test(d) ? 's' : '', z && z.h ? z.h : '', '', 'camping (ducha probable)' + (f[3] ? ' · ' + f[3] : ''), '', 'c',
    (z && z.p ? z.p + ' (precio del camping según OSM)' : '≈3–8 € sin pernoctar (ESTIMADO; pregunta en recepción)'), 'OpenStreetMap', f[8] || '', '', '', f[8] ? 'Web del camping' : '',
    si ? 'OpenStreetMap dice que el camping tiene ducha (' + d + ')' : 'OpenStreetMap no dice si tiene ducha; lo normal en un camping es que sí', 'P', '', ''];
  const g = [f[0], f[1], 'h', f[3] || 'Camping', f[4], null, null, f[7], ex, 'Fuera de España|EXT']; g.duK = 1; return g;
}
const euLista = (id, geo) => EUC[id] && (!geo || EUGEO.has(id));
const euAgua = () => (vals('cap').has('a') && vals('xk').has('f')) || (vals('cap').has('h') && vals('xk').has('h'));   // v1.95: también con «🚿 Duchas»
// ¿Pasa los filtros de siempre? (mismas casillas que España). c = clase del resumen (tipo + K o pago) o fila completa.
function euFiltro() {
  const T = vals('t'), PT = vals('pt'), PG = vals('pg'), RE = vals('re'), CAP = vals('cap'), XKs = vals('xk'), XG = vals('xg'), CY = vals('cy'), YG = vals('ym'), Ks = vals('k'), LVs = vals('lv'), DPR = duProbOn();
  const inc = $('incSin').checked, bSin = ['vmax', 'amax', 'ret', 'apx', 'dsc'].every(k => num($(k).value) == null) || inc;   // sin datos de tiempos: solo si se incluyen los «sin dato»
  const bOk = T.has('b') && LVs.has('?') && bSin && !(($('sinComb').checked || $('conComb').checked) && !inc) && !$('rSin').checked;   // v2.26: los de OSM no traen rápel
  const cls = c => { const t = c[0], x = c.slice(1);
    switch (t) {
      case 'b': return bOk; case 'c': return T.has('c') && !$('soloTopo').checked && !(x === 'n' && $('soloDep').checked);   // v2.22
      case 'f': return T.has('f') && Ks.has(x === '?' ? '' : 'K' + x);
      case 'r': case 'l': return (T.has('r') && RE.has(euRE(t))) || (t === 'l' && CY.has('r'));
      case 'k': return T.has('p') && PT.has('cam') && PG.has(x); case 'a': return T.has('p') && PT.has('ac') && PG.has(x);
      case 'v': return CAP.has('s') && XKs.has('v') && XG.has(x); case 'w': return CAP.has('a') && XKs.has('f');
      case 'h': return CAP.has('h') && XKs.has('h') && (x[0] === 'K' ? DPR && XG.has(x.slice(1)) : XG.has(x));   // v1.95: duchas (mismas casillas que las de España); v3.68: hK = camping como ducha probable
      case 'e': return CY.has('m') && YG.has('e'); } return false; };
  const cv = cvFiltro();   // v2.34: filtros de cuevas (fila a fila, al acercar)
  const sig = [...T, '|', ...PT, ...PG, ...RE, ...CAP, ...XKs, ...XG, ...CY, ...YG, ...Ks, ...LVs, inc, bSin, $('soloTopo').checked, $('sinComb').checked, $('conComb').checked, $('soloDep').checked, $('rSin').checked, cv.sig, DPR].join(',');   // v2.26 / v2.34; v3.68
  return {cls, sig, cv};
}
const euClase = f => { const t = f[2]; if (t === 'c' && (euND(f) || !(cvInteres(cvF(f)) || cvInteres(cvMide(f[13]))))) return 'cn'; if (f.duK) return 'hK' + euPago(f);   // v3.68   // v2.22: cueva sin interés deportivo conocido
  return t === 'f' ? 'f' + (euK(f[14]).slice(1) || '?') : 'kavh'.includes(t) ? t + euPago(f) : t; };
const grupoDe = t => t === 'w' ? 'a' : t === 'v' ? 's' : t === 'h' ? 'h' : '';
async function aplicaEU(seq) {
  if (seq !== EUSEQ) return;
  const n0 = $('countEU');
  const geo = !!GS, GC = GS && GEO.L ? geoCeldas() : null;
  const listo = EUI || await euIndice();
  if (seq !== EUSEQ) return;
  if (!listo) { if (n0) n0.textContent = '🇪🇺 Fuera de España: datos no disponibles. Vuelve a intentarlo con cobertura.'; return; }
  const carga = id => euCarga(id.slice(2), id[0] === 'a', geo);
  const lista = id => euLista(id, geo);
  const avisoParcial = ' · algunos datos o límites no están disponibles; vuelve a intentarlo con cobertura.';
  try { euResumen(); } catch (e) { console.warn('euResumen', e); }   // v2.47: total de fuera de España para «Ver mapa»
  const F = euFiltro(), q = $('q').value.trim().toLowerCase(), z = map.getZoom(), b = map.getBounds(), R = num($('rad').value);
  const pasaF = f => { if (!F.cls(euClase(f))) return false; if (f[2] === 'c' && F.cv.activo && !F.cv.ok(cvF(f))) return false; if (q && !((f[3] || '') + ' ' + EUT[f[2]]).toLowerCase().includes(q)) return false;
    if (CEN && R != null && distKm(CEN.lat, CEN.lng, f[0], f[1]) > R) return false; return true; };
  if (GC && GC.size <= GEO_MAXC) {   // E-114 v1.79: región, municipio o país pequeño: se bajan sus celdas y se pintan sus puntos a cualquier zoom
    const AG = euAgua(), ks = [...GC].filter(k => EUI.celdas[k]).flatMap(k => AG ? ['c:' + k, 'a:' + k] : ['c:' + k]);
    if (n0 && ks.some(k => !lista(k))) n0.textContent = '🇪🇺 Cargando los puntos y límites de la zona elegida…';
    await Promise.all(ks.map(carga)); if (seq !== EUSEQ) return;
    const parcial = ks.some(k => !lista(k));
    const on = {'': [], a: [], s: [], h: []}; let sitios = 0;
    for (const k of ks) for (const {f, m, g, d, h} of (EUC[k] || [])) { if (h) continue; const a = geoOk(g) && pasaF(f), b2 = d && geoOk(g) && pasaF(d.f); if (a) on[grupoDe(f[2])].push(m); if (b2) on.h.push(d.m); if (a || b2) sitios++; }   // v3.68
    const sig = 'G' + geoSig() + '|' + ks.filter(lista).join(',') + '|' + F.sig + '|' + q + '|' + (CEN ? [CEN.lat, CEN.lng, R] : '');
    if (sig !== EUSIG) { EUSIG = sig; clEU.clearLayers(); clEU.addLayers(on['']); clEUa.clearLayers(); clEUa.addLayers(on.a); clEUs.clearLayers(); clEUs.addLayers(on.s); clEUh.clearLayers(); clEUh.addLayers(on.h); }
    if (EUBSIG) { bur.clearLayers(); burA.clearLayers(); burS.clearLayers(); burH.clearLayers(); EUBSIG = ''; }
    redibuja(); const n = on[''].length + on.a.length + on.s.length + on.h.length;
    if (n0) n0.textContent = parcial ? (n ? `🇪🇺 ${n.toLocaleString('es-ES')} puntos${avisoParcial}` : '🇪🇺 Los datos o límites de la zona no están disponibles. Vuelve a intentarlo con cobertura.') :
      n > sitios ? `🇪🇺 Fuera de España en lo elegido: sitios: ${sitios.toLocaleString('es-ES')} · iconos en el mapa: ${n.toLocaleString('es-ES')}` : n ? `🇪🇺 Fuera de España en lo elegido: ${n.toLocaleString('es-ES')} puntos` : '';
    EU_N = n; EU_PTS = []; for (const g of [on[''], on.a, on.s, on.h]) for (const m of g) { const ll = m.getLatLng(); EU_PTS.push([ll.lat, ll.lng, 1]); } pieCuenta();   // v2.47
    if (GEO.fit) geoEncuadraFin(); return;
  }
  if (z < EU_Z) {
    if (z >= EU_Z - 1) euCeldas(b).forEach(k => { euCarga(k); if (euAgua()) euCarga(k, true); });   // un zoom antes: se van bajando las celdas visibles, sin pintarlas
    const resumen = EUSUB || await euSub();
    if (seq !== EUSEQ) return;
    if (!resumen) { if (n0) n0.textContent = '🇪🇺 Fuera de España: datos no disponibles. Vuelve a intentarlo con cobertura.'; return; }
    const sig = F.sig + '|' + q + '|' + (CEN ? [CEN.lat, CEN.lng, R] : '') + '|' + geoSig();
    if (sig !== EUBSIG || EUSIG) {
      const on = {'': [], a: [], s: [], h: []}; let tot = 0;
      for (const m of EUSUB) { const c = m._c; if (!F.cls(c)) continue;
        if (GC) { const ll = m.getLatLng(); if (!GC.has(Math.floor(ll.lat) + '_' + Math.floor(ll.lng))) continue; }   // E-114 v1.79: de lejos, por celdas
        if (CEN && R != null && distKm(CEN.lat, CEN.lng, m.getLatLng().lat, m.getLatLng().lng) > R + 35) continue;
        if (q && !EUT[c[0]].toLowerCase().includes(q)) continue;   // con texto, de lejos solo cuenta el tipo; de cerca, el nombre
        on[grupoDe(c[0])].push(m); tot += m.options.n; }
      clEU.clearLayers(); clEUa.clearLayers(); clEUs.clearLayers(); clEUh.clearLayers(); EUSIG = '';
      bur.clearLayers(); bur.addLayers(on['']); burA.clearLayers(); burA.addLayers(on.a); burS.clearLayers(); burS.addLayers(on.s); burH.clearLayers(); burH.addLayers(on.h); EUBSIG = sig;
      if (n0) n0.textContent = tot ? `🇪🇺 Fuera de España: ${tot.toLocaleString('es-ES')} puntos con estos filtros (acerca el mapa para verlos uno a uno)` : '';
    }
    return;
  }
  const AG = euAgua(), ids = k => AG ? ['c:' + k, 'a:' + k] : ['c:' + k];
  const ks = euCeldas(b.pad(0.6)).filter(k => !GC || GC.has(k)).flatMap(ids);   // las visibles Y las vecinas (con filtro geográfico, solo las suyas)
  const vis = new Set(euCeldas(b).flatMap(ids));
  if (n0 && ks.some(k => vis.has(k) && !lista(k))) n0.textContent = '🇪🇺 Cargando puntos de fuera de España…';
  await Promise.all(ks.filter(k => vis.has(k)).map(carga));   // primero las visibles
  if (seq !== EUSEQ) return;
  const on = {'': [], a: [], s: [], h: []}; let sitios = 0;
  for (const k of ks) for (const {f, m, g, d, h} of (EUC[k] || [])) { if (h) continue; const a = geoOk(g) && pasaF(f), b2 = d && geoOk(g) && pasaF(d.f); if (a) on[grupoDe(f[2])].push(m); if (b2) on.h.push(d.m); if (a || b2) sitios++; }   // v3.68
  const sig = geoSig() + '|' + ks.filter(lista).join(',') + '|' + F.sig + '|' + q + '|' + (CEN ? [CEN.lat, CEN.lng, R] : '');
  if (sig !== EUSIG) { EUSIG = sig; clEU.clearLayers(); clEU.addLayers(on['']); clEUa.clearLayers(); clEUa.addLayers(on.a); clEUs.clearLayers(); clEUs.addLayers(on.s); clEUh.clearLayers(); clEUh.addLayers(on.h); }
  if (EUBSIG) { bur.clearLayers(); burA.clearLayers(); burS.clearLayers(); burH.clearLayers(); EUBSIG = ''; }   // las burbujas se quitan DESPUÉS de pintar los puntos
  redibuja();
  const n = on[''].length + on.a.length + on.s.length + on.h.length;
  if (q) { EU_N = n; EU_PTS = []; for (const g of [on[''], on.a, on.s, on.h]) for (const m of g) { const ll = m.getLatLng(); EU_PTS.push([ll.lat, ll.lng, 1]); } pieCuenta(); }   // v4.59
  const parcial = ks.some(k => vis.has(k) && !lista(k));
  if (n0) n0.textContent = parcial ? (n ? `🇪🇺 ${n.toLocaleString('es-ES')} puntos${avisoParcial}` : '🇪🇺 Los datos o límites de esta zona no están disponibles. Vuelve a intentarlo con cobertura.') :
    n > sitios ? `🇪🇺 Fuera de España (aquí y alrededor): sitios: ${sitios.toLocaleString('es-ES')} · iconos en el mapa: ${n.toLocaleString('es-ES')}` : ks.length ? `🇪🇺 Fuera de España (aquí y alrededor): ${n.toLocaleString('es-ES')} puntos` : '';
  const faltan = ks.filter(k => !lista(k) && !vis.has(k));   // si todas fallan, no se rearma un bucle de reintentos
  if (faltan.length) Promise.all(faltan.map(carga)).then(ok => { if (seq === EUSEQ && ok.some(Boolean)) euPronto(); });
}
// Con el lienzo (preferCanvas), los puntos añadidos al terminar un zoom no se veían hasta mover el mapa: se fuerza el repintado.
function redibuja() { try { const r = map.getRenderer(L.circleMarker([0, 0])); if (r && r._update) { r._update(); r._redraw && r._redraw(); } } catch (e) {} }
// v1.95: ducha de Europa -> misma ficha que las de España (fichaX), con «País». f = [lat, lon, 'h', nombre, osm, , , pago, ex, 'País|CC']
const euX = f => { const [pr, cc] = String(f[9] || '|').split('|'); return {la: f[0], lo: f[1], k: 'h', n: f[3] || '', osm: f[4], fl: '', pg: f[7] || '?', pr, cc, ex: f[8] || null}; };
// v1.95: ducha, precio y servicios de campings y áreas de Europa (objeto en f[16], etiquetas de OpenStreetMap)
const euND = f => { const x = f[16]; return x && typeof x === 'object' && x.nd ? String(x.nd) : ''; };   // v2.22: motivo de «sin interés deportivo» fuera de España
const euPz = f => { const x = f[16]; return x && typeof x === 'object' && x.pz ? x : null; };
// v3.03: contorno aproximado de Eslovenia (para no tocar el Catasto FVG italiano de al lado)
const SI_POL = [[13.71,46.52],[14.43,46.44],[14.98,46.60],[15.00,46.66],[15.65,46.71],[16.11,46.87],[16.38,46.84],[16.60,46.48],[16.24,46.38],[15.70,46.20],[15.60,45.95],[15.40,45.83],[15.28,45.72],[15.37,45.64],[15.27,45.47],[14.92,45.47],[14.60,45.63],[14.40,45.48],[13.95,45.48],[13.58,45.52],[13.72,45.60],[13.90,45.63],[13.66,45.80],[13.60,45.80],[13.60,45.85],[13.63,45.94],[13.57,46.03],[13.47,46.21],[13.38,46.30],[13.66,46.45]];
function enSI(la, lo) { let d = false; for (let i = 0, j = SI_POL.length - 1; i < SI_POL.length; j = i++) { const [xi, yi] = SI_POL[i], [xj, yj] = SI_POL[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) d = !d; } return d; }
let FICHA_EU = null;   // v3.21: fila de fuera de España de la ficha abierta (para compartirla por su código de OSM)
function fichaEU(f) {
  FICHA_EU = f;
  if (f[2] === 'h') return fichaX(euX(f));
  if (f[2] === 'w' || f[2] === 'v') valCand(valIdEU(f), f[2], f[3] || '', EUT[f[2]], f[0], f[1]);   // v2.11; v2.53
  let [la, lo, t, n, osm, ele, cap, , web, wiki, ref, lon, prof, desc, gr] = f;
  // v3.01 (Rafael 2026-12-08 13:37): Eslovenia — sin número de catastro ni enlace al Kataster jam (la Jamarska zveza Slovenije pidió no
  // publicar datos de su catastro; a nivel deportivo no aporta). Se mantiene la cueva, su ubicación y los datos de fuentes abiertas.
  // v3.14: el contorno SI_POL entra en el Carso de Trieste (Italia): no tocar números del Catasto FVG (ref con VG, web catastogrotte
  // o nombre italiano/alemán). Auditoría del piloto 2 (E-114-SI304): 98 → 75 fichas sin número, las 23 recuperadas son italianas.
  if (t === 'c' && (/katasterjam\.si|jamarska-zveza\.si/i.test(String(web || '')) || (ref && !/FVG|catasto|\bVG\b/i.test(String(ref)) && !/catastogrotte/i.test(String(web || '')) && !/grott|pozz|cavern|abiss|ripar|antro|buco|h[öo]hle/i.test(String(n || '')) && (enSI(la, lo) || (la > 45.4 && la < 46.9 && lo > 13.35 && lo < 16.62 && /jam[aeo]|brezno|pe[čc]ina|luknja|spodmol/i.test(String(n || ''))))))) {
    ref = ''; }  // v3.04: el enlace al Kataster jam se mantiene (lo pide la JZS); solo se quita el número
  const FVG = f[15] === 'fvg';   // E-114 (v1.67): cueva del Catasto Speleologico Regionale FVG (IODL 2.0)
  const IE = f[15] === 'ie';    // E-114 (v1.80): cueva de la base de karst de Geological Survey Ireland (CC BY 4.0)
  const BR = f[15] === 'br';    // E-114 (v2.22): cavidad del CANIE de Brasil (ICMBio/CECAV)
  const SA = f[15] === 'sar';   // E-114 (v1.77): cueva del catastro de la Regione Autonoma della Sardegna (SIRA, CC BY 4.0)
  const ER = f[15] === 'emr';   // E-114 (v1.76): cueva del Catasto cavità naturali de la Regione Emilia-Romagna (CC BY 4.0)
  const VE = f[15] === 'ven';   // E-114 (v1.75): cueva del catastro de la Regione del Veneto (IODL 2.0)
  const LI = f[15] === 'lig';   // E-114 (v1.74): cueva del Catasto Speleologico de la Regione Liguria (CC BY 4.0)
  const PL = f[15] === 'pl';    // E-114 (v1.73): cueva de Jaskinie Polski (Polish Geological Institute – NRI)
  const LZ = f[15] === 'laz';   // E-114 (v1.72): cueva del Catasto delle cavità naturali del Lazio (Regione Lazio, CC BY 4.0)
  const CZ = f[15] === 'cz';   // E-114 (v1.71): cueva de la JESO de la AOPK ČR (Chequia, CC BY 4.0)
  const BE = f[15] === 'be';   // E-114 (v1.70): cueva del Atlas du Karst Wallon (SPW, CC BY 4.0)
  const MMA = f[15] === 'mma', DEA = f[15] === 'dea', X16 = f[16] && typeof f[16] === 'object' ? f[16] : {};   // E-114 v2.44: Mapareas y Deandar
  // v4.40 (piloto 1 2026-12-31 21:00): cueva de un club o catálogo que no es OpenStreetMap; nombre en f[16].fu, enlace en f[8]
  const CLUB = f[15] === 'club', CN = String(X16.fu || 'fuente sin nombre'), CW = /^https?:\/\//.test(String(web || ''));
  const TN = f[15] === 'tn', CAT = CLUB || MMA || DEA || FVG || TN || BE || CZ || LZ || PL || LI || VE || ER || SA || IE || BR;   // E-114 (v1.68): cueva del Catasto delle grotte de Trento (CC BY 4.0)
  const u = CAT ? web : `https://www.openstreetmap.org/${({n: 'node', w: 'way', r: 'relation'})[osm[0]]}/${osm.slice(1)}`;
  const PZ = euPz(f), MMP = MMA || X16.mmf, pg = {g: MMP ? 'Gratis (según el My Maps de Mapareas)' : 'Gratis (según OSM)', p: MMP ? 'De pago (según el My Maps de Mapareas)' : 'De pago'}[f[7]] || (PZ && {g: 'Gratis (según OSM)', p: 'De pago'}[PZ.f]) || (t === 'k' || t === 'a' || t === 'v' ? 'Sin dato' : null), K = t === 'f' ? euK(gr) : '';
  const R = [['Tipo', EUT[t]], t === 'f' ? ['K', K ? K + (gr && gr !== K.slice(1) ? ' (' + gr + ')' : '') : (gr || 'sin dato')] : gr ? ['Grado', gr] : null,
    lon ? ['Desarrollo', lon.toLocaleString('es-ES') + ' m'] : null, prof ? ['Profundidad', prof.toLocaleString('es-ES') + ' m'] : null,
    t === 'c' && cvTexto(cvF(f), !lon && !prof) ? ['Datos de la cueva', cvTexto(cvF(f), !lon && !prof) + ' (según el texto de la fuente)'] : null,   // v2.34
    ele != null ? ['Altitud', ele + ' m'] : null, cap != null ? ['Plazas', cap] : null, pg ? ['Pago', pg] : null, ref ? ['Catálogo', ref] : null,
    PZ && PZ.p ? ['Precio', PZ.p] : null, PZ && PZ.d ? ['Ducha', PZ.d] : null, PZ && PZ.t ? ['Aseos', PZ.t] : null, PZ && PZ.w ? ['Agua potable', PZ.w] : null,
    PZ && PZ.e ? ['Electricidad', PZ.e] : null, PZ && PZ.v ? ['Vaciado', PZ.v] : null, PZ && PZ.h ? ['Horario', PZ.h] : null, (t === 'w' || t === 'v') ? valFila(valIdEU(f)) : null,   // v1.95
    ['Ojo', CLUB ? 'Dato de ' + CN + ': comprueba el acceso, los permisos y la topografía antes de ir.' : MMA ? 'Dato del My Maps «mapa areas gratis y de pago» (Mapareas): comprueba en el sitio el precio, los servicios y las normas antes de pernoctar.' : DEA ? 'Ferrata de la base de Deandar: mira su ficha (recorrido, aproximación y estado) y confirma que está abierta antes de ir.' : BR ? 'Dato del CANIE (registro oficial de cavidades de Brasil): muchas son pequeñas o salieron de estudios mineros y de obras; sin desarrollo ni desnivel publicados, la posición puede ser aproximada (mira el nivel de validación) y muchas están en fincas privadas o parques: busca la topografía y ve con un grupo espeleológico de la zona (SBE).' : IE ? 'Dato de la base de karst del GSI (Irlanda): muchas son cuevas con río que se inundan con lluvia (Burren, Clare) y la mayoría están en fincas privadas: pide permiso, mira la topografía (Mullan, Caves of County Clare) y el tiempo, y ve con un club de espeleología irlandés.' : SA ? 'Dato del catastro de cuevas de Cerdeña: no trae desarrollo ni desnivel (solo el tamaño del dibujo); muchas son simas o cuevas con río (Supramonte, Codula Ilune): mira la ficha oficial, la topografía, el tiempo y los permisos antes de ir.' : ER ? 'Dato del catastro de cuevas de Emilia-Romagna: muchas están en parques (Gessi Bolognesi, Vena del Gesso) con acceso cerrado o solo con grupo espeleológico; mira la ficha oficial, la topografía y los permisos antes de ir.' : VE ? 'Dato del catastro de cuevas del Véneto: mira la topografía, el material que pide (cuerdas, barca, buceo), los permisos y la seguridad antes de entrar; busca la boca con el grupo espeleológico de la zona.' : LI ? 'Dato del catastro de cuevas de Liguria: la posición es a escala 1:25.000 (puede desviarse decenas de metros) — busca la boca con la topografía o el grupo espeleológico de la zona; mira permisos (algunas están cerradas) y seguridad antes de entrar.' : PL ? 'Dato de Jaskinie Polski (Polish Geological Institute – NRI): mira la topografía, los permisos (muchas están en parques nacionales y cerradas) y la seguridad antes de entrar.' : LZ ? 'Dato del catastro de cuevas de Lazio: la posición puede ser aproximada (celda de 250 m) — busca la boca con la topografía o el grupo espeleológico de la zona; mira permisos (parques) y seguridad antes de entrar.' : CZ ? 'Dato de la JESO (AOPK ČR): en Chequia las cuevas están protegidas por ley y para entrar en las no turísticas hace falta permiso de la autoridad de protección de la naturaleza; mira su ficha, la topografía y la seguridad.' : BE ? 'Dato del Atlas du Karst Wallon (SPW): mira su ficha, la topografía, permisos (muchas están cerradas o en terreno privado) y seguridad antes de entrar.' : TN ? 'Dato del Catasto delle grotte de Trento: mira el acceso, la topografía, permisos y seguridad antes de entrar.' : FVG ? 'Dato del Catasto Speleologico Regionale FVG: mira su ficha, la topografía, permisos y seguridad antes de entrar.' : t === 'c' ? 'Dato de OpenStreetMap: mira permisos, protección y seguridad antes de entrar.' : t === 'f' || t === 'b' || t === 'e'
      ? 'Dato de OpenStreetMap: busca la reseña completa y las condiciones antes de salir.' : t === 'w'
      ? 'Dato de OpenStreetMap: puede estar seco o cortado.' : 'Dato de OpenStreetMap: puede estar cerrado o haber cambiado; mira las señales.']];
  return `<div class="pop"><b>${esc(n || EUT[t])}</b>${t === 'c' && euND(f) ? `<div class="ndav">⚠️ <b>Sin interés deportivo conocido</b>: ${esc(euND(f))}. Sale porque has desmarcado «Solo interés deportivo» (para investigación o exploración).</div>` : ''}<div class="fts">${CLUB ? (CW ? `<a class="ft" href="${esc(web)}" target="_blank" rel="noopener">Fuente: ${esc(CN)}</a>` : '') : `<a class="ft" href="${esc(u)}" target="_blank" rel="noopener">${MMA ? 'My Maps de Mapareas' : DEA ? 'Ficha en deandar.com' : BR ? 'CANIE (ICMBio/CECAV)' : IE ? 'GSI Karst (Irlanda)' : SA ? 'Catasto Sardegna (SIRA)' : ER ? 'Catasto Emilia-Romagna' : VE ? 'Catasto Veneto' : LI ? 'Catasto Liguria' : PL ? 'Jaskinie Polski' : LZ ? 'Catasto Lazio' : CZ ? 'JESO (AOPK ČR)' : BE ? 'Atlas du Karst Wallon' : TN ? 'Catasto Trento' : FVG ? 'Catasto FVG' : 'OpenStreetMap'}</a>`}${web && !CAT ? ` <a class="ft" href="${esc(web)}" target="_blank" rel="noopener">Web</a>` : ''}${wiki ? ` <a class="ft" href="${esc(wiki)}" target="_blank" rel="noopener">${esc(fuNombre(String(wiki)))}</a>` : ''}${X16.mm && !MMA ? ` <a class="ft" href="https://www.google.com/maps/d/viewer?mid=1ILN1xN19tqlpMTOK8KVzivgIFnp4ibM" target="_blank" rel="noopener">My Maps de Mapareas</a>` : ''}${X16.dea && /^https:\/\/deandar\.com\//.test(X16.dea) ? ` <a class="ft" href="${esc(X16.dea)}" target="_blank" rel="noopener">Ficha en deandar.com</a>` : ''}</div>${desc ? `<p class="yrs">${esc(desc)}</p>` : ''}
  <table>${R.filter(Boolean).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(String(r[1]))}</td></tr>`).join('')}</table>
  <a href="https://www.google.com/maps/dir/?api=1&destination=${la},${lo}" target="_blank" rel="noopener" class="gps" title="Cómo llegar (GPS)" aria-label="Cómo llegar (GPS)">${GPSI} GPS a ${esc(String(n || EUT[t] || 'este sitio'))}</a> · <a href="#" data-on="alrededor" data-a="${encA(la, lo, String(n || EUT[t]).replace(/'/g, ''))}">Buscar alrededor</a>
  <p class="yat"><small>Fuera de España · ${CLUB ? `Fuente: ${CW ? `<a href="${esc(web)}" target="_blank" rel="noopener">${esc(CN)}</a>` : esc(CN)} · solo datos factuales` : MMA ? `Fuente: <a href="https://www.google.com/maps/d/viewer?mid=1ILN1xN19tqlpMTOK8KVzivgIFnp4ibM" target="_blank" rel="noopener">My Maps «mapa areas gratis y de pago»</a> (Mapareas, de Francisco Bueno); solo el punto, el nombre y gratis/pago, descripción propia` : DEA ? `Fuente: <a href="${esc(web)}" target="_blank" rel="noopener">Deandar</a> (punto, nombre y grado K; sus textos, fotos y tracks no se copian)` : BR ? `Fuente: <a href="${esc(web)}" target="_blank" rel="noopener">Cadastro Nacional de Informações Espeleológicas (CANIE)</a>, ICMBio/CECAV (uso permitido citando la fuente; vía el servicio público de INFRA S.A.; datos resumidos y traducidos)` : IE ? `Datos: <a href="https://www.gsi.ie/en-ie/programmes-and-projects/groundwater/activities/understanding-irish-karst/Pages/default.aspx" target="_blank" rel="noopener">Geological Survey Ireland, base de datos de karst</a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : SA ? `Datos: <a href="https://portal.sardegnasira.it" target="_blank" rel="noopener">Regione Autonoma della Sardegna (SIRA), catastro de cuevas y planimetrías</a> (datos de la Federazione Speleologica Sarda; <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : ER ? `Datos: <a href="https://ambiente.regione.emilia-romagna.it/it/geologia" target="_blank" rel="noopener">Regione Emilia-Romagna, «Catasto cavità naturali»</a> (censo de la Federazione Speleologica Regionale dell'Emilia-Romagna; <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : VE ? `Datos: <a href="https://idt2.regione.veneto.it" target="_blank" rel="noopener">Regione del Veneto, catastro de cuevas «Grotte. PTRC 2020»</a> (<a href="https://www.dati.gov.it/content/italian-open-data-license-v20" target="_blank" rel="noopener">IODL 2.0</a>; datos resumidos y traducidos)` : LI ? `Datos: <a href="https://geoportal.regione.liguria.it" target="_blank" rel="noopener">Regione Liguria, Catasto Speleologico</a> (L.R. 39/09; Delegazione Speleologica Ligure; capa «Grotte sc. 1:25000»; <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : PL ? `Datos: <a href="https://jaskinie.pgi.gov.pl" target="_blank" rel="noopener">Polish Geological Institute – NRI (Państwowy Instytut Geologiczny – PIB), Jaskinie Polski</a> — https://jaskinie.pgi.gov.pl (inventario de PTPNoZ; datos procesados)` : LZ ? `Datos: <a href="${esc(web)}" target="_blank" rel="noopener">Regione Lazio, Catasto delle cavità naturali del Lazio</a> (catastro de la Federazione Speleologica del Lazio; <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : CZ ? `Datos: <a href="${esc(web)}" target="_blank" rel="noopener">© AOPK ČR, Jednotná evidence speleologických objektů (JESO)</a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : BE ? `Datos: <a href="${esc(web)}" target="_blank" rel="noopener">Service public de Wallonie, Atlas du Karst Wallon</a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>; datos resumidos y traducidos)` : TN ? `Datos: <a href="${esc(web)}" target="_blank" rel="noopener">Provincia autonoma di Trento, Servizio Geologico, Catasto delle grotte</a> (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener">CC BY 4.0</a>)` : FVG ? `Datos © sus autores y <a href="${esc(web)}" target="_blank" rel="noopener">Regione Autonoma Friuli Venezia Giulia, Servizio geologico, Catasto Speleologico Regionale</a> (<a href="https://www.dati.gov.it/content/italian-open-data-license-v20" target="_blank" rel="noopener">IODL 2.0</a>)` : `Datos © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">colaboradores de OpenStreetMap</a> (ODbL)`}</small></p></div>`;
}
// Buscador: nombres de fuera de España (se bajan la primera vez que se busca; sin cobertura, la copia guardada).
function euNombres() {
  if (EUNC) return EUNC;
  EUNC = (async () => { const t = await leeY(EU_NOM); if (!t) { EUNC = null; return false; }
    EUN = JSON.parse(t).rows.filter(r => paisVisible(r[1], r[2])).map(r => ({r, n: fold(r[0])})); EUN.forEach(e => e.w = e.n.split(' ')); return true; })();
  return EUNC;
}
async function euAbre(r) {   // r = [nombre, lat, lon, tipo, celda, fila]
  await euCarga(r[4]); const x = (EUC['c:' + r[4]] || [])[r[5]];
  abreFicha(x ? fichaEU(x.f) : `<div class="pop"><b>${esc(r[0])}</b><p>${esc(EUT[r[3]])}</p></div>`, [r[1], r[2]], null);
}
let euT = null; const euPronto = () => { const seq = ++EUSEQ; clearTimeout(euT);
  euT = setTimeout(() => aplicaEU(seq).catch(e => console.warn('EU', e)), 120); };
map.on('moveend zoomend', euPronto);
euIndice().then(ok => ok && euSub()).then(ok => { if (ok) euPronto(); });   // E-124: el resumen se baja a la vez que los datos de España, no después

// ---------- E-069: «Solo pernocta gratis» de un toque (enciende Pernocta y deja solo «Gratis»; al quitarlo vuelve como estaba) ----------
let GRATIS_ANT = null;
function estadoGratis() { const pg = [...document.querySelectorAll('.pg')], tp = document.querySelector('.t[value="p"]'), b = $('btnGratis'); if (!b) return;
  const on = tp.checked && pg.every(e => e.checked === (e.value === 'g')), n = P.filter(p => p.t === 'p' && p.pg === 'g').length;
  b.setAttribute('aria-pressed', on); b.textContent = on ? `🆓 Solo pernocta gratis: SÍ (${n.toLocaleString('es-ES')}) — toca para quitar` : `🆓 Solo pernocta gratis (${n.toLocaleString('es-ES')})`; }
$('btnGratis').addEventListener('click', () => {
  const pg = [...document.querySelectorAll('.pg')], tp = document.querySelector('.t[value="p"]'), on = $('btnGratis').getAttribute('aria-pressed') !== 'true';
  if (on) { GRATIS_ANT = {pg: pg.map(e => e.checked), tp: tp.checked}; pg.forEach(e => e.checked = e.value === 'g'); tp.checked = true; }
  else { if (GRATIS_ANT) { pg.forEach((e, i) => e.checked = GRATIS_ANT.pg[i]); tp.checked = GRATIS_ANT.tp; } else pg.forEach(e => e.checked = true); GRATIS_ANT = null; }
  aplicar();
});
// ---------- filtros ----------
const vals = c => new Set([...document.querySelectorAll('.' + c + ':checked')].map(e => e.value));
// ---------- v2.99 (Rafael 2026-12-08 13:06–13:11): FILTROS DE DATOS QUE APORTA LA GENTE (servicios y condiciones) ----------
// Cada filtro: los sitios que CUMPLEN se ven normales; los SIN DATO no desaparecen (se ven apagados y en la lista van debajo, «sin verificar»);
// solo se ocultan los que NO cumplen (o los sin dato si se marca «Ocultar los que no tienen el dato»). Un filtro sale a la vista por defecto
// cuando al menos el 20 % de los sitios de ese tipo tienen el dato; por debajo existe pero está guardado en «Con pocos datos todavía» y se activa
// a mano. Valores en p.at / x.at: {clave: 1 sí, 0 no} (sin la clave = sin dato).
// PRUEBAS: ?demo=filtros (en la web de pruebas) INVENTA datos para verlo funcionar; ?demo=no lo quita. Nunca en la publicada.
const ATF = {
  p: [['agua', '💧 Agua'], ['vaciado', '🚐 Vaciado'], ['ducha', '🚿 Ducha'], ['wc', '🚻 WC'], ['plano', '📐 Plano'], ['sombra', '🌳 Sombra'], ['tranquilo', '🤫 Tranquilo'], ['legal', '✅ Legal o tolerado']],
  b: [['agua_ahora', '💦 Con agua ahora'], ['equipado', '🔩 Bien equipado'], ['aprox_facil', '🚶 Aproximación fácil'], ['sin_maleza', '🌿 Sin maleza']],
  c: [['acceso_libre', '🔓 Acceso libre (sin permiso)'], ['apta_inicio', '🔦 Apta para iniciarse']],
  f: [['alquiler', '🧰 Alquiler de material cerca'], ['sombra', '🌳 Con sombra']],
  h: [['caliente', '🔥 Agua caliente'], ['h24', '🕐 Abierta 24 h'], ['gratis', '🆓 Gratis']]};
const ATF_MIN = 0.20;
let ATDEMO = false; try { const q = new URLSearchParams(location.search).get('demo'); if (q === 'filtros') localStorage.setItem('e114-demo', '1'); if (q === 'no') localStorage.removeItem('e114-demo');
  ATDEMO = !!localStorage.getItem('e114-demo') && (!!localStorage.getItem('e114-pruebas') || /^(localhost|127\.)/.test(location.hostname)) && !/cantermaps\.com$/.test(location.hostname); } catch (e) {}
function atHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }
function atDemo() {   // datos inventados: cada dato con una cobertura distinta (unos por encima del 20 % y otros por debajo), ~65 % «sí»
  const COB = {agua: .45, vaciado: .30, ducha: .24, wc: .35, plano: .22, sombra: .12, tranquilo: .08, legal: .40, agua_ahora: .30, equipado: .25, aprox_facil: .10, sin_maleza: .05,
    acceso_libre: .28, apta_inicio: .10, alquiler: .21, caliente: .50, h24: .26, gratis: .15};
  const pon = (o, t) => { (ATF[t] || []).forEach(([k]) => { const r = atHash(o.id + '|' + k); if (r < (COB[k] || 0)) { (o.at || (o.at = {}))[k] = atHash(k + '|' + o.id) < .65 ? 1 : 0; } }); };
  P.forEach(p => pon(p, p.t)); X.forEach(x => { if (x.k === 'h') { x.id = x.id || ('X' + x.la + ',' + x.lo); pon(x, 'h'); } }); }
const ATCOB = {};
function atCobertura() { for (const t in ATF) { const L0 = t === 'h' ? X.filter(x => x.k === 'h') : P.filter(p => p.t === t); ATCOB[t] = {};
  for (const [k] of ATF[t]) { let n = 0; for (const o of L0) if (o.at && o.at[k] != null) n++; ATCOB[t][k] = L0.length ? n / L0.length : 0; } } }
function atUI() { atCobertura(); for (const t in ATF) { const d = $(t === 'h' ? 'dH' : 'd' + t.toUpperCase()); if (!d) continue; let f = d.querySelector('.atf'); if (!f) { f = document.createElement('fieldset'); f.className = 'atf'; d.appendChild(f); }
    const fila = ([k, l]) => `<label><input type="checkbox" class="atc" data-t="${t}" data-k="${k}"> ${l} <small>(dato en el ${Math.round(ATCOB[t][k] * 100)} %)</small></label>`;
    const si = ATF[t].filter(([k]) => ATCOB[t][k] >= ATF_MIN), no = ATF[t].filter(([k]) => ATCOB[t][k] < ATF_MIN);
    f.innerHTML = `<legend>Servicios y condiciones ${ATDEMO ? '<b style="color:#c62828">· DATOS INVENTADOS (prueba)</b>' : ''}</legend>` + si.map(fila).join('') +
      (no.length ? `<details class="atpocos"><summary>Con pocos datos todavía (actívalos a mano)</summary>${no.map(fila).join('')}</details>` : '') +
      `<label class="atoc"><input type="checkbox" class="atoc" data-t="${t}"> Ocultar los que no tienen el dato</label><small>Sin dato = se ve apagado y va al final de la lista («sin verificar»). Solo desaparecen los que no lo cumplen.</small>`; } }
function atActivos(t) { return [...document.querySelectorAll(`.atc[data-t="${t}"]:checked`)].map(e => e.dataset.k); }
function atEstado(o, t) {   // 1 = cumple todo lo marcado · 2 = sin dato en alguno (sin verificar) · 0 = no cumple (o sin dato y «ocultar»)
  const A = atActivos(t); if (!A.length) return 1; let sv = false;
  for (const k of A) { const v = o.at && o.at[k]; if (v === 0) return 0; if (v == null) sv = true; }
  if (sv && document.querySelector(`.atoc[data-t="${t}"]:checked`)) return 0; return sv ? 2 : 1; }
function atSig() { return [...document.querySelectorAll('.atc:checked,input.atoc:checked')].map(e => (e.dataset.t || '') + (e.dataset.k || 'oc')).join(','); }
function atFicha(o, t) {   // estado de los filtros marcados en la ficha
  const A = atActivos(t); if (!A.length || !ATF[t]) return ''; const L1 = Object.fromEntries(ATF[t]);
  return '<div class="atfi">' + A.map(k => { const v = o.at && o.at[k]; return `<span class="${v === 1 ? 'ats' : v === 0 ? 'atn' : 'atq'}">${v === 1 ? '✅' : v === 0 ? '❌' : '❓'} ${L1[k]}${v == null ? ' · <b>sin verificar</b>: ¿lo sabes? <button type="button" id="atAnade">Añádelo</button>' : ''}</span>`; }).join('') + '</div>'; }
{ let nP = 0, nX = 0; setInterval(() => { try { if (P.length && (P.length !== nP || X.length !== nX)) { nP = P.length; nX = X.length; if (ATDEMO) atDemo();
  const marcados = new Set([...document.querySelectorAll('.atc:checked,input.atoc:checked')].map(e => (e.dataset.t || '') + '|' + (e.dataset.k || 'oc')));
  atUI(); document.querySelectorAll('.atc,input.atoc').forEach(e => { if (marcados.has((e.dataset.t || '') + '|' + (e.dataset.k || 'oc'))) e.checked = true; }); } } catch (e) { console.warn('atf', e); } }, 1500); }
document.addEventListener('click', e => { if (e.target && e.target.id === 'atAnade') { e.preventDefault(); const b = $('fichaEd'); if (b) b.click(); } });
function aplicar() {
  selGuarda();   // E-114 v1.88
  if (extraFalta()) extraCarga();   // v3.36: piden ver las cuevas ocultas → se bajan (al llegar, extraCarga vuelve a llamar a aplicar)
  const T = vals('t'), LVs = vals('lv'), Ks = vals('k'), PT = vals('pt'), PG = vals('pg'), q = $('q').value.trim().toLowerCase();
  const vmax = num($('vmax').value), amax = num($('amax').value), ret = num($('ret').value), apx = num($('apx').value), dsc = num($('dsc').value), okR = rapOk(), CVF = cvFiltro();
  const sinComb = $('sinComb').checked, conComb = $('conComb').checked, inc = $('incSin').checked, CC = $('cc').value, PR = $('pr').value;
  const okMax = (v, m) => m == null || (v == null ? inc : v <= m);
  const okRet = (v, m) => m == null || (v == null ? inc : m === 0 ? v === 0 : v < m);
  const NNF = nnFil(), UUF = uuFil(); radSync(); const on = [], cerca = [], R = num($('rad').value), RLc = vals('cy').has('r');   // v3.37: «🛖 Refugios libres» también enseña los refugios libres de la tabla
  P.forEach((p, i) => {
    const soloRL = !T.has(p.t) && RLc && p.t === 'r' && p.ek === 'l';   // v3.37 (fallo de usuario, Selva de Oza): sin «Refugios» marcado, los libres van con la capa
    if (!T.has(p.t) && !soloRL) return;
    if (GS && !geoOk(p.g)) return;   // E-114 v1.79: país / región / municipio
    if (p.t === 'b') { if (!LVs.has(p.lv || '?') || !okR(p.rm)) return; if (!okMax(p.V, vmax) || !okMax(p.A, amax) || !okRet(p.tr, ret) || !okMax(p.ta, apx) || !okMax(p.td, dsc)) return;
      if (sinComb && (p.comb ? p.comb.startsWith('s') : !inc)) return;
      if (conComb && (p.comb ? !p.comb.startsWith('s') : !inc)) return; }   // v2.74 (Rafael 11:44): también «Con combinación»
    if (p.t === 'f' && !Ks.has(p.K)) return;
    if (p.t === 'n' && NNF && !nnPasa(p, NNF)) return;   // v3.60: filtros de esquí nórdico
    if (p.t === 'u' && UUF && !uuPasa(p, UUF)) return;   // v3.70: filtros de esquí alpino
    if (p.t === 'p' && (!PT.has(p.pt) || !PG.has(p.pg))) return;
    if (p.t === 'r' && !soloRL && !vals('re').has(p.ek)) return;
    if (p.t === 'c' && $('soloTopo').checked && !p.nt) return;   // partir-datos: p.nt = nº de topos (ya en la base)
    if (p.t === 'c' && CVF.activo && !CVF.ok(cvP(p))) return;   // v2.34: filtros de cuevas
    const cer = p.t === 'c' && cvP(p).cc;   // v3e: un cierre confirmado nunca oculta el sitio
    if (p.si && !cer && !$('sinInfo').checked) return;
    if (p.t === 'c' && !cer && $('soloDep').checked && sinInteres(p)) return;   // v1.97 / v4.34.4: «Solo interés deportivo»   // E-114a: cuevas sin información, ocultas por defecto
    if (q && !(p.n + ' ' + p.z + ' ' + p.pr + ' ' + p.cc).toLowerCase().includes(q)) return;
    const atS = ATF[p.t] ? atEstado(p, p.t) : 1; if (!atS) return;   // v2.99
    if (CEN) { const d = distKm(CEN.lat, CEN.lng, p.la, p.lo); if (R != null && d > R) return; cerca.push([d, i, atS === 2]); }
    if (MK[i].setOpacity) MK[i].setOpacity(atS === 2 ? .4 : 1); MK[i]._sv = atS === 2;
    on.push(MK[i]);
  });
  // v2.48g (Rafael 22:34): los sitios NUEVOS de usuarios van en el mismo agrupador (se juntan en burbujas) y siguen los filtros de tipo y radio.
  // v2.71: municipio de un sitio nuevo = el del punto de la tabla más cercano (a menos de 15 km); se calcula una vez
  function nuevoG(m) { if (m._g !== undefined) return m._g; const q = m.getLatLng(); let b = null, bd = 0.02;
    for (const p of P) { if (p.g == null || p.la == null) continue; const dl = p.la - q.lat; if (dl > 0.15 || dl < -0.15) continue; const d = dl * dl + ((p.lo - q.lng) * Math.cos(q.lat * Math.PI / 180)) ** 2; if (d < bd) { bd = d; b = p.g; } }
    return (m._g = b); }
  const onN = []; try { const XSn = vals('cap'), CAPT = {pernocta: 'p', ferrata: 'f', barranco: 'b', cueva: 'c', refugio: 'r'}, CAPX = {agua: 'a', vaciado: 'v', ducha: 'h'};
    for (const m of (window.NUEVOS_MK || [])) { const k = m._capa, tt = CAPT[k], xx = CAPX[k];
      if (tt ? !T.has(tt) : xx ? !XSn.has(xCap(xx)) : false) continue;   // v2.71 (Rafael 2026-12-08 11:33): los sitios nuevos (también los míos)
      if (GS && !geoOk(nuevoG(m))) continue;                              // siguen a la actividad/servicio, al lugar elegido y al radio, como los demás
      if (q && !String((m._x && m._x.n) || (m.options && m.options.title) || '').toLowerCase().includes(q)) continue;   // v3.02: y al texto de Filtros
      if (CEN) { const ll = m.getLatLng(), d = distKm(CEN.lat, CEN.lng, ll.lat, ll.lng); if (R != null && d > R) continue; }
      onN.push(m); } } catch (e) { console.warn('nuevos', e); }
  cl.clearLayers(); cl.addLayers(on.concat(onN)); VIS = on.map(m => m._p); pintaParkings(VIS);
  // E-073: agua y servicios (capas aparte). Solo se vuelven a agrupar si cambia algo que les afecta (son ~60.000 puntos).
  const XS = vals('cap'), XKs = vals('xk'), XG = vals('xg'), onA = [], onS = [], onH = [], duY = !!($('duPlaya') && $('duPlaya').checked), duPr = duProbOn();   // v2.09; v3.68
  if (XS.size && X.length) X.forEach((x, j) => {
    if (!XS.has(xCap(x.k)) || !XKs.has(x.k)) return;
    if ((x.k === 'v' || x.k === 'd' || x.k === 'h') && !XG.has(x.pg || '?')) return;
    if (x.k === 'h' && x.ex && x.ex[6] === 'y' && !duY) return;   // v2.09: duchas de playa solo con «Incluir duchas de playa»
    if (x.k === 'h' && !duPr && duP(x)) return;   // v3.68: duchas probables (campings, polideportivos…) con «Incluir duchas probables»
    if (GS && !geoOk(x.g)) return;
    if (q && !(x.n + ' ' + x.pr + ' ' + x.cc + ' ' + XK[x.k].n).toLowerCase().includes(q)) return;
    const atX = x.k === 'h' ? atEstado(x, 'h') : 1; if (!atX) return;   // v2.99
    if (CEN) { const d = distKm(CEN.lat, CEN.lng, x.la, x.lo); if (R != null && d > R) return; cerca.push([d, -1 - j, atX === 2]); }
    if (x.k === 'h' && XMK[j] && XMK[j].setOpacity) XMK[j].setOpacity(atX === 2 ? .4 : 1);
    (x.k === 'v' ? onS : x.k === 'h' ? onH : onA).push(XMK[j]);
  });
  const sig = [[...XS], [...XKs], [...XG], geoSig(), q, CEN ? [CEN.lat, CEN.lng, R] : '', X.length, duY, duPr, atSig()].join('|');
  if (sig !== XSIG) { XSIG = sig; clA.clearLayers(); clA.addLayers(onA); clS.clearLayers(); clS.addLayers(onS); clH.clearLayers(); clH.addLayers(onH); }
  const tY = aplicarY(CC, PR, q, R, cerca, VIS.filter(p => p.t === 'r' && p.ek === 'l').length);   // E-101
  ES_N = on.length + (XS.size && X.length ? onA.length + onS.length + onH.length : 0);   // v2.47
  $('count').textContent = on.length.toLocaleString('es-ES') + ' puntos visibles' + (CEN && R != null ? ` a ≤ ${R} km` : '') +
    (XS.size ? (X.length ? (XS.has('a') ? ` · 💧 ${onA.length.toLocaleString('es-ES')} de agua` : '') + (XS.has('s') ? ` · 🚐 ${onS.length.toLocaleString('es-ES')} vaciados` : '') + (XS.has('h') ? ` · 🚿 ${onH.length.toLocaleString('es-ES')} duchas` : '') : ' · cargando agua y servicios…') : '') + tY;   // E-093 (v1.46): solo las capas encendidas
  try { nfPinta(); } catch (e) { console.warn('nfPinta', e); }   // v2.42: barras y lista de los filtros numéricos
  pintaCerca(cerca, R); try { lugChip(); pieCuenta(); } catch (e) { console.warn('v247', e); } estadoGratis(); euPronto(); if (GEO.fit) setTimeout(geoEncuadraFin, 0);   // E-111: fuera de España
}
// ---------- alrededor de mí / de un punto ----------
let CEN = null, circ = null, cenMk = null, pick = false, CERCA_N = 0;   // E-114 v1.92: CERCA_N = puntos dentro del radio
function distKm(a, b, c, d) { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) / 2 * r), y = (c - a) * r; return 6371 * Math.hypot(x, y); }
const TIPO = {b: 'Barranco', f: 'Ferrata', c: 'Cueva', p: 'Pernocta', r: 'Refugio', n: 'Esquí nórdico', u: 'Esquí alpino'};
function pintaCerca(cerca, R) {
  if (circ) { circ.remove(); circ = null; }
  CERCA_N = cerca.length;
  if (!CEN) { $('cerca').innerHTML = ''; pkPinta(); return; }
  if (R != null) circ = L.circle(CEN, {radius: R * 1000, color: '#1e88e5', weight: 1, fillOpacity: .04, interactive: false}).addTo(map);
  cerca.sort((a, b) => (a[2] ? 1 : 0) - (b[2] ? 1 : 0) || a[0] - b[0]);   // v2.99: primero los verificados; los «sin verificar» debajo
  const fila = ([d, i]) => { if (i <= -1e6) { const y = Y[-1e6 - i];   // E-101: capas CC BY-SA
      return `<div class="cer" data-i="${i}" style="cursor:pointer;padding:2px 0;border-bottom:1px solid var(--line)"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${y.y === 'm' ? YCOL[y.c] : '#ad1457'}"></span> ${d < 10 ? d.toFixed(1) : Math.round(d)} km · ${y.y === 'm' ? esc([...y.gg].map(g => YGN[g]).join('/')) : 'Refugio libre'} · ${esc(y.n || '(sin nombre)')}</div>`; }
    const x = i < 0 ? X[-1 - i] : null, p = x ? null : P[i];   // i < 0: punto de agua o servicio (E-073)
    return `<div class="cer" data-i="${i}" style="cursor:pointer;padding:2px 0;border-bottom:1px solid var(--line)"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${x ? XK[x.k].c : color(p)}"></span> ${d < 10 ? d.toFixed(1) : Math.round(d)} km · ${esc(x ? XK[x.k].n : TIPO[p.t] || '')}${x ? (x.n ? ' · ' + esc(x.n) : '') : ' · ' + esc(p.n || '(sin nombre)')}</div>`; };
  const filaV = (c, k, A) => (c[2] && (!k || !A[k - 1][2]) ? '<div class="atsep">❓ Sin verificar (no tienen el dato todavía)</div>' : '') + fila(c).replace('<div class="cer"', c[2] ? '<div class="cer atsv"' : '<div class="cer"');
  const pinta = eu => { const T = cerca.concat(eu.map(([d, f], j) => [d, 'eu' + j, false])).sort((a, b) => (a[2] ? 1 : 0) - (b[2] ? 1 : 0) || a[0] - b[0]);
    const filaT = (c, k, A) => typeof c[1] === 'string' ? filaEUc(c[0], CERCA_EUL[+c[1].slice(2)], c[1]) : filaV(c, k, A);
    $('cerca').innerHTML = T.length ? T.slice(0, 100).map(filaT).join('') + (T.length > 100 ? `<small>… y ${T.length - 100} más (acerca el radio)</small>` : '') : '<small>Nada con estos filtros en ese radio.</small>'; };
  CERCA_EUL = []; pinta([]);
  // v3.20 (fallo Muradal, informe Dot 2026-12-08): los puntos de FUERA DE ESPAÑA también cuentan en la lista y en «Ver mapa (N)»
  const seq = ++CERCA_SEQ, nEs = cerca.length;
  CERCA_P = cercaEU(R).then(eu => { if (seq !== CERCA_SEQ) return; CERCA_EUL = eu.map(x => x[1]); CERCA_N = nEs + eu.length; if (eu.length) pinta(eu); pieCuenta(); pkPinta();
    const b = $('alrVer'); if (b && !b.hidden) { const R2 = num($('rad').value); b.textContent = '🗺 Ver mapa (' + CERCA_N.toLocaleString('es-ES') + (R2 != null ? ' a ≤ ' + R2 + ' km' : ' sin límite de distancia') + ')'; } })
    .catch(e => console.warn('cercaEU', e));
}
let CERCA_EUL = [], CERCA_SEQ = 0, CERCA_P = Promise.resolve();
function filaEUc(d, f, id) { const t = f[2];
  return `<div class="cer" data-i="${id}" style="cursor:pointer;padding:2px 0;border-bottom:1px solid var(--line)"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#607d8b"></span> ${d < 10 ? d.toFixed(1) : Math.round(d)} km · ${esc(EUT[t] || '')} · ${esc(f[3] || '(sin nombre)')}</div>`; }
async function cercaEU(R) {   // puntos de fuera de España dentro del radio, con los mismos filtros que el mapa
  if (!CEN) return [];
  const Rk = R != null ? R : 150;
  if (!(EUI || await euIndice())) return [];
  const AG = euAgua(), geo = !!GS, ks = euCeldas(CEN.toBounds(Rk * 2000)).flatMap(k => AG ? ['c:' + k, 'a:' + k] : ['c:' + k]);
  if (!ks.length) return [];
  await Promise.all(ks.map(id => euCarga(id.slice(2), id[0] === 'a', geo)));
  const F = euFiltro(), q = $('q').value.trim().toLowerCase(), r = [];
  const pasa = x => F.cls(euClase(x)) && !(x[2] === 'c' && F.cv.activo && !F.cv.ok(cvF(x))) && !(q && !((x[3] || '') + ' ' + EUT[x[2]]).toLowerCase().includes(q));
  for (const k of ks) for (const e of (EUC[k] || [])) {
    if (e.h || !geoOk(e.g)) continue;
    const f = pasa(e.f) ? e.f : e.d && pasa(e.d.f) ? e.d.f : null; if (!f) continue;   // v4.62: la ducha probable del camping también cuenta, una sola vez
    const d = distKm(CEN.lat, CEN.lng, f[0], f[1]); if (d <= Rk) r.push([d, f]); }
  return r.sort((a, b) => a[0] - b[0]);
}
function cuVale() { const x = $('ccu').value === 'x'; if (x) $('ccuS').checked = false; $('ccuS').disabled = x; }
$('ccu').addEventListener('change', cuVale);   // v4.62: «Sin dato» y «Ocultar…» se contradicen
$('cerca').addEventListener('click', e => { const el = e.target.closest('.cer'); if (!el) return;
  if (el.dataset.i.startsWith('eu')) { const f = CERCA_EUL[+el.dataset.i.slice(2)]; if (!f) return;
    if ($('app').classList.contains('m-filtros')) ponModo('normal', false);
    abreFicha(fichaEU(f), [f[0], f[1]], null); setTimeout(() => { centraLibre([f[0], f[1]], Math.max(map.getZoom(), 13)); }, 80); return; }
  const i = +el.dataset.i;
  if ($('app').classList.contains('m-filtros')) ponModo('normal', false);   // E-088: desde «solo filtros» se vuelve a ver el mapa
  if (i <= -1e6) { const y = Y[-1e6 - i]; abreFicha(fichaY(y), [y.la, y.lo], null); } else if (i < 0) { const x = X[-1 - i]; abreFicha(fichaX(x), [x.la, x.lo], null); } else fichaDe(P[i]);
  setTimeout(() => { map.invalidateSize(); map.setView(FICHA_LL, Math.max(map.getZoom(), 13)); }, 80); });
function ponCentro(ll, txt) {
  quitaAmpliado();
  CEN = L.latLng(ll); if (cenMk) cenMk.remove();
  if (!map.getPane('cenPane')) { map.createPane('cenPane').style.zIndex = 655; map._cenSvg = L.svg({pane: 'cenPane'}); }   // v4.34.2: la chincheta, por encima de capas y grupos
  cenMk = L.circleMarker(CEN, {pane: 'cenPane', renderer: map._cenSvg, radius: 11, color: '#e53935', weight: 3, fillColor: '#fff', fillOpacity: .9, interactive: true, bubblingMouseEvents: false}).addTo(map);
  cenMk.on('click', () => { try { pickBurbuja(); } catch (e) {} });   // v2.73 (Rafael 2026-12-08 11:37): tocar la chincheta vuelve a sacar «Ver la lista y cambiar el radio»
  $('cenTxt').textContent = '(' + txt + ')'; $('btnCenX').hidden = false;
  if ($('rad').value === '') $('rad').value = '25';
  aplicar(); const R0 = num($('rad').value), cen = CEN;
  const sigue = () => { if ($('app').classList.contains('m-filtros') && !alrMapaVisible()) { ALR_PEND = true; alrLista(); } else { ALR_PEND = false; alrEncaja(); } };   // v2.45
  // E-114 v1.92: si en el radio no hay NADA, el mapa no se queda vacío: se amplía el radio (50, 100, sin límite) y se dice.
  // v3.20: antes se miraba solo España (Muradal, Portugal: ampliaba a 50 km y la propia ferrata no salía); ahora espera a los de fuera.
  (async () => { await CERCA_P; if (CEN !== cen) return;
    if (R0 != null && !CERCA_N) { for (const r of ['50', '100', '']) { if (r && +r <= R0) continue; $('rad').value = r; aplicar(); await CERCA_P; if (CEN !== cen) return; if (CERCA_N) break; }
      const R1 = num($('rad').value); estado(`No había nada a menos de ${R0} km: radio ampliado a ${R1 != null ? R1 + ' km' : '«Sin límite»'}.`); $('estado').dataset.ampl = '1'; }
    sigue(); })().catch(e => { console.warn('ponCentro', e); sigue(); });
}
// E-114 v2.45 (cola 09:44): el encaje del radio se hace con el mapa A LA VISTA (con el mapa oculto Leaflet mide 0 px y aleja hasta zoom mínimo).
var ALR_PEND = false;
function alrMapaVisible() { const e = $('map'); return !!(e && e.offsetWidth > 50 && e.offsetHeight > 50); }
function alrEncaja() { if (!CEN) return; const R = num($('rad').value); map.invalidateSize();
  if (R) map.fitBounds(CEN.toBounds(R * 2000), {padding: [6, 6]}); else map.setView(CEN, Math.max(map.getZoom(), 9)); }
function alrLista() { const d = $('fgMas'); if (d) d.open = true; const b = $('alrVer'), R = num($('rad').value);
  b.textContent = '🗺 Ver mapa (' + CERCA_N.toLocaleString('es-ES') + (R != null ? ' a ≤ ' + R + ' km' : ' sin límite de distancia') + ')'; b.hidden = false;
  setTimeout(() => { try { $('alr').scrollIntoView({block: 'start', behavior: 'smooth'}); } catch (e) {} }, 60); }
$('alrVer').addEventListener('click', () => ponModo('mapa', true));
$('radMas').addEventListener('click', () => { const s = $('rad'), O = ['5', '10', '25', '50', '100', ''], v = s.value;
  const j = v === '' ? -1 : O.findIndex(x => x === '' || +x > +v);   // v2.47: más de 100 → «Sin límite» if (j < 0) { estado('El radio ya está en «Sin límite».'); return; }
  s.value = O[j]; radSync(); radAplica(); });   // v2.47: ponCentro() volvía a poner 25 km al pasar a «Sin límite»
window.alrededor = (la, lo, n) => { cierraFicha(); ponCentro([la, lo], 'alrededor de ' + n); };
// v2.48 (Rafael 2026-12-07 21:40): «Elegir sitio» = recuadro con autocompletado (pueblos, actividades, fuera de España) o chincheta en el mapa.
function pickLL(r) { return r.k === 'p' ? [P[r.i].la, P[r.i].lo, P[r.i].n] : r.k === 'l' ? [r.l.la, r.l.lo, r.l.m] : r.k === 'y' ? [Y[r.j].la, Y[r.j].lo, Y[r.j].n] : r.k === 'e' || r.k === 'ye' ? [r.r[1], r.r[2], r.r[0]] : [X[r.j].la, X[r.j].lo, X[r.j].n]; }
let PICKR = [];
function pickPinta() { const q = $('pickQ').value.trim(), box = $('pickRes');
  if (q.length < 2) { box.innerHTML = '<div class="pkvac">Escribe al menos 2 letras…</div>'; PICKR = []; return; }
  try { PICKR = busca(q, 10); } catch (e) { console.warn('pick', e); PICKR = []; }
  box.innerHTML = PICKR.length ? PICKR.map((r, i) => filaBusca(r, i).replace('class="bres act"', 'class="bres"')).join('') : '<div class="pkvac">Sin resultados. Prueba con otro nombre o pon la chincheta en el mapa.</div>'; }
function pickCierra() { $('pickBox').hidden = true; $('btnPick').classList.remove('pri'); }
function pickModoMapa(on) { pick = on; $('pickAviso').hidden = !on; $('btnPick').classList.toggle('pri', on); }
$('btnPick').onclick = () => { const b = $('pickBox'), abre = b.hidden; b.hidden = !abre; $('btnPick').classList.toggle('pri', abre);
  if (abre) { try { cargaLugares().then(() => { if ($('pickQ').value.trim().length >= 2) pickPinta(); }); } catch (e) {} pickPinta(); setTimeout(() => { try { $('pickQ').focus(); } catch (e) {} }, 50); } };
$('pickQ').addEventListener('input', ev => { ev.stopPropagation(); pickPinta(); });
$('pickQ').addEventListener('change', ev => ev.stopPropagation());
$('pickQ').addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); if (PICKR[0]) $('pickRes').querySelector('.bres').click(); } });
$('pickRes').addEventListener('click', ev => { const f = ev.target.closest('.bres'); if (!f) return; const r = PICKR[+f.dataset.n]; if (!r) return;
  const [la, lo, n] = pickLL(r); pickCierra(); $('pickQ').value = ''; ponCentro([la, lo], 'alrededor de ' + (n || 'el sitio elegido')); });
$('pickMapa').onclick = () => { $('pickBox').hidden = true; pickModoMapa(true); ponModo('mapa', true); };
$('pickNo').onclick = ev => { ev.stopPropagation(); pickModoMapa(false); };
// v2.48d (Rafael 2026-12-07 22:12): tras poner la chincheta, burbuja con lo que hay alrededor y botón a Filtros › Buscar alrededor (lista y radio).
function pkTexto() { const R = num($('rad').value), n = CERCA_N || 0; return `📌 ${n.toLocaleString('es-ES')} ${n === 1 ? 'sitio' : 'sitios'} ${R != null ? 'a ≤ ' + R + ' km' : 'sin límite de distancia'}`; }
function pkPinta() { const b = document.querySelector('.pkbur b'); if (!b) return; if (!CEN) map.closePopup(); else b.textContent = pkTexto(); }   // v4.53: el globo abierto sigue al radio
function pickBurbuja() { if (!CEN) return;
  const d = document.createElement('div'); d.className = 'pkbur';
  d.innerHTML = `<b>${pkTexto()}</b>`;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pkburb'; b.textContent = '☰ Ver la lista y cambiar el radio';
  b.addEventListener('click', ev => { ev.stopPropagation(); map.closePopup(); ponModo('filtros', true); setTimeout(() => { try { alrLista(); } catch (e) {} }, 120); });
  d.appendChild(b); L.popup({closeButton: true, autoPan: true, className: 'pkpop'}).setLatLng(CEN).setContent(d).openOn(map); }
// v2.48d: con la chincheta activa, el toque se coge ANTES que los puntos del lienzo (antes un toque cerca de un punto se lo quedaba el punto y no ponía la chincheta).
map.getContainer().addEventListener('click', ev => { if (!pick) return;
  if (ev.target.closest && ev.target.closest('.leaflet-control,.leaflet-popup')) return;
  if (map.dragging && map.dragging.moved && map.dragging.moved()) return;   // arrastrar el mapa no pone la chincheta
  ev.stopPropagation(); ev.preventDefault();
  const ll = map.mouseEventToLatLng(ev); pickModoMapa(false); estado(''); ponCentro(ll, 'chincheta puesta en el mapa'); setTimeout(pickBurbuja, 450); }, true);
$('btnCenX').onclick = () => { CEN = null; if (cenMk) cenMk.remove(); cenMk = null; $('btnCenX').hidden = true; $('alrVer').hidden = true; ALR_PEND = false; $('cenTxt').textContent = '(sin centro: pulsa «Alrededor de mí» o elige un punto)'; aplicar(); };
$('side').addEventListener('input', aplicar);
$('side').addEventListener('change', aplicar);
// v2.80 (Rafael 2026-12-08 12:04): al desplegar un apartado de Filtros (p. ej. «Otros», «Mis propuestas»), la pantalla sube para enseñar
// lo que se ha abierto (antes solo cambiaba el triangulito y el contenido quedaba fuera de la vista, por debajo).
document.addEventListener('toggle', e => { const d = e.target; if (!d || d.tagName !== 'DETAILS' || !d.open || !d.closest('#side')) return;
  setTimeout(() => { try { const r = d.getBoundingClientRect(), H = innerHeight; if (r.bottom > H - 100 || r.top < 0) d.scrollIntoView({block: r.height > H - 140 ? 'start' : 'end', behavior: 'smooth'}); } catch (er) {} }, 80); }, true);
['sinComb', 'conComb'].forEach((id, i, a) => $(id).addEventListener('change', () => { if ($(id).checked) $(a[1 - i]).checked = false; }, true));   // v2.74: una u otra
$('side').addEventListener('change', ev => { const el = ev.target; if (!el || el.tagName !== 'INPUT' && el.tagName !== 'SELECT') return;   // v2.19: qué filtros se tocan (una vez por visita)
  const k = el.id || ((el.className || 'f').split(' ')[0] + '-' + el.value); gcEv('filtro/' + k + (el.type === 'checkbox' ? (el.checked ? '-on' : '-off') : ''), 'Filtro', true); });
// v3.30 (Rafael 2026-12-10 08:19, punto 9b): ZONA DEL MAPA que se mira, más concreta: celdas de 0,25° (~25 km) en vez de 5°. Es el CENTRO
// DE LA VISTA DEL MAPA, nunca la posición GPS de nadie. Solo si el mapa está acercado (zoom ≥ 9) y quieto 3 s, cada celda una vez por visita
// y como mucho ZONA_MAX celdas por visita (para no llenar las estadísticas). Antes (v2.19): «zona/» en celdas de 5° con zoom ≥ 7.
const ZONA_MAX = 6; let ZONA_T = null;
map.on('movestart', () => clearTimeout(ZONA_T));
map.on('moveend', () => { clearTimeout(ZONA_T); if (map.getZoom() < 9) return; ZONA_T = setTimeout(() => { try {
  const c = map.getCenter(), q = v => (Math.floor(v * 4) / 4).toFixed(2).replace(/\.?0+$/, ''), r = 'zona2/' + q(c.lat) + '_' + q(c.lng);
  let n = 0; try { n = +sessionStorage.getItem('gc_zonas') || 0; } catch (e) {}
  if (n >= ZONA_MAX) return; try { if (sessionStorage.getItem('gc1_' + r)) return; sessionStorage.setItem('gc_zonas', String(n + 1)); } catch (e) {}
  gcEv(r, 'Zona del mapa', true); } catch (e) {} }, 3000); });
// v3.30 (punto 9a): QUÉ ACTIVIDADES TIENE ENCENDIDAS la gente: una vez por persona y día, un evento ligero «activa/<casilla>» por cada
// actividad o capa encendida (t-b = Barrancos, act-s = Escalada, cap-a = Agua…). Sin datos personales; el panel hace el ranking.
setTimeout(() => { try { if (!window.GC || !GC.activo || !GC.diario) return;
  document.querySelectorAll('#side input.t:checked, #side input.act:checked, #side input.cap:checked, #side input.cy:checked').forEach(e => {
    const k = (e.className.split(' ')[0]) + '-' + e.value; GC.diario('activa-' + k, () => GC.evento('activa/' + k, 'Actividad encendida')); }); } catch (e) {} }, 8000);
document.addEventListener('click', ev => { const el = ev.target && ev.target.closest && ev.target.closest('#cafeA,#cafeB,#cafeH,#cafeDA'); if (el) gcEv('cafe/' + el.id, 'Café'); }, true);   // v2.19

// ---------- ubicación ----------
// E-114 v1.92 (orden 21:47): «📍 Dónde estoy» SOLO centra el mapa y pone el punto azul; NO filtra (antes ponía «Buscar alrededor» a 25 km y,
// sin nada en 25 km o con la ubicación aproximada de un PC, desaparecían todos los puntos). Para filtrar: «📍 Alrededor de mí».
// E-114 v2.67 (Rafael 2026-12-07 14:19 (5) y 22:38): UBICACIÓN EN DIRECTO, como Google Maps. «📍» / «Dónde estoy» sigue tu posición
// mientras el mapa está abierto (watchPosition; se pausa con la pantalla apagada o la app en segundo plano y vuelve sola), con el círculo
// de precisión en metros que se encoge según afina el GPS. El mapa te sigue hasta que lo mueves con el dedo; 📍 otra vez = volver a
// centrarte; 📍 con el mapa ya siguiéndote = dejar de seguir (se quita el punto azul). Sin guardar ni mandar la posición a ningún sitio.
let YO_GEN = 0;   // v3.22 (informe Dot): cada búsqueda de ubicación tiene su número; las respuestas de una búsqueda ya apagada se tiran
let yo, yoAcc, LOC_MODO = 'ver', YO_W = null, YO_SIG = false, YO_ULT = null, YO_N = 0, YO_PAUSA = false;
function localiza(modo) { LOC_MODO = modo; estado('Buscando tu ubicación…'); map.locate({setView: false, enableHighAccuracy: true, timeout: 20000, maximumAge: 60000}); }
function yoPinta(ll, acc) {
  YO_ULT = {ll, acc, t: Date.now()};
  // v2.85 (Rafael 2026-12-08 12:15 «no muestra dónde estás»): el punto azul iba en la capa de abajo y los grupos de puntos lo tapaban.
  // Ahora va en una capa propia por encima de todo, más grande y con un halo que late.
  if (!map.getPane('yoPane')) { const pn = map.createPane('yoPane'); pn.style.zIndex = 660; pn.style.pointerEvents = 'none'; }
  if (yoAcc) yoAcc.setLatLng(ll).setRadius(acc); else yoAcc = L.circle(ll, {pane: 'yoPane', radius: acc, color: '#1e88e5', weight: 2, fillOpacity: .12, interactive: false}).addTo(map);
  if (yo) yo.setLatLng(ll); else yo = L.marker(ll, {pane: 'yoPane', interactive: false, keyboard: false, icon: L.divIcon({className: 'yoIco', html: '<i></i><b></b>', iconSize: [24, 24], iconAnchor: [12, 12]})}).addTo(map);
  // v2.85: mientras la precisión es mala, una etiqueta encima del punto dice que sigue afinando (y cuánto error lleva)
  const txt = acc > 2000 ? `📡 Afinando… ± ${Math.round(acc / 1000)} km` : acc > 60 ? `📡 Afinando… ± ${Math.round(acc)} m` : '';
  if (txt && yo._yoTxt !== txt) { yo._yoTxt = txt; yo.unbindTooltip(); yo.bindTooltip(txt, {permanent: true, direction: 'top', offset: [0, -12], pane: 'yoPane'}).openTooltip(); }
  else if (!txt && yo._yoTxt) { yo._yoTxt = ''; yo.unbindTooltip(); }
}
function yoQuita() { if (yo) { yo.remove(); yo = null; } if (yoAcc) { yoAcc.remove(); yoAcc = null; } }
function yoBoton() { const b = $('btnLocM'), on = YO_W != null || YO_PAUSA;
  b.classList.toggle('yoOn', on); b.classList.toggle('yoSig', on && YO_SIG);
  b.title = !on ? 'Dónde estoy (ubicación en directo)' : YO_SIG ? 'Siguiendo tu ubicación · pulsa para dejar de seguirla' : 'Volver a centrar el mapa en ti';
  b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', String(on));
  const f = $('btnLoc'); f.textContent = on ? '📍 Dejar de seguir mi ubicación' : '📍 Dónde estoy';
  f.title = on ? 'Quita el punto azul y deja de seguir tu posición' : 'Centra el mapa donde estás y te sigue mientras te mueves (no quita ningún punto)'; }
let YO_T0 = 0;
function yoBuscaFuera() { const b = $('yoBusca'); if (b.hidden) return; b.classList.add('fuera'); setTimeout(() => { b.hidden = true; b.classList.remove('fuera'); }, 450); }
function yoCierra(acc) { if (!yoAcc) return; const s = map.getSize(), r0 = Math.max(acc * 4, map.distance(map.containerPointToLatLng([0, s.y / 2]), map.containerPointToLatLng([s.x / 2, s.y / 2]))), t0 = performance.now(), D = 900;
  const paso = t => { if (!yoAcc) return; const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3), r = r0 + (acc - r0) * e;
    yoAcc.setRadius(r); yoAcc.setStyle({opacity: .3 + .7 * e, fillOpacity: .03 + .09 * e}); if (k < 1) requestAnimationFrame(paso); else yoAcc.setRadius(YO_ULT ? YO_ULT.acc : acc); };
  requestAnimationFrame(paso); }
function yoBien(pos) {
  const c = pos.coords, ll = L.latLng(c.latitude, c.longitude), acc = Math.max(0, c.accuracy || 0);
  // v2.83 (Rafael 2026-12-08 12:11): una posición muy imprecisa (> 3 km, la de red o la primera del GPS) llevaba el mapa a otro sitio
  // mientras el círculo de búsqueda seguía en el centro. Ahora no mueve el mapa ni quita la búsqueda hasta tener una buena (≤ 3 km)
  // o hasta 25 s (entonces se usa la que haya).
  if (!YO_N && acc > 3000 && Date.now() - YO_T0 < 25000) { YO_ULT = {ll, acc, t: Date.now()}; return; }
  try { valCerca(c.latitude, c.longitude, acc); } catch (e) {}   // v3.33: «¿Fuiste?» al pasar cerca (solo en el móvil)
  const pri = !YO_N++; yoBuscaFuera();
  yoPinta(ll, acc);
  if (pri) { estado(''); if ($('app').classList.contains('m-filtros')) ponModo('normal', false);
    const zz = acc > 2000 ? 13 : 15;   // v2.87 (Rafael 12:19): siempre se acerca a una distancia razonable (calle/pueblo), venga de donde venga   // v2.85: zoom según la precisión, y viaje suave (sin salto brusco)
    // v2.86 (Rafael 12:17 «más orgánico»): el círculo de búsqueda se desvanece, el mapa viaja hasta ti y el círculo azul de
    // precisión llega grande y se va cerrando sobre tu punto hasta su tamaño real.
    map.once('moveend', () => yoCierra(acc)); map.flyTo(ll, zz, {duration: 1.2}); if (yoAcc) yoAcc.setStyle({opacity: 0, fillOpacity: 0}); return; }
  if (!YO_SIG) return;
  const p = map.latLngToContainerPoint(ll), s = map.getSize();   // solo se mueve el mapa si te sales del centro (menos trabajo y sin tirones)
  if (Math.abs(p.x - s.x / 2) > s.x * .15 || Math.abs(p.y - s.y / 2) > s.y * .15) map.panTo(ll);
}
function yoMal(err) {
  if (err && err.code === 1) { yoPara(); return estado('No se ha podido obtener la ubicación (permiso denegado). Actívalo en los ajustes del navegador.'); }
  if (!YO_N) estado('Sin señal de ubicación todavía… sigue buscando.');
}
function yoArranca(primera) {
  if (!navigator.geolocation) return estado('Este navegador no da la ubicación.');
  if (primera) { YO_N = 0; YO_T0 = Date.now(); YO_ULT = null; }
  const gen = YO_GEN, vale = () => gen === YO_GEN && YO_W != null;
  YO_W = navigator.geolocation.watchPosition(pos => { if (gen === YO_GEN) yoBien(pos); }, err => { if (gen === YO_GEN) yoMal(err); }, {enableHighAccuracy: true, maximumAge: 5000, timeout: 30000});
  // v2.78 (Rafael 2026-12-08 12:02 «no sale ni mi posición ni el círculo»): el GPS fino puede tardar mucho bajo techo; se pide
  // además una posición aproximada rápida (red/wifi) para pintar algo enseguida, y si a los 12 s no hay nada se dice por qué.
  if (primera) { $('yoBusca').hidden = false;   // v2.79 (Rafael 12:03): círculo que se estrecha mientras busca, para que se vea que está trabajando
    try { navigator.geolocation.getCurrentPosition(pos => { if (!YO_N && vale()) yoBien(pos); }, () => {}, {enableHighAccuracy: false, maximumAge: 600000, timeout: 8000}); } catch (e) {}
    setTimeout(() => { if (!YO_N && vale() && YO_ULT && Date.now() - YO_ULT.t < 30000) yoBien({coords: {latitude: YO_ULT.ll.lat, longitude: YO_ULT.ll.lng, accuracy: YO_ULT.acc}}); }, 25500);
    setTimeout(() => { if (!YO_N && vale()) estado('Todavía sin ubicación: comprueba que la ubicación del móvil está activada y que esta web tiene permiso (candado junto a la dirección → Permisos → Ubicación).'); }, 12000); }
  yoBoton();
}
function yoPara() { YO_GEN++; yoBuscaFuera(); if (YO_W != null) navigator.geolocation.clearWatch(YO_W); YO_W = null; YO_SIG = false; YO_PAUSA = false; yoQuita(); yoBoton(); }
function yoPulsa(desdeMapa) {
  if (YO_W == null && !YO_PAUSA) { YO_SIG = true; LOC_MODO = 'ver'; estado('Buscando tu ubicación…'); yoArranca(true); return; }
  if (desdeMapa && !YO_SIG) { YO_SIG = true; if (YO_ULT) map.flyTo(YO_ULT.ll, YO_ULT.acc > 2000 ? 13 : 15, {duration: 1.2}); yoBoton(); return; }
  yoPara(); estado('Ubicación en directo desactivada.');
}
$('btnLoc').onclick = () => yoPulsa(false);
$('btnLocAlr').onclick = () => { if (YO_W != null && YO_ULT && Date.now() - YO_ULT.t < 30000) { LOC_MODO = 'alr'; ponCentro(YO_ULT.ll, 'donde estás'); return; } localiza('alr'); };
map.on('dragstart', () => { if (YO_SIG) { YO_SIG = false; yoBoton(); } });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (YO_W != null) { navigator.geolocation.clearWatch(YO_W); YO_W = null; YO_PAUSA = true; } }
  else if (YO_PAUSA) { YO_PAUSA = false; yoArranca(false); } });
map.on('locationfound', e => { estado(''); yoPinta(e.latlng, e.accuracy || 0);   // «Alrededor de mí» (una sola vez)
  if (LOC_MODO === 'alr') ponCentro(e.latlng, 'donde estás'); });
map.on('locationerror', () => estado('No se ha podido obtener la ubicación (permiso denegado o sin señal).'));

// ---------- sin cobertura: guardar la zona visible ----------
// Respeta la política de uso de las teselas de OpenStreetMap: máximo 400 teselas por zona y zoom ≤ 15.
// Para un mapa base completo sin cobertura está prevista una fase con teselas propias (PMTiles) (documentación interna en Drive).
const MAXT = 400;
function estado(t) { $('estado').textContent = t; delete $('estado').dataset.ampl; }
// v4.68: «radio ampliado a N km» deja de ser cierto en cuanto se cambia el radio o la chincheta.
function quitaAmpliado() { if ($('estado').dataset.ampl) estado(''); }
function teselas(b, z) { const n = 2 ** z, X = lo => Math.floor((lo + 180) / 360 * n),
  Y = la => { const r = la * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n); };
  const out = []; for (let x = X(b.getWest()); x <= X(b.getEast()); x++) for (let y = Y(b.getNorth()); y <= Y(b.getSouth()); y++) out.push(TILE.replace('{z}', z).replace('{x}', x).replace('{y}', y)); return out; }
// v2.53 (Rafael 2026-12-08 00:36): DESCARGAS DE MAPA QUITADAS del todo por ahora («Guardar zona», mapa base de España y el botón
// «⬇ Sin cobertura»). Se borra lo que ya hubiera guardado en el móvil para liberar espacio. Los PUNTOS siguen guardándose solos.
try { if ('caches' in window) ['teselas-v1', BASE_CACHE].forEach(n => caches.delete(n)); } catch (e) {}

// ---------- parkings marcados a mano (v1.14; v1.15: superior «s» o inferior «i») ----------
// Se guardan en este navegador; «Exportar mis parkings» da un CSV para pegarlo en la tabla online (Google Sheet) y que llegue a todos.
const MIOS_KEY = 'e056-parkings-v2';
let MIOS = {}; try { MIOS = JSON.parse(localStorage.getItem(MIOS_KEY) || 'null') || {};
  const v1 = JSON.parse(localStorage.getItem('e056-parkings-v1') || '{}') || {};   // los de la v1.14 eran un solo parking: pasan a «superior»
  Object.keys(v1).forEach(id => { if (!MIOS[id]) MIOS[id] = {n: v1[id].n, s: {la: v1[id].la, lo: v1[id].lo, f: v1[id].f}}; });
} catch (e) { MIOS = {}; }
const ORIG = {};
function guardaMios() { try { localStorage.setItem(MIOS_KEY, JSON.stringify(MIOS)); } catch (e) { estado('No se ha podido guardar en este navegador.'); } }
function aplicaMios() {
  P.forEach(p => { if (!(p.id in ORIG)) ORIG[p.id] = {ps: p.ps, pi: p.pi};
    const m = MIOS[p.id] || {};
    ['s', 'i'].forEach(k => { const c = k === 's' ? 'ps' : 'pi';
      p[c] = m[k] && m[k].x ? null : m[k] ? {la: m[k].la, lo: m[k].lo, a: !!m[k].sa, fu: `Marcado a mano en la web el ${m[k].f.slice(0, 10)}${m[k].sa ? ' [sin asignar]' : ''} (manda sobre la fuente)`} : ORIG[p.id][c]; }); });
}
function rehaz() { aplicaMios(); P.forEach((p, i) => { if (p.t === 'b' && p.apx && MK[i]) { const ic = vedado(p) ? icoVeda(icoTipo(p)) : icoTipo(p); if (MK[i].options.icon !== ic) { MK[i].setIcon(ic); MK[i]._vbase = icoTipo(p); } } });   // v3.95: amarillo fuera en cuanto hay parking
  for (const i in YP) pkAplica(YP[i]); aplicar(); }   // v3.77: también los pseudo-puntos de las capas aparte
let MARCANDO = null;
function avisoMarca(t) { $('marca').hidden = !t; $('marcaTxt').innerHTML = t || ''; }
// v1.25 (E-067, corrección de Rafael 2026-11-25 10:38): UN solo flujo. «📍 Marcar parking» pone un marcador POR DEFECTO en la posición
// GPS del móvil (si no hay GPS, en el parking actual o en el punto); se ARRASTRA con el dedo (o se toca el mapa) y «✔ Confirmar».
let MKPK = null;
const quitaMk = () => { if (MKPK) { map.removeLayer(MKPK); MKPK = null; } };
window.marcaParking = (id, k, otro) => {
  const p = pkP(id); if (!p) return; k = k || 's';
  const unoIc = !otro && pkUno(p) && p[k === 's' ? 'ps' : 'pi'];   // v3.75: el parking único se corrige como «P», sin flecha
  cierraFicha(); quitaMk(); MARCANDO = {id, k, otro: otro || null}; DESHACER = null;
  const x = otro ? null : p[k === 's' ? 'ps' : 'pi'], ini = x ? [x.la, x.lo] : [p.la, p.lo];
  MKPK = L.marker(ini, {draggable: true, autoPan: true, icon: L.divIcon({className: 'pk', html: `<span style="background:${PK[k].col};font-size:15px;padding:4px 7px">${unoIc ? 'P' : PK[k].ic}</span>`, iconSize: [36, 26], iconAnchor: [18, 13]}), zIndexOffset: 2000}).addTo(map);
  map.setView(ini, Math.max(map.getZoom(), 15));
  const txt = (g) => `${g} Arrastra el marcador <b>${unoIc ? 'P' : PK[k].ic}</b> con el dedo (o toca el mapa) hasta donde se aparca: <b>${unoIc ? 'parking' : nomPk(p, k)}</b> de «${esc(p.n)}»${otro && otro.alt ? ' (otro parking más: el que ya había se queda)' : otro && !otro.mal && !otro.sa ? ` (el que ya había pasará a ser el ${nomPk(p, k === 's' ? 'i' : 's')})` : ''}. <button type="button" data-on="confirmaPk">✔ Confirmar</button>`;
  // v4.02 (Rafael voz 2026-12-13 10:58): ya NO salta solo a tu GPS (te mandaba a 400 km): el marcador empieza en el parking actual o en el
  // punto, y el botón «📍 Mi ubicación» lo lleva a tu posición solo si lo pides.
  $('marcaX').textContent = 'Cancelar';
  // v4.04 (Rafael voz 2026-12-13 11:04): también se pueden ESCRIBIR coordenadas (mismos formatos que el buscador).
  const BTN_YO = ' <button type="button" data-on="pkMiUbic">📍 Mi ubicación</button><br><span class="pkCoord"><input id="pkCoordIn" type="text" autocomplete="off" placeholder="Coordenadas: 42.5307, 0.3963" style="width:62%;padding:5px"> <button type="button" data-on="pkCoordIr">Ir</button></span>';
  MARCANDO.txt = txt; MARCANDO.btn = BTN_YO;
  avisoMarca(txt((x ? 'Empieza en el parking actual.' : 'Empieza en el punto de la actividad.')) + BTN_YO);
  MKPK.on('dragstart', () => { MKPK.movido = true; });
};
// E-097 (v1.50): límite de distancia (línea recta) entre el parking y el punto de la actividad. Elegido con los datos de la tabla v44:
// barrancos máx. real 12,4 km (p99 4,4 km el superior y 7,8 km el inferior; el 21 km de Mortitx es un error de la fuente), cuevas 14,1 km
// (inicios de track del Espeleoclub Viana), refugios 7,1 km, ferratas 1,5 km (aproximaciones cortas). Margen por encima de lo razonable.
const PK_MAX_KM = {b: 15, c: 15, r: 15, f: 6, z: 3, n: 10, u: 10, tr: 15, rq: 15, al: 15};   // v3.77: escalada 3 km; nórdico y alpino 10 km; travesía, raquetas y alpinismo 15 km
const pkMax = p => PK_MAX_KM[p.t] || 15;
window.pkCoordIr = () => { const M = MARCANDO; if (!M || !MKPK) return; const p = pkP(M.id); const e = $('pkCoordIn'), q = e ? e.value : '', ll = leeCoord(q);
  if (!ll) { aviso('No entiendo esas coordenadas. Ejemplos: 42.5307, 0.3963 · 42,5307 0,3963 · 42°31\'50"N 0°23\'47"E', 5000); return; }
  MKPK.setLatLng(ll); MKPK.movido = true; map.setView(ll, Math.max(map.getZoom(), 16)); const d = p ? Math.round(map.distance(ll, [p.la, p.lo])) : 0;
  avisoMarca(M.txt(`⌨️ Puesto en las coordenadas escritas (a ${d >= 1000 ? (d / 1000).toFixed(1) + ' km' : d + ' m'} del punto${p && d > pkMax(p) * 1000 ? ` — ⛔ más de ${pkMax(p)} km: así no se podrá guardar` : ''}).`) + M.btn);
  const e2 = $('pkCoordIn'); if (e2) e2.value = q; };
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target && ev.target.id === 'pkCoordIn') { ev.preventDefault(); window.pkCoordIr(); } });
window.pkMiUbic = () => { const M = MARCANDO; if (!M || !MKPK) return; const p = pkP(M.id); if (!p) return;
  if (!navigator.geolocation) { avisoMarca(M.txt('Sin GPS en este móvil.')); return; }
  avisoMarca(M.txt('📡 Buscando tu GPS…'));
  navigator.geolocation.getCurrentPosition(pos => { if (MARCANDO !== M || !MKPK) return;
    const {latitude: la, longitude: lo, accuracy: ac} = pos.coords, d = Math.round(map.distance([la, lo], [p.la, p.lo]));
    MKPK.setLatLng([la, lo]); map.setView([la, lo], Math.max(map.getZoom(), 16));
    avisoMarca(M.txt(`📍 Puesto en tu GPS (±${Math.round(ac)} m, a ${d >= 1000 ? (d / 1000).toFixed(1) + ' km' : d + ' m'} del punto${d > pkMax(p) * 1000 ? ` — ⛔ más de ${pkMax(p)} km: así no se podrá guardar` : d > 5000 ? ' — ⚠ estás lejos' : ''}).`) + M.btn);
  }, () => { if (MARCANDO === M) avisoMarca(M.txt('No se pudo leer tu GPS.') + M.btn); }, {enableHighAccuracy: true, timeout: 20000, maximumAge: 0}); };
const pkLejos = (p, la, lo) => map.distance([la, lo], [p.la, p.lo]) > pkMax(p) * 1000;
const NOMT = {b: 'barrancos', c: 'cuevas', r: 'refugios', f: 'ferratas', z: 'escalada', n: 'esquí nórdico', u: 'esquí alpino', tr: 'esquí de travesía', rq: 'raquetas', al: 'alpinismo'};
const txtLejos = (p, la, lo) => `⛔ Demasiado lejos: ese parking está a ${(map.distance([la, lo], [p.la, p.lo]) / 1000).toFixed(1).replace('.', ',')} km de «${esc(p.n)}» y el máximo en ${NOMT[p.t] || 'esta actividad'} es ${pkMax(p)} km. Acércalo al sitio real.`;
window.confirmaPk = () => { if (!MARCANDO || !MKPK) return; const {id, k} = MARCANDO, ll = MKPK.getLatLng(), p = pkP(id);
  if (p && pkLejos(p, ll.lat, ll.lng)) { estado(txtLejos(p, ll.lat, ll.lng).replace(/<[^>]+>/g, '')); avisoMarca(txtLejos(p, ll.lat, ll.lng) + ' <button type="button" data-on="confirmaPk">✔ Confirmar</button>'); return; }   // no se guarda: el marcador sigue para moverlo
  const otro = MARCANDO.otro; MARCANDO = null; quitaMk();
  if (otro && otro.alt && p) { avisoMarca(''); confirma({tipo: 'parking', id_actividad: id, tipo_actividad: tipoAct(p), ...(p.yo ? {capa: pkCapa(p)} : {}), nombre_actividad: p.n, k, alternativo: true,
    parking: 'Parking alternativo (' + PKNOM(p, k) + ')', la: +ll.lat.toFixed(6), lo: +ll.lng.toFixed(6), nota: 'otro parking más; el que ya había sigue siendo válido', dist_al_punto_m: Math.round(map.distance([ll.lat, ll.lng], [p.la, p.lo]))}, [p.la, p.lo]); return; }
  guardaPk(id, k, ll.lat, ll.lng, '');
  setTimeout(() => { if (MIOS[id] && MIOS[id][k]) proponParking(id, k); }, 250);   // v4.07: directo a «Revisa antes de enviar» (Enviar o Guardar en la lista)
  if (otro && p) {   // v3.75: el parking que ya había pasa a la otra posición, sin moverse de sitio
    const o = k === 's' ? 'i' : 's', antesO = MIOS[id] && MIOS[id][o] ? {...MIOS[id][o]} : null;
    MIOS[id][o] = otro.mal ? {la: otro.la, lo: otro.lo, f: new Date().toISOString(), mv: 1, x: 1} : {la: otro.la, lo: otro.lo, f: new Date().toISOString(), mv: 1, ...(otro.sa ? {sa: 1} : {})};
    if (otro.sa) MIOS[id][k].sa = 1;   // «No lo sé»: los dos sin asignar
    guardaMios(); rehaz();
    if (DESHACER) { DESHACER.o = o; DESHACER.antesO = antesO; }
    avisoMarca(`✅ «${esc(p.n)}»: ${otro.mal ? `nuevo <b>${nomPk(p, k)}</b> guardado y el que había, marcado como mal (se propone quitarlo)` : otro.sa ? 'los dos parkings guardados sin asignar (opción 1 y 2)' : `el nuevo como <b>${nomPk(p, k)}</b> y el que había como <b>${nomPk(p, o)}</b>`} (en este móvil). <button type="button" data-on="proponParking" data-a="${encA(id, k)}">📤 Enviar propuesta</button> <button type="button" data-on="deshacerPk">↩ Deshacer</button>`);
    pkFicha(p); } };
// v3.75 (Rafael 2026-12-12 10:22): «➕ Añadir otro parking» en un barranco con un solo parking. Se elige si el nuevo es el de arriba o el de abajo;
// el que ya había pasa a la otra posición (mismo sitio). Va como UNA propuesta (el nuevo + «tambien»: el que había, reasignado).
window.otroParking = id => { const p = pkP(id); if (!p) return; cierraFicha();
  avisoMarca(`➕ Otro parking para «${esc(p.n)}». ¿El nuevo es el de arriba o el de abajo? <button type="button" data-on="otroPk" data-a="${encA(id, 's')}">⬆ El de arriba (inicio)</button> <button type="button" data-on="otroPk" data-a="${encA(id, 'i')}">⬇ El de abajo (salida)</button>`);
  $('marcaX').textContent = 'Cancelar'; };
document.addEventListener('change', e => { const c = e.target; if (c && c.classList && c.classList.contains('pkdup')) { const b = c.closest('.pkr') && c.closest('.pkr').querySelector('.pkdupb'); if (b) b.hidden = !c.checked; } });
window.asignaPk = (id, k, d) => { const p = pkP(id); if (!p || !p.ps || !p.pi) return;
  const este = p[k === 's' ? 'ps' : 'pi'], otro = p[k === 's' ? 'pi' : 'ps'], o = d === 's' ? 'i' : 's', f = new Date().toISOString();
  DESHACER = {id, k: d, antes: MIOS[id] && MIOS[id][d] ? {...MIOS[id][d]} : null, o, antesO: MIOS[id] && MIOS[id][o] ? {...MIOS[id][o]} : null};
  MIOS[id] = MIOS[id] || {n: p.n}; MIOS[id][d] = {la: este.la, lo: este.lo, f}; MIOS[id][o] = {la: otro.la, lo: otro.lo, f, mv: 1};
  guardaMios(); rehaz();
  avisoMarca(`✅ Asignados en «${esc(p.n)}»: <b>${nomPk(p, d)}</b> y <b>${nomPk(p, o)}</b> (en este móvil). <button type="button" data-on="proponParking" data-a="${encA(id, d)}">📤 Enviar propuesta</button> <button type="button" data-on="deshacerPk">↩ Deshacer</button>`);
  $('marcaX').textContent = 'Cerrar'; pkFicha(p); };
// v3.76b (Rafael 12:35): NO se da por hecho que el que había sea el contrario: se pregunta. «Sí» → pasa al contrario; «No lo sé» → los dos quedan SIN ASIGNAR (opción 1 / 2).
window.otroPk = (id, k) => { const p = pkP(id); if (!p) return;
  const ex = p.ps || p.pi; if (!ex || (p.ps && p.pi)) return marcaParking(id, k);
  const o = k === 's' ? 'i' : 's';
  avisoMarca(`El nuevo será el <b>${nomPk(p, k)}</b>. ¿El parking que ya había es el <b>${nomPk(p, o)}</b>? <button type="button" data-on="otroPkSi" data-a="${encA(id, k)}">✔ Sí</button> <button type="button" data-on="otroPkMal" data-a="${encA(id, k)}">✖ No, está mal</button> <button type="button" data-on="otroPkNs" data-a="${encA(id, k)}">🤷 No lo sé</button> <button type="button" data-on="otroPkAlt" data-a="${encA(id, k)}">➕ Es otro parking más</button>`);
  $('marcaX').textContent = 'Cancelar'; };
window.otroPkSi = (id, k) => { const p = pkP(id), ex = p && (p.ps || p.pi); if (ex) marcaParking(id, k, {la: ex.la, lo: ex.lo}); };
// «No, está mal»: el que había no es ningún parking de este barranco → se propone quitarlo y queda solo el nuevo
window.otroPkMal = (id, k) => { const p = pkP(id), ex = p && (p.ps || p.pi); if (ex) marcaParking(id, k, {la: ex.la, lo: ex.lo, mal: 1}); };
// «Es otro parking más»: el que había sigue igual; el nuevo va como propuesta de parking ALTERNATIVO (la tabla solo tiene dos huecos: lo decide la revisión)
window.otroPkAlt = (id, k) => { const p = pkP(id), ex = p && (p.ps || p.pi); if (ex) marcaParking(id, k, {la: ex.la, lo: ex.lo, alt: 1}); };
window.otroPkNs = (id, k) => { const p = pkP(id), ex = p && (p.ps || p.pi); if (ex) marcaParking(id, k, {la: ex.la, lo: ex.lo, sa: 1}); };
$('marcaX').onclick = () => { MARCANDO = null; quitaMk(); DESHACER = null; avisoMarca(''); $('marcaX').textContent = 'Cancelar'; };
// v1.25 (E-067): guardar con «↩ Deshacer».
const nomPk = (p, k) => p.t === 'b' ? PK[k].t.toLowerCase() : p.t === 'f' ? (k === 's' ? 'parking de inicio' : 'parking de fin') : 'parking';
let DESHACER = null;
function guardaPk(id, k, la, lo, como) { setTimeout(() => { try { lotePinta(); } catch (e) {} }, 0);
  const p = pkP(id); if (!p) return;
  DESHACER = {id, k, antes: MIOS[id] && MIOS[id][k] ? {...MIOS[id][k]} : null};
  MIOS[id] = MIOS[id] || {n: p.n}; MIOS[id][k] = {la: +(+la).toFixed(6), lo: +(+lo).toFixed(6), f: new Date().toISOString()};
  guardaMios(); rehaz();
  avisoMarca(`✅ Guardado el <b>${nomPk(p, k)}</b> de «${esc(p.n)}» (en este móvil). <button type="button" data-on="proponParking" data-a="${encA(id, k)}">📤 Enviar propuesta</button> <button type="button" data-on="deshacerPk">↩ Deshacer</button>`);
  $('marcaX').textContent = 'Cerrar';
  estado('Para que llegue a todos: «📤 Enviar propuesta» (se revisa antes de publicarse).');
  pkFicha(p);   // E-087: vuelve a abrir su ficha (panel propio)
}
let DESHACER_O = null;
window.deshacerPk = () => { if (!DESHACER) return; const {id, k, antes} = DESHACER; DESHACER_O = DESHACER.o ? {o: DESHACER.o, antesO: DESHACER.antesO} : null; DESHACER = null;
  if (antes) { MIOS[id] = MIOS[id] || {}; MIOS[id][k] = antes; } else if (MIOS[id]) { delete MIOS[id][k]; if (!MIOS[id].s && !MIOS[id].i) delete MIOS[id]; }
  const {o, antesO} = DESHACER_O || {}; DESHACER_O = null;
  if (o) { if (antesO) { MIOS[id] = MIOS[id] || {}; MIOS[id][o] = antesO; } else if (MIOS[id]) { delete MIOS[id][o]; if (!MIOS[id].s && !MIOS[id].i) delete MIOS[id]; } }
  guardaMios(); rehaz(); avisoMarca(''); $('marcaX').textContent = 'Cancelar'; estado('Deshecho: el parking vuelve a como estaba.'); };
map.on('click', e => { if (!MARCANDO || !MKPK) return; MKPK.movido = true; MKPK.setLatLng(e.latlng); });
window.quitaParking = (id, k) => { if (MIOS[id]) { delete MIOS[id][k]; if (!MIOS[id].s && !MIOS[id].i) delete MIOS[id]; } guardaMios(); rehaz(); verFicha(id); estado('Parking marcado quitado (vuelve el de la fuente, si lo hay).'); };
// v2.59 (Rafael 2026-12-08 09:55): botón «Exportar mis parkings (CSV)» quitado de la web; la función queda por si se lleva al panel.
if ($('btnExp')) $('btnExp').onclick = () => {
  const ids = Object.keys(MIOS); if (!ids.length) return estado('Aún no has marcado ningún parking.');
  const q = v => '"' + String(v ?? '').replace(/"/g, '""') + '"', filas = [];
  ids.forEach(i => ['s', 'i'].forEach(k => { const x = MIOS[i][k]; if (x) filas.push([i, MIOS[i].n, k === 's' ? 'superior' : 'inferior', x.la, x.lo, 'Marcado a mano en la web (Rafael)', x.f].map(q).join(',')); }));
  const csv = 'id,nombre,parking,parking_lat,parking_lon,parking_fuente,fecha\n' + filas.join('\n') + '\n';
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv'}));
  a.download = `parkings-marcados-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  estado(`${filas.length} parkings exportados.`);
};
$('verP').addEventListener('change', () => pintaParkings(VIS));

// ---------- E-088 (v1.45): TRES VISTAS — mapa y filtros · solo mapa (pantalla completa) · solo filtros ----------
// Botón siempre visible abajo a la izquierda; se recuerda la última vista en este dispositivo. «Solo mapa» pide además la pantalla
// completa del navegador si lo permite (en iPhone no: solo se ocultan los filtros).
const VISTA_KEY = 'e056-vista';
function ponModo(m, gesto) {
  if (m !== 'filtros') m = 'mapa';   // v2.36: solo dos caras, mapa (al abrir) y filtros; «normal» de antes = mapa
  const app = $('app'); app.classList.toggle('m-mapa', m === 'mapa'); app.classList.toggle('m-filtros', m === 'filtros');
  if (m === 'mapa' && CEN && app.classList.contains('m-filtros') === false) setTimeout(() => { try { if (CEN && !document.querySelector('.pkpop')) pickBurbuja(); } catch (e) {} }, 700);   // v2.73: al volver al mapa con chincheta, vuelve su burbuja
  document.body.className = 'v-' + m;
  document.querySelectorAll('#modos button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
  try { localStorage.setItem(VISTA_KEY, m); } catch (e) {}
  if (m === 'filtros') { try { filFlechas(); } catch (e) {} }
  setTimeout(() => { map.invalidateSize(); if (m === 'mapa' && typeof ALR_PEND !== 'undefined' && ALR_PEND) { ALR_PEND = false; alrEncaja(); }
    else if (m === 'mapa' && typeof GEO_PEND !== 'undefined' && GEO_PEND) { GEO_PEND = false; FIL_CAMBIO = false; if (GS) geoEncuadra(); }
    else if (m === 'mapa' && typeof FIL_CAMBIO !== 'undefined' && FIL_CAMBIO) { FIL_CAMBIO = false; if (!CEN && !GS) setTimeout(() => { try { encuadraGrueso(); } catch (e) { console.warn('encuadre', e); } }, 60); } }, 80);   // v2.45 / v2.47
}
document.querySelectorAll('#modos button').forEach(b => b.addEventListener('click', () => ponModo(b.dataset.m, true)));
document.addEventListener('fullscreenchange', () => setTimeout(() => map.invalidateSize(), 80));
ponModo('mapa', false);   // v2.36: al abrir, siempre solo el mapa

// ---------- E-094 (v1.47): BUSCADOR GENERAL siempre visible encima del mapa (también en «solo mapa») ----------
// Busca en nombre, zona (río, sierra…), municipio, provincia y comunidad; sin tildes ni mayúsculas y con erratas (1 letra en palabras de
// 4–6, 2 en las de 7 o más). Sugerencias con el icono y el color del tipo; al elegir: centra el mapa y abre la ficha. Si se busca un
// PUEBLO (municipios sacados de la columna «zona» de los propios datos, sin servicios externos: funciona sin cobertura), centra el
// mapa allí y enseña lo cercano con «Buscar alrededor» (25 km). Agua y vaciados entran solo si su capa está encendida.
const fold = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ]+/g, ' ').trim();
const BICO = {b: '🏞', f: '🧗', c: '🕳', p: '🚐', r: '🏠', n: '🎿', u: '⛷', a: '💧', v: '🚽', l: '📍', m: '⛰', y: '🛖', h: '🚿', z: '🧗'};
const BNOM = {b: 'Barranco', f: 'Ferrata', c: 'Cueva', p: 'Pernocta', r: 'Refugio', n: 'Esquí nórdico', u: 'Esquí alpino', a: 'Agua', v: 'Vaciado', l: 'Pueblo / lugar'};
let BI = [], BL = [];   // BI: índice de actividades; BL: lugares (municipios) con su centro
function muniDe(z) { const s = String(z || '').split(/\s*[,(]\s*/)[0].trim(); return s.length >= 3 ? s : ''; }
function indiceBusca() {
  BI = P.map((p, i) => { const n = fold(p.n), r = fold([p.z, p.pr, p.cc].join(' ')); return {i, n, r, w: (n + ' ' + r).split(' ').filter(Boolean)}; });
  const g = {}; P.forEach(p => { const m = muniDe(p.z); if (!m || String(p.pr).split('/').concat(p.cc).some(x => fold(x) === fold(m))) return;   // la provincia o la comunidad no son un pueblo
    const k = fold(m) + '|' + fold(p.pr); const x = g[k] || (g[k] = {m, pr: p.pr, cc: p.cc, la: 0, lo: 0, n: 0}); x.la += p.la; x.lo += p.lo; x.n++; });
  BL = Object.values(g).map(x => ({m: x.m, pr: x.pr, cc: x.cc, la: x.la / x.n, lo: x.lo / x.n, n: x.n, f: fold(x.m), w: fold(x.m).split(' ')}));
  if (LUG.length) unirLugares();
}
// Pueblos y ciudades de España de OpenStreetMap (lugares.json, ~0,3 MB, se baja al tocar el buscador y queda guardado sin cobertura).
const LUG_URL = 'lugares.json'; let LUG = [], LUGCARGA = null;
function cargaLugares() {
  if (LUGCARGA) return LUGCARGA;
  LUGCARGA = (async () => { let txt;
    try { const r = await fetch(LUG_URL, {cache: 'no-cache'}); if (!r.ok) throw new Error(r.status); txt = await r.clone().text();
      if ('caches' in window) caches.open('datos-v1').then(c => c.put(LUG_URL, r)).catch(() => {}); }
    catch (e) { const c = await caches.match(LUG_URL).catch(() => null) || await caches.match(new URL(LUG_URL, location.href).href).catch(() => null);
      if (!c) { LUGCARGA = null; return false; } txt = await c.text(); }
    LUG = JSON.parse(txt).rows.filter(r => paisVisible(r[0], r[1])); if (BI.length) unirLugares(); return true; })();   // J5: solo países visibles
  return LUGCARGA;
}
function unirLugares() {   // los de OSM mandan; de los sacados de «zona» se quitan los que ya están (mismo nombre a < 60 km)
  const osm = LUG.map(r => ({m: r[2], la: r[0], lo: r[1], n: 0, osm: r[3], f: fold(r[2]), w: fold(r[2]).split(' ')}));
  const porNom = {}; osm.forEach(o => (porNom[o.f] = porNom[o.f] || []).push(o));
  BL = BL.filter(l => !l.osm && !(porNom[l.f] || []).some(o => distKm(o.la, o.lo, l.la, l.lo) < 60)).concat(osm);
}
function provCerca(l) { if (l.pr) return l.pr; let best = null, bd = 1e9;   // provincia del punto del mapa más cercano (solo para enseñarla)
  for (const p of P) { const d = Math.abs(p.la - l.la) + Math.abs(p.lo - l.lo); if (d < bd) { bd = d; best = p; } }
  l.pr = best ? best.pr : ''; return l.pr; }
function lev(a, b, max) {   // distancia de edición con corte
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const cur = [i]; let mn = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < mn) mn = cur[j]; }
    if (mn > max) return max + 1; prev = cur; }
  return prev[b.length];
}
// Puntuación de una palabra buscada frente a las palabras de un elemento: 3 empieza igual, 2 la contiene, 1 con errata, 0 nada.
function puntoPal(t, ws) { let best = 0;
  for (const w of ws) { if (w === t) return 5; if (w.startsWith(t)) best = Math.max(best, 3); if (t.length >= 3 && w.includes(t)) best = Math.max(best, 2);
    else if (best < 2 && t.length >= 4 && !w.startsWith(t)) { const max = t.length >= 7 ? 2 : 1, pre = w.slice(0, t.length); const d = Math.min(lev(t, pre, max), lev(t, w, max)); if (d <= max) best = Math.max(best, 1 + (max - d) * .4); } }
  return best; }
// Palabras vacías (no cuentan si hay otras) y palabras de TIPO («barranco vero», «cueva valporquero»): filtran por tipo, no por nombre.
const BVAC = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'd', 'l', 'en', 'a', 'al', 'o']);
const BTIPO = {barranco: 'b', barrancos: 'b', canon: 'b', canones: 'b', barranc: 'b', cueva: 'c', cuevas: 'c', sima: 'c', simas: 'c', torca: 'c', cavidad: 'c', cova: 'c', grotte: 'c',
  ferrata: 'f', ferratas: 'f', via: 'f', camping: 'p', area: 'p', autocaravanas: 'p', pernocta: 'p', furgo: 'p', refugio: 'r', refugios: 'r', refuge: 'r', fuente: 'a', agua: 'a', vaciado: 'v', ducha: 'h', duchas: 'h', escalada: 'z', escuela: 'z', escalar: 'z', sector: 'z', boulder: 'z', bloque: 'z', nordico: 'n', fondo: 'n', nordique: 'n', nordic: 'n', alpino: 'u', alpin: 'u', pistas: 'u', downhill: 'u'};   // v3.42: n esquí nórdico   // v1.84: h duchas, z escalada
function busca(qr, lim = 12) {
  const q = fold(qr), t0 = q.split(' ').filter(Boolean); if (!t0.length || q.length < 2) return [];
  const ts = t0.filter(t => !BVAC.has(t)).length ? t0.filter(t => !BVAC.has(t)) : t0;
  const tip = ts.filter(t => BTIPO[t]), nom = ts.filter(t => !BTIPO[t]).length ? ts.filter(t => !BTIPO[t]) : ts;   // solo «sima»: busca por nombre
  const sinTipo = !tip.length || tip.length === ts.length;   // sin palabras de tipo, o solo de tipo («sima»): todo por nombre
  const out = [];
  // v4.56: «Olhos de Água do Anços», «Cueva Vía…»: si TODO lo escrito está en el nombre, la palabra de tipo no descarta.
  const porNombre = (ws, tt) => ts.every(t => BTIPO[t] === tt || puntoPal(t, ws));   // v4.59
  for (const e of BI) { const cer = P[e.i].t === 'c' && cvP(P[e.i]).cc; if (P[e.i].si && !cer && !$('sinInfo').checked) continue; if (P[e.i].t === 'c' && !cer && $('soloDep').checked && sinInteres(P[e.i])) continue;   // v1.97   // E-114a
    const pt = P[e.i].t; let s = 0, ok = true;
    if (!sinTipo) { if (tip.some(t => BTIPO[t] !== pt)) { if (!porNombre(e.w, pt)) continue; } else s += 2 * tip.length; }
    for (const t of nom) { const v = puntoPal(t, e.w); if (!v) { ok = false; break; } s += v; }
    if (!ok) continue; if (e.n === q) s += 20; else if (e.n.startsWith(q)) s += 10; else if (e.n.includes(q)) s += 6;
    if (nom.every(t => e.n.split(' ').some(w => w.startsWith(t)))) s += 4;
    out.push({s, k: 'p', i: e.i}); }
  if (sinTipo) for (const l of BL) { let s = 0, ok = true; for (const t of nom) { const v = puntoPal(t, l.w.concat(fold(l.pr).split(' '))); if (!v) { ok = false; break; } s += v; }
    if (!ok) continue; if (l.f === q) s += 25; else if (l.f.startsWith(q)) s += 12; out.push({s: s + (l.osm === 'c' ? 2 : l.osm === 't' ? 1 : Math.min(3, l.n / 20)), k: 'l', l}); }
  const XS = vals('cap');
  if (XS.size && X.length) X.forEach((x, j) => { if (!x.n || !XS.has(xCap(x.k))) return; const n = fold(x.n);
    if (!sinTipo && tip.some(t => BTIPO[t] !== (x.k === 'v' ? 'v' : x.k === 'h' ? 'h' : 'a'))) return;
    let s = 0; for (const t of nom) { const v = puntoPal(t, n.split(' ')); if (!v) return; s += v; } out.push({s: s - 1, k: 'x', j}); });
  const YS = vals('cy');   // E-101: montaña y refugios libres, solo si su capa está encendida
  const OCB = euOn() && vals('t').has('b');   // E-114b
  const ZF2 = zFil();   // v3.43: el buscador respeta los filtros de escalada
  if ((YS.size || OCB) && Y.length) Y.forEach((y, j) => { if (!y.n || (y.y === 'b' ? !OCB : !YS.has(y.y === 'n' ? 'm' : y.y)) || (y.y === 'z' && y.oc && !($('escSin') && $('escSin').checked)) || (y.y === 'z' && ZF2 && !zPasa(y, ZF2))) return; const n = fold(y.n + ' ' + (y.ma || '') + (y.y === 'b' ? ' ' + y.cc : '') + (y.y === 'z' ? ' ' + (y.zn || '') + ' ' + (y.ne || '') : ''));
    if (!sinTipo && tip.some(t => !((y.y === 'r' && BTIPO[t] === 'r') || (y.y === 'b' && BTIPO[t] === 'b') || (y.y === 'z' && BTIPO[t] === 'z')))) return;
    let s = 0; for (const t of nom) { const v = puntoPal(t, n.split(' ')); if (!v) return; s += v; } out.push({s: s - 1, k: 'y', j}); });
  if (YEUN && YS.size && !GS) for (const e of YEUN) {   // E-115 F1b-2: montaña y refugios de fuera de España aún sin bajar
    const r = e.r; if (!YS.has(r[3]) || (r[3] === 'm' ? YEU.celdas[r[4]] : YEU.ri)) continue;   // lo ya bajado sale arriba (en Y)
    if (r[3] === 'm' && !vals('ym').has(r[6][0]) && ![...r[6]].some(g => vals('ym').has(g))) continue;
    if (!sinTipo && tip.some(t => !(r[3] === 'r' && BTIPO[t] === 'r'))) continue;
    let s = 0, ok = true; for (const t of nom) { const v = puntoPal(t, e.w); if (!v) { ok = false; break; } s += v; } if (!ok) continue;
    if (e.n === q) s += 20; else if (e.n.startsWith(q)) s += 10; else if (e.n.includes(q)) s += 6;
    out.push({s: s - 1.2, k: 'ye', r}); }
  if (EUN && !GS) { const F = euFiltro();   // E-124: fuera de España, con los mismos filtros y palabras de tipo
    for (const e of EUN) { const r = e.r, bt = EUB[r[3]]; if (!sinTipo && tip.some(t => BTIPO[t] !== bt) && !porNombre(e.w, bt)) continue;
      let s = 0, ok = true; for (const t of nom) { const v = puntoPal(t, e.w); if (!v) { ok = false; break; } s += v; } if (!ok) continue;
      if (e.n === q) s += 20; else if (e.n.startsWith(q)) s += 10; else if (e.n.includes(q)) s += 6;
      const okF = 'fkav'.includes(r[3]) ? true : F.cls(r[3]);   // K y pago no van en nombres.json: se miran al abrir
      out.push({s: s - (okF === false ? 3 : 0) - .5, k: 'e', r}); } }
  if (AVF && AVF.alias) { const vis = new Set();   // v3.16: también por el nombre que usa la fuente
    for (const k in AVF.alias) { const v = AVF.alias[k], kk = v[1] + ',' + v[2]; if (vis.has(kk)) continue; const n = fold(v[0]);
      let s = 0, ok = true; for (const t of nom) { const x = puntoPal(t, n.split(' ')); if (!x) { ok = false; break; } s += x; } if (!ok) continue;
      vis.add(kk); out.push({s: s - .8, k: 'al', a: v}); } }
  // A igual puntuación, primero lo más cercano al centro del mapa (y los lugares antes que las actividades).
  const c = map.getCenter(), ll = r => r.k === 'p' ? [P[r.i].la, P[r.i].lo] : r.k === 'l' ? [r.l.la, r.l.lo] : r.k === 'y' ? [Y[r.j].la, Y[r.j].lo] : r.k === 'e' || r.k === 'ye' ? [r.r[1], r.r[2]] : r.k === 'al' ? [r.a[1], r.a[2]] : [X[r.j].la, X[r.j].lo];
  out.forEach(r => { const [la, lo] = ll(r); r.d = distKm(c.lat, c.lng, la, lo); });
  out.sort((a, b) => b.s - a.s || (b.k === 'l') - (a.k === 'l') || a.d - b.d);
  return out.slice(0, lim);
}
const Bsel = {res: [], act: -1};
// v4.00 (Rafael voz 2026-12-13 10:36): buscar por COORDENADAS GPS («42.5307, 0.39632», «42,5307 0,39632», «42°31'50"N 0°23'47"E»,
// enlaces de Google Maps con @lat,lon o q=lat,lon): sale la primera fila «📍 Ir a las coordenadas» y muestra lo que hay alrededor (parkings incluidos).
function leeCoord(q) {
  q = String(q || '').trim(); if (!q) return null;
  const ok = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a) <= 90 && Math.abs(b) <= 180 && !(a === 0 && b === 0) ? [a, b] : null;
  let m = q.match(/[@=](-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/); if (m) return ok(+m[1], +m[2]);
  const dms = /(\d{1,3})\s*°\s*(?:(\d{1,2}(?:[.,]\d+)?)\s*['′’]\s*)?(?:(\d{1,2}(?:[.,]\d+)?)\s*(?:["″”]|'')\s*)?([NSEOW])/gi; const v = [];
  while ((m = dms.exec(q)) && v.length < 2) { let x = +m[1] + (+(m[2] || '0').replace(',', '.')) / 60 + (+(m[3] || '0').replace(',', '.')) / 3600; if (/[SOW]/i.test(m[4])) x = -x; v.push({x, ns: /[NS]/i.test(m[4])}); }
  if (v.length === 2) return v[0].ns ? ok(v[0].x, v[1].x) : ok(v[1].x, v[0].x);
  m = q.match(/^(-?\d{1,2}(?:\.\d+)?)\s*[NS]?\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)\s*[EOW]?$/i); if (m && /\./.test(q)) { let a = +m[1], b = +m[2]; if (/S/i.test(q)) a = -Math.abs(a); if (/[OW]\s*$/i.test(q)) b = -Math.abs(b); return ok(a, b); }
  m = q.match(/^(-?\d{1,2},\d+)\s*[;\s]\s*(-?\d{1,3},\d+)$/); if (m) return ok(+m[1].replace(',', '.'), +m[2].replace(',', '.'));
  return null;
}
function filaBusca(r, idx) {
  let ico, col, tit, sub;
  if (r.k === 'll') { ico = '📍'; col = '#e53935'; tit = r.ll[0].toFixed(5) + ', ' + r.ll[1].toFixed(5); sub = 'Coordenadas GPS · ir y ver parkings y sitios alrededor'; }
  else if (r.k === 'p') { const p = P[r.i]; ico = BICO[p.t]; col = color(p); tit = p.n || '(sin nombre)'; sub = BNOM[p.t] + ' · ' + (p.z || p.pr); }
  else if (r.k === 'l') { ico = BICO.l; col = '#e53935'; tit = r.l.m; sub = ({c: 'Ciudad', t: 'Pueblo', v: 'Pueblo'}[r.l.osm] || 'Lugar') + ' · ' + provCerca(r.l) + ' · ver lo cercano'; }
  else if (r.k === 'y' && Y[r.j].y === 'z') { const y = Y[r.j]; ico = BICO.z; col = y.oc ? '#9e9e9e' : YCOL[y.c]; tit = y.n; sub = (y.mmg ? 'Zona de escalada' : y.c2c ? 'Escuela de escalada (Camptocamp)' : 'Zona de escalada (OpenStreetMap)') + (y.zn ? ' · ' + y.zn : '') + ' · ' + y.pr + zRegLista(y); }   // v3.38: aviso de regulación en la lista   // v1.84
  else if (r.k === 'y' && Y[r.j].y === 'n') { const y = Y[r.j]; ico = BICO.m; col = YCOL[y.c]; tit = y.n; sub = y.tp[0].toUpperCase() + y.tp.slice(1) + ' (OpenStreetMap) · ' + y.pr; }   // v1.86
  else if (r.k === 'y') { const y = Y[r.j]; ico = BICO[y.y === 'm' ? 'm' : 'y']; col = y.y === 'm' ? YCOL[y.c] : '#ad1457'; tit = y.n; sub = (y.y === 'm' ? [...y.gg].map(g => YGN[g]).join(' / ') : 'Refugio libre') + ' · ' + y.pr; }
  else if (r.k === 'e') { const t = r.r[3]; ico = BICO[EUB[t] === 'm' ? 'm' : EUB[t]]; col = t === 'c' ? CUEVA : t === 'r' || t === 'l' ? REFU : t === 'v' ? XK.v.c : t === 'k' ? PCOL.cam : t === 'a' ? PCOL.ac : COL.gris;
    tit = r.r[0]; sub = EUT[t] + ' · ' + 'fuera de España'; }
  else if (r.k === 'ye') { const m = r.r[3] === 'm'; ico = BICO[m ? 'm' : 'y']; col = m ? YCOL[r.r[7]] : '#ad1457'; tit = r.r[0];
    sub = (m ? [...r.r[6]].map(g => YGN[g]).join(' / ') + ' (Camptocamp)' : (RTP[r.r[6]] || 'Refugio') + ' (Refuges.info)') + ' · fuera de España'; }   // E-115 F1b-2
  else if (r.k === 'al') { ico = '🔎'; col = '#607d8b'; tit = r.a[0]; sub = 'En el mapa como «' + r.a[3] + '»'; }
  else { const x = X[r.j]; ico = BICO[x.k === 'v' ? 'v' : x.k === 'h' ? 'h' : 'a']; col = XK[x.k].c; tit = x.n; sub = XK[x.k].n + ' · ' + x.pr; }
  return `<div class="bres${idx === Bsel.act ? ' act' : ''}" role="option" data-n="${idx}"><span class="bico" style="background:${col}">${ico}</span><span class="btx"><b>${esc(tit)}</b><small>${esc(sub)}</small></span></div>`;
}
// v4.73 (GZ 314): búsqueda sin resultados por «Solo interés deportivo»: se avisa, sin cambiar el filtro.
let DEPN = null, DEP_T = null;   // nombres de las cuevas «sin interés» que aún no están cargadas
async function ocultasPorDep(q) {
  const cb = $('soloDep'); if (!cb.checked) return false;
  cb.checked = false; let n = 0; try { n = busca(q).length; } finally { cb.checked = true; }
  if (n) return true;
  const t0 = fold(q).split(' ').filter(t => t && !BVAC.has(t)), ts = t0.filter(t => !BTIPO[t]);
  if (!extraHay() || !ts.length || t0.some(t => BTIPO[t] && BTIPO[t] !== 'c')) return false;
  if (!DEPN) { const js = await Promise.all(TROZOS.ix.extra.map(t => trozoLee(t.f))); if (js.some(j => !j)) return false;
    const l = []; js.forEach(j => { const C = j.c; for (let i = 0; i < j.n; i++) if (C.nd && C.nd[i] && !(C._si && C._si[i])) l.push(fold([C.nombre && C.nombre[i], C.zona && C.zona[i], C.prov && C.prov[i], C.ccaa && C.ccaa[i]].join(' ')).split(' ')); }); DEPN = l; }
  return DEPN.some(w => ts.every(t => puntoPal(t, w)));
}
function avisaOcultas(q) { clearTimeout(DEP_T); if (Bsel.res.length || fold(q).length < 3) return;
  DEP_T = setTimeout(() => ocultasPorDep(q).then(si => { if (si && $('bq').value === q && !Bsel.res.length) $('bres').innerHTML = '<div class="bnada"><small>Hay resultados ocultos por el filtro «Solo interés deportivo».</small></div>'; }), 500); }
function pintaBusca() {
  const q = $('bq').value, box = $('bres');
  if (q.trim() && extraFalta()) extraCarga().then(ok => { if (ok && $('bq').value) pintaBusca(); });   // v3.36: con las ocultas a la vista, el buscador las espera
  Bsel.res = busca(q); { const ll = leeCoord(q); if (ll) Bsel.res.unshift({k: 'll', ll}); } if (Bsel.act >= Bsel.res.length) Bsel.act = -1;
  $('bx').hidden = !q;
  if (!q.trim() || fold(q).length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  box.innerHTML = Bsel.res.length ? Bsel.res.map(filaBusca).join('') : '<div class="bnada"><small>Nada con ese nombre. Prueba con el pueblo, el río o la sierra.</small></div>';
  clearTimeout(BUSCA_SIN_T); if (!Bsel.res.length && fold(q).length >= 3) BUSCA_SIN_T = setTimeout(() => { if (!Bsel.res.length) gcEv('buscar/sin-resultados', 'Búsqueda sin resultados', true); }, 2500);   // v3.30: solo que no hubo resultados, nunca el texto
  avisaOcultas(q);
  box.hidden = false; map.getContainer().classList.add('busca-on');
}
new MutationObserver(() => { if ($('bres').hidden) map.getContainer().classList.remove('busca-on'); }).observe(document.body, {subtree: true, attributes: true, attributeFilter: ['hidden']});
var BUSCA_SIN_T = null;
// v4.01 (Rafael voz 2026-12-13 10:56 y 10:57): lo elegido en el buscador, además de centrarse, queda MARCADO con un círculo rojo
// MIENTRAS siga escrito en el buscador: se quita al borrar (✕) o cambiar el texto de la búsqueda. Mover el mapa no lo quita.
const buscaMk = L.circleMarker([0, 0], {radius: 22, color: '#d50000', weight: 4, fill: false, interactive: false, className: 'buscaMk'});
let buscaTxt = null;
function marcaBusca(ll) { if (!ll) return; buscaTxt = $('bq').value; buscaMk.setLatLng(ll); if (!map.hasLayer(buscaMk)) buscaMk.addTo(map); try { buscaMk.bringToFront(); } catch (e) {} }
function quitaBuscaSiCambia() { if (map.hasLayer(buscaMk) && $('bq').value !== buscaTxt) { buscaMk.remove(); buscaTxt = null; } }
$('bq').addEventListener('input', quitaBuscaSiCambia);
$('bx').addEventListener('click', () => setTimeout(quitaBuscaSiCambia, 0));
setInterval(quitaBuscaSiCambia, 1000);   // por si otra parte de la app vacía el buscador sin evento
function eligeBusca(n) {
  const r = Bsel.res[n]; if (!r) return;
  try { if (window.GC && r.k !== 'll') { if (r.k === 'l') GC.busca('lugar', r.l.m); else if (r.k === 'p') GC.busca(BNOM[P[r.i].t] || P[r.i].t, P[r.i].n); else if (r.k === 'y') GC.busca('capa', Y[r.j].n); else if (r.k === 'e') GC.busca('europa', r.r[0]); else if (r.k === 'ye') GC.busca('capa', r.r[0]); else GC.busca('agua-servicios', X[r.j].n); } } catch (e) {}   // E-102: lo elegido, no lo escrito
  // v3.23 (Rafael 2026-12-08 18:07, informe Dot): el texto escrito YA NO va a las estadísticas (las condiciones dicen que solo el sitio elegido);
  // se apunta en el registro del móvil y solo sale si se envía un fallo con 🐞.
  try { const qb = String($('bq').value || '').trim().slice(0, 40); if (qb && window.cmReg) cmReg('busca', qb); } catch (e) {}
  $('bres').hidden = true; $('bq').blur();
  if ($('app').classList.contains('m-filtros')) ponModo('normal', false);
  if (r.k === 'll') { $('bx').hidden = false; cierraFicha(); if ($('rad').value === '') $('rad').value = '5'; setTimeout(() => { map.invalidateSize(); ponCentro(r.ll, 'alrededor de ' + r.ll[0].toFixed(5) + ', ' + r.ll[1].toFixed(5)); map.setView(r.ll, Math.max(map.getZoom(), 14)); marcaBusca(r.ll); }, 60); return; }   // v4.00
  if (r.k === 'l') { $('bq').value = r.l.m; $('bx').hidden = false; cierraFicha(); setTimeout(() => { map.invalidateSize(); ponCentro([r.l.la, r.l.lo], 'alrededor de ' + r.l.m); marcaBusca([r.l.la, r.l.lo]); }, 60); return; }
  if (r.k === 'al') { $('bq').value = r.a[3]; $('bx').hidden = false; cierraFicha(); setTimeout(() => { map.invalidateSize(); map.setView([r.a[1], r.a[2]], Math.max(map.getZoom(), 15)); marcaBusca([r.a[1], r.a[2]]); }, 60); return; }   // v3.16
  if (r.k === 'p') { const p = P[r.i]; $('bq').value = p.n; pkFicha(p); }
  else if (r.k === 'y') { const y = Y[r.j]; $('bq').value = y.n; abreFicha(fichaY(y), [y.la, y.lo], null); }
  else if (r.k === 'ye') { $('bq').value = r.r[0]; $('bx').hidden = false; yeuAbre(r.r).then(() => setTimeout(() => { centraLibre(FICHA_LL || [r.r[1], r.r[2]], Math.max(map.getZoom(), 14)); marcaBusca(FICHA_LL || [r.r[1], r.r[2]]); }, 60)); return; }   // E-115 F1b-2
  else if (r.k === 'e') { $('bq').value = r.r[0]; $('bx').hidden = false; euAbre(r.r).then(() => setTimeout(() => { centraLibre(FICHA_LL, Math.max(map.getZoom(), 14)); marcaBusca(FICHA_LL); }, 60)); return; }   // E-124
  else { const x = X[r.j]; $('bq').value = x.n; abreFicha(fichaX(x), [x.la, x.lo], null); }
  $('bx').hidden = false;
  setTimeout(() => { centraLibre(FICHA_LL, Math.max(map.getZoom(), 14)); marcaBusca(FICHA_LL); }, 60);
}
// E-096 (v1.49): el buscador ya no es un control encima del mapa; está en la franja #top de index.html.
{ let tmo = null; $('bq').addEventListener('input', () => { clearTimeout(tmo); Bsel.act = -1; tmo = setTimeout(pintaBusca, 120);
  if (!EUN && fold($('bq').value).length >= 3) euNombres().then(ok => { if (ok && $('bq').value) pintaBusca(); });
  if (!YEUN && vals('cy').size && fold($('bq').value).length >= 3) yeuNombres().then(ok => { if (ok && $('bq').value) pintaBusca(); }); }); }   // E-115 F1b-2   // E-124: nombres de fuera de España
$('bq').addEventListener('focus', () => { cargaLugares().then(ok => { if (ok && $('bq').value) pintaBusca(); }); if ($('bq').value) pintaBusca(); });
$('bq').addEventListener('keydown', e => {
  const n = Bsel.res.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); Bsel.act = (Bsel.act + 1) % n; pintaBusca(); }
  else if (e.key === 'ArrowUp' && n) { e.preventDefault(); Bsel.act = (Bsel.act - 1 + n) % n; pintaBusca(); }
  else if (e.key === 'Enter') { e.preventDefault(); if (!Bsel.res.length) Bsel.res = busca($('bq').value); eligeBusca(Bsel.act >= 0 ? Bsel.act : 0); }
  else if (e.key === 'Escape') { $('bres').hidden = true; e.stopPropagation(); }
});
$('bres').addEventListener('pointerdown', e => e.preventDefault());   // que no pierda el foco antes del clic
$('bres').addEventListener('click', e => { const el = e.target.closest('.bres'); if (el) eligeBusca(+el.dataset.n); });
$('bx').onclick = () => { $('bq').value = ''; $('bx').hidden = true; $('bres').hidden = true; $('bq').focus(); };
document.addEventListener('pointerdown', e => { if (!e.target.closest('.busca')) $('bres').hidden = true; });

// ---------- instalación (PWA) ----------
let promptInst;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptInst = e; try { if (!$('guardD').hidden) abreGuardar(); } catch (x) {} });   // E-113: si la hoja está abierta, se rehace con «Instalar»   // E-112: el botón y la hoja «Guardar el mapa» lo usan
// E-114 v1.92 (orden 21:47): ACTUALIZACIÓN de la app instalada. Se busca versión nueva al abrir, al volver a la app y cada 30 min; cuando el
// service worker nuevo toma el mando avisa con su versión y, si no es la de esta página, sale la franja «Hay una versión nueva — Actualizar».
const APP_V = 'v4.84';
// Actualiza solo después de que el nuevo worker controle esta página. La copia offline nunca se borra aquí.
function esperaControl(sw, candidato) {
  if (sw.controller === candidato) return Promise.resolve(true);
  return new Promise(ok => {
    let plazo;
    function fin(listo) {
      clearTimeout(plazo); sw.removeEventListener('controllerchange', comprueba);
      candidato.removeEventListener('statechange', comprueba); ok(listo);
    }
    function comprueba() {
      if (sw.controller === candidato) fin(true);
      else if (candidato.state === 'redundant') fin(false);
    }
    sw.addEventListener('controllerchange', comprueba);
    candidato.addEventListener('statechange', comprueba);
    plazo = setTimeout(() => fin(false), 15000);
    comprueba();
  });
}
try { const inst = (matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true || /[?&]pruebas\b/.test(location.search) || localStorage.getItem('e114-pruebas');
  const b = $('btnAct'); if (b) { if (inst) b.hidden = false; b.onclick = async () => {
    if (navigator.onLine === false) { estado('Sin conexión: conservamos la versión guardada.'); return; }
    const icono = b.textContent;
    b.disabled = true; b.textContent = '⏳'; estado('Buscando una versión nueva…');
    try {
      const sw = navigator.serviceWorker, previo = sw && sw.controller;
      const r = sw && await sw.getRegistration();
      if (!r) { estado('No se puede comprobar la actualización en este navegador.'); return; }
      await r.update();
      const candidato = r.installing || r.waiting || (r.active !== previo && r.active);
      if (!candidato) { estado('Ya estás usando la última versión.'); return; }
      if (await esperaControl(sw, candidato)) location.reload();
      else estado('La actualización no se ha completado. Conservamos la versión actual.');
    } catch (e) { estado('No se ha podido buscar una actualización. Conservamos la versión guardada.'); }
    finally { b.disabled = false; b.textContent = icono; }
  }; } } catch (e) {}
// Ventanas emergentes (Rafael 2026-12-31 19:54): la primera vez SOLO la bienvenida; después, como mucho UN aviso por apertura
// y el resto en las siguientes. Quien quiera salir solo pide turno: pide(nombre, prioridad (menor = antes), muestra() → true si salió).
window.CM_TURNO = (() => {
  let visto = false; try { visto = localStorage.getItem('e110-bienvenida-v2') === '1'; } catch (e) {}
  const primera = !visto, T0 = Date.now(), nombres = new Set();
  let dado = primera, abierto = false, cola = [], esperas = 0; const lentos = [];
  const hayVentana = () => [...document.querySelectorAll('[role=dialog]')].some(d => !d.hidden && getComputedStyle(d).display !== 'none');
  function reparte() {
    if (dado) return;
    if (hayVentana()) { if (++esperas < 60) setTimeout(reparte, 2000); return; }   // algo que abrió la persona: esperar
    if (!abierto && lentos.length) { const p = lentos.splice(0); return void Promise.race([Promise.allSettled(p), new Promise(r => setTimeout(r, 6000))]).then(reparte); }
    abierto = true; cola.sort((a, b) => a.p - b.p);
    while (cola.length && !dado) { const c = cola.shift(); try { dado = !!c.f(); } catch (e) {} }
  }
  setTimeout(reparte, 2500);
  return {primera, pide(n, p, f) { if (dado || nombres.has(n)) return; nombres.add(n); cola.push({p, f}); if (abierto) reparte(); },
    aguarda: p => { lentos.push(p); },   // quien tiene que descargar algo antes de saber si pide turno
    // la franja de versión nueva, si se descubre con la web abierta hace rato, sale aunque ya hubiera salido otro aviso al abrir
    tarde: () => Date.now() - T0 > 600000};
})();
// v4.80 (Rafael, voz 2027-01-02 09:29): la versión nueva ENTRA SOLA. Se recarga sin preguntar si todavía no se ha tocado nada (recién
// abierta) o al volver tras 30 min fuera sin ficha, ventana ni texto a medias. Usándola o editando NUNCA: queda la franja «Actualizar».
let TOCADA = false, VER_NUEVA = null, OCULTA = 0;
['pointerdown', 'keydown', 'wheel', 'touchstart', 'input'].forEach(t => addEventListener(t, () => { TOCADA = true; }, {capture: true, passive: true}));
const aMedias = () => !$('ficha').hidden || [...document.querySelectorAll('[role=dialog]')].some(d => !d.hidden && getComputedStyle(d).display !== 'none')
  || [...document.querySelectorAll('textarea, input[type=text], input[type=search], input[type=number], input:not([type])')].some(i => i.value.trim() && (i.type !== 'number' || i.value !== i.defaultValue) && i.getClientRects().length);
function entraSola() {
  if (!VER_NUEVA || navigator.onLine === false) return false;
  try { if (sessionStorage.getItem('cm-auto-v') === VER_NUEVA) return false; sessionStorage.setItem('cm-auto-v', VER_NUEVA); } catch (e) { return false; }   // una vez por versión: sin bucles
  location.reload(); return true;
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { OCULTA = Date.now(); return; }
  if (OCULTA && Date.now() - OCULTA >= 30 * 60000 && !aMedias()) entraSola();
});
function avisoVersion(v) { if (!v || v === APP_V) return; VER_NUEVA = v; if (!TOCADA && entraSola()) return;
  const pon = () => { $('actuV').textContent = v; $('actuB').hidden = false; return true; };
  if (CM_TURNO.tarde()) pon(); else CM_TURNO.pide('version', 1, pon); }
$('actuBb').onclick = () => { $('actuB').hidden = true; location.reload(); };
$('actuBx').onclick = () => { $('actuB').hidden = true; };
if ('serviceWorker' in navigator && !/\.translate\.goog$/.test(location.hostname)) {
  navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.t === 'version') avisoVersion(e.data.v); });
  navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).then(reg => {
    const mira = () => reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') mira(); });
    setInterval(mira, 30 * 60000);
  }).catch(e => console.warn('SW', e));
}
addEventListener('offline', () => { estado('Sin conexión: se usa lo guardado.'); eligeBase(); });
addEventListener('online', () => { estado(''); eligeBase(); euPronto();
  if (!GEO.L) geoInicio().catch(e => console.warn('GEO', e));
  else if (!GEO.idx.T && !geoPorFila()) geoIdx('T').then(i => { if (i) { geoP(); if (GS) aplicar(); } }); });

cargar();

// ---------- E-079 (v1.48): PROPUESTAS DE LOS USUARIOS — parkings (barrancos, cuevas, ferratas) y sitios de pernocta ----------
// Encargo de Rafael 2026-11-27 19:58–20:13 (chat «Programa autónomo»). Todo se envía SIN DATOS PERSONALES (ni nombre, ni correo, ni cuenta)
// a un Google Form de canterigenopubli («Propuestas mapa», un solo campo con la propuesta en JSON) y entra PENDIENTE: nada se publica sin
// que Rafael lo apruebe («apruebo P-xxx» / «rechazo P-xxx»). Antes de enviar, recuadro de confirmación con resumen y minimapa
// («Enviar» / «Corregir»). Antispam: campo trampa invisible, mínimo 3 s con el formulario abierto y máximo 10 envíos al día por dispositivo
// (un número al azar guardado en este navegador, no identifica a nadie). Sin cobertura, la propuesta queda «pendiente de envío» y se manda
// sola al volver la conexión. Registro de lo enviado en este dispositivo: «Mis propuestas».
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScV536HoYBmnX16zdvjXRYb89ZudhUi_K6WHa14-i85tzaNeA/formResponse', FORM_CAMPO = 'entry.77776280';
const PROP_KEY = 'e079-propuestas-v1', DISP_KEY = 'e079-dispositivo', PROP_LIM_DIA = 30, PROP_MIN_MS = 1500, CERCA_M = 100;
const SERV = [['agua', 'Agua potable'], ['grises', 'Vaciado de grises'], ['negras', 'Vaciado de negras / WC químico'], ['luz', 'Electricidad'],
  ['ducha', 'Ducha'], ['wc', 'WC'], ['basura', 'Basura'], ['wifi', 'Wifi'], ['cobertura', 'Cobertura 4G/5G'], ['sombra', 'Sombra'],
  ['tranquilo', 'Tranquilo de noche'], ['grande', 'Apto furgo / autocaravana grande']];
const TIPOS_P = [['nat', 'Natural / acampada'], ['ac', 'Área de autocaravanas'], ['cam', 'Camping'], ['parking', 'Parking']];
const PAGOS_P = [['g', 'Gratis'], ['p', 'De pago'], ['?', 'No lo sé']];
let PROPS = []; try { PROPS = JSON.parse(localStorage.getItem(PROP_KEY) || '[]') || []; } catch (e) { PROPS = []; }
const guardaProps = () => { try { localStorage.setItem(PROP_KEY, JSON.stringify(PROPS.slice(-300))); } catch (e) {} pintaMisProps(); };
function dispositivo() { let d = ''; try { d = localStorage.getItem(DISP_KEY) || ''; if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem(DISP_KEY, d); } } catch (e) { d = 'sin-almacen'; } return d; }
const PKNOM = (p, k) => p.t === 'b' ? PK[k].t : p.t === 'f' ? (k === 's' ? 'Parking de inicio' : 'Parking de fin (si es distinto)') : p.t === 'n' || p.t === 'u' || p.t === 'z' ? 'Parking' : 'Parking / inicio a pie';   // v3.77: nórdico, alpino y escalada → «Parking»
const pkCapa = p => p.y ? ({z: p.y.ch ? 'escalada-climbing-history' : p.y.c2c ? 'escalada-camptocamp' : p.y.mmg ? 'escalada-otras-fuentes' : 'escalada-osm', b: 'barrancos-opencanyon', m: 'montana-camptocamp', n: 'invierno-' + ({d: 'data-es', c: 'camptocamp', o: 'otra'}[p.y.fu] || 'osm'), r: 'refugios-refuges-info'})[p.y.y] + (p.y.eu ? '-europa' : '') : 'capa-aparte';
const hoy = () => new Date().toISOString().slice(0, 10);
const enviadasHoy = () => PROPS.filter(x => x.enviada && String(x.enviada).slice(0, 10) === hoy()).length;
const claveProp = x => x.tipo === 'quitar' ? `qt|${x.id_actividad}|${x.k}` : x.tipo === 'punto' ? `pt|${x.id_actividad}|${x.k}|${x.la}|${x.lo}` : x.tipo === 'wikiloc' ? `wl|${x.id_actividad}|${x.url}` : x.tipo === 'parking' ? `pk|${x.id_actividad}|${x.parking}|${x.la}|${x.lo}` : x.tipo === 'buzon' ? `bz|${x.asunto}|${x.punto_id || ''}|${String(x.mensaje).slice(0, 200)}` : `pn|${x.la}|${x.lo}|${x.nombre}`;
const yaPropuesto = (id, k) => { const m = MIOS[id] && MIOS[id][k]; return !!m && PROPS.some(x => x.tipo === 'parking' && x.id_actividad === id && x.k === k && x.la === m.la && x.lo === m.lo); };

// --- diálogo propio (no es un popup del mapa) ---
let MINI = null, PROP_ABIERTA = 0;
function abreProp(titulo, html) {
  if (MINI) { MINI.remove(); MINI = null; }
  $('propT').textContent = titulo; $('propC').innerHTML = html; $('propD').hidden = false; $('propC').scrollTop = 0; PROP_ABIERTA = Date.now();
}
function cierraProp() { if (MINI) { MINI.remove(); MINI = null; } $('propD').hidden = true; $('propC').innerHTML = ''; }
$('propX').onclick = cierraProp;
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('propD').hidden) cierraProp(); });

// --- 1) PARKING: tras marcarlo («📍 Marcar/Corregir», flujo de la v1.25), «📤 Enviar propuesta» ---
// v4.07: la propuesta de un parking marcado (sirve también para la lista de cambios y para avisar de lo que queda SIN ENVIAR)
function pkPropuesta(id, k) { const p = pkP(id), m = MIOS[id] && MIOS[id][k]; if (!p || !m || m.x) return null;
  const antes = ORIG[id] && ORIG[id][k === 's' ? 'ps' : 'pi'];
  return {tipo: 'parking', id_actividad: id, tipo_actividad: tipoAct(p), ...(p.yo ? {capa: pkCapa(p)} : {}),
    nombre_actividad: p.n, k, parking: PKNOM(p, k), la: m.la, lo: m.lo, antes: antes ? {la: antes.la, lo: antes.lo, fuente: String(antes.fu || '').slice(0, 200)} : null,
    dist_al_punto_m: Math.round(map.distance([m.la, m.lo], [p.la, p.lo])),
    ...(() => { const o = k === 's' ? 'i' : 's', mo = MIOS[id] && MIOS[id][o]; return mo && mo.mv ? (mo.x ? {quitar: {k: o, la: mo.la, lo: mo.lo, nota: 'el parking que había está MAL según quien propone: quitarlo'}} : mo.sa ? {sin_asignar: true, tambien: {k: o, la: mo.la, lo: mo.lo, nota: 'dos parkings SIN ASIGNAR: quien propone no sabe cuál es el de arriba y cuál el de abajo'}} : {tambien: {k: o, parking: PKNOM(p, o), la: mo.la, lo: mo.lo, nota: 'el parking que ya había pasa a ser el ' + PKNOM(p, o) + ' (mismo sitio, confirmado por quien propone)'}}) : {}; })()}; }
window.proponParking = (id, k) => {
  const p = pkP(id), m = MIOS[id] && MIOS[id][k]; if (!p || !m) return estado('Primero marca el parking.');
  if (pkLejos(p, m.la, m.lo)) { avisoMarca(txtLejos(p, m.la, m.lo) + ` <button type="button" data-on="marcaParking" data-a="${encA(id, k)}">📍 Corregir</button>`); return; }   // E-097: tampoco se envía
  confirma(pkPropuesta(id, k), [p.la, p.lo]);
};
// v4.07 (Rafael voz 2026-12-13 11:44: «se quedan ahí atrás y parece que se han enviado pero no»): parkings marcados en este móvil que NO
// se han enviado nunca. Cuentan en el botón «📦 N por enviar» y entran solos en la lista al revisarla.
function pkSinEnviar() { const out = [];
  for (const id in MIOS) for (const k of ['s', 'i']) { const m = MIOS[id] && MIOS[id][k]; if (!m || m.mv || m.x || !pkP(id)) continue;
    const x = pkPropuesta(id, k); if (!x || pkLejos(pkP(id), m.la, m.lo)) continue;
    const r = Object.assign({}, x); if (PROPS.some(y => claveProp(y) === claveProp(r)) || LOTE.some(y => loteClave(y) === loteClave(r))) continue; out.push(x); }
  return out; }

// --- 1b) v3.77: ENLACE A LA RUTA DE WIKILOC de un barranco que no lo tiene (solo la página de la ruta, https://*.wikiloc.com/…, nunca la descarga) ---
const wlValida = u => { u = String(u || '').trim(); if (!/^https:\/\//i.test(u) || u.length > 400) return null; try { const x = new URL(u);
  if (!/(^|\.)wikiloc\.com$/i.test(x.hostname) || /download/i.test(x.pathname + x.search) || x.pathname.length < 2) return null; return x.href; } catch (e) { return null; } };
window.proponWikiloc = (id, previo) => {
  const p = P.find(x => x.id === id); if (!p) return; cierraFicha();
  abreProp('Enlace a la ruta de Wikiloc', `<p><b>${esc(p.n)}</b></p>
  <p><small>Pega el enlace a la <b>página de la ruta</b> en Wikiloc (no el de descargar el GPX). Mejor la que enlaza la ficha oficial del barranco (Infobarrancos, OpenCanyon, Descente-Canyon, la federación…).</small></p>
  <form id="wlF"><label>Enlace de Wikiloc<br><input name="url" type="url" required maxlength="400" placeholder="https://es.wikiloc.com/rutas-descenso-de-barrancos/…" style="width:100%" value="${esc(previo && previo.url || '')}"></label>
  <label>¿Dónde lo has visto enlazado? (opcional)<br><input name="origen" maxlength="200" placeholder="p. ej. ficha de Infobarrancos" style="width:100%" value="${esc(previo && previo.origen || '')}"></label>
  <p class="pbts"><button type="submit">Continuar</button></p><p id="wlE" role="alert" style="color:#c62828"></p></form>`);
  $('wlF').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), u = wlValida(f.get('url'));
    if (!u) { $('wlE').textContent = 'El enlace tiene que ser de wikiloc.com, empezar por https:// y ser la página de la ruta (no la descarga).'; return; }
    confirma({tipo: 'wikiloc', id_actividad: id, tipo_actividad: 'barranco', nombre_actividad: p.n, url: u, origen: String(f.get('origen') || '').trim().slice(0, 200) || null, la: p.la, lo: p.lo}); };
};

// --- 2) SITIO DE PERNOCTA nuevo (o corrección de uno existente si está a < 100 m) ---
let PMK = null, PCORR = null;
const quitaPmk = () => { if (PMK) { map.removeLayer(PMK); PMK = null; } };
function iniciaPernocta(ini, corr) {
  cierraFicha(); cierraProp(); quitaPmk(); if (typeof MARCANDO !== 'undefined' && MARCANDO) { MARCANDO = null; quitaMk(); }
  PCORR = corr || null; ini = ini || map.getCenter();
  PMK = L.marker(ini, {draggable: true, autoPan: true, zIndexOffset: 2000, icon: L.divIcon({className: 'pk', html: '<span style="background:#e08a00;font-size:15px;padding:4px 7px">🚐＋</span>', iconSize: [44, 26], iconAnchor: [22, 13]})}).addTo(map);
  map.setView(ini, Math.max(map.getZoom(), corr ? 16 : 14));
  avisoMarca(`🚐 ${corr ? `Corrección de «${esc(corr.n)}»: deja el marcador donde está el sitio (o muévelo)` : 'Arrastra el marcador (o toca el mapa) hasta el sitio de pernocta'}. <button type="button" data-on="sigPernocta">✔ Siguiente</button>`);
  $('marcaX').textContent = 'Cancelar';
}
window.sigPernocta = () => { if (!PMK) return; const ll = PMK.getLatLng(); quitaPmk(); avisoMarca('');
  let cerca = PCORR, d = 0;
  if (!cerca) { let bd = 1e9; P.forEach(p => { if (p.t !== 'p') return; const x = map.distance([p.la, p.lo], ll); if (x < bd) { bd = x; cerca = p; } }); if (bd > CERCA_M) cerca = null; d = Math.round(bd); }
  else d = Math.round(map.distance([cerca.la, cerca.lo], ll));
  formPernocta(ll, cerca, d); };
map.on('click', e => { if (PMK) PMK.setLatLng(e.latlng); });
// E-114 v1.90 (orden de Rafael 20:23): si el toque cae en el mapa pero cerca de un punto (≤ 28 px en el móvil), se abre ese punto.
map.on('click', e => { if (pick || MARCANDO || PMK) return; const o = cercano(e.containerPoint, TQ_R); if (o) o.fire('click', {tq: 1, latlng: o.getLatLng()}); });
$('marcaX').addEventListener('click', () => { quitaPmk(); PCORR = null; });
$('btnPropP').onclick = () => iniciaPernocta(null, null);
// ---------- E-056 v1.93 (orden 2026-12-03 21:50): BUZÓN DE SUGERENCIAS / CONTACTO ----------
// Mismo antispam y cola sin cobertura que las propuestas (E-079). Destino PROVISIONAL: el formulario de E-079 con «tipo»: «buzon»;
// cuando exista el formulario propio «E-056 — Buzón mapa», poner aquí su dirección formResponse y su campo entry.
const BUZ_URL = FORM_URL, BUZ_CAMPO = FORM_CAMPO;
const BUZ_TIPOS = [['sugerencia', 'Sugerencia'], ['error', 'Error en un punto'], ['falta', 'Falta un sitio'], ['fuentes', 'Contacto o permisos de fuentes de datos'], ['otro', 'Otro']];
function abreBuzon(pt) {
  const t0 = pt ? 'error' : 'sugerencia';
  abreProp('✉ Buzón de sugerencias', `<form id="buzF" novalidate>
  ${pt ? `<p class="pnota">Sobre: <b>${esc(pt.n || 'punto del mapa')}</b>${pt.id ? ` <small>(${esc(pt.id)})</small>` : ''}</p>` : ''}
  <label class="pbl">Tipo<select name="asunto" style="display:block;width:100%;margin-top:3px">${BUZ_TIPOS.map(t => `<option value="${t[0]}"${t[0] === t0 ? ' selected' : ''}>${t[1]}</option>`).join('')}</select></label>
  <label class="pbl">Mensaje<textarea name="mensaje" rows="5" maxlength="2000" required placeholder="Cuéntanos qué has visto, qué falta o qué mejorarías…"></textarea></label>
  <label class="pbl">Tu correo <small>(opcional, solo si quieres respuesta)</small><input name="correo" type="email" maxlength="120" autocomplete="email" placeholder="nombre@ejemplo.com"></label>
  <p><small>El correo <b>solo se usa para contestarte</b>: no se publica, no se comparte y se borra al cerrar tu consulta. Déjalo vacío si no necesitas respuesta. Más en las <a href="condiciones.html#buzon" target="_blank" rel="noopener">condiciones de uso</a>.</small></p>
  <label class="trampa" aria-hidden="true">Web<input name="web" tabindex="-1" autocomplete="off"></label>
  <p class="pbts"><button type="submit" id="buzEnv" class="pri">📤 Enviar</button> <button type="button" id="buzCan">Cancelar</button></p></form>`);
  $('buzCan').onclick = cierraProp;
  $('buzF').onsubmit = ev => { ev.preventDefault(); const f = new FormData(ev.target);
    if (f.get('web')) { cierraProp(); return estado('✅ Mensaje enviado. ¡Gracias!'); }   // campo trampa: un robot lo rellena; no se manda nada
    const mensaje = String(f.get('mensaje') || '').trim(), correo = String(f.get('correo') || '').trim();
    if (mensaje.length < 5) return estado('Escribe el mensaje (al menos unas palabras).');
    if (correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) return estado('Ese correo no parece válido (o déjalo vacío).');
    if (Date.now() - PROP_ABIERTA < PROP_MIN_MS) return estado('Revisa el mensaje un momento antes de enviar.');
    estado(''); envia({tipo: 'buzon', asunto: f.get('asunto'), mensaje: mensaje.slice(0, 2000), correo: correo || null,
      punto_id: pt && pt.id || null, punto_nombre: pt && pt.n || null, la: pt ? +(+pt.la).toFixed(6) : null, lo: pt ? +(+pt.lo).toFixed(6) : null,
      pagina: location.origin + location.pathname}); };
  setTimeout(() => { const m = document.querySelector('#buzF textarea'); if (m) m.focus(); }, 50);
}
window.abreBuzon = abreBuzon;
$('btnBuz').onclick = () => abreBuzon(null);
$('bienBuz').onclick = () => { cierraBienvenida(); abreBuzon(null); };
$('fichaC0').addEventListener('click', e => { if (!e.target.closest('#fichaBuz')) return;
  const n = ($('fichaC0').querySelector('.pop b') || {}).textContent || (FICHA && FICHA.n) || 'Punto del mapa';
  abreBuzon({id: FICHA && FICHA.id || null, n, la: FICHA_LL ? FICHA_LL[0] : null, lo: FICHA_LL ? FICHA_LL[1] : null}); });
window.corrigePernocta = id => { const p = P.find(x => x.id === id); if (p) iniciaPernocta([p.la, p.lo], p); };

function formPernocta(ll, cerca, d, previo) {
  const v = previo || {nombre: cerca ? cerca.n : '', pernocta_tipo: cerca ? (cerca.pt || 'nat') : 'nat', pago: cerca ? cerca.pg : '?', servicios: [], descripcion: ''};
  const sel = (n, l, val) => l.map(([k, t]) => `<label><input type="radio" name="${n}" value="${k}"${k === val ? ' checked' : ''}> ${t}</label>`).join('');
  abreProp(cerca ? 'Corrección de un sitio de pernocta' : 'Proponer sitio de pernocta', `<form id="fPern" autocomplete="off">
  ${cerca ? `<p class="pnota">📍 A ${d} m de «<b>${esc(cerca.n || '(sin nombre)')}</b>»: se enviará como <b>corrección de ese sitio</b>.</p>` : ''}
  <label class="pbl">Nombre del sitio<input name="nombre" maxlength="120" value="${esc(v.nombre)}" placeholder="p. ej. Explanada junto al río"></label>
  <fieldset><legend>Tipo</legend>${sel('pernocta_tipo', TIPOS_P, v.pernocta_tipo)}</fieldset>
  <fieldset><legend>Pago</legend>${sel('pago', PAGOS_P, v.pago)}</fieldset>
  <fieldset><legend>Servicios</legend>${SERV.map(([k, t]) => `<label><input type="checkbox" name="serv" value="${k}"${v.servicios.includes(k) ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset>
  <label class="pbl">Descripción (libre)<textarea name="descripcion" maxlength="1000" rows="3" placeholder="acceso, firme, ruido, normas del sitio…">${esc(v.descripcion)}</textarea></label>
  <label class="trampa" aria-hidden="true">Web<input name="web" tabindex="-1" autocomplete="off"></label>
  <p class="pbts"><button type="submit">Revisar y enviar →</button></p></form>`);
  $('fPern').onsubmit = ev => { ev.preventDefault(); const f = new FormData(ev.target);
    if (f.get('web')) { cierraProp(); return estado('Propuesta enviada.'); }   // campo trampa: un robot lo rellena; no se manda nada
    const nombre = String(f.get('nombre') || '').trim(); if (!nombre) return estado('Pon un nombre al sitio.');
    confirma({tipo: 'pernocta', la: +ll.lat.toFixed(6), lo: +ll.lng.toFixed(6), nombre, pernocta_tipo: f.get('pernocta_tipo'), pago: f.get('pago'),
      servicios: f.getAll('serv'), descripcion: String(f.get('descripcion') || '').trim().slice(0, 1000),
      correccion_de: cerca ? cerca.id : null, nombre_existente: cerca ? cerca.n : null, dist_al_existente_m: cerca ? d : null}, cerca ? [cerca.la, cerca.lo] : null); };
}

// --- 3) RECUADRO DE CONFIRMACIÓN: resumen esquemático + minimapa; «Enviar» / «Corregir» ---
function confirma(x, otro) {
  const T = x.tipo === 'quitar' ? [['Qué', '🗑 Quitar: ' + x.que], ['Actividad', x.nombre_actividad], ['Coordenadas del que se quita', `${x.la}, ${x.lo}`], ['Fuente', x.fuente || '—']]
    : x.tipo === 'punto' ? [['Qué', x.punto], ['Barranco', x.nombre_actividad], ['Coordenadas', `${x.la}, ${x.lo}`], ['Distancia al punto del mapa', x.dist_al_punto_m >= 1000 ? (x.dist_al_punto_m / 1000).toFixed(1) + ' km' : x.dist_al_punto_m + ' m']]
    : x.tipo === 'wikiloc' ? [['Qué', 'Enlace a la ruta de Wikiloc'], ['Barranco', x.nombre_actividad], ['Enlace', x.url], ['Dónde lo has visto', x.origen || '—']]
    : x.tipo === 'parking'
    ? [['Qué', `${x.parking} de ${x.tipo_actividad}`], ['Actividad', x.nombre_actividad], ['Coordenadas', `${x.la}, ${x.lo}`],
       ['Distancia al punto del mapa', x.dist_al_punto_m >= 1000 ? (x.dist_al_punto_m / 1000).toFixed(1) + ' km' : x.dist_al_punto_m + ' m'],
       ['Parking que había', x.antes ? `${x.antes.la}, ${x.antes.lo}` : 'ninguno']]
    : [['Qué', x.correccion_de ? `Corrección de «${x.nombre_existente}»` : 'Sitio de pernocta nuevo'], ['Nombre', x.nombre],
       ['Tipo', (TIPOS_P.find(t => t[0] === x.pernocta_tipo) || ['', '?'])[1]], ['Pago', (PAGOS_P.find(t => t[0] === x.pago) || ['', 'No lo sé'])[1]],
       ['Servicios', x.servicios.length ? x.servicios.map(s => SERV.find(t => t[0] === s)[1]).join(', ') : 'ninguno marcado'],
       ['Descripción', x.descripcion || '—'], ['Coordenadas', `${x.la}, ${x.lo}`]];
  abreProp('Revisa antes de enviar', `<table class="ptab">${T.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
  <div id="miniMapa"></div>
  <p class="pbts"><button type="button" id="pEnv">📤 Enviar</button> ${LOTE_OK(x) ? '<button type="button" id="pLote">➕ Guardar en la lista y seguir</button> ' : ''}<button type="button" id="pCor">✏ Corregir</button></p>${LOTE_OK(x) && LOTE.length ? `<p><small>📦 Ya tienes ${LOTE.length} en la lista por enviar.</small></p>` : ''}
  <p><small>Al enviar aceptas las <a href="condiciones.html" target="_blank" rel="noopener">condiciones de uso</a>. No se envía ningún dato personal; la propuesta queda pendiente hasta que se revise.</small></p>`);
  setTimeout(() => { if ($('propD').hidden || !$('miniMapa')) return;
    MINI = L.map('miniMapa', {zoomControl: false, attributionControl: false, dragging: true}).setView([x.la, x.lo], 16);
    let MF = capaBase(18).addTo(MINI); satBtn(MINI, () => { MINI.removeLayer(MF); MF = capaBase(18).addTo(MINI); });   // v3.07
    if (base && !navigator.onLine) baseGuardada().then(ok => { if (ok && MINI) protomapsL.leafletLayer({url: BASE_URL, flavor: oscuro ? 'dark' : 'light', lang: 'es', maxDataZoom: 9, maxZoom: 18}).addTo(MINI).bringToBack(); });   // sin cobertura: mapa base propio si está guardado
    L.circleMarker([x.la, x.lo], {radius: 9, color: '#ff1744', weight: 3, fillColor: '#ffeb3b', fillOpacity: .9}).addTo(MINI);
    if (otro) { L.circleMarker(otro, {radius: 6, color: '#0008', weight: 1, fillColor: '#2f6fd0', fillOpacity: .9}).addTo(MINI);
      L.polyline([otro, [x.la, x.lo]], {color: '#2f6fd0', dashArray: '4 6', weight: 2}).addTo(MINI);
      MINI.fitBounds(L.latLngBounds([otro, [x.la, x.lo]]).pad(.4), {maxZoom: 17}); } }, 60);
  $('pCor').onclick = () => { if (x.tipo === 'wikiloc') proponWikiloc(x.id_actividad, x); else if (x.tipo === 'parking') { cierraProp(); marcaParking(x.id_actividad, x.k); }
    else { const c = x.correccion_de ? P.find(p => p.id === x.correccion_de) : null; formPernocta({lat: x.la, lng: x.lo}, c, x.dist_al_existente_m || 0, x); } };
  // v4.09 (Rafael 2026-12-13 11:51): si hay cosas en la lista, «Enviar» manda este cambio Y todo lo de la lista (antes lo de la lista se quedaba colgando)
  const enLista = LOTE_OK(x) ? LOTE.length + pkSinEnviar().filter(y => loteClave(y) !== loteClave(x)).length : 0;
  if (enLista) $('pEnv').textContent = (enLista === 1 ? `📤 Enviar este y el de la lista` : `📤 Enviar este y los ${enLista} de la lista`);
  $('pEnv').onclick = () => { if (enLista) { const c = loteClave(x), k = LOTE.findIndex(y => loteClave(y) === c); if (k >= 0) LOTE[k] = x; else LOTE.push(x); const se = pkSinEnviar(); if (se.length) LOTE.push(...se); loteGuarda(); loteEnvia(); } else envia(x); };
  if ($('pLote')) $('pLote').onclick = () => { loteMete(x); cierraProp(); };
  if (x.tipo === 'punto') $('pCor').onclick = () => { cierraProp(); marcaPunto(x.id_actividad, x.k); };
  if (x.tipo === 'quitar') { $('pCor').textContent = '✖ Cancelar'; $('pCor').onclick = () => cierraProp(); }
}
// ---------- v4.06 (Rafael voz 2026-12-13 11:25): LISTA DE CAMBIOS. Varias modificaciones seguidas (parking de arriba, de abajo,
// inicio y final del barranco, Wikiloc…) se guardan en una lista en este móvil y al final se revisan TODAS juntas y se envían de una vez.
const LOTE_K = 'cm-lote-v1', LOTE_OK = x => ['parking', 'punto', 'wikiloc', 'quitar'].includes(x.tipo);
let LOTE = []; try { LOTE = JSON.parse(localStorage.getItem(LOTE_K) || '[]') || []; } catch (e) { LOTE = []; }
const loteClave = x => x.tipo === 'wikiloc' ? 'wl|' + x.id_actividad + '|' + x.url : x.tipo + '|' + x.id_actividad + '|' + (x.k || '') + (x.alternativo ? '|alt' : '');
function loteGuarda() { try { localStorage.setItem(LOTE_K, JSON.stringify(LOTE)); } catch (e) {} lotePinta(); }
function loteMete(x) { const c = loteClave(x), i = LOTE.findIndex(y => loteClave(y) === c); if (i >= 0) LOTE[i] = x; else LOTE.push(x); loteGuarda();
  avisoMarca(`📦 Guardado en la lista (${LOTE.length}). Sigue marcando lo que quieras y, al acabar, <button type="button" data-on="loteRevisa">📤 Revisar y enviar todo</button>`); $('marcaX').textContent = 'Cerrar';
  if (x.id_actividad && P.find(p => p.id === x.id_actividad)) verFicha(x.id_actividad); }
function lotePinta() { let b = $('loteBtn'); if (!b) { b = document.createElement('button'); b.id = 'loteBtn'; b.type = 'button'; b.dataset.on = 'loteRevisa';
    b.style.cssText = 'position:fixed;right:10px;bottom:84px;z-index:1200;padding:10px 14px;border-radius:22px;border:0;background:#2e7d32;color:#fff;font-weight:700;box-shadow:0 2px 8px #0006';
    document.body.appendChild(b); }
  const n = LOTE.length + (typeof pkSinEnviar === 'function' ? pkSinEnviar().length : 0); b.hidden = !n; b.textContent = `📦 ${n} por enviar`; }
const loteTxt = x => x.tipo === 'quitar' ? '🗑 Quitar ' + x.que : x.tipo === 'wikiloc' ? 'Ruta de Wikiloc' : x.tipo === 'punto' ? x.punto : x.parking;
const loteDist = m => m >= 1000 ? (m / 1000).toFixed(1) + ' km' : m + ' m';
window.loteRevisa = () => { const se = pkSinEnviar(); if (se.length) { LOTE.push(...se); loteGuarda(); } if (!LOTE.length) { lotePinta(); return; }
  abreProp('Revisa los cambios antes de enviar', `<p><small>${LOTE.length} cambio${LOTE.length > 1 ? 's' : ''} guardado${LOTE.length > 1 ? 's' : ''} en este móvil. Quita los que no quieras y envíalos todos juntos.</small></p>
  <table class="ptab">${LOTE.map((x, i) => `<tr><td><b>${esc(loteTxt(x))}</b><br><small>${esc(x.nombre_actividad || '')}${x.la != null ? ' · ' + x.la + ', ' + x.lo : ''}${x.dist_al_punto_m != null ? ' · a ' + loteDist(x.dist_al_punto_m) + ' del punto' : ''}</small></td><td><button type="button" data-lq="${i}" aria-label="Quitar de la lista">✕</button></td></tr>`).join('')}</table>
  <div id="miniMapa"></div>
  <p class="pbts"><button type="button" id="lEnv">📤 Enviar todos (${LOTE.length})</button> <button type="button" id="lSeg">➕ Seguir añadiendo</button></p>
  <p><small>Al enviar aceptas las <a href="condiciones.html" target="_blank" rel="noopener">condiciones de uso</a>. No se envía ningún dato personal; cada propuesta queda pendiente hasta que se revise.</small></p>`);
  setTimeout(() => { if ($('propD').hidden || !$('miniMapa')) return; const pts = LOTE.filter(x => x.la != null).map(x => [x.la, x.lo]); if (!pts.length) { $('miniMapa').hidden = true; return; }
    MINI = L.map('miniMapa', {zoomControl: false, attributionControl: false}).setView(pts[0], 15); capaBase(18).addTo(MINI);
    LOTE.forEach(x => { if (x.la != null) L.circleMarker([x.la, x.lo], {radius: 8, color: '#ff1744', weight: 3, fillColor: '#ffeb3b', fillOpacity: .9}).bindTooltip(loteTxt(x), {permanent: LOTE.length <= 6, direction: 'top'}).addTo(MINI); });
    if (pts.length > 1) MINI.fitBounds(L.latLngBounds(pts).pad(.3), {maxZoom: 17}); }, 60);
  $('propC').querySelectorAll('[data-lq]').forEach(b => { b.onclick = () => { LOTE.splice(+b.dataset.lq, 1); loteGuarda(); cierraProp(); if (LOTE.length) loteRevisa(); }; });
  $('lSeg').onclick = () => cierraProp();
  $('lEnv').onclick = () => loteEnvia();
};
// v4.09: envía TODA la lista (también desde el «📤 Enviar» de un cambio suelto si la lista tiene algo)
async function loteEnvia() {
    { const w = PROP_MIN_MS - (Date.now() - PROP_ABIERTA); if (w > 0) { estado('Enviando…'); await new Promise(r => setTimeout(r, w)); } }
    let n = 0, rep = 0; const ahora = new Date().toISOString(), resto = [];
    for (const x of LOTE) { const r = Object.assign({v: 1, app: APP_V, fecha: ahora, disp: dispositivo(), lote: LOTE.length}, x);
      if (PROPS.some(y => claveProp(y) === claveProp(r))) { rep++; continue; }
      if (enviadasHoy() + n >= PROP_LIM_DIA) { resto.push(x); continue; }
      PROPS.push(r); n++; }
    guardaProps(); LOTE = resto; loteGuarda(); cierraProp();
    await mandaPendientes(); try { gcEv('propuesta/lote', 'Propuestas en lote'); } catch (e) {}
    const ok = n && PROPS.slice(-n).every(y => y.enviada);
    avisoMarca(`${n ? (ok ? `✅ ${n} propuesta${n > 1 ? 's' : ''} enviada${n > 1 ? 's' : ''}` : `📴 Sin conexión: ${n} propuesta${n > 1 ? 's' : ''} guardada${n > 1 ? 's' : ''}; se enviarán solas al volver la cobertura`) : 'Nada nuevo que enviar'}${rep ? ` (${rep} ya estaba${rep > 1 ? 'n' : ''} enviada${rep > 1 ? 's' : ''})` : ''}${resto.length ? ` · ${resto.length} se quedan en la lista: máximo ${PROP_LIM_DIA} al día` : ''}. Quedan pendientes de revisión.`);
    $('marcaX').textContent = 'Cerrar'; try { pintaMisProps(); } catch (e) {} }

setTimeout(lotePinta, 0);
// INICIO / FINAL DEL BARRANCO: se marcan igual que un parking (arrastrar, tocar el mapa, «Mi ubicación» o coordenadas) y van como propuesta «punto».
const PTN = {e: 'Inicio del barranco', f: 'Final del barranco'};
const marcaIF = p => p && p.t === 'b' && !p.yo ? `<div class="pkr"><small>¿Sabes dónde empieza o acaba?</small> <button type="button" data-on="marcaPunto" data-a="${encA(p.id, 'e')}">▶ Marcar inicio</button> <button type="button" data-on="marcaPunto" data-a="${encA(p.id, 'f')}">■ Marcar final</button></div>` : '';
// v4.10 (Rafael voz 2026-12-13 12:08): «🗑 Quitar este parking» — propone QUITAR un parking que ya está en el mapa (de la fuente)
window.pideQuitar = (id, k) => { const p = pkP(id); if (!p) return; const x = p[k === 's' ? 'ps' : 'pi']; if (!x) return;
  confirma({tipo: 'quitar', id_actividad: id, tipo_actividad: tipoAct(p), nombre_actividad: p.n, k, que: (pkUno(p) ? 'Parking' : PKNOM(p, k)), la: x.la, lo: x.lo, fuente: String(x.fu || '').slice(0, 200)}, [p.la, p.lo]); };
window.marcaPunto = (id, k) => { const p = pkP(id); if (!p) return; cierraFicha(); quitaMk(); DESHACER = null;
  MARCANDO = {id, k, punto: true};
  MKPK = L.marker([p.la, p.lo], {draggable: true, autoPan: true, icon: L.divIcon({className: 'pk', html: `<span style="background:#6a1b9a;font-size:15px;padding:4px 7px">${k === 'e' ? '▶' : '■'}</span>`, iconSize: [36, 26], iconAnchor: [18, 13]}), zIndexOffset: 2000}).addTo(map);
  map.setView([p.la, p.lo], Math.max(map.getZoom(), 15));
  const txt = g => `${g} Arrastra el marcador (o toca el mapa) hasta el <b>${PTN[k].toLowerCase()}</b> de «${esc(p.n)}». <button type="button" data-on="confirmaPunto">✔ Confirmar</button>`;
  const BTN = ' <button type="button" data-on="pkMiUbic">📍 Mi ubicación</button><br><span class="pkCoord"><input id="pkCoordIn" type="text" autocomplete="off" placeholder="Coordenadas: 42.5307, 0.3963" style="width:62%;padding:5px"> <button type="button" data-on="pkCoordIr">Ir</button></span>';
  MARCANDO.txt = txt; MARCANDO.btn = BTN; $('marcaX').textContent = 'Cancelar'; avisoMarca(txt('Empieza en el punto del mapa.') + BTN);
  MKPK.on('dragstart', () => { MKPK.movido = true; }); };
window.confirmaPunto = () => { if (!MARCANDO || !MARCANDO.punto || !MKPK) return; const {id, k} = MARCANDO, ll = MKPK.getLatLng(), p = pkP(id); if (!p) return;
  if (pkLejos(p, ll.lat, ll.lng)) { avisoMarca(txtLejos(p, ll.lat, ll.lng) + ' <button type="button" data-on="confirmaPunto">✔ Confirmar</button>'); return; }
  MARCANDO = null; quitaMk(); avisoMarca('');
  confirma({tipo: 'punto', id_actividad: id, tipo_actividad: tipoAct(p), nombre_actividad: p.n, k, punto: PTN[k], la: +ll.lat.toFixed(6), lo: +ll.lng.toFixed(6), dist_al_punto_m: Math.round(map.distance([ll.lat, ll.lng], [p.la, p.lo]))}, [p.la, p.lo]); };

// --- 4) ENVÍO (con cola sin cobertura) ---
async function envia(x) {
  { const w = PROP_MIN_MS - (Date.now() - PROP_ABIERTA); if (w > 0) { estado('Enviando…'); await new Promise(r => setTimeout(r, w)); } }   // v4.07: antes se negaba en silencio y parecía enviado
  if (enviadasHoy() >= PROP_LIM_DIA) return estado(`Máximo ${PROP_LIM_DIA} propuestas al día desde este dispositivo. Prueba mañana.`);
  const r = Object.assign({v: 1, app: APP_V, fecha: new Date().toISOString(), disp: dispositivo()}, x);
  if (PROPS.some(y => claveProp(y) === claveProp(r))) { cierraProp(); return estado('Esa propuesta ya estaba enviada o en cola.'); }
  PROPS.push(r); guardaProps(); cierraProp(); try { lotePinta(); } catch (e) {}
  await mandaPendientes();
  const y = PROPS[PROPS.length - 1];
  if (x.tipo === 'buzon') { estado(y.enviada ? '✅ Mensaje enviado. ¡Gracias!' + (x.correo ? ' Te contestaremos a tu correo.' : '') : '📴 Sin conexión: el mensaje queda guardado y se enviará solo al volver la cobertura.'); pintaMisProps(); return; }
  gcEv('propuesta/' + x.tipo + (y.enviada ? '' : '-en-cola'), 'Propuesta ' + x.tipo);   // v2.19
  avisoMarca(y.enviada ? '✅ Propuesta enviada. Queda pendiente de revisión; si se aprueba, saldrá en una versión próxima del mapa.' : '📴 Sin conexión: la propuesta queda guardada y se enviará sola al volver la cobertura.');
  $('marcaX').textContent = 'Cerrar';
  if (x.tipo === 'parking' || x.tipo === 'wikiloc') verFicha(x.id_actividad);
}
let MANDANDO = false;
async function mandaPendientes() {
  if (MANDANDO || !navigator.onLine) return; MANDANDO = true;
  try { for (const x of PROPS.filter(y => !y.enviada)) {
    if (enviadasHoy() >= PROP_LIM_DIA) break;
    const {enviada, ...datos} = x;
    const [U, C] = x.tipo === 'buzon' ? [BUZ_URL, BUZ_CAMPO] : [FORM_URL, FORM_CAMPO];   // E-056 v1.93
    try { await fetch(U, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({[C]: JSON.stringify(datos)})});
      x.enviada = new Date().toISOString(); guardaProps(); } catch (e) { break; } } }
  finally { MANDANDO = false; }
}
addEventListener('online', mandaPendientes);
setTimeout(mandaPendientes, 4000);

// --- 5) «Mis propuestas» (registro en este dispositivo) ---
function misFallos() { try { const l = JSON.parse(localStorage.getItem('e114-mis-fallos') || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
addEventListener('e114-fallo-enviado', () => { try { pintaMisProps(); } catch (e) {} });
function pintaMisProps() {
  const el = $('misProps'); if (!el) return;
  setTimeout(() => { try { const F = misFallos(), u = $('misFallos'); if (!u) return; $('misFallosN').textContent = F.length ? ' (' + F.length + ')' : '';
    u.innerHTML = F.length ? F.slice().reverse().map(x => `<li>${esc(String(x.f).slice(0, 10))} · 🐞 ${esc(x.t)}${x.id ? ` <small>(${esc(x.id)})</small>` : ''}</li>`).join('') : '<li>Aún no has enviado ninguno.</li>'; const cd = $('misDisp'); if (cd) cd.textContent = dispositivo(); } catch (e) {} }, 0);
  const pend = PROPS.filter(x => !x.enviada).length;
  $('misPropsN').textContent = PROPS.length ? ` (${PROPS.length}${pend ? `, ${pend} sin enviar` : ''})` : '';
  el.innerHTML = PROPS.length ? PROPS.slice().reverse().slice(0, 50).map(x => `<li>${esc(String(x.fecha).slice(0, 10))} · ${x.tipo === 'wikiloc' ? '🥾 Ruta de Wikiloc — ' + esc(x.nombre_actividad) : x.tipo === 'parking' ? '🅿 ' + esc(x.parking) + ' — ' + esc(x.nombre_actividad) : x.tipo === 'buzon' ? '✉ ' + esc((BUZ_TIPOS.find(t => t[0] === x.asunto) || ['', 'Mensaje'])[1]) + ': ' + esc(String(x.mensaje).slice(0, 60)) : '🚐 ' + esc(x.nombre) + (x.correccion_de ? ' (corrección)' : '')}${x.la != null ? ` · <a href="#" data-on="verEn" data-a="${encA(x.la, x.lo)}">ver</a>` : ''} · ${x.enviada ? 'enviada' : '<b>pendiente de envío</b>'}</li>`).join('') : '<li>Aún no has enviado ninguna.</li>';
}
pintaMisProps();

// ---------- E-097 (v1.50): BIENVENIDA la primera vez (una pantalla, «Entendido»; luego desde «ⓘ» arriba) ----------
const BIEN_KEY = 'e110-bienvenida-v2';   // E-110: clave nueva → la bienvenida nueva sale una vez también a quien ya vio la anterior
function pintaVisitas() {   // E-114 v1.82: número de visitas (GoatCounter); si no se puede leer, el último leído en este navegador
  const el = $('visitas'); if (!el) return;
  const pon = (u, viejo) => { if (!u || !u.n) return; el.textContent = 'Visitas desde el inicio: ' + u.n + (viejo && u.f ? ' (dato del ' + u.f + ')' : '');   /* v3.29: solo páginas, con su periodo */ el.hidden = false; };
  try { if (!window.GC || !GC.activo) return; pon(GC.ultimo(), true);
    GC.total().then(n => { if (n) pon({n}, false); }).catch(() => {}); } catch (e) {}
}
function abreBienvenida() { $('bienD').hidden = false; pintaVisitas(); setTimeout(() => { try { $('bienOk').focus({preventScroll: true}); } catch (e) {} const cj = $('bienD').querySelector('.bcj'); if (cj) cj.scrollTop = 0; }, 30); }   // v3.87: abre por ARRIBA (logo, avisos, novedades), no por el final (Rafael 2026-12-13 01:22)
function cierraBienvenida() { $('bienD').hidden = true; $('bienD').classList.remove('simple'); try { localStorage.setItem(BIEN_KEY, '1'); } catch (e) {} }
$('bienOk').onclick = cierraBienvenida;
$('bienD').addEventListener('click', e => { if (e.target === $('bienD')) cierraBienvenida(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('bienD').hidden) cierraBienvenida(); });
$('btnInfo').onclick = () => abreBienvenida();   // E-102: contador público
(() => { let visto = false; try { visto = localStorage.getItem(BIEN_KEY) === '1'; } catch (e) {} if (!visto) { const s = document.createElement('style');
  s.textContent = '#bienD.simple .bcj>:not(.logob):not(#bienT):not(.bque):not(.bque+p):not(#bienCu):not(#bienOk){display:none!important}'
    + '#bienD.simple #bienCu .entTx,#bienD.simple #bienCu #entCo,#bienD.simple #bienCu .mpeq{display:none}#bienD.simple .bcj:has(#bienCu) #bienOk{display:none}'
    + '#bienD.simple .bcj{display:flex;flex-direction:column}#bienD.simple .bcj>*{flex-shrink:0}#bienD.simple .bcj>#bienCu,#bienD.simple .bcj>#bienOk{order:1}';
  document.head.appendChild(s); $('bienD').classList.add('simple'); abreBienvenida(); } })();

// ---------- E-110 (v1.54): IDIOMA — traducción automática con el Traductor de Google ----------
// Solo si el usuario lo elige (botón 🌐 o aviso en la bienvenida): la página se abre por el proxy de Google
// (canterigeno-github-io.translate.goog), que traduce también las fichas y todo lo que se pinta después.
// Sin cobertura no hay traducción: el mapa original (español) sigue funcionando sin red.
// v2.01: el host original depende de dónde se abra (cantermaps.com o la dirección antigua de github.io).
const HOSTS_MAPA = ['cantermaps.com', 'www.cantermaps.com', 'canterigeno.github.io'];
const ORIG_HOST = (() => { const h = location.hostname; if (/\.translate\.goog$/.test(h)) { const o = h.replace(/\.translate\.goog$/, '').replace(/-/g, '.'); return HOSTS_MAPA.includes(o) ? o : 'cantermaps.com'; } return HOSTS_MAPA.includes(h) ? h : 'cantermaps.com'; })();
const TR_HOST = ORIG_HOST.replace(/\./g, '-') + '.translate.goog';
const EN_TRAD = /\.translate\.goog$/.test(location.hostname);
const IDIOMAS = [['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt', 'Português'], ['ca', 'Català'],
  ['eu', 'Euskara'], ['gl', 'Galego'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['cs', 'Čeština'], ['sk', 'Slovenčina'], ['sl', 'Slovenščina'],
  ['hr', 'Hrvatski'], ['hu', 'Magyar'], ['ro', 'Română'], ['bg', 'Български'], ['el', 'Ελληνικά'], ['sv', 'Svenska'], ['da', 'Dansk'],
  ['no', 'Norsk'], ['fi', 'Suomi'], ['et', 'Eesti'], ['lv', 'Latviešu'], ['lt', 'Lietuvių'], ['uk', 'Українська'], ['ru', 'Русский'],
  ['tr', 'Türkçe'], ['ar', 'العربية'], ['zh-CN', '中文'], ['ja', '日本語'], ['ko', '한국어']];
const AVISO_LANG = {en: 'View this map in English', fr: 'Voir cette carte en français', de: 'Diese Karte auf Deutsch ansehen',
  it: 'Vedi questa mappa in italiano', pt: 'Ver este mapa em português', ca: 'Veure aquest mapa en català', eu: 'Ikusi mapa hau euskaraz',
  gl: 'Ver este mapa en galego', nl: 'Deze kaart in het Nederlands bekijken', pl: 'Zobacz tę mapę po polsku', cs: 'Zobrazit tuto mapu česky',
  sv: 'Visa kartan på svenska', da: 'Se kortet på dansk', no: 'Se kartet på norsk', fi: 'Näytä kartta suomeksi', hu: 'A térkép magyarul',
  ro: 'Vezi harta în română', el: 'Δείτε τον χάρτη στα ελληνικά', uk: 'Переглянути карту українською', ru: 'Открыть карту на русском'};
function idiomaActual() { try { return new URLSearchParams(location.search).get('_x_tr_tl') || (EN_TRAD ? '' : 'es'); } catch (e) { return 'es'; } }
function urlIdioma(tl) {
  const u = new URL(location.href);
  for (const k of [...u.searchParams.keys()]) if (k.startsWith('_x_tr_')) u.searchParams.delete(k);
  if (tl === 'es') { u.hostname = ORIG_HOST; u.protocol = 'https:'; u.port = ''; return conSel(u); }
  u.hostname = TR_HOST; u.protocol = 'https:'; u.port = '';
  u.searchParams.set('_x_tr_sl', 'es'); u.searchParams.set('_x_tr_tl', tl); u.searchParams.set('_x_tr_hl', tl); u.searchParams.set('_x_tr_pto', 'wapp');
  return conSel(u);
}
function conSel(u) {   // v3.29: la selección de capas y filtros viaja al otro sitio (traducción ↔ original) en el «#»
  try { selGuarda(); const t = localStorage.getItem(SEL_K); if (t && t.length < 6000) u.hash = 'sel=' + mudB64(t); } catch (e) {}
  return u.toString();
}
function irIdioma(tl) {
  try { if (window.GC && GC.activo) GC.idioma(tl); } catch (e) {}
  if (navigator.onLine === false && tl !== 'es') { aviso('Sin cobertura no se puede traducir'); return; }
  setTimeout(() => { location.href = urlIdioma(tl); }, 150);
}
window.irIdiomaPropio = l => { const u = new URL(urlIdioma('es')); u.searchParams.set('lang', l); location.href = u.toString(); };   // v4.20: desde la traducción de Google a un idioma propio
function abreIdioma() {
  const act = idiomaActual(), L = $('langL'); L.textContent = '';
  const PROPIOS = (window.CMI18N && CMI18N.langs) || ['es'];   // v4.20: es/en/fr/pt son traducción propia (i18n.js); el resto, Google
  if (window.CMI18N) CMI18N.pintaSelector($('langP'));
  for (const [c, n] of (EN_TRAD ? [['es', 'Español (original)']] : []).concat(IDIOMAS.filter(x => !PROPIOS.includes(x[0])))) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.lang = c; b.translate = false;
    b.setAttribute('translate', 'no'); if (c === act) b.className = 'act'; b.onclick = () => irIdioma(c); L.appendChild(b);
  }
  $('langNota').textContent = EN_TRAD ? 'Traducción automática de Google. Sin cobertura, usa el mapa original en español.'
    : 'Otros idiomas: traducción automática con el Traductor de Google (la página se abre a través de Google; sin cobertura no funciona).';
  $('langD').hidden = false; setTimeout(() => $('langX').focus(), 30);
}
const cierraIdioma = () => { $('langD').hidden = true; };
$('btnLang').onclick = abreIdioma; $('langX').onclick = cierraIdioma;
$('langD').addEventListener('click', e => { if (e.target === $('langD')) cierraIdioma(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('langD').hidden) cierraIdioma(); });
(() => {   // aviso dentro de la bienvenida si el navegador está en otro idioma (no en la versión ya traducida)
  if (EN_TRAD) return;
  let nav = ''; try { nav = (navigator.languages && navigator.languages[0]) || navigator.language || ''; } catch (e) {}
  const base = nav.toLowerCase().split('-')[0]; if (!base || base === 'es') return;
  if (window.CMI18N && CMI18N.langs.includes(base)) return;   // v4.20: inglés, francés y portugués ya salen traducidos (i18n.js)
  if (window.CMI18N && CMI18N.lang !== 'es') return;          // ya eligió un idioma propio
  const cod = base === 'zh' ? 'zh-CN' : base, it = IDIOMAS.find(x => x[0] === cod); if (!it) return;
  const b = $('bienLangB'); b.textContent = '🌐 ' + (AVISO_LANG[cod] || ('View this map in ' + it[1]));
  b.setAttribute('translate', 'no'); b.lang = cod; b.onclick = () => irIdioma(cod); $('bienLang').hidden = false;
})();

// ---------- E-112 (v1.55): GUARDAR EL MAPA (casi obligatorio, nunca bloquea) ----------
// Bienvenida: botón grande «Guardar el mapa en el móvil». Franja naranja bajo la barra de arriba en cada visita hasta que se guarde
// (✕ la quita solo en esa visita; «Ya lo tengo guardado» la quita para siempre). La hoja explica qué hacer en cada dispositivo.
const GUARD_K = 'e112-guardar';
const leeG = () => { try { return JSON.parse(localStorage.getItem(GUARD_K) || '{}'); } catch (e) { return {}; } };
const ponG = o => { try { localStorage.setItem(GUARD_K, JSON.stringify(Object.assign(leeG(), o))); } catch (e) {} };
const UAg = navigator.userAgent || '';
const G_IOS = /iPhone|iPad|iPod/.test(UAg) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (G_IOS) document.documentElement.classList.add('ios');   // v2.37: casillas a 16 px solo en iOS (sin zoom al tocarlas)
const G_AND = /Android/.test(UAg);
const G_APP = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|Telegram|Snapchat|TikTok|musical_ly|; wv\)/.test(UAg);   // navegador dentro de otra app
const G_SAMSUNG = /SamsungBrowser/.test(UAg), G_IOS_OTRO = G_IOS && /CriOS|FxiOS|EdgiOS/.test(UAg);
function gInstalada() {
  try { if (matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true) return true; } catch (e) {}
  return !!leeG().ya;
}
function gEvento(q) { try { if (window.GC && GC.activo) GC.guardar(q); } catch (e) {} }
function gPlataforma() { return EN_TRAD ? 'traducida' : G_APP ? 'dentro-de-app' : G_IOS ? 'iphone' : promptInst ? 'instalable' : G_AND ? 'android' : 'ordenador'; }
function intentChrome() {   // E-113: abre esta misma dirección en Chrome desde el navegador de otra app (Android)
  const u = new URL(location.href); if (EN_TRAD) { return 'intent://' + ORIG_HOST + (ORIG_HOST === 'canterigeno.github.io' ? '/mapa-actividades/' : '/') + '?guardar=1#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(urlMapa()) + ';end'; }
  u.searchParams.set('guardar', '1');
  return 'intent://' + u.host + u.pathname + u.search + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(u.toString()) + ';end';
}
function abreGuardar() {
  if (G_IOS && !EN_TRAD) { abreIOS(); return; }   // v2.37: iPhone/iPad → pantalla de instalar con animación
  const pl = gPlataforma(), C = $('guardC'); gEvento('abre-' + pl);
  let h = '';
  if (pl === 'traducida') h = '<p>Para guardarlo, ábrelo sin traducir (en español) y guárdalo desde ahí; luego puedes usar 🌐 cuando quieras.</p>'
    + '<button type="button" class="ginst" id="gOrig">Abrir el mapa original</button>';
  else if (pl === 'instalable') h = '<p>Se guarda como una app: icono en la pantalla de inicio (o en el escritorio), se abre a pantalla completa y funciona sin cobertura.</p>'
    + '<button type="button" class="ginst" id="gInst">📲 Instalar el mapa</button>';
  else if (pl === 'iphone') h = '<p>En iPhone o iPad, en ' + (G_IOS_OTRO ? 'este navegador' : 'Safari') + ':</p><ol><li>' + (G_IOS_OTRO
      ? 'Toca el botón <b>Compartir</b> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H5v11h14V10h-2"/></svg> (el cuadrado con la flecha hacia arriba, arriba a la derecha).'
      : 'Toca <b>···</b> (los tres puntos de la barra de Safari) y después <b>Compartir</b> <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H5v11h14V10h-2"/></svg>. <small>En Safari antiguo o en iPad no hay «···»: el botón Compartir (el cuadrado con la flecha hacia arriba) está directamente en la barra.</small>')   // v3.29: Safari nuevo con «···»
    + '</li>'
    + '<li>Baja y elige <b>«Añadir a pantalla de inicio»</b>.</li><li>Pulsa <b>«Añadir»</b>. Ya tienes el icono «CanterMaps».</li></ol>'
    + (G_IOS_OTRO ? '<p class="actu">Si no te sale esa opción, abre el enlace en Safari y hazlo allí.</p>' : '');
  else if (pl === 'dentro-de-app') h = '<p>Lo estás viendo dentro de otra app (WhatsApp, Instagram, Telegram…) y desde ahí no se puede guardar.</p>'
    + (G_AND ? '<a class="ginst" id="gChrome" href="' + intentChrome() + '">🌐 Abrir en Chrome</a>' : '')
    + '<ol><li>Toca el menú <b>⋮</b> o <b>···</b> (arriba).</li><li>Elige <b>«Abrir en Chrome»</b>, <b>«Abrir en el navegador»</b> o <b>«Abrir en Safari»</b>.</li><li>Allí toca <b>«📲 Guardar el mapa»</b>.</li></ol>'
    + '<p class="actu">O copia el enlace y pégalo en tu navegador.</p>';
  else if (pl === 'android') h = (G_SAMSUNG
      ? '<p>En Samsung Internet:</p><ol><li>Toca el menú <b>≡</b> (abajo).</li><li>Elige <b>«Añadir página a»</b> → <b>«Pantalla de inicio»</b>.</li><li>Confirma. Ya tienes el icono «CanterMaps».</li></ol>'
      : '<p><b>Si arriba a la derecha ves los tres puntos ⋮</b> (estás en Chrome): tócalos y elige <b>«Instalar aplicación»</b> o <b>«Añadir a pantalla de inicio»</b>.</p>')
    + '<p><b>Si no ves los tres puntos</b> (lo has abierto desde Telegram, WhatsApp, el correo u otra app): ábrelo en Chrome con este botón y guárdalo allí.</p>'
    + '<a class="ginst" id="gChrome" href="' + intentChrome() + '">🌐 Abrir en Chrome</a>'
    + '<p class="actu">Si el botón no hace nada, copia el enlace y pégalo en Chrome.</p>';
  else h = '<p>En el ordenador: guárdalo en marcadores con <kbd>Ctrl</kbd>+<kbd>D</kbd> (<kbd>⌘</kbd>+<kbd>D</kbd> en Mac). '
    + 'En Chrome o Edge también puedes instalarlo como app con el icono de instalar de la barra de direcciones.</p>'
    + '<p>Y para el móvil, mándate el enlace y guárdalo allí.</p>';
  C.innerHTML = h;
  if ($('gInst')) $('gInst').onclick = async () => {
    const pr = promptInst; if (!pr) { abreGuardar(); return; }
    promptInst = null; gEvento('pulsa-instalar');
    try { pr.prompt(); const r = await pr.userChoice; gEvento(r && r.outcome === 'accepted' ? 'acepta' : 'rechaza'); if (r && r.outcome === 'accepted') guardado(); } catch (e) {}
  };
  if ($('gChrome')) $('gChrome').onclick = () => gEvento('abrir-en-chrome');
  if ($('gOrig')) $('gOrig').onclick = () => { const u = new URL(urlIdioma('es')); u.searchParams.set('guardar', '1'); location.href = u.toString(); };
  $('guardManda').hidden = !navigator.share;
  $('guardD').hidden = false; setTimeout(() => $('guardX').focus(), 30);
}
const urlMapa = () => 'https://cantermaps.com/';
$('guardCopia').onclick = async () => {
  let ok = false; try { await navigator.clipboard.writeText(urlMapa()); ok = true; } catch (e) {}
  aviso(ok ? 'Enlace copiado' : 'Copia este enlace: ' + urlMapa(), ok ? 2600 : 9000); gEvento('copia');
};
$('guardManda').onclick = async () => { try { await navigator.share({title: 'CanterMaps', text: 'CanterMaps: mapa de barrancos, cuevas, ferratas, montaña y pernocta', url: urlMapa()}); gEvento('manda'); } catch (e) {} };
$('guardYa').onclick = () => { ponG({ya: 1}); gEvento('ya-lo-tengo'); cierraGuardar(); pintaGuardar(); aviso('Perfecto: ya no te lo recordamos'); };
const cierraGuardar = () => { $('guardD').hidden = true; };
$('guardX').onclick = cierraGuardar;
$('guardD').addEventListener('click', e => { if (e.target === $('guardD')) cierraGuardar(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('guardD').hidden) cierraGuardar(); });
function guardado() { ponG({ya: 1, inst: Date.now()}); pintaGuardar(); aviso('¡Guardado! Ya lo tienes en la pantalla de inicio'); }
addEventListener('appinstalled', () => { gEvento('instalado'); guardado(); });
let gCerradaVisita = false;
if (!G_IOS && !G_AND) { $('bienGuardar').textContent = '⭐ Guardar el mapa'; $('btnInst').textContent = '⭐ Guardar el mapa'; }   // en el ordenador no es «en el móvil»
function pintaGuardar() {
  const inst = gInstalada();
  $('bienGuardar').hidden = $('bienGuardarT').hidden = inst; $('bienOk').classList.toggle('sec', !inst);
  $('btnInst').hidden = inst;
  $('guardB').hidden = inst || gCerradaVisita || !gTurno || !$('bienD').hidden;
}
var gTurno; CM_TURNO.pide('guardar', 10, () => { gTurno = true; pintaGuardar(); return !$('guardB').hidden; });
$('bienGuardar').onclick = () => { cierraBienvenida(); pintaGuardar(); abreGuardar(); };
$('btnInst').onclick = abreGuardar; $('guardBb').onclick = abreGuardar;
$('guardBx').onclick = () => { gCerradaVisita = true; gEvento('franja-ahora-no'); pintaGuardar(); };
new MutationObserver(pintaGuardar).observe($('bienD'), {attributes: true, attributeFilter: ['hidden']});
pintaGuardar();
try { if (new URLSearchParams(location.search).get('guardar') === '1' && !gInstalada()) setTimeout(abreGuardar, 600); } catch (e) {}

// ---------- E-096 (v1.49): COMPARTIR — el mapa (botón de la franja de arriba) y cada ficha ----------
// Usa el compartir del sistema (Web Share API); si no hay, copia al portapapeles y avisa «Enlace copiado».
// El enlace de una ficha abre el mapa con esa ficha (?id=ID de la tabla); los puntos de agua/vaciado van por coordenadas (?ll=lat,lon).
const MAPA_URL = HOSTS_MAPA.includes(location.hostname) || EN_TRAD ? 'https://cantermaps.com/' : location.origin + location.pathname.replace(/index\.html$/, '');
const INVITA = 'Mapa gratis de barrancos, vías ferratas, cuevas y sitios para dormir en furgo en toda España, con filtros y sin cobertura:';
let avisoT = null;
function aviso(t, ms = 2600) { const a = $('aviso'); a.textContent = t; a.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { a.hidden = true; }, ms); }
async function copia(t) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); return true; } } catch (e) {}
  try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
}
async function comparte(titulo, texto, url) {
  if (navigator.share) {
    try { await navigator.share({title: titulo, text: texto, url}); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }   // cancelado por el usuario: nada más
  }
  const ok = await copia(texto + '\n' + url);
  aviso(ok ? 'Enlace copiado' : 'Copia este enlace: ' + url, ok ? 2600 : 9000);
}
// E-114 v1.90 (orden de Rafael 19:14): botón redondo de INSTALAR junto a «Compartir»; usa beforeinstallprompt si existe y, si no,
// abre la hoja «Guardar el mapa» con los pasos de cada móvil; se oculta cuando el mapa ya se abre como app instalada.
const enApp = () => { try { return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true; } catch (e) { return false; } };
function pintaInst() { const b = $('btnTopInst'); if (!b) return; b.hidden = enApp();
  if (G_IOS && !b.classList.contains('instTxt')) { b.classList.add('instTxt'); b.textContent = 'Instalar'; b.title = 'Instalar CanterMaps en tu pantalla de inicio'; } }   // v2.37
$('btnTopInst').onclick = async () => { gEvento('boton-instalar'); const pr = promptInst; if (!pr) { abreGuardar(); return; }
  promptInst = null; try { pr.prompt(); const r = await pr.userChoice; gEvento(r && r.outcome === 'accepted' ? 'acepta' : 'rechaza'); if (r && r.outcome === 'accepted') guardado(); } catch (e) {} pintaInst(); };
addEventListener('appinstalled', pintaInst); pintaInst();
$('btnShare').onclick = () => { try { window.GC && GC.compartir('mapa'); } catch (e) {} comparte('Mapa de actividades', INVITA, MAPA_URL); };
// ---------- v3.62 (2026-12-11, chat CanterMaps menú; encargo de Rafael 11:09): MENÚ ☰ ----------
// La barra de arriba queda en buscador + ☰. Los botones de antes siguen en el DOM (ocultos en #topOld) y cada opción
// del menú los pulsa, así se reutilizan sus manejadores (también el delegado de edicion.js para «➕»).
(() => {
  const D = $('menuD'), B = $('btnMenu'); if (!D || !B) return;
  let push = false, tras = null;
  const items = () => [...D.querySelectorAll('[role=menuitem]')].filter(x => !x.hidden);
  const pinta = () => { const ti = $('btnTopInst'); D.querySelector('[data-mn=inst]').hidden = !!(ti && ti.hidden);
    const so = D.querySelector('[data-mn=salir]'); if (so) { let con = false; try { con = !!(window.CM_LISTAS && CM_LISTAS.conSesion && CM_LISTAS.conSesion()); } catch (e) {} so.hidden = !con; } };   // v3.84: «Cerrar sesión» solo con sesión abierta
  function abre() { pinta(); D.hidden = false; B.setAttribute('aria-expanded', 'true');
    try { history.pushState({cmMenu: 1}, ''); push = true; } catch (e) { push = false; }
    setTimeout(() => { const i = items()[0]; if (i) i.focus(); }, 30); }
  function fin() { D.hidden = true; B.setAttribute('aria-expanded', 'false'); const f = tras; tras = null; if (f) setTimeout(f, 0); else B.focus(); }
  function cierra(f) { if (D.hidden) return; tras = f || null; if (push) { push = false; history.back(); } else fin(); }
  addEventListener('popstate', () => { if (!D.hidden) { push = false; fin(); } });
  B.onclick = abre; $('menuX').onclick = () => cierra();
  D.addEventListener('click', e => { if (e.target === D) cierra(); });
  D.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); cierra(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const l = items(), k = l.indexOf(document.activeElement); e.preventDefault();
      const n = l[(k + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length]; if (n) n.focus(); }
    if (e.key === 'Tab') { const l = [$('menuX'), ...items()], k = l.indexOf(document.activeElement);
      if (e.shiftKey && k <= 0) { e.preventDefault(); l[l.length - 1].focus(); } else if (!e.shiftKey && k === l.length - 1) { e.preventDefault(); l[0].focus(); } } });
  const ACC = {
    act: () => $('btnAct').click(), prop: () => $('btnAnadir').click(), share: () => $('btnShare').click(), inst: () => $('btnTopInst').click(),
    mios: () => { if (window.CM_LISTAS && CM_LISTAS.abrePanel) CM_LISTAS.abrePanel(); },   // v3.81: ★ Mis sitios (cuentas.js; el botón ★ de arriba queda en #topOld, oculto)
    info: () => $('btnInfo').click(), lang: () => $('btnLang').click(), fondo: () => { if (window.cmFondoOffline) cmFondoOffline.abre(); },   // v3.66
    aviso: () => { if (window.cmAvisosMaterial) cmAvisosMaterial(); else location.hash = '#avisos-material'; },
    gpx: () => { if (window.cmMisGpx) cmMisGpx(); },   // v4.05: 🥾 Mis tracks GPX (mis-gpx.js, solo en este navegador)
    guias: () => { if (window.cmGuiasPapel) cmGuiasPapel(); else location.hash = '#guias-papel'; },   // v3.96: 📚 Guías en papel (guias-papel.js)
    salir: () => { if (window.CM_LISTAS && CM_LISTAS.salir) CM_LISTAS.salir(); } };   // v3.84
  D.querySelectorAll('[data-mn]').forEach(b => { b.onclick = () => { const f = ACC[b.dataset.mn]; try { gEvento('menu-' + b.dataset.mn); } catch (e) {} cierra(f); }; });
  // Avisos de material de los últimos 6 meses (misma regla que avisos-material.js): número en la opción y punto en ☰
  const h6 = (() => { const d = new Date(); d.setMonth(d.getMonth() - 6); return d.toISOString().slice(0, 10); })();
  fetch('avisos-material.json').then(r => r.json()).then(j => {
    const n = (j.avisos || []).filter(a => !!a.fecha && (a.fecha.length === 7 ? a.fecha + '-31' : a.fecha) >= h6).length;
    if (!n) return; const s = $('menuAvN'); s.textContent = n; s.title = n + (n === 1 ? ' aviso' : ' avisos') + ' de los últimos 6 meses'; s.hidden = false;
    $('menuPto').hidden = false; B.setAttribute('aria-label', B.getAttribute('aria-label') + ' (' + n + (n === 1 ? ' aviso' : ' avisos') + ' de material recientes)');
  }).catch(() => {});
})();
// v2.23: origen de un punto que no es de la tabla de España: x = agua/servicios/duchas, y<capa> = capas (escalada, montaña…), eu = fuera de España
function origenLL(la, lo) {
  if (X.some(x => x.la === la && x.lo === lo)) return 'x';
  const y = Y.find(y => y.la === la && y.lo === lo); if (y && y.y) return 'y' + y.y;
  for (const k in EUC) if ((EUC[k] || []).some(e => !e.h && e.f[0] === la && e.f[1] === lo)) return 'eu';
  return '';
}
function datosFicha() {
  if (FICHA && FICHA_LL && FICHA.la === FICHA_LL[0] && FICHA.lo === FICHA_LL[1]) {
    const p = FICHA; return {n: p.n || '(sin nombre)', tipo: BNOM[p.t] || '', zona: p.z || p.pr || '', la: p.la, lo: p.lo, url: MAPA_URL + '?id=' + encodeURIComponent(p.id)};
  }
  if (!FICHA_LL) return null;
  const tit = ($('fichaC0').querySelector('.pop b') || {}).textContent || 'Punto del mapa', la = +(+FICHA_LL[0]).toFixed(6), lo = +(+FICHA_LL[1]).toFixed(6);
  const k = FICHA ? '' : origenLL(FICHA_LL[0], FICHA_LL[1]);   // v2.23: de qué capa sale, para abrir su ficha al recibir el enlace
  // v3.21 (informe Dot): fuera de España el enlace lleva también el código de OpenStreetMap (&o=), para abrir ESE punto y no el más cercano
  const o = k === 'eu' && FICHA_EU && FICHA_EU[0] === FICHA_LL[0] && FICHA_EU[1] === FICHA_LL[1] && /^[nwr]\d+$/.test(FICHA_EU[4] || '') ? FICHA_EU[4] : '';
  return {n: tit, tipo: FICHA ? 'Parking de ' + (FICHA.n || BNOM[FICHA.t] || '') : '', zona: '', la, lo, url: MAPA_URL + '?ll=' + la + ',' + lo + (k ? '&k=' + k : '') + (o ? '&o=' + o : '')};
}
$('fichaSh').onclick = () => {
  const d = datosFicha(); if (!d) return;
  const txt = `${d.n}${d.tipo ? ' (' + d.tipo + ')' : ''} — en CanterMaps`;   // v2.23 (Rafael 21:12/21:15): solo el enlace de CanterMaps, sin coordenadas ni Google Maps
  try { window.GC && GC.compartir('ficha', d.n); } catch (e) {}   // E-102
  comparte(d.n + ' — en CanterMaps', txt, d.url);
};
let ENLACE_HECHO = false;
// v2.74 (Rafael 2026-12-08 11:42): al pulsar GPS el móvil abre el navegador y, al volver, a veces recarga la web y se pierde
// el sitio. Se apunta qué ficha estaba abierta y, si la web vuelve a abrirse en menos de 3 h, se reabre esa ficha.
const VUELTA_K = 'e114-vuelta';
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href*="maps/dir"]'); if (!a) return; const c = map.getCenter();
  try { localStorage.setItem(VUELTA_K, JSON.stringify({t: Date.now(), id: FICHA && FICHA.id || null, ll: FICHA_LL || null, la: c.lat, lo: c.lng, z: map.getZoom()})); } catch (er) {} }, true);
function vuelveDeGps() { let v = null; try { v = JSON.parse(localStorage.getItem(VUELTA_K) || 'null'); localStorage.removeItem(VUELTA_K); } catch (e) {}
  if (!v || !(Date.now() - v.t < 3 * 3600e3)) return;
  const p = v.id ? puntoPorId(v.id) : null;   // v4.24: también si la ficha se unió a otra (alias)
  if (p) { fichaDe(p); setTimeout(() => centraLibre([p.la, p.lo], Math.max(v.z || 0, 13)), 120); }
  else if (v.ll) { try { abreLL(v.ll, ''); } catch (e) {} map.setView(v.ll, Math.max(v.z || 0, 13)); }
  else if (isFinite(v.la)) map.setView([v.la, v.lo], v.z || 13); }
function abreDesdeEnlace() {
  if (ENLACE_HECHO) return; ENLACE_HECHO = true;
  const q = new URLSearchParams(location.search), id = q.get('id'), ll = q.get('ll');
  if (!id && !ll) { vuelveDeGps(); return; }
  try { const q2 = new URLSearchParams(location.search); ['id', 'll', 'k', 'o'].forEach(x => q2.delete(x));   // v2.25: el enlace se usa UNA vez;
    const s = q2.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (e) {}   // al recargar, mapa normal
  if ($('app').classList.contains('m-filtros')) ponModo('normal', false);
  if (id) {
    const abre = p => { if (!p) { estado('El enlace apunta a un punto que ya no está en el mapa.'); return; }
      try { const chk = document.querySelector('#side input.t[value="' + p.t + '"]') || document.querySelector('#side input.act[value="' + p.t + '"]');   // v4.18: el filtro de su tipo es input.t (input.t[value="r"]=Refugios, NO input.act[value="r"]=raquetas; input.t[value="c"]=Cuevas, NO crestas): con la lista unida querySelector cogía el primero del DOM y marcaba el tipo equivocado
        if (chk && !chk.checked) { chk.checked = true; chk.dispatchEvent(new Event('change', {bubbles: true})); } } catch (e) {}   // así el punto se dibuja, no solo la ficha
      fichaDe(p); setTimeout(() => centraLibre([p.la, p.lo], Math.max(map.getZoom(), 14)), 120); };
    const idc = idCanonico(id);   // v4.24: ficha ocultada por duplicada → se abre la canónica (alias anterior→canónico)
    const ab = p => { abre(p); if (p && p.id !== id) aviso('Ese enlace era de una ficha repetida que se unió a «' + p.n + '»: se abre la ficha actual.', 8000); };
    const p = puntoPorId(id);
    if (!p && extraHay()) { extraCarga().then(() => ab(puntoPorId(id))); return; }   // v3.36: puede ser una cueva oculta aún sin bajar (o su canónica)
    ab(p); return;
  }
  const m = /^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/.exec(ll.trim());
  if (!m) return;
  const c = [+m[1], +m[2]];
  abreLL(c, String(q.get('k') || ''), String(q.get('o') || '')).then(ok => { if (ok) return;
    FICHA_LL = c; selMk.setLatLng(c); if (!map.hasLayer(selMk)) selMk.addTo(map);
    setTimeout(() => centraLibre(c, 16), 120);
    estado('Punto compartido: marcado con un círculo rojo.'); }).catch(() => {});
}
// Centra un punto en la parte del mapa que deja libre la ficha (abajo en el móvil, a un lado en pantalla ancha).
function centraLibre(ll, z) { map.invalidateSize(); map.setView(ll, z, {animate: false});
  const fi = $('ficha'); if (fi.hidden) return; const mov = innerWidth <= 700; map.panBy([mov ? 0 : (fi.offsetWidth + 12) / 2, mov ? fi.offsetHeight / 2 : 0], {animate: false}); }
// v2.23: abre la ficha del punto de un enlace ?ll= (el más cercano a < 15 m): tabla de España, agua/servicios (k=x), capas (k=y<capa>) o fuera de España
// (k=eu o sin k: se baja la celda de 1° del punto aunque esté lejos). Devuelve false si no lo encuentra (entonces, círculo rojo como antes).
async function abreLL(c, k, o) {
  const cerca = (la, lo) => distKm(c[0], c[1], la, lo) < 0.015, mejor = (arr, f) => { let b = null, bd = 1e9; for (const e of arr) { const [la, lo] = f(e); const d = distKm(c[0], c[1], la, lo); if (d < bd) { bd = d; b = e; } } return bd < 0.015 ? b : null; };
  const ir = (ll, html) => { abreFicha(html, ll, null); setTimeout(() => centraLibre(ll, Math.max(map.getZoom(), 15)), 120); return true; };
  if (!k) { let p = mejor(P.filter(p => p.la != null && cerca(p.la, p.lo)), p => [p.la, p.lo]);
    if (!p && extraHay() && await extraCarga()) p = mejor(P.filter(p => p.x && cerca(p.la, p.lo)), p => [p.la, p.lo]);   // v3.36
    if (p) { fichaDe(p); setTimeout(() => centraLibre([p.la, p.lo], Math.max(map.getZoom(), 14)), 120); return true; } }
  if (k === 'x') { if (await cargaCapas()) { const x = mejor(X, x => [x.la, x.lo]); if (x) return ir([x.la, x.lo], fichaX(x)); } return false; }
  if (k[0] === 'y' && k.length > 1) { const busca = () => mejor(Y.filter(y => y.y === k.slice(1)), y => [y.la, y.lo]);
    const hay = (await Promise.all((k === 'yz' ? ['z', 'k', 'g', 'h'] : [k.slice(1)]).map(cargaY))).some(Boolean);   // escalada: una zona puede venir de cualquiera de las cuatro capas
    let y = hay ? busca() : null;
    if (!y && k === 'yz') { const ix = await zeuIdx(), cz = Math.floor(c[0] / 2) * 2 + '_' + Math.floor(c[1] / 2) * 2; if (ix && ix.celdas[cz]) { await zeuCelda(cz); y = busca(); } }   // o de la celda de escalada de Europa
    return y ? ir([y.la, y.lo], fichaY(y)) : false; }
  if (!EUI && !(await euIndice())) return false;
  const ck = Math.floor(c[0]) + '_' + Math.floor(c[1]);
  // v3.21: se miran las DOS capas (actividades y agua) antes de elegir; con código de OSM (&o=) se abre exactamente ese punto.
  const filas = [];
  for (const a of [false, true]) { if (!euTiene(ck, a)) continue; await euCarga(ck, a, false); filas.push(...(EUC[(a ? 'a:' : 'c:') + ck] || []).filter(e => !e.h)); }
  const exacta = o ? filas.find(e => e.f[4] === o) : null;
  const e = exacta || mejor(filas, e => [e.f[0], e.f[1]]);
  return e ? ir([e.f[0], e.f[1]], fichaEU(e.f)) : false;
}

// ---------- E-114 (v1.88, orden de Rafael 2026-12-03 18:50): LA SELECCIÓN DEL PANEL SE GUARDA EN ESTE NAVEGADOR ----------
// Casillas y desplegables del panel en localStorage «e114-seleccion-v1» (clave «#id» o «clase:valor»); país/provincia/municipio por
// NOMBRE porque los índices geo/ cambian de una versión a otra. Lo que no esté guardado (casilla nueva) se queda como viene de fábrica.
// No se guardan el buscador ni los km de «Buscar alrededor». «↺ Restablecer» borra lo guardado y recarga.
// ---------- E-114 (v1.89, orden de Rafael 2026-12-03 18:52): UNA CASILLA POR ACTIVIDAD en «Tipo de actividad» ----------
// 🧗 escalada (zonas de OpenStreetMap de España y Europa + vías de Camptocamp), ⛷ esquí de travesía, 🥾 raquetas, 🏔 alpinismo, crestas y hielo
// (Camptocamp + rutas de invierno de OpenStreetMap). Mueven las casillas internas ocultas (#yInt): .cy[z], .cy[m] y .ym.
function m_k(y) { return yKind(y, vals('ym')); }
function actSync() {
  const A = vals('act');
  document.querySelectorAll('#yInt .ym').forEach(e => { e.checked = e.value === 'a' ? (A.has('a') || A.has('c') || A.has('h')) : A.has(e.value); });   // v3.10: crestas y hielo aparte
  [['z', A.has('s')], ['m', A.size > 0]].forEach(([v, on]) => { const e = document.querySelector('#yInt .cy[value=' + v + ']'); if (e && e.checked !== on) { e.checked = on; e.dispatchEvent(new Event('change')); } });
}
document.querySelectorAll('.act').forEach(e => e.addEventListener('change', actSync));
if ($('leyIco2')) $('leyIco2').innerHTML = [['B', COL.azul, 'barranco (descensor en ocho)'], ['BA', APX_COL, 'barranco de ubicación aproximada (amarillo: sin inicio de la fuente ni parking; compruébala en la reseña)'], ['K', CUEVA, 'cueva (casco con frontal)'], ['Q', REFU, 'refugio'], ['N', NORD, 'esquí nórdico (estación o circuitos de fondo)'], ['U', ALP, 'esquí alpino (estación)'],
  ['T', COL.verde, 'camping'], ['G', XK.f.c, 'agua (grifo)'], ['V', XK.v.c, 'vaciado'], ['D', DU_AZ, 'ducha (consta que se puede usar)'], ['D', XK.h.c, 'ducha (sin constancia; lo normal es que sí)']]
  .map(([k, c, t]) => '<span style="white-space:nowrap">' + actSvg(k, c, 16) + ' ' + t + '</span>').join(' · ');   // v1.90
if ($('leyIco')) $('leyIco').innerHTML = [['s', 'escalada (mosquetón)'], ['e', 'esquí de travesía'], ['r', 'raquetas'], ['a', 'alpinismo (crampón)'], ['c', 'crestas'], ['h', 'hielo y mixto'], ['f', 'vía ferrata (escalera)']]
  .map(([k, t]) => '<span style="white-space:nowrap">' + actSvg(k, '#2f6fd0', 16) + ' ' + t + '</span>').join(' · ');
function selMigra(c) {   // selección guardada por la v1.88 (casillas internas) → casillas de actividad
  if (c && '#rmax' in c && !('#rhasta' in c)) { c['#rhasta'] = c['#rmax'] || ''; delete c['#rmax']; }   // v2.32: «Rápel máx. hasta» de la v2.26 → «hasta»
  if (c && 'act:a' in c && !('act:c' in c)) { c['act:c'] = c['act:a']; c['act:h'] = c['act:a']; }   // v3.10
  if (!c || 'act:s' in c || !('cy:m' in c || 'cy:z' in c)) return;
  const m = !!c['cy:m']; c['act:s'] = c['cy:z'] || (m && c['ym:s'] !== 0) ? 1 : 0;
  ['e', 'r', 'a'].forEach(g => { c['act:' + g] = m && c['ym:' + g] !== 0 ? 1 : 0; });
}
var SEL_LISTO = false, SEL_FUERA = false;
const SEL_K = 'e114-seleccion-v1';
function selClave(e) { return e.id ? '#' + e.id : (e.className.split(' ')[0] || '?') + ':' + e.value; }
function selCampos() { return [...document.querySelectorAll('#side input[type=checkbox], #side select, #side input.rnum')].filter(e => !['cc', 'pr', 'mu', 'rad', 'radSin', 'radR', 'otrosPaises'].includes(e.id) && !e.closest('#yInt') && !e.closest('#ccPick') && !e.classList.contains('almNoSel')); }   // v3.68: la capa de aludes guarda su estado aparte (aludes-meteo.js)
function selLee() { try { return JSON.parse(localStorage.getItem(SEL_K) || 'null'); } catch (e) { return null; } }
function selGeoNombres() {   // v2.63: {ps: [ISO], rs: [[ISO, región]], ms: [[ISO, región, municipio]]} o null
  const L0 = GEO.L; if (!L0) { const v = selLee(); return (v && v.g) || null; }
  if (!GS) return null; const iso = r => L0.paises[L0.regiones[r][0]][0];
  return {ps: [...GSEL.p].map(i => L0.paises[i][0]), rs: [...GSEL.r].map(r => [iso(r), L0.regiones[r][1]]), ms: [...GSEL.m].map(m => { const r = L0.municipios[m][0]; return [iso(r), L0.regiones[r][1], L0.municipios[m][1]]; })};
}
// v3.29 (lote de comentarios de los probadores: «las casillas de barrancos/cuevas/ferratas vuelven a marcarse aunque las desmarque»).
// Causas encontradas y arreglos:
//  · Lo que se tocaba ANTES de cargar los datos no se guardaba (SEL_LISTO falso) y después selRestaura / filActiva (1.ª vez) lo pisaban
//    con lo guardado o con «todo encendido» → ahora se apunta qué casillas tocó la persona (SEL_TOCADAS) y la restauración no las toca.
//  · selGuarda escribía en CADA aplicar() (se llama desde 35 sitios: capas que terminan de bajar, lugar…), así que otra pestaña o la app
//    instalada abierta en segundo plano con la selección vieja volvía a escribir la suya y deshacía el cambio → ahora solo se escribe si la
//    selección de ESTA página ha cambiado desde lo último que leyó o escribió (SEL_ULT), y se escucha «storage» para seguir a las demás.
//  · Se guarda también al cambiar cualquier casilla (aunque falle aplicar) y al salir (pagehide / pestaña oculta).
//  · Al cambiar de idioma (Google Traductor = otro sitio con otro almacén) la selección viaja en el enlace (#sel=…) y se recoge al llegar.
//  · Se pide almacenamiento persistente (navigator.storage.persist) para que el navegador no lo borre por falta de espacio.
//  Siguen pudiendo «volver» (no es fallo del código): Safari borra los datos de una web que no se abre en 7 días (salvo instalada en la
//  pantalla de inicio), cantermaps.com y canterigeno.github.io guardan aparte, y el reinicio de capas cada FIL_DIAS días (orden de Rafael).
let SEL_ULT = null;
const SEL_TOCADAS = new Set();
function selTexto() { const o = {v: 1, c: {}}; selCampos().forEach(e => { o.c[selClave(e)] = e.type === 'checkbox' ? (e.checked ? 1 : 0) : e.value; });
  const g = selGeoNombres(); if (g) o.g = g; return JSON.stringify(o); }
function selGuarda(forzar) {
  if (!SEL_LISTO || SEL_FUERA) return;
  let t; try { t = selTexto(); } catch (e) { return; }
  if (!forzar && t === SEL_ULT) return;   // nada cambió en esta página: no pisar lo que otra pestaña haya guardado
  SEL_ULT = t; try { localStorage.setItem(SEL_K, t); } catch (e) {}
}
function selRestaura() {   // una vez, con los datos ya cargados y antes del primer aplicar()
  if (SEL_LISTO) return; const v = selLee(); selMigra(v && v.c);
  if (v && v.c) selCampos().forEach(e => { const k = selClave(e); if (!(k in v.c) || SEL_TOCADAS.has(e)) return;
    if (e.type === 'checkbox') { const on = !!v.c[k]; if (e.checked === on) return; e.checked = on;
      if (e.classList.contains('cap') || e.classList.contains('cy') || e.classList.contains('act')) e.dispatchEvent(new Event('change')); }   // sin burbuja: solo baja la capa; aplicar() va después
    else if (!e.options) { if (typeof v.c[k] === 'string' && /^\d{0,3}$/.test(v.c[k])) e.value = v.c[k]; }   // v2.32: rápel desde/hasta
    else if ([...e.options].some(o => o.value === v.c[k])) e.value = v.c[k]; });
  cuVale();   // v4.64
  if (FIL_TOCA) filActiva();   // v2.16
  SEL_LISTO = true; try { estadoGratis(); } catch (e) {}
  try { SEL_ULT = localStorage.getItem(SEL_K); } catch (e) {}
  if (FIL_TOCA || SEL_TOCADAS.size) selGuarda(true);
  /* el aviso de filtros pide turno al cargar el script */
}
// v3.29: guardar al cambiar (y apuntar lo tocado antes de cargar), al salir, y seguir lo que guarden otras pestañas
$('side').addEventListener('change', ev => { const e = ev.target; if (!e || !e.matches || !e.matches('input,select')) return;
  if (!SEL_LISTO) SEL_TOCADAS.add(e); else selGuarda(); }, true);
addEventListener('pagehide', () => selGuarda());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') selGuarda(); });
addEventListener('storage', ev => { if (ev.key === SEL_K) SEL_ULT = ev.newValue; });   // la otra pestaña manda: esta no la pisa si no cambia nada
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persisted().then(p => { if (!p) navigator.storage.persist().catch(() => {}); }).catch(() => {}); } catch (e) {}
function selGeoIni() {   // lugar guardado (formato v2.63 o el antiguo {p, r, m, px}), en cuanto está lugares-admin.json
  const v = selLee(), g = v && v.g, L0 = GEO.L; if (!g || !L0 || GS) return;
  const ip = c => L0.paises.findIndex(p => p[0] === c && p[2]), ir = (c, n) => { const p = ip(c); return L0.regiones.findIndex(r => r[0] === p && r[1] === n && r[2]); };
  const im = (c, n, m) => { const r = ir(c, n); return r < 0 ? -1 : L0.municipios.findIndex(x => x[0] === r && x[1] === m && x[2]); };
  if (g.ps || g.rs || g.ms) { (g.ps || []).forEach(c => { const i = ip(c); if (i >= 0) GSEL.p.add(i); }); (g.rs || []).forEach(([c, n]) => { const i = ir(c, n); if (i >= 0) GSEL.r.add(i); });
    (g.ms || []).forEach(([c, n, m]) => { const i = im(c, n, m); if (i >= 0) GSEL.m.add(i); }); }
  else { if (g.p) { const i = ip(g.p); if (i >= 0) GSEL.p.add(i); } (g.px || []).forEach(c => { const i = ip(c); if (i >= 0) GSEL.p.add(i); });
    if (g.r != null && g.p) { const i = ir(g.p, g.r); if (i >= 0) GSEL.r.add(i); if (g.m != null) { const k = im(g.p, g.r, g.m); if (k >= 0) GSEL.m.add(k); } } }
  geoLee();
  let enl = false; try { const q = new URLSearchParams(location.search); enl = !!(q.get('id') || q.get('ll')); } catch (e) {}
  if (!enl && VMAP_INI !== 'mundo' && VMAP_INI !== 'ultima') geoEncuadra();   // v2.32
  if (P.length) aplicar();
}
if ($('selReset')) $('selReset').onclick = () => { SEL_FUERA = true; try { localStorage.removeItem(SEL_K); } catch (e) {} location.reload(); };

// v3.29: al cambiar de idioma (Google Traductor es otro sitio y otro almacén) la selección llega en «#sel=…»: se guarda aquí antes de nada
// (y cuenta como visita ya hecha, para que no salte el «todo encendido» de la primera vez).
(() => { try { const h = location.hash || ''; if (!h.startsWith('#sel=')) return;
  const t = mudDeB64(h.slice(5)); const o = JSON.parse(t);
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  if (!o || o.v !== 1 || typeof o.c !== 'object') return;
  localStorage.setItem(SEL_K, t); if (localStorage.getItem('e114-filtros-reinicio') === null) localStorage.setItem('e114-filtros-reinicio', String(Date.now()));
} catch (e) {} })();
// ---------- E-114 v2.16 (ORDEN de Rafael 2026-12-05 09:46): CADA FIL_DIAS DÍAS SE VUELVEN A MOSTRAR TODAS LAS CAPAS ----------
// Para que nadie se olvide de las duchas, el agua, la pernocta… La primera vez (sin selección guardada) se encienden todas sin aviso.
// Después, cuando pasan FIL_DIAS días desde el último reinicio: se guarda la selección anterior (e114-filtros-anteriores), se vuelve a la de
// fábrica con todas las capas encendidas (sin tocar país/provincia) y sale un aviso con «Volver a mis filtros». Un solo aviso por visita:
// filtros > servicios (¿Fuiste a estos sitios?) > café; el día del reinicio no salen ni la validación ni el café. No se hace a robots (pruebas).
const FIL_DIAS = 30;   // cada cuántos días (Rafael dudó entre 15 y 30)
const FIL_K = 'e114-filtros-reinicio', FIL_ANT = 'e114-filtros-anteriores', FIL_AVISO = 'e114-filtros-aviso-dia', FIL_CAPAS = '.t, .cap, .act, .cy';
let FIL_TOCA = 0;   // 0 nada · 1 primera vez (sin aviso) · 2 reinicio con aviso
(() => {
  if (navigator.webdriver || /importar=/.test(location.hash)) return;
  let t = null, sel = null; try { t = localStorage.getItem(FIL_K); sel = localStorage.getItem(SEL_K); } catch (e) { return; }
  const ahora = Date.now();
  if (t === null && sel === null) FIL_TOCA = 1;
  else if (t === null || !(ahora - (+t) < FIL_DIAS * 864e5)) FIL_TOCA = 2;
  if (!FIL_TOCA) return;
  try {
    localStorage.setItem(FIL_K, String(ahora));
    if (FIL_TOCA === 2) {
      let o = null; try { o = JSON.parse(sel); } catch (e) {}
      if (sel !== null) localStorage.setItem(FIL_ANT, sel);
      localStorage.setItem(SEL_K, JSON.stringify(o && o.g ? {v: 1, c: {}, g: o.g} : {v: 1, c: {}}));
      localStorage.setItem(FIL_AVISO, valDia(ahora));
    }
  } catch (e) { FIL_TOCA = 0; }
})();
// ---------- E-114 v2.32 (ORDEN de Rafael 2026-12-06 08:32): VISTA AL ABRIR ----------
// Primera visita y cada vez que se reactivan todos los filtros (FIL_TOCA): el MUNDO entero, para ver todo lo registrado en burbujas.
// Las demás visitas: la última vista de este dispositivo (e114-vista-mapa). Con enlace compartido (?id / ?ll) manda el enlace.
// Las pruebas pueden forzarlo con ?vista=mundo (los robots no tienen FIL_TOCA).
const VMAP_K = 'e114-vista-mapa';
let VMAP_INI = '';   // 'mundo' | 'ultima' | 'enlace' | '' (la de fábrica: España)
function vistaMundo() { map.fitBounds([[-50, -165], [70, 165]], {animate: false}); }
(() => {
  let q = null; try { q = new URLSearchParams(location.search); } catch (e) {}
  if (q && (q.get('id') || q.get('ll'))) { VMAP_INI = 'enlace'; return; }
  if (FIL_TOCA || (q && q.get('vista') === 'mundo')) { VMAP_INI = 'mundo'; vistaMundo(); return; }
  let v = null; try { v = JSON.parse(localStorage.getItem(VMAP_K) || 'null'); } catch (e) {}
  if (v && isFinite(v.la) && isFinite(v.lo) && isFinite(v.z) && Math.abs(v.la) <= 85) { VMAP_INI = 'ultima'; map.setView([v.la, Math.max(-180, Math.min(180, v.lo))], Math.max(1, Math.min(18, v.z)), {animate: false}); }
})();
// Lo que encuadra un enlace compartido NO se guarda como «última vista» hasta que la persona mueva el mapa ella misma (orden v2.25:
// al recargar no se vuelve al punto del enlace).
let VMAP_MIA = VMAP_INI !== 'enlace';
['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => map.getContainer().addEventListener(ev, () => { VMAP_MIA = true; }, {passive: true}));
{ let tv = null; map.on('moveend', () => { if (!VMAP_MIA) return; clearTimeout(tv); tv = setTimeout(() => { const c = map.getCenter();
    try { localStorage.setItem(VMAP_K, JSON.stringify({la: +c.lat.toFixed(5), lo: +c.lng.toFixed(5), z: map.getZoom()})); } catch (e) {} }, 400); }); }
function filHoy() { try { return localStorage.getItem(FIL_AVISO) === valDia(Date.now()); } catch (e) { return false; } }
function filActiva() {   // dentro de selRestaura, antes del primer aplicar()
  selCampos().filter(e => e.type === 'checkbox' && e.matches(FIL_CAPAS) && !e.checked && !SEL_TOCADAS.has(e)).forEach(e => {   // v3.29: lo que la persona ya tocó, se respeta
    e.checked = true; if (!e.classList.contains('t')) e.dispatchEvent(new Event('change')); });
}
function filAbre() {
  const d = $('filD'); if (!d) return; let ant = null; try { ant = localStorage.getItem(FIL_ANT); } catch (e) {}
  $('filVolver').hidden = !ant; $('filN').textContent = String(FIL_DIAS);
  d.hidden = false; setTimeout(() => { try { $('filOk').focus(); } catch (e) {} }, 30);
}
try { if (FIL_TOCA === 2) localStorage.setItem('cm-fil-pend', '1');
  if (localStorage.getItem('cm-fil-pend') === '1') CM_TURNO.pide('filtros', 2, () => { if (!$('filD')) return false; localStorage.removeItem('cm-fil-pend'); filAbre(); return true; }); } catch (e) {}
function filCierra() { if ($('filD')) $('filD').hidden = true; }
if ($('filD')) {
  $('filOk').onclick = filCierra; $('filX').onclick = filCierra;
  $('filD').addEventListener('click', e => { if (e.target === $('filD')) filCierra(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('filD').hidden) filCierra(); });
  $('filVolver').onclick = () => { let ant = null; try { ant = localStorage.getItem(FIL_ANT); } catch (e) {}
    if (!ant) return filCierra(); SEL_FUERA = true; try { localStorage.setItem(SEL_K, ant); } catch (e) {} location.reload(); };
}
function valToca() {   // ¿va a salir hoy «¿Fuiste a estos sitios?»? (entonces no sale el café en esta visita)
  if (!$('validD')) return false; let dia = ''; try { dia = localStorage.getItem(VAL_DIA) || ''; } catch (e) {}
  return dia !== valDia(Date.now()) && !filHoy() && valPendientes().length > 0;
}


// ---------- E-056 v2.01 (orden de Rafael 2026-12-03 20:27): MUDANZA a cantermaps.com sin romper a nadie ----------
// En la dirección ANTIGUA (canterigeno.github.io/mapa-actividades/ y su traducción) el mapa sigue funcionando entero y sale
// arriba un aviso «CanterMaps se ha mudado» con un botón que abre https://cantermaps.com/ llevando tus datos de este
// navegador en el «#» del enlace (no se manda a ningún servidor). En cantermaps.com, si llega «#importar=…», se pregunta
// antes de copiarlos y nunca se pisa lo que ya hubiera allí (parkings y propuestas se juntan).
const MUD_CLAVES = [MIOS_KEY, PROP_KEY, DISP_KEY, VISTA_KEY, SEL_K, BIEN_KEY], MUD_LUEGO = 'e056-mudanza-luego', MUD_DEST = 'https://cantermaps.com/';
const MUD_VIEJO = location.hostname === 'canterigeno.github.io' || location.hostname === 'canterigeno-github-io.translate.goog'
  || new URLSearchParams(location.search).get('mudanza') === 'prueba';
function mudB64(s) { const b = new TextEncoder().encode(s); let t = ''; for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function mudDeB64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const t = atob(s), b = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return new TextDecoder().decode(b); }
function mudEnlace() {
  const d = {}; for (const k of MUD_CLAVES) { try { const v = localStorage.getItem(k); if (v !== null) d[k] = v; } catch (e) {} }
  const destino = (new URLSearchParams(location.search).get('mudanza_destino')) || MUD_DEST;   // solo para las pruebas
  return Object.keys(d).length ? destino + '#importar=' + mudB64(JSON.stringify({v: 1, de: location.hostname, d})) : destino;
}
// v2.02: antes de avisar se mira que la dirección nueva ya tenga el importador (si no, se callaría y los datos se quedarían aquí).
function mudAviso() {
  if (!MUD_VIEJO || /[?&]pruebas\b/.test(location.search) || localStorage.getItem('e114-pruebas')) return;   // v3.02: no en la web de pruebas
  try { if (Date.now() - (+localStorage.getItem(MUD_LUEGO) || 0) < 3 * 864e5) return; } catch (e) {}
  const destino = (new URLSearchParams(location.search).get('mudanza_destino')) || MUD_DEST;
  fetch(destino + 'app.js', {cache: 'no-store'}).then(r => r.ok ? r.text() : '').then(t => { if (t.includes('function mudImportar')) mudMostrar(); }).catch(() => {});
}
function mudMostrar() {
  const inst = (() => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } })();
  const n = (() => { try { return Object.keys(JSON.parse(localStorage.getItem(MIOS_KEY) || '{}') || {}).length; } catch (e) { return 0; } })();
  const np = (() => { try { return (JSON.parse(localStorage.getItem(PROP_KEY) || '[]') || []).length; } catch (e) { return 0; } })();
  const div = document.createElement('div'); div.id = 'mudanza'; div.setAttribute('role', 'alert'); div.translate = true;
  div.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:4000;background:#1f3b2d;color:#fff;padding:10px 12px;font:15px/1.35 system-ui,sans-serif;box-shadow:0 2px 8px #0006;display:flex;flex-wrap:wrap;gap:8px;align-items:center';
  const datos = n || np ? ` Tus datos de aquí (${n ? n + ' parking(s) marcado(s)' : ''}${n && np ? ' y ' : ''}${np ? np + ' propuesta(s)' : ''}, y tu selección) se llevan con el botón.` : '';
  div.innerHTML = '<span style="flex:1 1 260px"><b>CanterMaps se ha mudado a cantermaps.com</b>. ' +
    (inst ? 'Ábrela con el botón e instálala desde allí («Guardar el mapa»); después puedes quitar esta app.' : 'Esta dirección sigue funcionando, pero la buena es la nueva.') + datos + '</span>' +
    '<a id="mudIr" href="#" style="background:#fff;color:#1f3b2d;font-weight:700;padding:8px 12px;border-radius:20px;text-decoration:none">Abrir cantermaps.com</a>' +
    '<button id="mudLuego" type="button" style="background:transparent;color:#fff;border:1px solid #fff9;padding:7px 10px;border-radius:20px">Más tarde</button>';
  document.body.appendChild(div);
  const ir = div.querySelector('#mudIr');
  ir.href = mudEnlace();
  ir.onclick = () => { ir.href = mudEnlace(); try { if (window.GC && GC.activo) GC.guardar('mudanza-abrir'); } catch (e) {} if (inst) { ir.target = '_blank'; ir.rel = 'noopener'; } };
  div.querySelector('#mudLuego').onclick = () => { try { localStorage.setItem(MUD_LUEGO, String(Date.now())); } catch (e) {} div.remove(); };
}
function mudImportar() {
  const hs = location.hash || ''; if (!hs.startsWith('#importar=')) return;
  let p = null; try { p = JSON.parse(mudDeB64(hs.slice(10))); } catch (e) { p = null; }
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  if (!p || !p.d || typeof p.d !== 'object') { aviso('El enlace de traspaso no se ha podido leer'); return; }
  let n = 0, np = 0; try { n = Object.keys(JSON.parse(p.d[MIOS_KEY] || '{}') || {}).length; np = (JSON.parse(p.d[PROP_KEY] || '[]') || []).length; } catch (e) {}
  if (!confirm('¿Traer tus datos del mapa antiguo a CanterMaps?\n\n' + (n ? '· ' + n + ' parking(s) marcado(s)\n' : '') + (np ? '· ' + np + ' propuesta(s) enviadas\n' : '') + '· tu selección de capas y filtros\n\nLo que ya tengas aquí no se borra.')) return;
  let hechos = 0;
  for (const k of MUD_CLAVES) {
    if (!(k in p.d) || typeof p.d[k] !== 'string') continue;
    let actual = null; try { actual = localStorage.getItem(k); } catch (e) {}
    try {
      if (actual === null) { localStorage.setItem(k, p.d[k]); hechos++; }
      else if (k === MIOS_KEY) { const o = Object.assign({}, JSON.parse(p.d[k]) || {}, JSON.parse(actual) || {}); localStorage.setItem(k, JSON.stringify(o)); hechos++; }
      else if (k === PROP_KEY) { const ya = JSON.parse(actual) || [], vis = new Set(ya.map(x => JSON.stringify(x))); for (const x of JSON.parse(p.d[k]) || []) if (!vis.has(JSON.stringify(x))) ya.push(x); localStorage.setItem(k, JSON.stringify(ya.slice(-300))); hechos++; }
    } catch (e) {}
  }
  try { if (window.GC && GC.activo) GC.guardar('mudanza-importa'); } catch (e) {}
  try { sessionStorage.setItem('e056-mudanza-hecha', String(hechos)); } catch (e) {}
  location.reload();
}
(() => { try { const h = sessionStorage.getItem('e056-mudanza-hecha'); if (h !== null) { sessionStorage.removeItem('e056-mudanza-hecha'); setTimeout(() => aviso('Datos del mapa antiguo traídos', 4000), 800); } } catch (e) {} })();
if (MUD_VIEJO) CM_TURNO.pide('mudanza', 6, () => { const n = document.body.children.length; mudAviso(); return document.body.children.length > n; }); else { mudImportar(); window.addEventListener('hashchange', mudImportar); }

// ---------- E-056 v2.06: CONTADOR DE NOVEDADES (novedades.json, calculado en cada publicación) ----------
// Si la última publicación trajo puntos nuevos y es de hace 7 días o menos: «🔥 +N puntos nuevos en la última semana»;
// si no: «N puntos · actualizado el dd/mm» (nunca «0 nuevos»).
function novMiles(x) { return String(Math.round(+x || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function novDM(d) { return String(d).slice(8, 10) + '/' + String(d).slice(5, 7); }
function novTexto(n, hoy) {
  if (!n || !n.total) return '';
  const dias = ((hoy || Date.now()) - new Date(n.fecha + 'T12:00:00')) / 864e5;
  if (n.nuevos > 0 && dias <= 7.5) return '🔥 +' + novMiles(n.nuevos) + ' puntos nuevos en la última semana · ' + novMiles(n.total) + ' en total';
  return novMiles(n.total) + ' puntos · actualizado el ' + novDM(n.fecha);
}
function novFuera(f) {   // v2.07: lo que hay fuera de España (la línea de siempre solo cuenta la tabla de España)
  if (!f) return '';
  const p = [[f.barrancos, 'barrancos'], [f.ferratas, 'ferratas'], [f.cuevas, 'cuevas'], [f.escalada, 'zonas de escalada'], [f.montana, 'rutas de montaña'], [f.refugios, 'refugios'], [f.pernocta, 'pernocta'], [f.nordico, 'estaciones de esquí nórdico']]
    .filter(x => x[0] > 0).map(x => novMiles(x[0]) + ' ' + x[1]);
  return p.length ? 'Fuera de España: ' + p.join(' · ') : '';
}
function novPinta(n) {
  { const tf = novFuera(n && n.fuera), el = $('novF'); if (el && tf) { el.textContent = tf; el.hidden = false; } }
  const t = novTexto(n); if (!t) return;
  for (const id of ['novP', 'novB']) { const el = $(id); if (!el) continue;
    el.textContent = t; el.title = 'Comparado con el mapa del ' + novDM(n.desde) + ' (se calcula en cada versión)'; el.hidden = false; }
}
fetch('novedades.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(novPinta).catch(() => {});

// ---------- E-056 v2.06: «☕ Invítame a un café» (donación voluntaria) ----------
// OCULTO mientras CAFE_URL esté vacío: Rafael crea la cuenta (Ko-fi o PayPal.me) y se pone aquí su enlace https://…
let CAFE_URL = 'https://www.paypal.me/canterigeno';   // v2.07: PayPal.me de Rafael (ORDEN 2026-12-04 19:28)
function cafeIni() {
  const ok = /^https:\/\/\S+$/.test(CAFE_URL);
  for (const id of ['cafeA', 'cafeB', 'cafeH', 'cafeDA']) { const el = $(id); if (el && ok) el.href = CAFE_URL; }
  for (const id of ['cafeP', 'cafeB', 'cafeH']) { const el = $(id); if (el) el.hidden = !ok; }
}
cafeIni();
// ---------- E-114 v2.11 (ORDEN 2026-12-05 02:14, ajustes 02:15, 02:16 y 02:17): VALIDACIÓN DE SERVICIOS POR LOS USUARIOS ----------
// Lo mirado se guarda SOLO en este dispositivo (e056-vistos-v1). Otro día —nunca el mismo—, como mucho una vez al día, un aviso-resumen con los
// 3 últimos (< 30 días) que ese usuario no haya contestado sobre esa visita. Las respuestas van al Google Form de propuestas (JSON tipo «validacion»).
const VAL_VISTOS = 'e056-vistos-v1', VAL_DIA = 'e056-valid-dia', VAL_COLA = 'e056-valid-cola', VAL_MAX = 3, VAL_DIAS = 30;
// v2.33 (Rafael 2026-12-06 08:26): primera pregunta a las VAL_HORAS h de mirarlo; con «No fui»/«Todavía no» (v.ra = cuándo contestó) se
// repregunta UNA vez a los VAL_REP días; si vuelve a no ir, el punto pasa a VAL_NUNCA y no se pregunta nunca más por él.
const VAL_HORAS = 48, VAL_REP = 15, VAL_NUNCA = 'e056-valid-nunca';
function valNunca() { try { return new Set(JSON.parse(localStorage.getItem(VAL_NUNCA) || '[]') || []); } catch (e) { return new Set(); } }
function valNuncaPon(id) { const s = [...valNunca()].filter(x => x !== id); s.push(id); try { localStorage.setItem(VAL_NUNCA, JSON.stringify(s.slice(-500))); } catch (e) {} }
function valRepVence(v) { return v.ra ? v.ra + VAL_REP * 864e5 : 0; }   // cuándo toca la repregunta
function valViva(v, ahora) { return (v.t && ahora - v.t <= VAL_DIAS * 864e5) || (v.ra && ahora - valRepVence(v) < VAL_DIAS * 864e5); }
let VAL = {};   // validaciones.json → {id: {u: último aviso AAAA-MM-DD, e: último estado, n: confirmaciones bien/regular, c: avisos de cerrado, p: precio distinto, ub: última vez bien}}
fetch('validaciones.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(j => { if (j && j.s) VAL = j.s; }).catch(() => {});
// v2.98 (Rafael 2026-12-08 12:52–13:04): las CUENTAS de las estrellas se hacen AQUÍ, con los envíos que da el servidor (?a=datos&t=validacion,
// lectura genérica): así las reglas se cambian en la web sin tocar el servidor. Reglas (Rafael 13:01–13:02):
//  · un voto por móvil y sitio (vale el último de ese móvil);
//  · peso de cada móvil según su historial ACTUAL (el primer voto gana peso cuando luego vota en más sitios): 1 de base; +0,1 por sitio
//    distinto (hasta +2); +1 si sus sitios están a más de 50 km entre sí (+0,5 si a más de 10 km); con 5 o más sitios todos en menos
//    de 5 km (solo su zona) pesa la mitad; +0,5 a los votos con foto. Un voto nuevo cuenta siempre.
function notasCalcula(filas) {   // v3.31 seguridad: tablas sin prototipo e ids peligrosos fuera (__proto__…)
  const MALO = /^(__proto__|constructor|prototype)$/, ult = Object.create(null), hist = Object.create(null);
  for (const f of filas || []) { const d = String(f.d || ''); if (!d || MALO.test(d) || !Array.isArray(f.items)) continue;
    for (const it of f.items) { const id = String(it && it.id || ''); if (!id || MALO.test(id)) continue; const h = hist[d] || (hist[d] = Object.create(null));
      if (!h[id]) h[id] = isFinite(it.la) && isFinite(it.lo) && it.la !== null ? [+it.la, +it.lo] : null;
      const n = +it.nota; if (n >= 1 && n <= 5 && Math.round(n) === n) ult[d + '|' + id] = {n, foto: !!(it.foto || f.foto)}; } }
  const peso = Object.create(null);
  for (const d in hist) { const ids = Object.keys(hist[d]), pts = ids.map(x => hist[d][x]).filter(Boolean); let ext = 0;
    for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) { const dy = (pts[a][0] - pts[b][0]) * 111, dx = (pts[a][1] - pts[b][1]) * 111 * Math.cos(pts[a][0] * Math.PI / 180); ext = Math.max(ext, Math.hypot(dx, dy)); }
    let w = 1 + Math.min(2, (ids.length - 1) * 0.1) + (ext > 50 ? 1 : ext > 10 ? 0.5 : 0); if (ids.length >= 5 && pts.length >= 5 && ext < 5) w *= 0.5; peso[d] = w; }
  const sum = Object.create(null);
  for (const k in ult) { const d = k.slice(0, k.indexOf('|')), id = k.slice(k.indexOf('|') + 1), w = (peso[d] || 1) + (ult[k].foto ? 0.5 : 0);
    const s = sum[id] || (sum[id] = [0, 0, 0]); s[0] += ult[k].n * w; s[1] += w; s[2]++; }
  const out = Object.create(null); for (const id in sum) out[id] = [Math.round(sum[id][0] / sum[id][1] * 10) / 10, sum[id][2]]; return out; }
addEventListener('load', () => setTimeout(() => { try { const u = window.CM_EDICION && window.CM_EDICION.srv; if (!u) return;
  // v3.25: junta lo del formulario antiguo (?a=datos) y lo del servidor v5 (?a=leer); el móvil sale cifrado igual en los dos
  const lee = q => fetch(u + q, {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null);
  Promise.all([lee('?a=datos&t=validacion'), lee('?a=leer&t=validacion')]).then(([a, b]) => {
    const filas = [].concat(a && a.ok && Array.isArray(a.filas) ? a.filas : [], b && b.ok && Array.isArray(b.filas) ? b.filas : []);
    if (!filas.length && !(a && a.ok)) return;
    filas.sort((x, y) => String(x.f).localeCompare(String(y.f)));
    const M = notasCalcula(filas); for (const id in M) if (!/^(__proto__|constructor|prototype)$/.test(id)) VAL[id] = Object.assign(VAL[id] || {}, {st: M[id]}); window.NOTAS_FECHA = (b && b.fecha) || (a && a.fecha) || ''; try { comCarga(b && b.ok && Array.isArray(b.filas) ? b.filas : []); } catch (e) {} try { estCarga(b && b.ok && Array.isArray(b.filas) ? b.filas : []); } catch (e) {} }); } catch (e) {} }, 1500));
// ---------- v3.32 (Rafael 2026-12-10 09:13): COMENTARIOS de usuarios en la ficha + «Denunciar» ----------
// Salen los comentarios de «¿Fuiste?» que da el servidor (?a=leer&t=validacion) y SOLO los que traen «cid»: el servidor v5.3 se lo pone a los
// que han pasado su filtro (sin teléfonos, correos ni enlaces; los que llevan insultos o tienen 2 denuncias no salen hasta que Rafael los
// revise en el panel). Con un servidor más antiguo no sale ninguno. «Denunciar»: una vez por dispositivo y comentario (el servidor lo comprueba).
let COMS = Object.create(null), COM_T0 = 0;
const COM_DEN_K = 'cm-denunciados-v1', COM_MAX_FICHA = 8;
function comDenLee() { try { const a = JSON.parse(localStorage.getItem(COM_DEN_K) || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; } }
function comCarga(filas) {
  const M = Object.create(null), MALO = /^(__proto__|constructor|prototype)$/;
  for (const f of filas || []) { if (!f || !Array.isArray(f.items)) continue;
    for (const it of f.items) { if (!it || typeof it.com !== 'string' || !it.com.trim() || typeof it.cid !== 'string' || !/^G\d{12,20}:(\d{1,3}|t)$/.test(it.cid)) continue;
      const id = String(it.id || ''); if (!id || MALO.test(id)) continue;
      (M[id] || (M[id] = [])).push({c: it.com.trim().slice(0, 500), f: String(f.f || '').slice(0, 10), cid: it.cid, n: +it.nota >= 1 && +it.nota <= 5 ? Math.round(+it.nota) : 0}); } }
  for (const id in M) M[id].sort((x, y) => y.f.localeCompare(x.f));   // lo más reciente arriba
  COMS = M; comPinta();
}
function comPinta() {   // pone (o quita) el bloque de comentarios en la ficha abierta, si es la del último valCand
  const cuerpo = $('fichaC0'); if (!cuerpo || $('ficha').hidden) return;
  const viejo = cuerpo.querySelector('.ucom'); if (viejo) viejo.remove();
  if (!VALCAND || !FICHA_LL) return;
  if (Math.abs(FICHA_LL[0] - VALCAND.la) > 1e-6 || Math.abs(FICHA_LL[1] - VALCAND.lo) > 1e-6) { if (!FICHA || FICHA.la !== VALCAND.la || FICHA.lo !== VALCAND.lo) return; }
  const L = COMS[VALCAND.a[0]]; if (!L || !L.length) return;
  const den = comDenLee(), caja = document.createElement('div'); caja.className = 'ucom'; caja.dataset.id = VALCAND.a[0];
  const t = document.createElement('b'); t.textContent = '💬 Comentarios de usuarios'; caja.appendChild(t);
  for (const c of L.slice(0, COM_MAX_FICHA)) { const d = document.createElement('div'); d.className = 'uc1';
    const p = document.createElement('span'); p.className = 'uct'; p.textContent = c.c; d.appendChild(p);
    const m = document.createElement('small'); m.textContent = (c.n ? '★'.repeat(c.n) + ' · ' : '') + valFecha(c.f); d.appendChild(m);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ucden'; b.dataset.cid = c.cid; b.title = 'Avisar de que este comentario no debería estar aquí';
    if (den.indexOf(c.cid) >= 0) { b.textContent = 'Denunciado ✓'; b.disabled = true; } else b.textContent = '⚑ Denunciar';
    d.appendChild(b); caja.appendChild(d); }
  const pie = document.createElement('small'); pie.className = 'ucpie'; pie.textContent = 'Opiniones de otros usuarios. Si alguna no debería estar aquí, pulsa «Denunciar» y la revisamos.'; caja.appendChild(pie);
  const buz = cuerpo.querySelector('.fbuz'); if (buz) cuerpo.insertBefore(caja, buz); else cuerpo.appendChild(caja);
  COM_T0 = Date.now();
}
async function comDenuncia(b) {
  const cid = b.dataset.cid, srv = window.CM_EDICION && window.CM_EDICION.srv; if (!cid || !srv || b.disabled) return;
  if (!confirm('¿Denunciar este comentario?\n\nÚsalo si es ofensivo, publicidad, lleva datos personales o no tiene que ver con el sitio. Lo revisaremos.')) return;
  b.disabled = true; const antes = b.textContent; b.textContent = 'Enviando…';
  let j = null;
  try { j = await (await (window.CM_FETCH || fetch)(srv, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'},
    body: JSON.stringify({a: 'denunciar', cid, t: 'validacion', disp: dispositivo(), abierto_ms: Math.max(Date.now() - COM_T0, 1500), trampa: ''})})).json(); } catch (e) {}
  if (j && j.ok) { const L = comDenLee(); if (L.indexOf(cid) < 0) L.push(cid); try { localStorage.setItem(COM_DEN_K, JSON.stringify(L.slice(-300))); } catch (e) {}
    b.textContent = 'Denunciado ✓'; aviso('Gracias: revisaremos ese comentario.', 3500); return; }
  b.disabled = false; b.textContent = antes;
  aviso(j && j.error === 'limite' ? 'Has llegado al máximo de denuncias por hoy.' : j && j.error === 'cid' ? 'Ese comentario ya no está publicado.' : j && j.error === 'accion' ? 'Todavía no se puede denunciar desde aquí.' : 'No se ha podido enviar la denuncia. Inténtalo más tarde.', 4000);
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button.ucden'); if (b) comDenuncia(b); });
function valDia(t) { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function valFecha(s) { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? m[3] + '/' + m[2] + '/' + m[1] : ''; }
function valIdX(x) { return x.osm || (x.k + '@' + x.la + ',' + x.lo); }
function valIdEU(f) { return f[4] || (f[2] + '@' + f[0] + ',' + f[1]); }
function valLee() { try { return JSON.parse(localStorage.getItem(VAL_VISTOS) || '{}') || {}; } catch (e) { return {}; } }
function valGuarda(V) { try { localStorage.setItem(VAL_VISTOS, JSON.stringify(V)); } catch (e) {} }
// v3.33 (Rafael 2026-12-10 11:25): m = motivo por el que se arma: llegar («Cómo llegar»), cerca (pasó a < 300 m con su ubicación ya
// encendida), coord (copió las coordenadas), comp (compartió la ficha), dias (abrió la ficha en 2 o más días), aqui («Estuve aquí»).
// Los automáticos (cerca, coord, comp, dias) NO mueven un aviso que ya está esperando (ni su repregunta): un sitio, un aviso.
const VAL_MOT = {llegar: 'pulsaste «Cómo llegar»', cerca: 'pasaste cerca', coord: 'copiaste sus coordenadas', comp: 'compartiste el sitio', dias: 'abriste su ficha varios días', aqui: 'pulsaste «Estuve aquí»'};
function valMotivo(v) { return VAL_MOT[v && v.m] || VAL_MOT.llegar; }
function valMira(id, k, n, tp, la, lo, m) {
  m = VAL_MOT[m] ? m : 'llegar';
  if (!id) return; if (valNunca().has(id)) { if (m !== 'aqui') return; try { localStorage.setItem(VAL_NUNCA, JSON.stringify([...valNunca()].filter(x => x !== id))); } catch (e) {} }   // v2.33: «nunca más» por ese punto (salvo «Estuve aquí»)
  const V = valLee(), ahora = Date.now();
  for (const [i, v] of Object.entries(V)) if (!valViva(v, ahora)) delete V[i];   // se olvida lo viejo (salvo repregunta pendiente)
  const o = V[id]; if (o && m !== 'llegar' && m !== 'aqui' && (o.ra || (o.t && o.rt !== o.t && ahora - o.t < VAL_DIAS * 864e5))) return false;
  V[id] = Object.assign(V[id] || {}, {k, n: n || '', tp: tp || '', la, lo, t: ahora, m}); if (m === 'aqui') delete V[id].ra;
  try { const q = (k === 'Z' || /^Y/.test(k)) && YP[id]; if (q) { const f = x => x ? [x.la, x.lo, String(x.fu || '').slice(0, 160)] : 0; V[id].pk = {s: f(q.o.ps), i: f(q.o.pi)}; } } catch (e) {}   // v3.77: parking de la fuente, por si al preguntar no está cargada la capa
  const ks = Object.keys(V); if (ks.length > 200) ks.sort((a, b) => V[a].t - V[b].t).slice(0, ks.length - 200).forEach(i => delete V[i]);
  valGuarda(V); return true;
}
// v2.53 (Rafael 2026-12-08 00:40): el «¿Fuiste?» ya NO se arma al abrir la ficha, sino al pulsar «Cómo llegar» (a ese sitio o a uno de sus
// parkings) dentro de la ficha; sale a las VAL_HORAS (48 h). La ficha abierta deja su candidato; el clic lo confirma si sigue siendo esa ficha.
let VALCAND = null;
function valCand(id, k, n, tp, la, lo) { VALCAND = {a: [id, k, n, tp, la, lo], la, lo}; setTimeout(() => { try { comPinta(); } catch (e) {} try { valFichaBotones(); } catch (e) {} try { estPinta(); } catch (e) {} }, 0);   /* v3.32: comentarios de la ficha; v3.33: «Estuve aquí» */
  try { valDias(id, VALCAND.a); } catch (e) {} }
// ---------- v3.33 (Rafael 2026-12-10 11:25): más formas de armar el «¿Fuiste?» (misma espera de 48 h, una vez al día, repregunta a 15 días) ----------
const VAL_FD = 'cm-ficha-dias-v1', VAL_CERCA_KM = 0.3;
function valDias(id, a) {   // (3) ficha del mismo sitio abierta en 2 o más días distintos (solo en este móvil)
  let M = {}; try { M = JSON.parse(localStorage.getItem(VAL_FD) || '{}') || {}; } catch (e) {}
  if (/^(__proto__|constructor|prototype)$/.test(id)) return; const d = valDia(Date.now()), L = (Array.isArray(M[id]) ? M[id] : []).filter(x => x !== d); L.push(d); M[id] = L.slice(-5);
  const ks = Object.keys(M); if (ks.length > 400) ks.sort((x, y) => String(M[x].slice(-1)).localeCompare(String(M[y].slice(-1)))).slice(0, ks.length - 400).forEach(k => delete M[k]);
  try { localStorage.setItem(VAL_FD, JSON.stringify(M)); } catch (e) {}
  if (M[id].length >= 2) valMira(...a, 'dias');
}
let VAL_CERCA_T = 0, VAL_CERCA_LL = null;
function valCerca(la, lo, acc) {   // (1) con la ubicación YA encendida por el usuario: a menos de 300 m de un sitio. La posición no sale del móvil.
  if (!(acc <= 300) || !isFinite(la) || typeof P === 'undefined' || !P.length) return; const ahora = Date.now();
  if (VAL_CERCA_LL && ahora - VAL_CERCA_T < 20000 && distKm(la, lo, VAL_CERCA_LL[0], VAL_CERCA_LL[1]) < 0.1) return;
  VAL_CERCA_T = ahora; VAL_CERCA_LL = [la, lo];
  const dla = VAL_CERCA_KM / 111 * 1.2, dlo = dla / Math.max(0.2, Math.cos(la * Math.PI / 180));
  for (const p of P) { if (!p.id || !VQ[p.t] || p.la == null || Math.abs(p.la - la) > dla || Math.abs(p.lo - lo) > dlo) continue;
    if (distKm(la, lo, p.la, p.lo) <= VAL_CERCA_KM) valMira(p.id, 'P' + p.t, p.n, VQ_T[p.t], p.la, p.lo, 'cerca'); }
}
function valCandOk() {   // ¿la ficha abierta es la del último valCand? (también con uno de sus parkings abierto)
  if (!VALCAND || !FICHA_LL || !$('ficha') || $('ficha').hidden) return false;
  if (Math.abs(FICHA_LL[0] - VALCAND.la) > 1e-6 || Math.abs(FICHA_LL[1] - VALCAND.lo) > 1e-6) return !!(FICHA && FICHA.la === VALCAND.la && FICHA.lo === VALCAND.lo);
  return true;
}
function valFichaBotones() {   // (4) «Estuve aquí» y (2) «Copiar coordenadas» en la ficha
  const cuerpo = $('fichaC0'); if (!cuerpo) return; const vie = cuerpo.querySelector('.vaqui'); if (vie) vie.remove(); if (!valCandOk()) return;
  const d = document.createElement('p'); d.className = 'vaqui';
  d.innerHTML = '<button type="button" data-vaqui="1" title="Contestar ya las preguntas de este sitio">📍 Estuve aquí</button><button type="button" data-vcoord="1" title="Copiar la latitud y la longitud">📋 Copiar coordenadas</button>';
  const buz = cuerpo.querySelector('.ucom') || cuerpo.querySelector('.fbuz'); if (buz) cuerpo.insertBefore(d, buz); else cuerpo.appendChild(d);
}
document.addEventListener('click', async e => {
  const b = e.target.closest && e.target.closest('[data-vaqui],[data-vcoord]'); if (!b || !valCandOk()) return; const a = VALCAND.a;
  if (b.dataset.vcoord) { const ll = FICHA_LL || [VALCAND.la, VALCAND.lo], t = (+ll[0]).toFixed(6) + ', ' + (+ll[1]).toFixed(6);
    const ok = await copia(t); aviso(ok ? 'Coordenadas copiadas: ' + t : 'Coordenadas: ' + t, ok ? 2600 : 9000); valMira(...a, 'coord'); return; }
  valMira(...a, 'aqui'); const V = valLee(); if (V[a[0]]) valAbre([[a[0], V[a[0]]]], true);
});
document.addEventListener('copy', () => { try { const s = getSelection(); if (s && s.anchorNode && $('ficha').contains(s.anchorNode) && String(s).trim() && valCandOk()) valMira(...VALCAND.a, 'coord'); } catch (e) {} });
if ($('fichaSh')) $('fichaSh').addEventListener('click', () => { try { if (valCandOk()) valMira(...VALCAND.a, 'comp'); } catch (e) {} }, true);   // (2) compartir desde la ficha
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href*="google.com/maps/dir"]'); if (!a || !a.closest('#ficha') || !VALCAND) return;
  const ll = FICHA_LL; if (!ll || Math.abs(ll[0] - VALCAND.la) > 1e-6 || Math.abs(ll[1] - VALCAND.lo) > 1e-6) { if (!FICHA || FICHA.la !== VALCAND.la || FICHA.lo !== VALCAND.lo) return; }
  valMira(...VALCAND.a, 'llegar'); }, true);
const VAL_MINV = 1;   // v3.05: en la web de PRUEBAS desde 1 voto (Rafael 14:39); en la estable sigue en 3 — NO copiar este valor al pasar a cantermaps.com
// v2.39 preguntas cortas (tabla generada desde E-114-FUI2\preguntas.py): {tipo: [[código, pregunta, [respuestas]]]}
// v3.50: en barrancos, «avance», «agua» y «equipo» pasan a la ENCUESTA de barrancos (acceso, salida, agua, mojarse, caudal, instalaciones, con fecha)
const VQ = {"b": [["recom", "¿Lo recomiendas?", ["Sí", "No"]]], "c": [["aguac", "¿Agua dentro?", ["Seco", "Charcos", "Hay que mojarse", "Sifones"]], ["estrechos", "Pasos estrechos", ["Ninguno", "Alguno", "Muchos"]], ["instal", "Instalaciones o equipamiento", ["Bien", "Regular", "Mal", "No hay"]], ["acceso", "¿Acceso abierto?", ["Libre", "Cerrado", "Con permiso"]]], "f": [["cable", "Estado del cable", ["Bien", "Regular", "Mal"]], ["gente", "Gente", ["Tranquilo", "Normal", "Masificado"]], ["recom", "¿Lo recomiendas?", ["Sí", "No"]]], "p": [["cobertura", "Cobertura móvil", ["Buena", "Regular", "Sin cobertura"]], ["servicios", "Bares o servicios cerca", ["Al lado", "A menos de 1 km", "Lejos"]], ["aguap", "Punto de agua", ["Potable", "No potable", "No hay"]], ["grises", "Descarga de grises", ["Sí", "No"]], ["dormir", "¿Se pudo dormir?", ["Sí, tranquilo", "Con ruido", "Nos echaron", "Prohibido"]], ["llano", "Llano", ["Plano", "Algo inclinado", "Muy inclinado"]], ["limpieza", "Limpieza", ["Limpio", "Normal", "Sucio"]], ["gentep", "Gente", ["Solos", "Algunos", "Lleno"]]]};
// v3.33 (Rafael 2026-12-10 11:15 y 11:20): qué significa cada pregunta corta (se despliega con «ⓘ» junto a la pregunta y en «Más información»)
const VQ_EXP = {avance: 'Si se avanza con facilidad por el cauce y la aproximación, o si la maleza, las zarzas o los bloques frenan mucho.',
  agua: 'Cuánta agua bajaba por el barranco el día que fuiste (el caudal).', equipo: 'Estado de las instalaciones fijas: anclajes, reuniones y pasamanos.',
  recom: 'Si se lo aconsejarías a otras personas que buscan una actividad así.',
  aguac: 'Si dentro hay agua: charcos, tramos en los que hay que mojarse o sifones (pasos inundados que cortan el paso).',
  estrechos: 'Gateras o pasos estrechos por los que hay que arrastrarse o pasar muy justo.',
  instal: 'Lo instalado para avanzar: anclajes, cuerdas fijas, escalas, pasamanos (en cuevas turísticas, pasarelas y luz). «No hay» si no tiene nada.',
  acceso: 'Si la entrada estaba libre para cualquiera, cerrada (verja, candado) o hay que pedir permiso.',
  cable: 'Estado de la línea de vida (el cable), las grapas y los peldaños.', gente: 'Cuánta gente había en la vía.',
  cobertura: 'Si había señal en el móvil para llamar o usar datos.', servicios: 'Si hay bares, tiendas o restaurantes cerca del sitio.',
  aguap: 'Si hay un sitio para coger agua y si se puede beber.',
  grises: 'Si hay un sitio para vaciar las aguas grises (las del fregadero y la ducha) de la furgoneta o autocaravana.',
  dormir: 'Si se pudo pasar la noche sin problemas, con ruido, si os echaron o si hay señal de prohibido pernoctar.',
  llano: 'Si el suelo es plano para aparcar y dormir sin calzos.', limpieza: 'Cómo estaba de limpio el sitio (basura, restos).', gentep: 'Cuántos vehículos o personas había.'};
const VQ_T = {"b": "Barranco", "c": "Cueva", "f": "Vía ferrata", "p": "Pernocta"};
function vqPinta(el) {   // una pregunta cada vez; el._q = respuestas; el._i = pregunta actual
  const L = VQ[el.dataset.t] || [], i = el._i || 0;
  if (i >= L.length) { const n = Object.keys(el._q || {}).length; el.innerHTML = `<div class="vqf">${n ? '✅ ¡Gracias! ' + n + ' respuesta' + (n === 1 ? '' : 's') + '. Pulsa «Enviar».' : 'Sin respuestas: no pasa nada. Pulsa «Enviar».'}</div>`; return; }
  const [c, t, o] = L[i];
  const ex = VQ_EXP[c] || '';
  el.innerHTML = `<small class="vqn">${i + 1}/${L.length}</small><b>${esc(t)}${ex ? ` <button type="button" class="vqi" data-vqi="1" aria-expanded="false" aria-label="Qué significa" title="Qué significa">ⓘ</button>` : ''}</b>${ex ? `<small class="vqe" hidden>${esc(ex)}</small>` : ''}<div class="vqo">${o.map(r => `<button type="button" data-vq="${esc(c)}" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div><button type="button" class="vqs" data-vqs="1">Saltar</button>`;
}
function vqClick(e) {
  const bi = e.target.closest && e.target.closest('[data-vqi]');   // v3.33: «ⓘ» de la pregunta: despliega qué significa, sin pasar de pregunta
  if (bi) { const x = bi.closest('.vq').querySelector('.vqe'); if (x) { x.hidden = !x.hidden; bi.setAttribute('aria-expanded', String(!x.hidden)); } return; }
  const b = e.target.closest && e.target.closest('[data-vq],[data-vqs]'); if (!b) return; const el = b.closest('.vq'); if (!el) return;
  if (b.dataset.vq) { el._q = el._q || {}; el._q[b.dataset.vq] = b.dataset.r; }
  el._i = (el._i || 0) + 1; vqPinta(el);
}
function valFilaQ(id, t) {   // «Según N usuarios (última respuesta …): pregunta: respuesta (n), … · …» + estrellas
  const v = VAL[id]; if (!v || (!v.q && !valEstr(v))) return null;
  const partes = (VQ[t] || []).filter(([c]) => v.q && v.q[c]).map(([c, l]) => l + ': ' + Object.entries(v.q[c]).sort((x, y) => y[1] - x[1]).map(([r, n]) => r + ' (' + n + ')').join(', '));
  if (!partes.length) return ['Usuarios', valEstr(v).replace(/^ · /, '')];
  return ['Usuarios', 'Según ' + v.qn + (v.qn === 1 ? ' usuario' : ' usuarios') + (v.qu ? ' (última respuesta ' + valFecha(v.qu) + ')' : '') + ': ' + partes.join(' · ') + valEstr(v)];
}
function valEstr(v) { return v && Array.isArray(v.st) && v.st[1] >= VAL_MINV ? ' · ★ ' + String(v.st[0]).replace('.', ',') + ' (' + v.st[1] + ')' : ''; }
function valMal(id) { const v = VAL[id]; return !!(v && v.e === 'cerrado'); }
function valFila(id) {
  const v = VAL[id]; if (!v) return null;
  const ET = {bien: 'bien', regular: 'regular', cerrado: 'cerrado o no existe', precio: 'precio distinto'};
  if (v.e === 'cerrado') return ['Usuarios', '⚠ ' + v.c + (v.c === 1 ? ' persona dice' : ' personas dicen') + ' que está cerrado o no existe (último aviso: ' + valFecha(v.u) + ')' + (v.ub ? '; la última vez que alguien lo vio funcionando: ' + valFecha(v.ub) : '') + '.' + valEstr(v)];
  return ['Usuarios', '✅ Última confirmación: ' + valFecha(v.u) + ' (' + (ET[v.e] || v.e) + ')' + (v.n > 1 ? ' · ' + v.n + ' confirmaciones' : '') + (v.c ? ' · ' + v.c + ' aviso' + (v.c === 1 ? '' : 's') + ' de cerrado' : '') + (v.p ? ' · ' + v.p + ' dice' + (v.p === 1 ? '' : 'n') + ' que el precio ha cambiado' : '') + valEstr(v)];
}
function valPendientes() {
  const V = valLee(), ahora = Date.now(), N = valNunca();
  const toca = v => v.ra ? ahora >= valRepVence(v) && ahora - valRepVence(v) < VAL_DIAS * 864e5   // repregunta a los 15 días
    : v.t && v.rt !== v.t && ahora - v.t >= VAL_HORAS * 36e5 && ahora - v.t < VAL_DIAS * 864e5;   // v2.33: 48 h, no «otro día»
  const cu = v => v.ra ? valRepVence(v) : v.t;
  return Object.entries(V).filter(([id, v]) => !N.has(id) && toca(v)).sort((a, b) => cu(b[1]) - cu(a[1])).slice(0, VAL_MAX);
}
function valColaLee() { try { return JSON.parse(localStorage.getItem(VAL_COLA) || '[]') || []; } catch (e) { return []; } }
async function valManda() {   // v3.24: devuelve true si salió todo; lo que falla se queda en la cola y se reintenta solo
  // v3.25 (servidor v5, Rafael 2026-12-08 18:36): va al SERVIDOR con ACUSE DE RECIBO (id) y sin duplicados (uid). Si el servidor es
  // antiguo (< v5) o rechaza el formato, va al formulario de Google como antes. Sin red o sin respuesta: se queda en la cola.
  let c = valColaLee(); if (!c.length) return true; if (!navigator.onLine) return false;
  const srv = window.CM_EDICION && window.CM_EDICION.srv, v5 = srv && await srvV5(srv), quedan = [];
  for (const x of c) {
    if (!x.uid) x.uid = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    let hecho = false;
    if (v5) { try {
      const r = await (window.CM_FETCH || fetch)(srv, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({a: 'guardar', t: 'validacion', uid: x.uid, disp: x.disp, abierto_ms: 60000,
        datos: {items: x.items, app: x.app, fecha: x.fecha, v: x.v, tipo: x.tipo}})});
      const j = await r.json(); if (j && j.ok && j.id) hecho = true;
      else if (j && ['campos', 'tipo', 'uid', 'disp'].indexOf(j.error) < 0) { quedan.push(x); continue; }   // límite, mantenimiento…: se reintenta
    } catch (e) { quedan.push(x); continue; } }
    if (!hecho) { try { await fetch(FORM_URL, {method: 'POST', mode: 'no-cors', body: new URLSearchParams({[FORM_CAMPO]: JSON.stringify(x)})}); } catch (e) { quedan.push(x); } }
  }
  try { localStorage.setItem(VAL_COLA, JSON.stringify(quedan)); } catch (e) {}
  if (quedan.length) { clearTimeout(VAL_MANDA_T); VAL_MANDA_T = setTimeout(valManda, 120000); }   // v3.29: la cola se reintenta sola cada 2 min (uid: sin duplicados)
  return !quedan.length;
}
var VAL_MANDA_T = null;
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && valColaLee().length) valManda(); });
let SRV_V5 = null;
async function srvV5(u) { if (SRV_V5 !== null) return SRV_V5;
  try { const j = await (await (window.CM_FETCH || fetch)(u + '?a=ping', {cache: 'no-cache'})).json(); SRV_V5 = !!(j && j.ok && j.v >= 5); } catch (e) { return false; }
  return SRV_V5; }
addEventListener('online', valManda);   // v3.64: sin envío de croquis
function valAbre(L, manual) {   // v3.33: manual = «Estuve aquí» (no gasta el aviso del día)
  const d = $('validD'); if (!d || !L.length) return false; valVolverQuita();
  $('validL').innerHTML = L.map(([id, v]) => `<div class="vit" data-id="${esc(id)}"><b>${esc(v.n || v.tp || 'Servicio')}</b><small>${esc(v.tp || '')} · ${esc(valMotivo(v))} el ${esc(valFecha(valDia(v.t)))}${v.ra ? ' · te lo preguntamos otra vez (la última)' : ''}</small>
    <button type="button" class="vinf" data-vinf="1" aria-expanded="false">ⓘ Más información</button><div class="vinfc" hidden>${valInfo(id, v)}</div>
    <div class="vbt" data-q="fue"><button type="button" data-v="si">Sí</button><button type="button" data-v="no">No fui</button><button type="button" data-v="td">Todavía no</button></div>
    <div class="vest" hidden>${valAct(v.k) ? '' : `<small>¿Cómo estaba?</small><div class="vbt" data-q="est"><button type="button" data-v="bien">Bien</button><button type="button" data-v="regular">Regular</button><button type="button" data-v="cerrado">Cerrado o no existe</button><button type="button" data-v="precio">Precio distinto</button></div>`}
    <small>¿Qué nota le das? (opcional)</small><div class="vbt vnota" data-q="nota">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-v="${n}" aria-label="${n} de 5">${'★'.repeat(n)}</button>`).join('')}</div>
    ${/^P/.test(v.k) && VQ[v.k.slice(1)] ? `<div class="vq" data-t="${esc(v.k.slice(1))}"></div>` : ''}
    ${encHtml(id, v)}${pkqHtml(id, v)}<input class="vcom" type="text" maxlength="200" placeholder="Comentario (opcional): precio, horario, estado…" aria-label="Comentario"></div></div>`).join('');   // v3.50: encuesta de escalada / barrancos
  $('validL').querySelectorAll('.vq').forEach(el => { el._i = 0; el._q = {}; vqPinta(el); });   // v2.39
  $('validL').querySelectorAll('.vbt button').forEach(b => b.onclick = () => {
    const g = b.parentNode; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    if (g.dataset.q === 'fue') g.parentNode.querySelector('.vest').hidden = b.dataset.v !== 'si';
  });
  if (manual) $('validL').querySelectorAll('[data-q=fue] [data-v=si]').forEach(b => b.click());   // v3.50: «Estuve aquí» ya es «Sí» y abre la encuesta
  d.hidden = false; if (!manual) try { localStorage.setItem(VAL_DIA, valDia(Date.now())); } catch (e) {}   // una vez al día, aunque se cierre sin contestar
  return true;
}
function valCierra() { if ($('validD')) $('validD').hidden = true; valVolverQuita(); }
// ---------- v3.50 (Rafael 2026-12-10 23:01 y 23:25): ENCUESTAS de ESCALADA y BARRANCOS dentro del «¿Fuiste?» ----------
// Salen al contestar «Sí» (o con «📍 Estuve aquí», que ya marca «Sí»). Todo opcional, desplegables con «No lo sé» y «ⓘ» en cada pregunta.
// · Escalada: SOLO lo que falta en la ficha o está marcado como estimado. Son DATOS: van como propuesta (enc.d) y no cambian el mapa solos.
// · Barrancos: ESTADO con fecha (acceso, salida, agua, mojarse, caudal, instalaciones; enc.e) + datos que falten (parkings, combinación,
//   tiempos). El estado sale en la ficha como «Último estado reportado — según usuarios», aparte de los datos de la fuente.
// Viajan dentro del «¿Fuiste?» (tipo validacion del servidor: items JSON, ya admitido). v3.64: ya NO se pide ni se guarda enlace a croquis
// (decisión de Rafael 2026-12-11 13:12); el tipo «encuesta» del servidor ya no hace falta.
// Nada de lo que se escribe va a la analítica (solo «encuesta/z» o «encuesta/b»).
const ENC_NS = 'No lo sé';
const ENC_G = ['3', '4', '4+', '5', '5+', '6a', '6a+', '6b', '6b+', '6c', '6c+', '7a', '7a+', '7b', '7b+', '7c', '7c+', '8a', '8a+', '8b', '8b+', '8c', '8c+', '9a', '9a+'];
const ENC_MIN = [['5', '< 5 min'], ['15', '5–15 min'], ['30', '15–30 min'], ['60', '30 min–1 h'], ['120', '1–2 h'], ['180', 'más de 2 h']];
// [código, pregunta, [[valor, texto]…], explicación, ¿estado con fecha?]
const ENC_Q = {
  z: [['es', 'Tipo de escalada', [['d', 'Deportiva'], ['c', 'Clásica / autoprotección'], ['l', 'Varios largos'], ['b', 'Bloque (boulder)'], ['x', 'Mixta (deportiva y clásica)'], ['w', 'Psicobloc']], 'La escalada que se hace allí. Si hay de varios tipos, elige la principal.'],
    ['ro', 'Roca', [['caliza', 'Caliza'], ['granito', 'Granito'], ['arenisca', 'Arenisca'], ['conglomerado', 'Conglomerado'], ['cuarcita', 'Cuarcita'], ['gneis', 'Gneis'], ['volcánica', 'Volcánica'], ['otra', 'Otra']], 'El tipo de roca de las paredes.'],
    ['ori', 'Orientación', [['N', 'Norte (sombra)'], ['NE', 'Noreste'], ['E', 'Este (sol de mañana)'], ['SE', 'Sureste'], ['S', 'Sur (sol)'], ['SO', 'Suroeste'], ['O', 'Oeste (sol de tarde)'], ['NO', 'Noroeste'], ['var', 'Varias orientaciones']], 'Hacia dónde mira la pared: dice cuándo da el sol.'],
    ['nv', 'Nº de vías (aproximado)', [['5', 'Menos de 10'], ['20', '10 a 30'], ['60', '30 a 100'], ['200', '100 a 300'], ['400', 'Más de 300']], 'Cuántas vías o problemas hay, a ojo.'],
    ['gmin', 'Grado más fácil', ENC_G.map(g => [g, g]), 'La vía más fácil que viste (grado francés).'],
    ['gmax', 'Grado más difícil', ENC_G.map(g => [g, g]), 'La vía más difícil que viste (grado francés).'],
    ['lm', 'Altura o largos', [['10', 'Menos de 15 m'], ['20', '15 a 25 m'], ['35', '25 a 40 m'], ['50', 'Más de 40 m (un largo)'], ['L', 'Varios largos']], 'Lo que miden las vías: metros de un largo, o si son de varios largos.'],
    ['eq', '¿Está equipada?', [['bien', 'Sí, bien equipada'], ['parcial', 'En parte o con seguros viejos'], ['no', 'No (autoprotección)']], 'Si las vías tienen chapas y reuniones fijas, y en qué estado.'],
    ['ap', 'Aproximación', ENC_MIN, 'Lo que se tarda andando desde el coche hasta el pie de vía.'],
    ['reg', 'Restricciones o cierres', [['no', 'No vi ninguna'], ['fechas', 'Sí, por fechas (aves, nidificación)'], ['prohib', 'Sí, prohibido o cerrado'], ['permiso', 'Hace falta permiso']], 'Carteles o normas que limiten escalar o acceder (aves, propiedad privada, espacio protegido).']],
  b: [['acc', 'Acceso (aproximación)', [['limpio', 'Fácil y limpio'], ['veg', 'Algo de vegetación'], ['matorral', 'Mucho matorral («jabalinada»)'], ['machete', 'Hace falta machete o tijera'], ['perdido', 'Camino perdido']], 'Cómo está el camino desde el parking hasta la entrada del barranco.', 1],
    ['sal', 'Salida (retorno)', [['limpio', 'Fácil y limpio'], ['veg', 'Algo de vegetación'], ['matorral', 'Mucho matorral («jabalinada»)'], ['machete', 'Hace falta machete o tijera'], ['perdido', 'Camino perdido']], 'Cómo está el camino de vuelta desde el final del barranco hasta el coche.', 1],
    ['agua', 'Agua', [['seco', 'Seco del todo'], ['pozas', 'Pozas sueltas'], ['poca', 'Poca agua'], ['corriente', 'Agua corriente'], ['mucha', 'Mucha agua']], 'Cuánta agua había en el cauce el día que fuiste.', 1],
    ['moj', '¿Hay que mojarse?', [['no', 'No'], ['evitable', 'Se puede evitar'], ['si', 'Sí, obligatorio (nado o caminar por el agua)']], 'Si hay pozas o tramos en los que no queda más remedio que meterse en el agua.', 1],
    ['cau', 'Nivel del caudal', [['seco', 'Seco'], ['bajo', 'Bajo'], ['medio', 'Medio'], ['alto', 'Alto'], ['peligro', 'Peligroso']], 'La fuerza del agua: con caudal alto o peligroso los rápeles y saltos se complican mucho.', 1],
    ['ins', 'Instalaciones', [['bien', 'Bien'], ['dudosa', 'Alguna dudosa'], ['mal', 'Mal, hay que reequipar']], 'Estado de los anclajes, reuniones y pasamanos.', 1],
    ['comb', '¿Hace falta combinación de coches?', [['s', 'Sí'], ['n', 'No (se vuelve andando)']], 'Si hay que dejar un coche abajo, en la salida, porque la vuelta a pie es larga o no existe.'],
    ['ta', 'Tiempo de aproximación', ENC_MIN, 'Desde el parking de arriba hasta la entrada.'],
    ['td', 'Tiempo de descenso', [['60', 'Menos de 1 h'], ['120', '1–2 h'], ['180', '2–3 h'], ['300', '3–5 h'], ['400', 'Más de 5 h']], 'Lo que se tarda en bajar el barranco, de la entrada a la salida.'],
    ['tr', 'Tiempo de retorno', ENC_MIN, 'Desde la salida del barranco hasta el coche.']]
};
const ENC_EST = {acc: 1, sal: 1, agua: 1, moj: 1, cau: 1, ins: 1};
const ENC_PEND = 'cm-enc-pend-v1', ENC_MIOS = 'cm-enc-mios-v1';
function encTipo(k) { return k === 'Z' ? 'z' : k === 'Pb' || k === 'Yb' ? 'b' : ''; }
function valAct(k) { return /^[PY]/.test(k) || k === 'Z'; }   // v3.77: todas las capas aparte (Y…) son actividades   // actividades: sin «¿cómo estaba?» de servicio
function zVid(y) { return 'Z:' + (y.c2c ? 'c2c-' : '') + (y.osm || (y.la + ',' + y.lo)); }
function encZona(id) { return typeof Y !== 'undefined' ? Y.find(y => y.y === 'z' && zVid(y) === id) || null : null; }
function encEstim(y, c) {   // ¿el dato está marcado como estimado? (otra tarea de 2026-12-10 añade roca y orientación estimadas)
  const x = y.x || {}, e = x.est || x.estim || y.est || '';
  const L = typeof e === 'string' ? e.split(/[\s,;]+/) : Array.isArray(e) ? e.map(String) : Object.keys(e || {});
  if ((c === 'ro' && y.roe) || (c === 'ori' && y.ore)) return true;   // v3.51: roe / ore = roca / orientación estimadas (IGME, MDT IGN)
  return L.includes(c) || !!(x[c + 'E'] || x[c + '_est'] || y[c + 'E']) || /estimad|≈|\?$/.test(String(y[c] || ''));
}
function encFaltan(t, id, k) {   // qué preguntas de datos hacen falta en ESA ficha (el estado de barranco se pregunta siempre)
  const Q = ENC_Q[t] || [];
  if (t === 'z') { const y = encZona(id); if (!y) return Q.map(q => q[0]);
    const d = zDat(y), x = y.x || {}, f = {es: !y.es, ro: !y.ro, ori: !y.ori, nv: !y.nv || !!y.nva, gmin: !y.gmin || !!y.gap, gmax: !y.gmax || !!y.gap, lm: !y.lm, eq: !x.eq, ap: !d.ap && !y.ac, reg: !d.reg};
    return Q.map(q => q[0]).filter(c => f[c] || (c === 'ro' || c === 'ori') && encEstim(y, c)); }
  const p = /^P/.test(k) && typeof P !== 'undefined' ? P.find(x => x.id === id) : null, yb = k === 'Yb' && typeof Y !== 'undefined' ? Y.find(y => y.y === 'b' && 'OC' + y.id === id) : null, o = p || yb || {};
  return Q.map(q => q[0]).filter(c => ENC_EST[c] || (c === 'comb' ? !o.comb : (c === 'ta' || c === 'td' || c === 'tr') ? o[c] == null || o[c] === '' : true));
}
function encPkFalta(t, id, k) {   // [arriba, abajo] o [parking] que falta
  if (t === 'z') { const y = encZona(id); return y && zDat(y).pk ? [] : ['z']; }
  const p = /^P/.test(k) && typeof P !== 'undefined' ? P.find(x => x.id === id) : null, yb = k === 'Yb' && typeof Y !== 'undefined' ? Y.find(y => y.y === 'b' && 'OC' + y.id === id) : null;
  if (p) return [!p.ps ? 's' : '', !p.pi && !String(p.comb || '').startsWith('n') ? 'i' : ''].filter(Boolean);
  if (yb) return [!yb.ps ? 's' : '', !yb.pi ? 'i' : ''].filter(Boolean);
  return ['s', 'i'];
}
function encHtml(id, v) {
  const t = encTipo(v.k); if (!t) return '';
  const fal = new Set(encFaltan(t, id, v.k)), Q = ENC_Q[t].filter(q => fal.has(q[0])), pk = encPkFalta(t, id, v.k), hoy = valDia(Date.now());
  const fila = ([c, l, o, ex]) => `<div class="encf"><label><span>${esc(l)} <button type="button" class="vqi" data-enci="1" aria-expanded="false" aria-label="Más información" title="Más información">ⓘ</button></span>
    <select data-enc="${esc(c)}"><option value="">—</option>${o.map(([a, b]) => `<option value="${esc(a)}">${esc(b)}</option>`).join('')}<option value="ns">${ENC_NS}</option></select></label><small class="vqe" hidden>${esc(ex)}</small></div>`;
  const est = Q.filter(q => q[4]), dat = Q.filter(q => !q[4]);
  const pkN = {s: t === 'b' ? '🅿️↑ Parking de arriba' : '', i: '🅿️↓ Parking de abajo', z: '🅿️ Parking'};
  const pkB = '';   // v3.77: el parking de la encuesta pasa a la pregunta común del parking (pkqHtml)
  if (!Q.length) return '';   // v3.77: el parking va aparte (pkqHtml), para todas las actividades   // v3.64: sin el campo de croquis, la zona sin preguntas no saca caja vacía
  return `<div class="enc" data-t="${t}"><b class="enct">${t === 'b' ? '🌊 ¿Cómo estaba el barranco?' : '🧗 Ayúdanos con lo que falta de esta zona'}</b>
    <small class="encs">${t === 'b' ? 'Todo opcional. El estado sale en la ficha con su fecha («según usuarios»); los datos los revisamos antes de ponerlos.' : 'Todo opcional. Solo preguntamos lo que no tenemos o es estimado; lo revisamos antes de ponerlo en el mapa.'}</small>
    ${est.length ? `<div class="encg">${est.map(fila).join('')}</div><label class="encfd">Fecha en que fuiste <input type="date" data-encfd="1" max="${hoy}" value="${esc(valDia(v.t))}"></label>` : ''}
    ${dat.length ? `<div class="encg">${dat.map(fila).join('')}</div>` : ''}${pkB}
    </div>`;
}
function encLee(el) {   // → {t, fd?, e?, d?} o null si no contestó nada
  const box = el.querySelector('.enc'); if (!box) return null; const t = box.dataset.t, e = {}, d = {};
  box.querySelectorAll('select[data-enc]').forEach(s => { const v = s.value, c = s.dataset.enc; if (!v || v === 'ns') return; const ok = (ENC_Q[t].find(q => q[0] === c) || [, , []])[2].some(o => o[0] === v); if (!ok) return; (ENC_EST[c] && t === 'b' ? e : d)[c] = v; });
  if (box._pk) for (const k in box._pk) d['pk_' + k] = box._pk[k];
  const out = {t}; if (Object.keys(e).length) { out.e = e; const fd = (box.querySelector('[data-encfd]') || {}).value || ''; out.fd = /^\d{4}-\d\d-\d\d$/.test(fd) && fd <= valDia(Date.now()) ? fd : valDia(Date.now()); }
  if (Object.keys(d).length) out.d = d;
  return out.e || out.d ? out : null;   // v3.64: ya no se recoge enlace a croquis
}
// Parking desde la encuesta: barrancos de la tabla → el «📍 Marcar parking» de siempre (se esconde el «¿Fuiste?» con «↩ Volver»);
// escalada y OpenCanyon → la posición GPS del móvil en ese momento, solo si la pide (la ubicación va como propuesta de parking, nada más).
function encPk(b) {
  const it = b.closest('.vit'), box = b.closest('.enc'), id = it.dataset.id, v = valLee()[id], k = b.dataset.encpk; if (!v) return;
  if (/^P/.test(v.k) && typeof marcaParking === 'function' && P.find(x => x.id === id)) { const e = encLee(it); try { sessionStorage.setItem('cm-enc-borr', JSON.stringify({id, e})); } catch (x) {}
    $('validD').hidden = true; let vb = $('validVolver');
    if (!vb) { vb = document.createElement('button'); vb.id = 'validVolver'; vb.type = 'button'; vb.textContent = '↩ Volver a «¿Fuiste?»'; vb.onclick = () => { valVolverQuita(); $('validD').hidden = false; }; document.body.appendChild(vb); }
    vb.hidden = false; marcaParking(id, k); return; }
  const ok = box.querySelector('.encpkok'); if (!navigator.geolocation) { ok.hidden = false; ok.textContent = 'Este móvil no da la ubicación.'; return; }
  ok.hidden = false; ok.textContent = '📡 Buscando tu GPS… (ponte en el parking)';
  navigator.geolocation.getCurrentPosition(pos => { const {latitude: la, longitude: lo, accuracy: ac} = pos.coords, dk = distKm(la, lo, v.la, v.lo);
    if (dk > 10) { ok.textContent = '⛔ Estás a ' + dk.toFixed(1) + ' km del sitio: no parece su parking. No se guarda.'; return; }
    box._pk = Object.assign(box._pk || {}, {[k]: [+la.toFixed(5), +lo.toFixed(5), Math.round(ac)]}); ok.textContent = '✅ Parking apuntado (±' + Math.round(ac) + ' m). Se envía con «Enviar».'; },
    () => { ok.textContent = 'No se ha podido leer tu GPS.'; }, {enableHighAccuracy: true, timeout: 20000, maximumAge: 0});
}
// v3.77 (Rafael 2026-12-12 12:42): PREGUNTA DEL PARKING en el «¿Fuiste?» de TODAS las actividades con parking (P de la tabla y capas aparte).
// Con parking: «¿Está bien el parking?» Sí / No, está mal / Hay otro. Sin parking: «¿Dónde aparcaste?» con «📍 Marcarlo en el mapa».
// La respuesta viaja en el item del «¿Fuiste?» (pkq: {s|i: bien|mal|otro|marcar}). «No, está mal» abre el marcado para corregirlo,
// «Hay otro» el de parking alternativo y «Marcarlo» el normal: lo marcado se envía como PROPUESTA de parking, igual que desde la ficha.
const PKQ_R = {bien: 1, mal: 1, otro: 1, marcar: 1};
function pkDeVal(id, v) {
  if (/^P/.test(v.k)) { const p = typeof P !== 'undefined' ? P.find(x => x.id === id) : null; return p && PKT_P.has(p.t) ? p : null; }
  if (v.k !== 'Z' && !/^Y/.test(v.k)) return null;
  const q0 = YP[id]; if (q0 && q0.y) return yPk(q0.y);
  const y = typeof Y !== 'undefined' ? Y.find(y => /^[zbmnr]$/.test(y.y) && yPkId(y) === id) : null; if (y) return yPk(y);
  const t = v.k === 'Z' ? 'z' : v.k.slice(1); if (!TACT[t] || !isFinite(+v.la) || !isFinite(+v.lo)) return null;
  const q = YP[id] || (YP[id] = {id, yo: 1, comb: '', t, n: v.n || '', la: +v.la, lo: +v.lo, o: {ps: null, pi: null}});
  const f = a => Array.isArray(a) && isFinite(+a[0]) && isFinite(+a[1]) ? {la: +a[0], lo: +a[1], fu: String(a[2] || '')} : null;
  if (v.pk) q.o = {ps: f(v.pk.s), pi: f(v.pk.i)};
  return pkAplica(q);
}
function pkqHtml(id, v) {
  let p = null; try { p = pkDeVal(id, v); } catch (e) {} if (!p) return '';
  const ks = ['s']; if ((p.t === 'b' || p.t === 'f') && (p.pi || (p.t === 'b' && String(p.comb || '').startsWith('s')))) ks.push('i');
  const uno = ks.length === 1, sa = pkSA(p);
  const f = k => { const x = p[k === 's' ? 'ps' : 'pi'], nom = sa ? 'parking (opción ' + (k === 's' ? 1 : 2) + ')' : uno ? 'parking' : nomPk(p, k);
    return x ? `<div class="pkq" data-k="${k}"><small>¿Está bien el ${esc(nom)}?</small><div class="vbt" data-q="pk_${k}"><button type="button" data-v="bien">Sí</button><button type="button" data-v="mal" data-pkq="mal">No, está mal</button><button type="button" data-v="otro" data-pkq="otro">Hay otro</button></div></div>`
      : `<div class="pkq" data-k="${k}"><small>¿Dónde aparcaste?${uno ? '' : ' (' + esc(nom) + ')'}</small><div class="vbt" data-q="pk_${k}"><button type="button" data-v="marcar" data-pkq="marcar">📍 Marcarlo en el mapa</button></div></div>`; };
  return `<div class="pkqs"><b>🅿️ Parking</b> <small>(opcional; lo que marques va como propuesta y se revisa)</small>${ks.map(f).join('')}</div>`;
}
function valVolverPon() { let vb = $('validVolver');
  if (!vb) { vb = document.createElement('button'); vb.id = 'validVolver'; vb.type = 'button'; vb.textContent = '↩ Volver a «¿Fuiste?»'; vb.onclick = () => { valVolverQuita(); $('validD').hidden = false; }; document.body.appendChild(vb); }
  vb.hidden = false; }
function pkqAbre(b) {
  const it = b.closest('.vit'), id = it && it.dataset.id, v = id && valLee()[id], k = (b.closest('.pkq') || {}).dataset?.k || 's'; if (!v) return;
  const p = pkDeVal(id, v); if (!p) return; const x = p[k === 's' ? 'ps' : 'pi'], que = b.dataset.pkq;
  b.parentNode.querySelectorAll('button').forEach(z => z.classList.toggle('on', z === b));   // queda marcada la respuesta aunque se vaya al mapa
  $('validD').hidden = true; valVolverPon();
  if (que === 'otro' && x) marcaParking(id, k, {la: x.la, lo: x.lo, alt: 1}); else marcaParking(id, k);
}
function encClick(e) {
  const i = e.target.closest && e.target.closest('[data-enci]'); if (i) { const f = i.closest('.encf'), x = f && (f.querySelector('.vqe') || (f.nextElementSibling && f.nextElementSibling.classList.contains('vqe') ? f.nextElementSibling : null)); if (x) { x.hidden = !x.hidden; i.setAttribute('aria-expanded', String(!x.hidden)); } e.preventDefault(); return; }
  const b = e.target.closest && e.target.closest('[data-encpk]'); if (b) encPk(b);
  const q = e.target.closest && e.target.closest('[data-pkq]'); if (q) pkqAbre(q);
}
// v3.64 (Rafael 2026-12-11 13:12): CanterMaps NO guarda croquis («no es para eso la web»). Se quita el campo «Enlace a un croquis» de la
// encuesta de escalada y la cola local cm-enc-pend-v1 (lo que hubiera guardado en el móvil se borra sin enviarlo). A futuro: que los
// croquis los guarden las webs externas y CanterMaps enlace a ellas.
function encPendBorra() { try { localStorage.removeItem(ENC_PEND); } catch (e) {} }
// «Último estado reportado» en la ficha del barranco: lo de los usuarios (servidor + lo que mandó este móvil), separado de la fuente
let ESTS = Object.create(null);
const ENC_TX = {}; for (const t in ENC_Q) for (const [c, , o] of ENC_Q[t]) ENC_TX[c] = Object.fromEntries(o);
function estCarga(filas) {
  const M = Object.create(null), MALO = /^(__proto__|constructor|prototype)$/;
  for (const f of filas || []) { if (!f || !Array.isArray(f.items)) continue;
    for (const it of f.items) { const en = it && it.enc; if (!en || en.t !== 'b' || !en.e || typeof en.e !== 'object') continue; const id = String(it.id || ''); if (!id || MALO.test(id)) continue;
      const e = {}; for (const c in ENC_EST) if (ENC_TX[c][en.e[c]]) e[c] = en.e[c]; if (!Object.keys(e).length) continue;
      const fd = /^\d{4}-\d\d-\d\d$/.test(en.fd || '') ? en.fd : String(f.f || '').slice(0, 10);
      (M[id] || (M[id] = [])).push({fd, e, cid: typeof it.ecid === 'string' && /^G\d{12,20}:(\d{1,3}|e\d{1,3})$/.test(it.ecid) ? it.ecid : ''}); } }
  ESTS = M; estPinta();
}
function estMios(id) { try { const M = JSON.parse(localStorage.getItem(ENC_MIOS) || '{}') || {}; return Array.isArray(M[id]) ? M[id] : []; } catch (e) { return []; } }
function estPinta() {
  const cuerpo = $('fichaC0'); if (!cuerpo || $('ficha').hidden) return; const viejo = cuerpo.querySelector('.uest'); if (viejo) viejo.remove();
  if (!valCandOk() || encTipo(VALCAND.a[1]) !== 'b') return; const id = VALCAND.a[0];
  const L = (ESTS[id] || []).concat(estMios(id).map(x => Object.assign({mio: 1}, x))).sort((a, b) => b.fd.localeCompare(a.fd)); if (!L.length) return;
  const txt = e => Object.keys(ENC_EST).filter(c => e[c]).map(c => ({acc: 'Acceso', sal: 'Salida', agua: 'Agua', moj: 'Mojarse', cau: 'Caudal', ins: 'Instalaciones'})[c] + ': ' + ENC_TX[c][e[c]]).join(' · ');
  const ult = L.filter(x => valDia(Date.now()) >= x.fd).slice(0, 3);
  const choca = ult.length > 1 && ['acc', 'sal', 'agua', 'cau'].some(c => new Set(ult.map(x => x.e[c]).filter(Boolean)).size > 1);
  const mostrar = choca ? ult : ult.slice(0, 1), caja = document.createElement('div'); caja.className = 'uest';
  const h = document.createElement('b'); h.textContent = '🌊 Último estado reportado'; caja.appendChild(h);
  const s = document.createElement('small'); s.className = 'uestsub'; s.textContent = 'Según usuarios, no según la fuente. Cambia con el tiempo y la lluvia: compruébalo antes de ir.' + (choca ? ' Hay reportes distintos: salen los últimos con su fecha.' : ''); caja.appendChild(s);
  for (const x of mostrar) { const d = document.createElement('div'); d.className = 'ue1'; const f = document.createElement('b'); f.textContent = 'Según usuarios, ' + valFecha(x.fd) + (x.mio ? ' (tu reporte)' : '') + ': '; d.appendChild(f);
    d.appendChild(document.createTextNode(txt(x.e)));
    if (x.cid) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ucden'; b.dataset.cid = x.cid; b.textContent = comDenLee().indexOf(x.cid) >= 0 ? 'Denunciado ✓' : '⚑ Denunciar'; b.disabled = comDenLee().indexOf(x.cid) >= 0; d.appendChild(document.createTextNode(' ')); d.appendChild(b); }
    caja.appendChild(d); }
  const ref = cuerpo.querySelector('.ucom') || cuerpo.querySelector('.vaqui') || cuerpo.querySelector('.fbuz'); if (ref) cuerpo.insertBefore(caja, ref); else cuerpo.appendChild(caja);
}
// v3.33 (Rafael 2026-12-10 11:15 y 11:20): «ⓘ Más información» en cada sitio del «¿Fuiste?»: qué tipo de sitio es, nombre, municipio/zona,
// cuándo se pulsó «Cómo llegar», coordenadas, enlace a la fuente, qué significa cada pregunta y «Ver en el mapa» (abre su ficha; el diálogo
// se esconde sin perder lo contestado y un botón «↩ Volver a ¿Fuiste?» lo trae de vuelta).
const VAL_PT = {ac: 'Área de autocaravanas', cam: 'Camping', nat: 'Zona natural / acampada'};
function valPunto(id, v) { return /^P/.test(v.k) && typeof P !== 'undefined' ? P.find(x => x.id === id) || null : null; }
function valInfo(id, v) {
  const p = valPunto(id, v), F = [];
  const tipo = p ? (BNOM[p.t] || v.tp || '') + (p.t === 'p' && VAL_PT[p.pt] ? ' · ' + VAL_PT[p.pt] : '') : (v.tp || '');
  F.push(['Qué es', (tipo ? tipo + ' · ' : '') + (v.n || (p && p.n) || '(sin nombre)')]);
  if (p) { const mu = p.g != null && GEO.L ? geoTexto(p.g) : ''; if (p.z) F.push(['Zona', p.z]); if (mu) F.push(['Municipio', mu]);
    if (p.pr && !String(p.z || '').includes(p.pr)) F.push(['Provincia', p.pr + (p.cc ? ' (' + p.cc + ')' : '')]); }
  const d = new Date(v.t); F.push(['Por qué te lo preguntamos', valMotivo(v).replace(/^./, c => c.toUpperCase()) + ' el ' + valFecha(valDia(v.t)) + ' a las ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')]);
  if (v.ra) F.push(['Contestaste «No fui» o «Todavía no»', valFecha(valDia(v.ra))]);
  const ll = isFinite(v.la) && isFinite(v.lo) ? (+v.la).toFixed(5) + ', ' + (+v.lo).toFixed(5) : '';
  if (ll) F.push(['Coordenadas', ll]);
  let fu = []; try { if (p) fu = enlacesFuente(p).slice(0, 3).map(x => [x.u, x.n]); } catch (e) {}
  const osm = /^([nwr])(\d+)$/.exec(id); if (!fu.length && osm) fu = [['https://www.openstreetmap.org/' + {n: 'node', w: 'way', r: 'relation'}[osm[1]] + '/' + osm[2], 'OpenStreetMap']];
  const Q = /^P/.test(v.k) ? VQ[v.k.slice(1)] || [] : [];
  return `<table>${F.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`
    + (fu.length ? `<div class="vinff">Fuente: ${fu.map(([u, n]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')}</div>` : '')
    + (Q.length ? `<details class="vinfq"><summary>Qué significa cada pregunta</summary><dl>${Q.map(([c, t]) => `<dt>${esc(t)}</dt><dd>${esc(VQ_EXP[c] || '')}</dd>`).join('')}</dl></details>` : '')
    + (ll ? `<button type="button" class="vinfm" data-vmapa="${esc(id)}">🗺️ Ver en el mapa</button>` : '');
}
function valVolverQuita() { const b = $('validVolver'); if (b) b.hidden = true; }
function valVerMapa(id) {
  const v = valLee()[id]; if (!v || !isFinite(v.la)) return;
  $('validD').hidden = true;   // se esconde sin borrar lo contestado
  let b = $('validVolver');
  if (!b) { b = document.createElement('button'); b.id = 'validVolver'; b.type = 'button'; b.textContent = '↩ Volver a «¿Fuiste?»';
    b.onclick = () => { valVolverQuita(); $('validD').hidden = false; }; document.body.appendChild(b); }
  b.hidden = false;
  try { if ($('app').classList.contains('m-filtros')) ponModo('normal', false); } catch (e) {}
  const c = [+v.la, +v.lo], p = valPunto(id, v);
  if (p) { fichaDe(p); setTimeout(() => centraLibre([p.la, p.lo], Math.max(map.getZoom(), 14)), 120); return; }
  const marca = () => { FICHA_LL = c; selMk.setLatLng(c); if (!map.hasLayer(selMk)) selMk.addTo(map); setTimeout(() => centraLibre(c, 16), 120); };
  const osm = /^[nwr]\d+$/.test(id) ? id : '';
  Promise.resolve(/^P/.test(v.k) ? false : abreLL(c, 'x', osm)).then(ok => ok || abreLL(c, '', osm)).then(ok => { if (!ok) marca(); }).catch(marca);
}
function valEnvia() {
  const V = valLee(), items = [];
  $('validL').querySelectorAll('.vit').forEach(el => {
    const id = el.dataset.id, v = V[id]; if (!v) return;
    const fue = (el.querySelector('[data-q=fue] .on') || {}).dataset?.v, est = (el.querySelector('[data-q=est] .on') || {}).dataset?.v;
    const act = valAct(v.k);   // v3.50: también escalada (Z) y barrancos de OpenCanyon (Yb)
    const en = fue === 'si' ? encLee(el) : null;   // v3.50: encuesta   // v2.39: actividad o pernocta (sin «¿cómo estaba?» de servicio)
    if (!fue || (fue === 'si' && !est && !act)) return;   // sin contestar: se puede volver a preguntar otro día
    v.rt = v.t;   // contestado: no se repite esta visita
    if (fue === 'si') delete v.ra;
    else if (v.ra) { delete V[id]; valNuncaPon(id); }   // v2.33: ya se repreguntó una vez → nunca más por este punto
    else v.ra = Date.now();   // v2.33: «No fui» / «Todavía no» → una repregunta a los 15 días
    gcEv('fuiste/' + fue + (est ? '-' + est : ''), '¿Fuiste? ' + fue);   // v2.19
    const nota = +((el.querySelector('[data-q=nota] .on') || {}).dataset?.v || 0);   // v2.35: estrellas 1–5 (opcional)
    const vq = el.querySelector('.vq'), q = vq && vq._q && Object.keys(vq._q).length ? vq._q : null;   // v2.39
    const pkr = {}; el.querySelectorAll('[data-q^="pk_"] .on').forEach(b => { const k = b.parentNode.dataset.q.slice(3); if (/^[si]$/.test(k) && PKQ_R[b.dataset.v]) pkr[k] = b.dataset.v; });   // v3.77: pregunta del parking
    if (fue === 'si') items.push(Object.assign({id, k: v.k, n: v.n, la: v.la, lo: v.lo, visto: valDia(v.t), est: est || (act ? 'fui' : ''), com: (el.querySelector('.vcom').value || '').trim().slice(0, 200)}, nota >= 1 && nota <= 5 ? {nota} : {}, q ? {q} : {}, Object.keys(pkr).length ? {pkq: pkr} : {}, en && (en.e || en.d) ? {enc: Object.assign({t: en.t}, en.e ? {e: en.e, fd: en.fd} : {}, en.d ? {d: en.d} : {})} : {}));
    if (en) { gcEv('encuesta/' + en.t, 'Encuesta ' + (en.t === 'b' ? 'barranco' : 'escalada'));   // sin nada de lo escrito
      if (en.e) { try { const M = JSON.parse(localStorage.getItem(ENC_MIOS) || '{}') || {}; M[id] = [{fd: en.fd, e: en.e}].concat(Array.isArray(M[id]) ? M[id] : []).slice(0, 3); localStorage.setItem(ENC_MIOS, JSON.stringify(M)); } catch (e) {} } }
  });
  valGuarda(V);
  if (items.length) {
    const c = valColaLee(); c.push({v: 1, app: APP_V, fecha: new Date().toISOString(), disp: dispositivo(), tipo: 'validacion', items});
    try { localStorage.setItem(VAL_COLA, JSON.stringify(c.slice(-20))); } catch (e) {}
    cafeTrasAporte();
    // v3.24 (informe Dot): solo «Gracias» si el envío salió; si falla, se dice y queda guardado para reintentarlo solo
    valManda().then(ok => aviso(ok ? '✅ ¡Gracias! Tu respuesta ayuda a mantener el mapa al día.' : navigator.onLine ? '⚠️ No se ha podido enviar ahora. Queda guardada en tu móvil y se enviará sola más tarde.' : '📴 Sin conexión: queda guardada y se enviará sola al volver la cobertura.', 4500));
  }
  valCierra();
}
if ($('validD')) {
  // v3.24 (Rafael 2026-12-08 18:09, informe Dot): SOLO «Enviar» envía. La ✕, «Ahora no», tocar fuera o Escape cierran SIN enviar
  // (lo no enviado se puede volver a preguntar otro día). Antes (v2.39) cerrar también enviaba lo contestado.
  $('validOk').onclick = valEnvia; $('validX').onclick = valCierra; $('validNo').onclick = valCierra;
  $('validL').addEventListener('click', vqClick);
  $('validL').addEventListener('click', encClick);   // v3.50: «ⓘ» y parking de la encuesta   // v2.39: burbuja de preguntas
  $('validL').addEventListener('click', e => {   // v3.33: «ⓘ Más información» y «Ver en el mapa»
    const i = e.target.closest && e.target.closest('[data-vinf]'); if (i) { const c = i.nextElementSibling; c.hidden = !c.hidden; i.setAttribute('aria-expanded', String(!c.hidden)); return; }
    const m = e.target.closest && e.target.closest('[data-vmapa]'); if (m) valVerMapa(m.dataset.vmapa); });
  $('validD').addEventListener('click', e => { if (e.target === $('validD')) valCierra(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('validD').hidden) valCierra(); });
  setTimeout(valManda, 5000); encPendBorra();   // v3.64: sin croquis; se borra la cola vieja de croquis del móvil
  const valMira0 = () => {
    if (filHoy()) return;   // v2.16: el día del reinicio de filtros no se pregunta
    let dia = ''; try { dia = localStorage.getItem(VAL_DIA) || ''; } catch (e) {}
    if (dia === valDia(Date.now())) return;
    const L = valPendientes(); if (!L.length) return;
    if (/importar=/.test(location.hash)) return;
    valAbre(L); return true;
  };
  CM_TURNO.pide('fuiste', 4, valMira0);
}
// v2.10 (ORDEN 2026-12-04 23:52): AVISO DEL CAFÉ al abrir la web, una vez por visita (sessionStorage). No sale si se abre la bienvenida
// (que ya lleva el botón), encima de otra ventana, al traer datos de la dirección vieja ni a navegadores automáticos (pruebas, robots).
const CAFE_KEY = 'e056-cafe-visto';
function abreCafe() { const d = $('cafeD'); if (!d || !/^https:\/\/\S+$/.test(CAFE_URL)) return; d.hidden = false; gcEv('cafe/aviso', 'Aviso del café'); try { sessionStorage.setItem(CAFE_KEY, '1'); } catch (e) {} setTimeout(() => { try { $('cafeX').focus(); } catch (e) {} }, 30); }
// v3.00 (Rafael 13:26): después de la 3.ª visita, el aviso del café vuelve a salir tras APORTAR algo (votar estrellas, «¿Fuiste?», proponer
// un sitio o parking, avisar de un fallo), como mucho una vez por visita y no antes de 7 días desde la última vez.
function cafeTrasAporte() { return;   // v3.00 (Rafael 13:27): DESACTIVADO — el aviso sale UNA sola vez en todo (3.ª visita) y nunca más en ese dispositivo; se deja el enganche por si se quiere más adelante
  try { if ((+localStorage.getItem('e114-visitas') || 0) < 3 || sessionStorage.getItem(CAFE_KEY) === '1') return;
  const u = +localStorage.getItem('e114-cafe-ult') || 0; if (Date.now() - u < 7 * 864e5) return;
  setTimeout(() => { const otro = [...document.querySelectorAll('[role=dialog]')].some(el => el.id !== 'cafeD' && !el.hidden && getComputedStyle(el).display !== 'none');
    if (otro) return; localStorage.setItem('e114-cafe-ult', String(Date.now())); abreCafe(); }, 2600); } catch (e) {} }
window.cafeTrasAporte = cafeTrasAporte;
addEventListener('e114-fallo-enviado', () => cafeTrasAporte());
function cierraCafe() { if ($('cafeD')) $('cafeD').hidden = true; }
if ($('cafeD')) {
  $('cafeX').onclick = cierraCafe;
  $('cafeD').addEventListener('click', e => { if (e.target === $('cafeD')) cierraCafe(); });
  $('cafeDA').addEventListener('click', () => setTimeout(cierraCafe, 300));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('cafeD').hidden) cierraCafe(); });
  // v3.00 (Rafael 2026-12-08 13:24): el aviso del café sale UNA sola vez, en la TERCERA visita (visita = sesión nueva del navegador).
  // El botón del café de la cabecera sigue siempre.
  let VISN = 0; try { if (!sessionStorage.getItem('e114-visita')) { sessionStorage.setItem('e114-visita', '1'); localStorage.setItem('e114-visitas', String((+localStorage.getItem('e114-visitas') || 0) + 1)); }
    VISN = +localStorage.getItem('e114-visitas') || 0; } catch (e) {}
  try { if (VISN === 3 && localStorage.getItem('e114-cafe3') !== '1') localStorage.setItem('e114-cafe-pend', '1'); } catch (e) {}
  CM_TURNO.pide('cafe', 7, () => { if (localStorage.getItem('e114-cafe-pend') !== '1' || filHoy() || navigator.webdriver || /importar=/.test(location.hash)) return false;
    localStorage.removeItem('e114-cafe-pend'); localStorage.setItem('e114-cafe3', '1'); localStorage.setItem('e114-cafe-ult', String(Date.now())); abreCafe(); return true; });
}

// CanterMaps v2.20 (E-114 seguridad): manejador delegado para los enlaces/botones con data-on (antes onclick en línea, que la CSP bloquea).
// Fase de captura: Leaflet para la propagación de clics dentro de sus paneles. Solo funciones de la lista blanca.
window.verEn = (la, lo) => map.setView([la, lo], 16);
{ const ACC = new Set(['corrigePernocta', 'alrededor', 'marcaParking', 'proponParking', 'quitaParking', 'verFicha', 'confirmaPk', 'deshacerPk', 'sigPernocta', 'verEn', 'verPk', 'otroParking', 'otroPk', 'asignaPk', 'otroPkSi', 'otroPkNs', 'otroPkMal', 'otroPkAlt', 'proponWikiloc', 'fueraFilVer', 'pkMiUbic', 'pkCoordIr', 'loteRevisa', 'marcaPunto', 'confirmaPunto', 'pideQuitar', 'editaFicha']);
  document.addEventListener('click', e => { const el = e.target && e.target.closest ? e.target.closest('[data-on]') : null; if (!el) return;
    const f = el.dataset.on; if (!ACC.has(f) || typeof window[f] !== 'function') return; e.preventDefault();
    let args = []; try { args = JSON.parse(el.dataset.a || '[]'); } catch (er) { return; }
    window[f](...(Array.isArray(args) ? args : [])); }, true); }


// ---------- E-114 v2.36 (órdenes de Rafael 2026-12-06 21:36 y 22:33): REDISEÑO DE FILTROS ----------
// Dos caras: MAPA (al abrir, pantalla completa) y FILTROS (pantalla completa). El botón naranja «⚙ Filtros» de arriba abre los filtros y
// añade una entrada al historial, así el «atrás» del móvil vuelve al mapa; «🗺 Ver mapa» (arriba y abajo) también. Por grupo (Actividades,
// Servicios): «Seleccionar todos» / «Quitar todos». Al marcar un tipo aparece a su lado «Filtros ▾», que despliega sus filtros en el sitio.
// Las casillas son las mismas de antes (mismos id y clases), así que lo guardado, «Restablecer» y el aviso de los 30 días siguen igual.
function filFlechas() {
  document.querySelectorAll('#side .fdet').forEach(b => {
    const c = b.parentNode.querySelector('input[type=checkbox]'), on = !!(c && c.checked), d = $(b.dataset.det);
    b.hidden = !on; if (!on) { b.setAttribute('aria-expanded', 'false'); if (d) d.hidden = true; }
  });
}
function vfAbre() {
  if ($('app').classList.contains('m-filtros')) return;
  ponModo('filtros', true); $('side').scrollTop = 0;
  try { history.pushState({fil: 1}, ''); } catch (e) {}
  try { gcEv('filtros/abrir', 'Filtros'); } catch (e) {}
}
function vfCierra() {
  if (!$('app').classList.contains('m-filtros')) return;
  if (history.state && history.state.fil) history.back(); else ponModo('mapa', true);
}
$('btnFil').addEventListener('click', vfAbre);
// v4.31 (encargo de Rafael 2026-12-22 11:01): AVISO DE LOS FILTROS la primera vez. Sale cuando no hay otra ventana delante, se quita al
// tocarlo (o al abrir los filtros) o a los 60 s y no vuelve a salir en este navegador.
(() => {
  const K = 'cm-aviso-filtros', el = $('avisoFil'); if (!el) return;
  try { if (localStorage.getItem(K)) return; } catch (e) {}
  let reloj = 0, hecho = false;
  const guarda = () => { try { localStorage.setItem(K, '1'); } catch (e) {} };
  const fin = () => { hecho = true; el.hidden = true; clearTimeout(reloj); guarda(); };
  el.addEventListener('click', fin); $('btnFil').addEventListener('click', fin);
  CM_TURNO.pide('globo-filtros', 8, () => { if (hecho) return false; el.hidden = false; guarda(); reloj = setTimeout(fin, 60000); return true; });
})();
['filMapa', 'filMapa2'].forEach(id => $(id).addEventListener('click', vfCierra));
window.addEventListener('popstate', () => { if ($('app').classList.contains('m-filtros')) ponModo('mapa', true); });
$('btnLocM').addEventListener('click', () => yoPulsa(true));
$('side').addEventListener('click', ev => {
  const d = ev.target.closest('.fdet');
  if (d) { const c = $(d.dataset.det), ab = d.getAttribute('aria-expanded') !== 'true'; d.setAttribute('aria-expanded', String(ab)); if (c) c.hidden = !ab; return; }
  const t = ev.target.closest('.ftodos,.fning'); if (!t) return;
  const on = t.classList.contains('ftodos'), cam = [];
  t.closest('.fgr').querySelectorAll('.frow > label > input[type=checkbox]').forEach(e => { if (e.checked !== on) { e.checked = on; cam.push(e); } });
  cam.forEach(e => e.dispatchEvent(new Event('change')));   // escuchas de cada casilla (cargar capas, actividades) sin repintar cada vez
  if (cam.length) cam[cam.length - 1].dispatchEvent(new Event('change', {bubbles: true}));   // un solo «aplicar» y guardado al final
  filFlechas();
});
$('side').addEventListener('change', filFlechas);
new MutationObserver(() => pieCuenta())   // v2.47: España + capas aparte + fuera de España
  .observe($('count'), {childList: true, characterData: true, subtree: true});
filFlechas(); setTimeout(filFlechas, 1500);


// ---------- E-114 v2.47 (cola de Rafael 2026-12-07 15:05–17:11): DEPURACIÓN ----------
// (1) «Ver mapa (N puntos)»: España + capas aparte + fuera de España (resumen eu/sub.json con los mismos filtros; de cerca o con lugar, exacto).
var ES_N = 0, Y_N = 0, EU_N = 0, EU_PTS = [], GEO_PEND = false;
function pieCuenta() { const e = $('filCuenta'); if (!e) return; const t = CEN && num($('rad').value) != null ? CERCA_N : ES_N + Y_N + EU_N;   // v4.51 (Dot 2027-01-01 11:20): con radio, el mismo recuento que la lista
  e.textContent = '(' + t.toLocaleString('es-ES') + ' puntos)'; }
function euResumen() {
  if (!EUSUB) { if (euOn()) euSub().then(ok => { if (ok && EUSUB) { euResumen(); } }); EU_N = 0; EU_PTS = []; pieCuenta(); return; }
  const F = euFiltro(), q = $('q').value.trim().toLowerCase(), R = num($('rad').value), GC = GS && GEO.L ? geoCeldas() : null;
  let n = 0; const pts = [];
  for (const m of EUSUB) { const c = m._c; if (!F.cls(c)) continue; const ll = m.getLatLng();
    if (GC && !GC.has(Math.floor(ll.lat) + '_' + Math.floor(ll.lng))) continue;
    if (CEN && R != null && distKm(CEN.lat, CEN.lng, ll.lat, ll.lng) > R + 35) continue;
    if (q && !EUT[c[0]].toLowerCase().includes(q)) continue;
    n += m.options.n; pts.push([ll.lat, ll.lng, m.options.n]); }
  EU_N = n; EU_PTS = pts; pieCuenta();
}
// (3) «Ver mapa» tras marcar/desmarcar un tipo: encuadra el grueso de los puntos (alrededor de la zona más densa; fuera los que están a más
// de 2,2 veces la distancia que recoge a la mitad de los puntos), de lado a lado de la pantalla.
var FIL_CAMBIO = false;
$('side').addEventListener('change', ev => { const t = ev.target; if (!t || !$('app').classList.contains('m-filtros')) return;
  if (t.matches('.frow > label > input[type=checkbox]')) FIL_CAMBIO = true; });
function puntosVis() { const r = [];
  [cl, clA, clS, clH, clM, clR, clB, clZ].forEach(g => { if (g) g.getLayers().forEach(m => { const ll = m.getLatLng(); r.push([ll.lat, ll.lng, 1]); }); });
  return r.concat(EU_PTS); }
function encuadraGrueso() {
  const b = bbGrueso(puntosVis(), 0); if (!b) return false; map.invalidateSize(); map.fitBounds(b, {padding: [24, 24], maxZoom: 13}); return true;
}
// Límites del grueso de unos puntos [lat, lon, peso]; m = medio lado de celda que se añade alrededor de cada punto (0 = puntos).
function bbGrueso(pts, m) {
  if (!pts || !pts.length) return null;
  // centro = media de los puntos del bloque 3×3 de celdas de 5° con más peso (la mediana de lat y lon por separado caía en el Atlántico
  // con pernocta de Europa + América); desde ahí, la distancia que recoge la mitad de lo que hay a menos de 3.000 km.
  const C = {}, ce = p => [Math.floor(p[0] / 5), Math.floor(p[1] / 5)];
  for (const p of pts) { const [a, o] = ce(p), k = a + '_' + o; C[k] = (C[k] || 0) + p[2]; }
  let best = null, bw = -1;
  for (const k in C) { const [a, o] = k.split('_').map(Number); let w = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) w += C[(a + i) + '_' + (o + j)] || 0; if (w > bw) { bw = w; best = [a, o]; } }
  let sw = 0, sla = 0, slo = 0;
  for (const p of pts) { const [a, o] = ce(p); if (Math.abs(a - best[0]) <= 1 && Math.abs(o - best[1]) <= 1) { sw += p[2]; sla += p[0] * p[2]; slo += p[1] * p[2]; } }
  const cla = sla / sw, clo = slo / sw, d = pts.map(p => [distKm(cla, clo, p[0], p[1]), p[2]]).filter(x => x[0] < 3000).sort((x, y) => x[0] - y[0]);
  const W = d.reduce((s, x) => s + x[1], 0);
  let s = 0, q50 = d[d.length - 1][0]; for (const x of d) { s += x[1]; if (s >= 0.5 * W) { q50 = x[0]; break; } }
  const lim = Math.max(q50 * 2.2, 30); let b = null;
  for (const p of pts) if (distKm(cla, clo, p[0], p[1]) <= lim) { const x = [p[0] - m, p[1] - m], y = [p[0] + m, p[1] + m]; if (b) b.extend(x).extend(y); else b = L.latLngBounds(x, y); }
  return b;
}
// (2) Radio: casilla editable + barra de 1 en 1 km (1–200) + «Sin límite». Los cambios se aplican al soltar o tras una pausa corta.
// v2.76 (Rafael 2026-12-08 11:50): barra del radio también en el mapa (abajo, entre la mariquita y los botones de la derecha) con la
// chincheta puesta; al moverla, el círculo cambia y la pantalla se ajusta al círculo.
function radMapaSync() { const d = $('radMapa'); if (!d) return; d.hidden = !CEN; if (!CEN) return; const R = num($('rad').value);
  if (document.activeElement !== $('radMapaR')) $('radMapaR').value = String(R == null ? 200 : Math.max(1, Math.min(200, R)));
  $('radMapaV').textContent = R == null ? 'Sin límite' : R + ' km'; }
try { L.DomEvent.disableClickPropagation($('radMapa')); L.DomEvent.disableScrollPropagation($('radMapa')); } catch (e) {}
$('radMapaR').addEventListener('input', e => { e.stopPropagation(); quitaAmpliado(); const v = $('radMapaR').value; $('rad').value = v; $('radSin').checked = false;
  $('radMapaV').textContent = v + ' km'; const R = +v; if (CEN) { if (circ) circ.setRadius(R * 1000); map.fitBounds(CEN.toBounds(R * 2000), {padding: [6, 6], animate: false}); }
  clearTimeout(RAD_T); RAD_T = setTimeout(() => { radSync(); aplicar(); }, 250); });
function radSync() { const v = $('rad').value, r = $('radR'), s = $('radSin'); if (!r) return; radMapaSync();
  if (v !== '' && num(v) != null) r.value = String(Math.max(1, Math.min(200, Math.round(num(v))))); s.checked = v === ''; r.disabled = v === ''; }
let RAD_T = null;
function radAplica() { quitaAmpliado(); clearTimeout(RAD_T); RAD_T = setTimeout(() => { aplicar();
  if (CEN) { if ($('app').classList.contains('m-filtros') && !alrMapaVisible()) { if (!$('alrVer').hidden) { const R = num($('rad').value);
      $('alrVer').textContent = '🗺 Ver mapa (' + CERCA_N.toLocaleString('es-ES') + (R != null ? ' a ≤ ' + R + ' km' : ' sin límite de distancia') + ')'; } ALR_PEND = true; }
    else alrEncaja(); } }, 250); }
$('radR').addEventListener('input', e => { e.stopPropagation(); $('rad').value = $('radR').value; $('radSin').checked = false; radAplica(); });
$('radR').addEventListener('change', e => e.stopPropagation());
$('rad').addEventListener('input', e => { e.stopPropagation(); const v = num($('rad').value); if (v != null && v >= 1) { radSync(); radAplica(); } });
$('rad').addEventListener('change', e => { e.stopPropagation(); let v = num($('rad').value);
  if ($('rad').value !== '' && (v == null || v < 1)) $('rad').value = '1'; else if (v != null) $('rad').value = String(Math.min(2000, Math.round(v))); radSync(); radAplica(); });
$('radSin').addEventListener('input', e => e.stopPropagation());   // si no, aplicar() la desmarca antes del «change»
$('radSin').addEventListener('change', e => { e.stopPropagation(); $('rad').value = $('radSin').checked ? '' : $('radR').value; radSync(); radAplica(); });
// (9) filtro de LUGAR puesto: etiqueta en el mapa para verlo y quitarlo de un toque.
function lugChip() { try { faPinta(); } catch (e) {} const c = $('lugChip'); if (!c) return; if (!GS) { c.hidden = true; return; }
  const t = id => { const s = $(id); const o = s && s.value !== '' && s.selectedIndex >= 0 ? s.options[s.selectedIndex] : null; return o ? o.textContent.replace(/\s*\([\d.\s]+\)\s*$/, '').split(' · ')[0] : ''; };
  $('lugChipT').textContent = '📍 Mostrando solo: ' + (geoNombres() || 'el lugar elegido'); c.hidden = false; }
$('lugChipX').addEventListener('click', () => { $('geoX').click(); lugChip(); estado('Filtro de lugar quitado: se ve todo otra vez.'); });
// (10) «🧭 Cómo llegar al punto del mapa»: antes de navegar, aviso de que puede no ser el parking.
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a.navaviso'); if (!a) return;
  if (!window.confirm('Ojo: este es el punto del mapa y puede que NO sea el parking exacto.\n\nPulsa «Aceptar» para ir igualmente.')) e.preventDefault(); }, true);

// ---------- E-114 v2.37 (Rafael 2026-12-06 21:39–21:46 y 22:34): INSTALAR EN iPHONE / iPAD ----------
// iOS no tiene botón de instalar: se hace en Safari con Compartir → «Añadir a pantalla de inicio» → «Añadir». Esta pantalla lo explica con dos
// pasos grandes y una animación en bucle (6 fotogramas de 1,7 s, SVG + CSS, sin vídeo ni red) sincronizada con el paso resaltado.
const IOS_IPAD = /iPad/.test(UAg) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// v3.29 (lote de comentarios de los probadores): en el Safari NUEVO del iPhone (iOS 26) «Compartir» está dentro del menú «···» (tres puntos)
// de la barra: pasos «···» → Compartir → «Añadir a pantalla de inicio», con un fotograma más en la animación (el menú, data-f='m').
// Es lo que sale por defecto en el iPhone con Safari; «¿No ves los tres puntos? Pasos de Safari antiguo» vuelve a la guía anterior
// (Compartir directamente en la barra), que sigue siendo la de iPad y la de Chrome/Firefox/Edge de iPhone.
let IOS_T = null, IOS_F = 1, IOS_NVO = false;
const iosSec = () => IOS_NVO ? [1, 2, 'm', 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6];
function iosPinta() {
  const s = $('iosAnim'); if (!s) return; s.setAttribute('data-f', String(IOS_F));
  $('iosP1').classList.toggle('on', IOS_F === 'm' || IOS_F <= 2); $('iosP2').classList.toggle('on', IOS_F === 3 || IOS_F === 4); $('iosP3').classList.toggle('on', IOS_F >= 5);
}
function iosPara() { if (IOS_T) clearInterval(IOS_T); IOS_T = null; $('iosPausa').textContent = '▶ Seguir'; }
function iosSigue() { if (IOS_T) clearInterval(IOS_T); IOS_T = setInterval(() => { const q = iosSec(); IOS_F = q[(q.indexOf(IOS_F) + 1) % q.length]; iosPinta(); }, 1700); $('iosPausa').textContent = '⏸ Pausa'; }
function iosModo(nvo) {
  const otro = /CriOS|FxiOS|EdgiOS/.test(UAg), arriba = IOS_IPAD || otro; IOS_NVO = !!nvo && !arriba;
  $('iosAnim').setAttribute('class', (arriba ? 'ipd' : 'iph') + (IOS_NVO ? ' nvo' : ''));
  $('iosD').classList.toggle('viejo', !IOS_NVO);
  $('iosDonde').textContent = otro ? 'arriba a la derecha, junto a la dirección' : IOS_IPAD ? 'arriba, en la barra de Safari' : 'abajo, en la barra de Safari';
  const b = $('iosModo'); b.hidden = arriba;
  b.textContent = IOS_NVO ? '¿No ves los tres puntos ···? Pasos de Safari antiguo' : '¿Tu Safari tiene los tres puntos ··· en la barra? Pasos de Safari nuevo';
}
function abreIOS() {
  const otro = /CriOS|FxiOS|EdgiOS/.test(UAg);
  iosModo(!otro && !IOS_IPAD);
  $('iosApp').hidden = !G_APP;
  IOS_F = 1; iosPinta(); $('iosD').hidden = false; iosSigue();
  gEvento('abre-ios' + (G_APP ? '-app' : otro ? '-otro' : IOS_IPAD ? '-ipad' : ''));
  setTimeout(() => $('iosX').focus(), 30);
}
function cierraIOS() { iosPara(); $('iosD').hidden = true; }
$('iosX').addEventListener('click', cierraIOS);
$('iosPausa').addEventListener('click', () => { if (IOS_T) iosPara(); else iosSigue(); });
$('iosRep').addEventListener('click', () => { IOS_F = 1; iosPinta(); iosSigue(); });
$('iosModo').addEventListener('click', () => { iosModo(!IOS_NVO); IOS_F = 1; iosPinta(); iosSigue(); });
$('iosCopia').addEventListener('click', async () => { let ok = false; try { await navigator.clipboard.writeText(urlMapa()); ok = true; } catch (e) {}
  aviso(ok ? 'Enlace copiado: pégalo en Safari' : 'Copia este enlace: ' + urlMapa(), ok ? 2600 : 9000); gEvento('copia-ios'); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('iosD').hidden) cierraIOS(); });
pintaInst();

// ---------- E-114 v3.05 (Rafael 2026-12-08): LÍNEA DE FILTROS ACTIVOS ----------
// Arriba del mapa, una etiqueta roja «🔎 Mostrando solo: …» con TODO lo que se aparta de la selección de fábrica (lugar, chincheta, texto,
// capas, filtros numéricos, casillas y desplegables). Se pliega y despliega tocándola; desplegada, cada grupo lleva su ✕ y abajo
// «↺ Restablecer filtros» (todo a fábrica sin recargar). Sustituye a la etiqueta de solo-lugar de la v2.47.
const FA_FAB = new Map();
(function () { try { selCampos().forEach(e => FA_FAB.set(e, e.type === 'checkbox' ? e.checked : e.value)); } catch (e) {} })();
let FA_ABIERTA = false;
function faTxt(e) {
  const l = e.closest('label') || (e.id && document.querySelector('label[for="' + e.id + '"]'));
  let t = '';
  if (l) { const c = l.cloneNode(true); c.querySelectorAll('small,input,select,button').forEach(x => x.remove()); t = c.textContent; }
  if (!t.trim()) { const d = e.closest('div'); const b = d && d.querySelector('b'); t = b ? b.textContent : (e.getAttribute('aria-label') || e.id || ''); }
  t = t.replace(/\s+/g, ' ').trim(); return t.length > 38 ? t.slice(0, 36) + '…' : t;
}
function faGrupo(e) {
  const fs = e.closest('fieldset'); if (fs) { const lg = fs.querySelector(':scope>legend'); if (lg && lg.textContent.trim()) return lg.textContent.trim(); }
  const g = e.closest('.fgr'); if (g) { const h = g.querySelector('h3'); if (h) return h.textContent.replace(/\s+/g, ' ').trim(); }
  const d = e.closest('details'); if (d) { const s = d.querySelector(':scope>summary'); if (s) return s.textContent.replace(/\s+/g, ' ').trim(); }
  return 'Otros filtros';
}
// v3.29 (lote de comentarios de los probadores): la línea saltaba al DESMARCAR una actividad (barrancos, cuevas…) o una capa, y eso no
// es un filtro: no oculta nada de lo que se está mirando. Ahora solo avisa de lo que RESTRINGE (dificultad, K, tipo, precio, lugar, texto,
// números, «Ocultar…», «Solo…»). Casillas: marcada de fábrica y quitada = restringe, salvo las que AMPLÍAN al quitarlas; desmarcada de
// fábrica y puesta = amplía (enseña más), salvo las que RESTRINGEN al marcarlas.
const FA_AMPLIA_QUITAR = new Set(['soloDep', 'ydup', 'verP']);
const FA_RESTRINGE_MARCAR = new Set(['rSin', 'sinComb', 'conComb', 'soloTopo', 'cprS', 'cdeS', 'cpzS', 'ccuS', 'cagS', 'cpeS', 'ctoS', 'ctvS']);
function faRestringe(e, v0, v) {
  if (e.matches(FIL_CAPAS)) return false;   // actividades y capas (Barrancos, Cuevas, Ferratas, Escalada, Agua…): encender/apagar no es filtrar
  if (v0 && !v) return !FA_AMPLIA_QUITAR.has(e.id);
  return FA_RESTRINGE_MARCAR.has(e.id);
}
function faLista() {   // [{g, items: [texto], quita()}]
  const G = new Map(), add = (g, t, f) => { if (!G.has(g)) G.set(g, {g, items: [], fs: []}); const o = G.get(g); o.items.push(t); o.fs.push(f); };
  try { if (GS) add('📍 Lugar', geoNombres() || 'el lugar elegido', () => $('geoX').click()); } catch (e) {}
  if (CEN) { const R = num($('rad').value); add('📌 Alrededor', R == null ? 'chincheta sin límite' : '≤ ' + R + ' km', () => $('btnCenX').click()); }
  const q = $('q'); if (q && q.value.trim()) add('🔤 Texto', '«' + q.value.trim() + '»', () => { q.value = ''; q.dispatchEvent(new Event('input')); });
  FA_FAB.forEach((v0, e) => {
    if (!e.isConnected) return; const v = e.type === 'checkbox' ? e.checked : e.value; if (v === v0) return;
    if (e.type === 'checkbox' && !faRestringe(e, v0, v)) return;   // v3.29: solo lo que RESTRINGE (no actividades ni capas desmarcadas)
    let t; if (e.type === 'checkbox') t = v ? faTxt(e) : (window.CMI18N ? CMI18N.t('sin {0}', faTxt(e)) : 'sin ' + faTxt(e));
    else if (e.options) { const o = e.options[e.selectedIndex]; t = faTxt(e) + ': ' + (o ? o.textContent.trim() : v); }
    else t = faTxt(e) + ' ' + (v === '' ? '(vacío)' : v + ' m');
    add(faGrupo(e), t, () => { if (e.type === 'checkbox') e.checked = v0; else e.value = v0; e.dispatchEvent(new Event('change', {bubbles: true})); });
  });
  return [...G.values()];
}
function faPinta() {
  const c = $('filChip'); if (!c) return; const L0 = faLista();
  if (!L0.length) { c.hidden = true; FA_ABIERTA = false; return; }
  const T = s => window.CMI18N ? CMI18N.t(s) : s;   // v4.84: «grupo: valor» junto no lo reconoce el traductor
  const res = L0.map(o => T(o.g.replace(/^[^\p{L}]+/u, '')) + ': ' + o.items.map(T).join(', ')).join(' · ');
  c.innerHTML = '<button type="button" id="faCab" aria-expanded="' + FA_ABIERTA + '">🔎 <b>Mostrando solo</b> <span id="faRes"></span> <i>' + (FA_ABIERTA ? '▴' : '▾') + '</i></button>' +
    (FA_ABIERTA ? '<div id="faCuerpo">' + L0.map((o, i) => '<div class="fag"><span><b></b> <span></span></span><button type="button" data-fax="' + i + '" aria-label="Quitar este filtro">✕</button></div>').join('') +
      '<button type="button" id="faReset">↺ Restablecer filtros</button></div>' : '');
  const r = $('faRes'); r.textContent = res; c.hidden = false;
  if (r.scrollWidth > r.clientWidth + 1) r.textContent = '(' + L0.reduce((a, o) => a + o.items.length, 0) + ') — toca para verlos';   // no cabe en una línea: solo «Hay filtros»
  $('faCab').querySelector('b').textContent = r.textContent.startsWith('(') ? 'Hay filtros' : 'Mostrando solo';
  if (FA_ABIERTA) c.querySelectorAll('.fag').forEach((d, i) => { d.querySelector('b').textContent = L0[i].g; d.querySelector('span>span').textContent = L0[i].items.join(', '); });
  c.hidden = false; c._L = L0;
}
function faQuita(o) { o.fs.forEach(f => { try { f(); } catch (e) {} }); try { selGuarda(); } catch (e) {} try { aplicar(); } catch (e) {} faPinta(); }
(function () {
  const lc = $('lugChip'); if (!lc) return;
  const c = document.createElement('div'); c.id = 'filChip'; c.setAttribute('role', 'status'); c.hidden = true; lc.after(c);
  try { L.DomEvent.disableClickPropagation(c); L.DomEvent.disableScrollPropagation(c); } catch (e) {}
  c.addEventListener('click', ev => {
    const x = ev.target.closest('[data-fax]'); if (x) { const o = c._L && c._L[+x.dataset.fax]; if (o) { faQuita(o); estado('Filtro quitado: ' + o.g.replace(/^[^\p{L}]+/u, '') + '.'); } return; }
    if (ev.target.closest('#faReset')) { (c._L || []).forEach(o => o.fs.forEach(f => { try { f(); } catch (e) {} })); try { selGuarda(); } catch (e) {} try { aplicar(); } catch (e) {} FA_ABIERTA = false; faPinta(); estado('Filtros restablecidos: se ve todo como de fábrica.'); return; }
    if (ev.target.closest('#faCab')) { FA_ABIERTA = !FA_ABIERTA; faPinta(); }
  });
  const st = document.createElement('style'); st.textContent = '#lugChip{display:none!important}#filChip{position:absolute;z-index:1000;top:62px;left:50%;transform:translateX(-50%);width:max-content;max-width:92%;background:#d50000;color:#fff;border:2px solid #fff;border-radius:18px;box-shadow:0 2px 10px #0008;font-size:13px;line-height:1.2}#filChip[hidden],#app.m-filtros #filChip{display:none!important}#faCab{display:flex;align-items:center;gap:6px;width:100%;margin:0;padding:4px 10px;background:none;border:0;color:#fff;font-size:13px;text-align:left;cursor:pointer}#faRes{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:62vw;font-weight:400}#faCab i{font-style:normal}#faCuerpo{padding:2px 8px 8px;max-height:50vh;overflow:auto}.fag{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 2px;border-top:1px solid #ffffff55}.fag>span{overflow-wrap:anywhere}.fag button{flex:none;margin:0;padding:2px 10px;border:0;border-radius:14px;background:#fff;color:#d50000;font-weight:700}#faReset{display:block;width:100%;margin:8px 0 0;padding:8px;border:0;border-radius:12px;background:#fff;color:#d50000;font-weight:700}';
  document.head.appendChild(st);
})();

// ---------- E-114 v3.06 (Rafael 2026-12-08): ELEGIR LA APP DE GPS ----------
// Al pulsar «GPS» / «Cómo llegar», la primera vez se pregunta con qué app abrir la ruta (Google Maps, Waze, Apple Maps en iPhone/iPad
// u «Otra app del móvil» con geo:). Si se marca «Recordar», va directa las siguientes veces; se cambia en Filtros › «🧭 App de GPS».
const GPS_K = 'e114-app-gps';
const GPS_APPS = [['g', 'Google Maps'], ['w', 'Waze'], ['a', 'Apple Maps'], ['o', 'Otra app del móvil']];
function gpsLee() { try { return localStorage.getItem(GPS_K) || ''; } catch (e) { return ''; } }
function gpsUrl(k, la, lo) {
  if (k === 'w') return 'https://waze.com/ul?ll=' + la + ',' + lo + '&navigate=yes';
  if (k === 'a') return 'https://maps.apple.com/?daddr=' + la + ',' + lo + '&dirflg=d';
  if (k === 'o') return 'geo:' + la + ',' + lo + '?q=' + la + ',' + lo;
  return 'https://www.google.com/maps/dir/?api=1&destination=' + la + ',' + lo;
}
function gpsAbre(k, la, lo) { const u = gpsUrl(k, la, lo); try { gEvento('gps-' + k); } catch (e) {}
  if (k === 'o') location.href = u; else window.open(u, '_blank', 'noopener'); }
function gpsBoton() { const b = $('gpsCambia'); if (!b) return; const k = gpsLee(); b.textContent = '🧭 App de GPS: ' + (k ? GPS_APPS.find(x => x[0] === k)[1] : 'preguntar cada vez') + ' (cambiar)'; }
function gpsElige(la, lo) {   // la/lo null = solo cambiar la preferencia
  let d = $('gpsD'); if (d) d.remove(); d = document.createElement('div'); d.id = 'gpsD'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const apps = GPS_APPS.filter(x => x[0] !== 'a' || ios), act = gpsLee();
  d.innerHTML = '<div class="gpsC"><b>' + (la == null ? '¿Con qué app de GPS abro las rutas?' : '¿Con qué app abro la ruta?') + '</b>' +
    apps.map(x => '<button type="button" data-gpsk="' + x[0] + '"' + (x[0] === act ? ' class="on"' : '') + '>' + x[1] + '</button>').join('') +
    (la == null ? '<button type="button" data-gpsk="">Preguntar cada vez</button>' : '<label><input type="checkbox" id="gpsRec" checked> Recordar mi elección</label>') +
    '<button type="button" id="gpsNo" class="gpsNo">Cancelar</button></div>';
  document.body.appendChild(d);
  d.addEventListener('click', ev => { if (ev.target === d || ev.target.id === 'gpsNo') { d.remove(); return; }
    const b = ev.target.closest('[data-gpsk]'); if (!b) return; const k = b.dataset.gpsk;
    if (la == null || ($('gpsRec') && $('gpsRec').checked)) { try { if (k) localStorage.setItem(GPS_K, k); else localStorage.removeItem(GPS_K); } catch (er) {} }
    d.remove(); gpsBoton(); if (la != null) gpsAbre(k || 'g', la, lo); });
}
document.addEventListener('click', e => {   // fase de burbuja: antes ya han actuado el aviso de «puede no ser el parking» y el guardado de la vuelta
  if (e.defaultPrevented) return; const a = e.target.closest && e.target.closest('a[href*="google.com/maps/dir"]'); if (!a) return;
  const m = /destination=(-?[\d.]+),(-?[\d.]+)/.exec(a.getAttribute('href') || ''); if (!m) return;
  e.preventDefault(); const k = gpsLee(); if (k) gpsAbre(k, m[1], m[2]); else gpsElige(m[1], m[2]); });
(function () {
  const r = $('selReset'); if (r && r.parentElement) { const b = document.createElement('button'); b.type = 'button'; b.id = 'gpsCambia';
    b.style.cssText = 'width:auto;display:inline-block;padding:2px 8px;margin:6px 0 0'; b.onclick = () => gpsElige(null, null); r.parentElement.after(b); gpsBoton(); }
  const st = document.createElement('style'); st.textContent = '#gpsD{position:fixed;inset:0;z-index:4000;background:#0007;display:flex;align-items:flex-end;justify-content:center}.gpsC{background:var(--panel);color:var(--fg);width:100%;max-width:480px;border-radius:16px 16px 0 0;padding:14px 14px max(14px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}.gpsC b{font-size:18px}.gpsC button{margin:0;padding:12px;font-size:17px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--fg)}.gpsC button.on{border:2px solid #1565c0}.gpsC .gpsNo{background:none;border:0;text-decoration:underline;opacity:.8}.gpsC label{font-size:15px}';
  document.head.appendChild(st);
})();

// ---------- E-114 v3.07/v3.08 (Rafael 2026-12-08): VISTA DE SATÉLITE (mapa grande y mapas pequeños) — SOLO FUENTES ABIERTAS ----------
// v3.08: fuera Esri (sus condiciones exigen cuenta/suscripción; Rafael no quiere depender de Esri). Capas, de abajo arriba:
//  · mundo: Sentinel-2 cloudless 2016 de EOX (CC BY 4.0; ~10 m, se ve bien hasta zoom 13-14);
//  · Francia: BD ORTHO del IGN francés por la Géoplateforme (Licence Ouverte Etalab 2.0, sin clave);
//  · España: ortofotos PNOA del IGN (CC BY 4.0: «PNOA cedido por © Instituto Geográfico Nacional»).
// La elección se recuerda en este navegador y la usan también los mapas pequeños. Sin cobertura manda el mapa propio de España.
const SAT_K = 'e114-satelite';
const SAT_EOX = '<a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless - https://s2maps.eu</a> by <a href="https://eox.at" target="_blank" rel="noopener">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2016 &amp; 2017)';
const SAT_PT = 'Ortofotos 2021 © <a href="https://www.dgterritorio.gov.pt/dados-abertos" target="_blank" rel="noopener">DGT</a> (CC BY 4.0)';
const SAT_CH = '© <a href="https://www.swisstopo.admin.ch" target="_blank" rel="noopener">swisstopo</a>', SAT_AT = 'Datenquelle: <a href="https://www.basemap.at" target="_blank" rel="noopener">basemap.at</a>';
const SAT_ES = 'PNOA cedido por © <a href="https://www.ign.es" target="_blank" rel="noopener">Instituto Geográfico Nacional</a>', SAT_FR = 'Orthophotos © <a href="https://geoservices.ign.fr" target="_blank" rel="noopener">IGN France</a> (Licence Ouverte Etalab 2.0)';
function satOn() { try { return localStorage.getItem(SAT_K) === '1'; } catch (e) { return false; } }
// v3.59 (Rafael 2026-12-11 00:25, «No se ve bien el mapa» en el Pirineo): fuera de su país el PNOA y el IGN francés NO dejan hueco,
// devuelven una tesela de relleno borrosa que tapaba la ortofoto del vecino. Ahora cada ortofoto nacional se pinta SOLO dentro del
// contorno de su país (geo/contornos-sat.json: Natural Earth 1:10m, dominio público, simplificado y ensanchado ~350 m —herramientas/
// contornos_satelite.py—). Teselas enteras dentro: imagen normal; enteras fuera: ni se piden; en la frontera: canvas recortado.
let SAT_CONT = null, SAT_CONT_P = null;
function satCont() { return SAT_CONT_P || (SAT_CONT_P = fetch('geo/contornos-sat.json').then(r => r.ok ? r.json() : null).then(j => (SAT_CONT = j || {})).catch(() => (SAT_CONT = {}))); }
const SAT_PROY = {};   // contorno proyectado a píxeles por país y zoom (anillos con su caja)
function satAnillos(k, z) { const c = SAT_PROY[k] || (SAT_PROY[k] = {}); if (c[z]) return c[z];
  return (c[z] = (SAT_CONT[k] || []).map(r => { const p = r.map(q => L.CRS.EPSG3857.latLngToPoint(L.latLng(q[0], q[1]), z)); let a = 1e12, b = 1e12, d = -1e12, e = -1e12;
    p.forEach(q => { if (q.x < a) a = q.x; if (q.y < b) b = q.y; if (q.x > d) d = q.x; if (q.y > e) e = q.y; }); return {p, a, b, d, e}; })); }
function satClase(k, z, x0, y0, t) {   // 'dentro' | 'fuera' | 'borde' de la tesela [x0, y0, x0+t, y0+t] respecto al contorno k
  const R = satAnillos(k, z), x1 = x0 + t, y1 = y0 + t, cx = x0 + t / 2, cy = y0 + t / 2; let den = false;
  for (const r of R) { if (r.d < x0 || r.a > x1 || r.e < y0 || r.b > y1) continue; const p = r.p, n = p.length;
    for (let i = 0, j = n - 1; i < n; j = i++) { const A = p[i], B = p[j];
      if (Math.max(A.x, B.x) >= x0 && Math.min(A.x, B.x) <= x1 && Math.max(A.y, B.y) >= y0 && Math.min(A.y, B.y) <= y1) return 'borde';
      if ((A.y > cy) !== (B.y > cy) && cx < (B.x - A.x) * (cy - A.y) / (B.y - A.y) + A.x) den = !den; } }
  return den ? 'dentro' : 'fuera'; }
const SatRecorte = {
  createTile(coords, done) {
    const k = this.options.pais, base = L.TileLayer.prototype.createTile, t = this.getTileSize().x, x0 = coords.x * t, y0 = coords.y * t;
    if (!k || (SAT_CONT && !SAT_CONT[k])) return base.call(this, coords, done);   // sin contorno (no se pudo leer): como antes
    let c = SAT_CONT && satClase(k, coords.z, x0, y0, t);
    if (c === 'dentro') return base.call(this, coords, done);   // lo normal: imagen tal cual, sin canvas
    const el = document.createElement('canvas'); el.width = el.height = t;
    const pinta = () => { if (!this._map) return; c = c || satClase(k, coords.z, x0, y0, t);
      if (c === 'fuera') return done(null, el);   // ni se pide: queda debajo EOX
      const img = new Image(); if (this.options.referrerPolicy) img.referrerPolicy = this.options.referrerPolicy;
      img.onload = () => { img.onload = img.onerror = null; el._img = null; const g = el.getContext('2d');
        if (c === 'borde') { g.beginPath(); satAnillos(k, coords.z).forEach(r => { if (r.d < x0 || r.a > x0 + t || r.e < y0 || r.b > y0 + t) return;
          r.p.forEach((q, i) => i ? g.lineTo(q.x - x0, q.y - y0) : g.moveTo(q.x - x0, q.y - y0)); g.closePath(); }); g.clip(); }
        g.drawImage(img, 0, 0, t, t); done(null, el); };
      img.onerror = e => { img.onload = img.onerror = null; el._img = null; done(e, el); }; el._img = img; img.src = this.getTileUrl(coords); };
    if (c === 'fuera') setTimeout(() => done(null, el), 0); else if (c) pinta(); else satCont().then(() => SAT_CONT[k] ? pinta() : done(null, el));
    return el; },
  _abortLoading() { for (const i in this._tiles) { const tl = this._tiles[i]; if (tl.coords.z === this._tileZoom) continue; const el = tl.el; let fuera = false;
    if (el.tagName === 'IMG') { el.onload = el.onerror = L.Util.falseFn; if (!el.complete) { el.src = L.Util.emptyImageUrl; fuera = true; } }
    else if (el._img) { el._img.onload = el._img.onerror = null; el._img.src = L.Util.emptyImageUrl; el._img = null; fuera = true; }
    if (fuera) { L.DomUtil.remove(el); delete this._tiles[i]; this.fire('tileabort', {tile: el, coords: tl.coords}); } } } };
const SatTesela = L.TileLayer.extend(SatRecorte), SatWms = L.TileLayer.WMS.extend(SatRecorte);
function satCapa(maxZoom) { const mz = maxZoom || 19; satCont(); return L.layerGroup([
  L.tileLayer('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg', {maxZoom: mz, maxNativeZoom: 14}),
  new SatTesela('https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/jpeg',
    {pais: 'fr', maxZoom: mz, maxNativeZoom: 19, minZoom: 6, bounds: [[41.3, -5.2], [51.15, 9.6]]}),
  new SatTesela('https://www.ign.es/wmts/pnoa-ma?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=OI.OrthoimageCoverage&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}',
    {pais: 'es', maxZoom: mz, maxNativeZoom: 19, minZoom: 6, bounds: [[35.1, -9.4], [43.85, 4.4]]}),
  new SatTesela('https://www.ign.es/wmts/pnoa-ma?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=OI.OrthoimageCoverage&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}',
    {pais: 'ic', maxZoom: mz, maxNativeZoom: 19, minZoom: 6, bounds: [[27.6, -18.2], [29.5, -13.3]]}),   // Canarias
  // v3.09: Suiza (swisstopo SWISSIMAGE, OGD: uso libre también comercial citando la fuente) y Austria (basemap.at Orthofoto, CC BY 4.0)
  new SatTesela('https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg', {pais: 'ch', maxZoom: mz, maxNativeZoom: 19, minZoom: 8, bounds: [[45.8, 5.95], [47.81, 10.5]]}),
  new SatTesela('https://mapsneu.wien.gv.at/basemap/bmaporthofoto30cm/normal/google3857/{z}/{y}/{x}.jpeg', {pais: 'at', maxZoom: mz, maxNativeZoom: 19, minZoom: 8, bounds: [[46.37, 9.53], [49.02, 17.17]]}),
  // v3.12: Portugal continental — ortofotos 2021 de la DGT (datos abiertos, CC BY 4.0), por WMS en Web Mercator (solo PNG)
  new SatWms('https://cartografia.dgterritorio.gov.pt/ortos2021/service', {pais: 'pt', layers: 'Ortos2021-RGB', format: 'image/png', transparent: true, version: '1.3.0', maxZoom: mz, maxNativeZoom: 19, minZoom: 8, bounds: [[36.9, -9.6], [42.2, -6.15]]})]); }
function capaBase(maxZoom) {   // capa de fondo para un mapa pequeño según la preferencia (con su crédito, también en los pequeños)
  if (!satOn()) return L.tileLayer(TILE, {maxZoom: maxZoom || 18, attribution: '© OpenStreetMap'});
  const g = satCapa(maxZoom); g.getLayers()[0].options.attribution = 'Satélite: ' + SAT_EOX.replace('Sentinel-2 cloudless - https://s2maps.eu', 'Sentinel-2 cloudless') + ' · ' + SAT_ES + ' · ' + SAT_FR + ' · ' + SAT_CH + ' · ' + SAT_AT + ' · ' + SAT_PT; return g; }
function satBtn(m, fondo) {   // fondo(): capa actual de ese mapa; se sustituye al pulsar
  if (!m.attributionControl) { m.attributionControl = L.control.attribution({prefix: false}).addTo(m); m.getContainer().classList.add('satMini'); }
  const C = L.Control.extend({options: {position: 'topright'}, onAdd() {
    const b = L.DomUtil.create('button', 'satB'); b.type = 'button'; L.DomEvent.disableClickPropagation(b);
    const pinta = () => { b.textContent = satOn() ? '🗺' : '🛰'; b.title = satOn() ? 'Ver el mapa normal' : 'Ver satélite'; b.setAttribute('aria-label', b.title); };
    pinta(); b.onclick = () => { try { localStorage.setItem(SAT_K, satOn() ? '0' : '1'); } catch (e) {} fondo(); if (m !== map && m.attributionControl) { const ac = m.attributionControl; ac._attributions = {}; m.eachLayer(l => { const a = l.getAttribution && l.getAttribution(); if (a) ac.addAttribution(a); }); ac._update(); } pinta(); try { gEvento('satelite-' + (satOn() ? 'si' : 'no')); } catch (e) {} };
    m._satPinta = pinta; return b; }});
  new C().addTo(m);
}
(function () {
  let SAT = null;
  const pon = () => { if (typeof base !== 'undefined' && base && map.hasLayer(base)) return;   // sin cobertura: el mapa propio
    if (satOn()) { if (!SAT) SAT = satCapa(19); if (map.hasLayer(osm)) map.removeLayer(osm); if (!map.hasLayer(SAT)) map.addLayer(SAT); }
    else { if (SAT && map.hasLayer(SAT)) map.removeLayer(SAT); if (!map.hasLayer(osm)) map.addLayer(osm); } };
  satBtn(map, pon); pon();
  const st = document.createElement('style'); st.textContent = '.satB{width:40px;height:40px;margin:0;padding:0;font-size:21px;line-height:1;border-radius:8px;border:2px solid #0003;background:#fff;box-shadow:0 1px 5px #0004;cursor:pointer}body:not(.v-mapa) #map .satB{display:none}.satMini .leaflet-control-attribution{font-size:9px;line-height:1.2;max-width:100%}';
  document.head.appendChild(st);
})();
// v3.08: en el mapa grande solo se citan las fuentes de satélite que se están viendo (la nota de abajo ocupa menos).
(function () { const B = {es: L.latLngBounds([[35.9, -9.4], [43.85, 4.4]]), ca: L.latLngBounds([[27.6, -18.2], [29.5, -13.3]]), fr: L.latLngBounds([[41.3, -5.2], [51.15, 9.6]]), ch: L.latLngBounds([[45.8, 5.95], [47.81, 10.5]]), at: L.latLngBounds([[46.37, 9.53], [49.02, 17.17]]), pt: L.latLngBounds([[36.9, -9.6], [42.2, -6.15]])};
  const ac = map.attributionControl; if (!ac) return;
  const fija = () => { [SAT_EOX, SAT_FR, SAT_ES, SAT_CH, SAT_AT, SAT_PT].forEach(t => ac.removeAttribution(t)); if (!satOn() || !map.getContainer().querySelector('img[src*="eox.at"],img[src*="geopf.fr"],img[src*="ign.es"]') && !satOn()) return;
    const v = map.getBounds(), z = map.getZoom(); ac.addAttribution(SAT_EOX);
    if (z >= 6 && v.intersects(B.fr)) ac.addAttribution(SAT_FR);   // v3.59: también en la frontera (antes se omitía si la vista caía en el rectángulo de España)
    if (z >= 6 && (v.intersects(B.es) || v.intersects(B.ca))) ac.addAttribution(SAT_ES);   // v3.65: esta línea había quedado dentro del comentario de arriba y no se citaba el PNOA (CC BY 4.0)
    if (z >= 8 && v.intersects(B.ch)) ac.addAttribution(SAT_CH); if (z >= 8 && v.intersects(B.at)) ac.addAttribution(SAT_AT); if (z >= 8 && v.intersects(B.pt)) ac.addAttribution(SAT_PT); };
  map.eachLayer(l => { if (l.getAttribution && /s2maps|IGN France|PNOA/.test(l.getAttribution() || '')) ac.removeAttribution(l.getAttribution()); });
  map.on('moveend zoomend layeradd', () => setTimeout(fija, 0)); fija(); })();

// ---------- E-114 v3.10 (Rafael 2026-12-08): ALPINISMO, CRESTAS Y HIELO POR SEPARADO + «NO SEAS ANSIOSO» ----------
// Las rutas de alpinismo se reparten con la misma regla que ya decide su icono (yKind): hielo/mixto por el grado, crestas por el nombre.
// Actividades todavía por rellenar: al marcarlas sale un aviso con guasa (Rafael: «No seas ansioso, esto todavía está por desarrollar y rellenar»).
function regY(x) { return x && x.reg ? `<div class="alud"><b>⚠ Regulación</b><br>${esc(x.reg)}${x.ru ? ` <a href="${esc(x.ru)}" target="_blank" rel="noopener">Norma / fuente oficial</a>` : ''}</div>` : ''; }   // v3.50: aviso de regulación en rutas de invierno y montaña
function alpPasa(y) { const A = vals('act'); if (y.ak == null) y.ak = ACT_RE_H.test(y.gr || '') ? 'h' : ACT_RE_C.test(y.n || '') ? 'c' : 'a'; return A.has(y.ak); }
// ---------- v3.60 (2026-12-11, chat CanterMaps nieve filtros): FILTROS PROPIOS DE NIEVE (raquetas, esquí de travesía, hielo y mixto, alpinismo, crestas y esquí nórdico) ----------
// Propuesta y criterio en propuestas/filtros-nieve.md. Se leen los datos que ya traen las capas: Camptocamp (gr «esquí 4.1, Labande PD, raquetas R2, global AD,
// hielo 4, mixto M5, compromiso III, exposición E2», dn, am, or, du), OSM/Data ES/fuentes locales de invierno.json (dif, x.dn, x.km, x.du, x.or, x.gr y los
// campos nuevos r, topo, global, wi, m, am, circ…) y el texto de servicios de las estaciones de nórdico (C). Sin el dato: sale salvo que se desmarque «Incluir…».
const NV_G = ['F', 'PD', 'AD', 'D', 'TD', 'ED'], NV_ROM = {I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6};
function nvDat(y) {
  if (y._nd) return y._nd;
  const x = y.x || {}, g = String(y.gr || '') + ' ' + String(x.gr || ''), d = String(y.dif || ''), f = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : null; };
  let m, o = {};
  o.topo = f(x.topo) ?? ((m = g.match(/esquí (\d\.\d)/)) ? +m[1] : null);
  o.lab = (m = g.match(/Labande (F|PD|AD|D|TD|ED)/)) ? NV_G.indexOf(m[1]) : null;
  o.glob = x.global ? NV_G.indexOf(String(x.global).toUpperCase().replace(/[^A-Z]/g, '')) : (m = g.match(/global (F|PD|AD|D|TD|ED)/) || (y.y === 'n' ? g.match(/\b(F|PD|AD|D|TD|ED)\b(?! ?\d)/) : null)) ? NV_G.indexOf(m[1]) : null;
  if (o.glob === -1) o.glob = null;
  o.r = x.r ? f(String(x.r).replace(/\D/g, '')) : (m = g.match(/raquetas R(\d)/) || d.match(/\bR(\d)\b/)) ? +m[1] : null;
  o.wi = f(x.wi) ?? ((m = g.match(/hielo (\d)/) || g.match(/WI ?(\d)/i) || g.match(/hielo hasta (\d)/)) ? +m[1] : null);
  o.m = x.m ? f(String(x.m).replace(/[^\d.]/g, '')) : (m = g.match(/\bM(\d{1,2})/)) ? +m[1] : null;
  o.co = (m = g.match(/compromiso (VI|IV|V|I{1,3})\b/)) ? NV_ROM[m[1]] : null;
  o.ex = (m = g.match(/exposición E(\d)/)) ? +m[1] : null;
  o.dn = f(y.dn) || f(x.dn) || null; o.am = f(y.am) || f(x.am) || f(x.alt_max) || null; o.km = f(x.km) || null;
  const dus = String(x.du || '').match(/\d+(?:[.,]\d+)?/g); o.du = dus ? Math.max(...dus.map(v => parseFloat(v.replace(',', '.')))) : null;
  o.d1 = y.y === 'm' ? (y.du === '1' ? true : y.du ? false : null) : o.du != null ? o.du <= 14 : null;
  o.or = zOris(y.or || x.or);
  o.ci = x.circ === true || x.circular === true || /\b(circular|boucle|circuit|circuito|bucle|vuelta|anillo|tour)\b/i.test(y.n) ? true : x.circ === false || x.circular === false ? false : null;
  o.reg = !!x.reg;
  const tx = (d + ' ' + g).toLowerCase();
  o.tx = /muy dif|extrem|freeride|expert/.test(tx) ? 3 : /difícil|dificil|alta|advanced|rojo|negro/.test(tx) ? 2 : /intermedi|media|moderad|azul/.test(tx) ? 1 : /principiante|fácil|facil|inicia|novice|easy|verde|baja/.test(tx) ? 0 : null;
  const t = (String(y.tp || '') + ' ' + y.n).toLowerCase();
  o.htp = /goulotte|corredor|couloir|canal|gully|canaleta/.test(t) ? 'g' : /cascada|cascade|chorrera|cascata|wasserfall|icefall|chorro/.test(t) ? 'c' : null;
  return (y._nd = o); }
function nvNivE(o) { if (o.topo != null) return o.topo < 2.2 ? 0 : o.topo < 3.3 ? 1 : o.topo < 4.4 ? 2 : 3; if (o.lab != null) return [0, 1, 1, 2, 3, 3][o.lab]; return o.tx; }
function nvNivR(o) { if (o.r != null) return o.r <= 2 ? 0 : o.r === 3 ? 1 : 2; return o.tx == null ? null : Math.min(o.tx, 2); }
function nvFil() {
  if (!$('nve_inc')) return null; const v = id => $(id) ? $(id).value : '', n = id => { const a = num(v(id)); return a > 0 ? a : null; }, sv = id => v(id) === '' ? null : +v(id), F = {};
  const COB = nvCob();   // v3.68: filtros con datos en menos del 20 % de las rutas → ocultos y sin efecto
  const base = k => ({dn1: n('nv' + k + '_d1'), dn2: n('nv' + k + '_d2'), am: n('nv' + k + '_am'), or: vals('nv' + k + 'or'), ex: sv('nv' + k + '_ex'), co: sv('nv' + k + '_co'), d1: !!($('nv' + k + '_1d') && $('nv' + k + '_1d').checked) && !(COB[k] && COB[k].d1 === false), rg: v('nv' + k + '_rg'), inc: $('nv' + k + '_inc').checked});
  const act = o => Object.entries(o).some(([k, x]) => k !== 'inc' && (x instanceof Set ? x.size : x != null && x !== false && x !== ''));
  for (const k of ['e', 'r', 'a', 'c', 'h']) { const o = base(k);
    if (k === 'e') Object.assign(o, {niv: vals('nvEniv'), t1: num(v('nve_t1')), t2: num(v('nve_t2'))});
    if (k === 'r') Object.assign(o, {niv: vals('nvRniv'), fam: $('nvr_fam').checked, km: COB.r && COB.r.km === false ? null : n('nvr_km'), du: COB.r && COB.r.du === false ? null : n('nvr_du'), ci: !(COB.r && COB.r.ci === false) && $('nvr_ci').checked});
    if (k === 'a' || k === 'c' || k === 'h') Object.assign(o, {g1: sv('nv' + k + '_g1'), g2: sv('nv' + k + '_g2')});
    if (k === 'h') Object.assign(o, {w1: sv('nvh_w1'), w2: sv('nvh_w2'), mm: sv('nvh_m'), tp: vals('nvHtp')});
    if (act(o)) F[k] = o; }
  return Object.keys(F).length ? F : null; }
const nvSig = F => F ? JSON.stringify(F, (k, v) => v instanceof Set ? [...v] : v) : '';
function nvPasaK(y, f, k) {
  const o = nvDat(y), ok = (hay, c) => hay ? c : f.inc;
  if (f.dn1 != null && !ok(o.dn != null, o.dn >= f.dn1)) return false;
  if (f.dn2 != null && !ok(o.dn != null, o.dn <= f.dn2)) return false;
  if (f.am != null && !ok(o.am != null, o.am >= f.am)) return false;
  if (f.or.size && !ok(o.or, [...(o.or || [])].some(x => f.or.has(x)))) return false;
  if (f.ex != null && !ok(o.ex != null, o.ex <= f.ex)) return false;
  if (f.co != null && !ok(o.co != null, o.co <= f.co)) return false;
  if (f.d1 && !ok(o.d1 != null, o.d1)) return false;
  if (f.rg && (f.rg === 'sin' ? o.reg : !o.reg)) return false;
  if (f.g1 != null || f.g2 != null) { if (!ok(o.glob != null, (f.g1 == null || o.glob >= f.g1) && (f.g2 == null || o.glob <= f.g2))) return false; }
  if (k === 'e') { const nv = nvNivE(o); if (f.niv.size && !ok(nv != null, f.niv.has(String(nv)))) return false;
    if ((f.t1 != null || f.t2 != null) && !ok(o.topo != null, (f.t1 == null || o.topo >= f.t1) && (f.t2 == null || o.topo <= f.t2))) return false; }
  if (k === 'r') { const nv = nvNivR(o); if (f.niv.size && !ok(nv != null, f.niv.has(String(nv)))) return false;
    if (f.fam && !ok(nv != null && (nv > 0 || o.dn != null), nv === 0 && o.dn <= 400)) return false;
    if (f.km != null && !ok(o.km != null, o.km <= f.km)) return false;
    if (f.du != null && !ok(o.du != null, o.du <= f.du)) return false;
    if (f.ci && !ok(o.ci != null, o.ci)) return false; }
  if (k === 'h') { if ((f.w1 != null || f.w2 != null) && !ok(o.wi != null, (f.w1 == null || o.wi >= f.w1) && (f.w2 == null || o.wi <= f.w2))) return false;
    if (f.mm != null && !ok(o.m != null, o.m <= f.mm)) return false;
    if (f.tp.size && !ok(o.htp, f.tp.has(o.htp))) return false; }
  return true; }
function nvPasa(y, F) {   // pasa si cumple los filtros de ALGUNA de sus actividades encendidas (una ruta «esquí + alpinismo» vale por cualquiera)
  const A = vals('act'), ks = [...new Set([...(y.gg || '')].map(g => g === 'a' ? (alpPasa(y), y.ak) : g))].filter(k => A.has(k));
  if (!ks.length) return true; return ks.some(k => !F[k] || nvPasaK(y, F[k], k)); }
// Esquí nórdico (tabla, tipo n): km (V), altitud (A) y servicios leídos del texto C («alquiler: sí / sin dato», «raquetas: sí», «escuela…», «forfait: … €» o «gratis»).
const NN_RE = {alq: /alquiler|location/i, raq: /raquet/i, esc: /escuela|clases|monitor/i, ska: /skating|patinador/i, ilu: /ilumin/i, gra: /gratu|gratis|sin forfait|forfait|€/i};
function nnSv(p, k) {
  if (!p._nn) p._nn = {}; if (k in p._nn) return p._nn[k];
  const segs = String(p.C || '').split(/\s*[·;]\s*/).filter(s => NN_RE[k].test(s)); let r = null;
  for (const s of segs) { if (/sin dato/i.test(s) && !(k === 'raq' && /\d+ ?km/.test(s))) continue;
    if (k === 'gra') { r = /gratu|gratis|sin forfait/i.test(s) ? true : /\d ?€|forfait: ?\d/i.test(s) ? false : r; continue; }
    r = /:\s*no\b|\bno hay\b|\bsin (alquiler|escuela)/i.test(s) ? false : true; if (r) break; }
  return (p._nn[k] = r); }
function nnFil() {
  if (!$('nvn_inc')) return null; const km = num($('nvn_km').value), al = num($('nvn_al').value), sv = vals('nvNsv');
  return km > 0 || al > 0 || sv.size ? {km: km > 0 ? km : null, al: al > 0 ? al : null, sv, inc: $('nvn_inc').checked} : null; }
function nnPasa(p, f) {
  const ok = (hay, c) => hay ? c : f.inc;
  if (f.km != null && !ok(p.V != null && p.V !== '', +p.V >= f.km)) return false;
  if (f.al != null && !ok(p.A != null && p.A !== '', +p.A >= f.al)) return false;
  for (const k of f.sv) { const v = nnSv(p, k); if (!ok(v != null, v)) return false; }
  return true; }
// v3.70 (2026-12-11, tarea en la nube esquí alpino): filtros de ESQUÍ ALPINO (tabla, tipo u): km de pistas (V), cota máxima de las pistas (A)
// y «con pistas negras» (texto C «… negras N (x km) …» de OpenStreetMap vía OpenSkiMap). Sin el dato: sale salvo que se desmarque «Incluir…».
function uuFil() {
  if (!$('nvu_inc')) return null; const km = num($('nvu_km').value), al = num($('nvu_al').value), ng = $('nvu_neg').checked;
  return km > 0 || al > 0 || ng ? {km: km > 0 ? km : null, al: al > 0 ? al : null, ng, inc: $('nvu_inc').checked} : null; }
function uuPasa(p, f) {
  const ok = (hay, c) => hay ? c : f.inc;
  if (f.km != null && !ok(p.V != null && p.V !== '', +p.V >= f.km)) return false;
  if (f.al != null && !ok(p.A != null && p.A !== '', +p.A >= f.al)) return false;
  if (f.ng && !ok(!!p.C, /\bnegras [1-9]/.test(p.C))) return false;
  return true; }
// ---------- v3.68 (2026-12-11, chat aludes capa + fuentes + filtros nieve; revisión de Claude 14:38 pedida por Rafael) ----------
// 2) Filtros con datos en menos del 20 % de las rutas de esa actividad (raquetas: km, horas, circular, un día; esquí: un día) se ocultan y no filtran.
let NV_COB = null, NV_COBK = '';
function nvCob() {   // {r: {km, du, ci, d1}, e: {d1}}: true = hay dato en ≥ 20 % de las rutas (o aún no hay rutas cargadas)
  const k = (typeof Y !== 'undefined' && Y ? Y.length : 0) + ''; if (NV_COB && NV_COBK === k) return NV_COB;
  const c = {r: {km: 0, du: 0, ci: 0, d1: 0, t: 0}, e: {d1: 0, t: 0}};
  if (typeof Y !== 'undefined' && Y) for (const y of Y) { if (y.y !== 'm' && y.y !== 'n') continue; const g = y.gg || '';
    if (!g.includes('r') && !g.includes('e')) continue; const o = nvDat(y);
    if (g.includes('r')) { c.r.t++; if (o.km != null) c.r.km++; if (o.du != null) c.r.du++; if (o.ci != null) c.r.ci++; if (o.d1 != null) c.r.d1++; }
    if (g.includes('e')) { c.e.t++; if (o.d1 != null) c.e.d1++; } }
  const ok = (a, t) => t < 50 ? true : a / t >= 0.2;   // con pocas rutas cargadas todavía no se decide
  NV_COB = {r: {km: ok(c.r.km, c.r.t), du: ok(c.r.du, c.r.t), ci: ok(c.r.ci, c.r.t), d1: ok(c.r.d1, c.r.t)}, e: {d1: ok(c.e.d1, c.e.t)}, n: c};
  NV_COBK = k;
  const ver = (sel, on) => { const e = document.querySelector(sel); if (e) e.hidden = !on; };
  ver('#dActR .nvr1d', NV_COB.r.d1); ver('#dActR .nvrci', NV_COB.r.ci); ver('#dActE .nve1d', NV_COB.e.d1);
  const kmE = document.querySelector('#dActR .nvrkm'); if (kmE) { kmE.hidden = !NV_COB.r.km && !NV_COB.r.du;
    const lk = $('nvr_km') && $('nvr_km').closest('label'), ld = $('nvr_du') && $('nvr_du').closest('label'); if (lk) lk.hidden = !NV_COB.r.km; if (ld) ld.hidden = !NV_COB.r.du; }
  const poc = document.querySelector('#dActR .nvrpoc'), fal = [!NV_COB.r.km && 'distancia', !NV_COB.r.du && 'duración', !NV_COB.r.ci && 'circular', !NV_COB.r.d1 && 'un día'].filter(Boolean);
  if (poc) { poc.hidden = !fal.length; poc.textContent = fal.length ? 'Ocultos por ahora (dato en menos del 20 % de las rutas): ' + fal.join(', ') + '.' : ''; }
  return NV_COB; }
const ANSIA = {a: 'el alpinismo', c: 'las crestas', h: 'el hielo', s: 'la escalada', r: 'las raquetas', e: 'el esquí de travesía'};
// v3.26 (Rafael 2026-12-08 19:10): el aviso «en pañales» ya no es un mensaje que salta; va DENTRO de «Filtros ▾» de cada una de estas actividades (index.html, .panal).

// ---------- E-114 v3.13 (Rafael 2026-12-08): AVISOS DE LA FUENTE EN LA FICHA — NUNCA SE OCULTA NADA ----------
// El verificador semanal (verificador/avisos.py) deja en avisos-fuente.json lo que OpenStreetMap marca de cada sitio (acceso privado,
// prohibido, cerrado, en desuso o abandonado, borrado). La ficha lo dice arriba, con la fecha de la revisión; el sitio sigue en el mapa.
// Lo que confirmen o corrijan los usuarios sale en la misma ficha («¿Fuiste?», estrellas y ediciones aprobadas).
let AVF = null;
fetch('avisos-fuente.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).then(j => { AVF = j; vedaRepasa(); }).catch(() => {});
function avisoFuente(html, p) {
  if (!AVF || !AVF.avisos) return ''; const A = AVF.avisos, ks = new Set(); const AL = AVF.alias || {};
  if (p && p.id) ks.add(p.id);
  String(html || '').replace(/openstreetmap\.org\/(node|way|relation)\/(\d+)/g, (m, t, n) => { ks.add(t[0] + n); return m; });
  String(html || '').replace(/camptocamp\.org\/(routes|waypoints)\/(\d+)/g, (m, t, n) => { ks.add('c2c:' + t[0] + n); return m; });
  String(html || '').replace(/wikidata\.org\/wiki\/(Q\d+)/g, (m, q) => { ks.add(q); return m; });
  const al = [...new Set([...ks].map(k => AL[k] && AL[k][0]).filter(Boolean))];   // v3.16: «también llamado»
  const alH = al.length ? '<div class="avfal">También llamado: <b>' + al.map(esc).join('</b> · <b>') + '</b> <small>(nombre en la fuente)</small></div>' : '';
  const t = [...new Set([...ks].map(k => A[k]).filter(Boolean))].join(', '); if (!t) return alH;
  const f = String(AVF.fecha || '').split('-').reverse().join('-');
  return '<div class="avf">⚠️ <b>Según OpenStreetMap: ' + esc(t) + '.</b> <small>(revisado el ' + esc(f) + '; lo editan voluntarios y puede no estar al día). Si has estado, cuéntanos cómo está con «¿Fuiste?» o «✏️ Editar ficha».</small></div>' + alH;
}
(function () { const st = document.createElement('style'); st.textContent = '.avf{margin:0 0 8px;padding:8px 10px;border:2px solid #e65100;border-radius:10px;background:#fff3e0;color:#5d2e00;font-size:14px}.avf small{display:block;margin-top:3px}.avfal{margin:0 0 8px;font-size:14px;opacity:.9}@media (prefers-color-scheme:dark){.avf{background:#3a2410;color:#ffcc80}}'; document.head.appendChild(st); })();

// ---------- E-114 v3.14 (Rafael 2026-12-08 15:27): ENLACES DE LA FICHA ARREGLADOS POR EL VERIFICADOR ----------
// enlaces-fuente.json (verificador/enlaces.py, cada lunes): si la web cambió de dirección se usa la nueva; si murió (dos semanas
// seguidas) la copia del Internet Archive con «(copia archivada)»; si no hay copia, «(enlace roto)». El punto nunca se oculta.
let ENF = null, ENF_ERROR = false, ENF_PET = null;
function aplicaEnlaceFuente(a, u) {
  const pendiente = a.hasAttribute('data-enf-original') && a.nextElementSibling;
  if (pendiente && pendiente.classList.contains('enf')) pendiente.remove();
  a.removeAttribute('data-enf-original'); a.removeAttribute('aria-disabled');
  const e = Object.prototype.hasOwnProperty.call(ENF.enlaces, u) ? ENF.enlaces[u] : null;
  let texto = '';
  if (Array.isArray(e) && e[1] === 'quitar') {
    const nota = document.createElement('small'); nota.className = 'enf'; nota.textContent = ' (web no disponible)';
    a.replaceWith(...a.childNodes, nota);
    return;
  } else {
    a.setAttribute('href', u);
    if (Array.isArray(e)) {
      if ((e[1] === 'nueva' || e[1] === 'archivo') && typeof e[0] === 'string' && /^https?:\/\//i.test(e[0])) {
        a.setAttribute('href', e[0]); if (e[1] === 'archivo') texto = ' (copia archivada)';
      } else texto = ' (enlace roto)';
    }
  }
  if (texto && a.parentNode) { const nota = document.createElement('small'); nota.className = 'enf'; nota.textContent = texto; a.after(nota); }
}
function cargaEnlacesFuente() {
  if (ENF_PET) return ENF_PET;
  ENF_PET = fetch('enlaces-fuente.json', {cache: 'no-cache'}).then(r => {
    if (!r.ok) throw new Error('Índice de enlaces no disponible');
    return r.json();
  }).then(j => {
    if (!j || !j.enlaces || typeof j.enlaces !== 'object' || Array.isArray(j.enlaces)) throw new Error('Índice de enlaces no válido');
    ENF = j; ENF_ERROR = false;
    $('fichaC0').querySelectorAll('a[data-enf-original]').forEach(a => aplicaEnlaceFuente(a, a.dataset.enfOriginal));
  }).catch(() => {
    ENF_ERROR = true;
    $('fichaC0').querySelectorAll('a[data-enf-original] + .enf').forEach(n => { n.textContent = ' (enlaces sin verificar)'; });
  }).finally(() => { ENF_PET = null; });
  return ENF_PET;
}
cargaEnlacesFuente();
addEventListener('online', () => { if (!ENF) cargaEnlacesFuente(); });

// E-148 (Rafael 2026-12-31 18:22-18:23): EDITAR MÁS FÁCIL en la ficha. «✏️ Editar» arriba y junto a cada GPS de parking, inicio y final;
// «sin verificar» / «sin comprobar» en rojo; y aviso antes de ir a un GPS sin verificar.
window.editaFicha = () => { const b = document.getElementById('fichaEd') || document.getElementById('fichaBuz'); if (b) b.click(); };
(function () {
  const cj = document.getElementById('fichaC0'), ficha = document.getElementById('ficha'); if (!cj || !ficha) return;
  const DUDA = /sin (verificar|comprobar|contrastar)( (en el|sobre el) terreno)?/gi;
  const st = document.createElement('style');
  st.textContent = '#ficha .sinver{color:#d50000;font-weight:700}#ficha button.edq{color:#1565c0;font-weight:700;margin-left:4px}'
    + '#ficha .fcab button.edtop{color:#1565c0;font-weight:700;font-size:14px;margin-right:auto}#ficha .fcab button.share.sm{margin-right:0}'
    + '#gpsDuda{position:fixed;inset:0;z-index:3000;background:#0008;display:flex;align-items:center;justify-content:center;padding:16px}'
    + '#gpsDuda .c{background:var(--panel);color:var(--fg);border-radius:14px;padding:16px;max-width:340px;text-align:center;border:3px solid #d50000}'
    + '#gpsDuda a,#gpsDuda button{display:inline-block;margin:6px;padding:9px 14px;font-size:15px;border-radius:9px;border:1px solid var(--line);text-decoration:none}'
    + '#gpsDuda a{background:#d50000;color:#fff;border-color:#d50000}@media (prefers-color-scheme:dark){#ficha .sinver{color:#ff7070}#ficha button.edq,#ficha .fcab button.edtop{color:#64b5f6}}';
  document.head.appendChild(st);
  const lapiz = (accion, args, que) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'edq'; b.textContent = '✏️ Editar';
    b.title = 'Corregir ' + que; b.setAttribute('aria-label', 'Editar ' + que); b.dataset.on = accion; if (args) b.dataset.a = JSON.stringify(args); return b; };
  function junto() {   // un «Editar» pegado a cada botón GPS
    const p = (typeof FICHA !== 'undefined' && FICHA) || null;
    cj.querySelectorAll('a.navb:not([data-ed])').forEach(a => {
      a.dataset.ed = '1';
      const fila = a.closest('.pkr'), t = a.getAttribute('aria-label') || a.textContent || '', parking = /parking|aparcamiento/i.test(t);
      const marca = fila && fila.querySelector('button[data-on="marcaParking"]');
      if (parking && marca) {   // el «Corregir parking» de la fila se sube junto al GPS
        const b = lapiz('marcaParking', JSON.parse(marca.dataset.a || '[]'), 'este parking'), hueco = marca.closest('.pkbt');
        a.after(' ', b); marca.remove(); if (hueco && !hueco.children.length) hueco.remove(); return;
      }
      const id = p && p.id;
      if (parking && id && /arriba|abajo|al parking/i.test(t)) { a.after(' ', lapiz('marcaParking', [id, /abajo/i.test(t) ? 'i' : 's'], 'este parking')); return; }
      if (!parking && id && p.t === 'b' && !p.yo && /inicio|final/i.test(t)) { a.after(' ', lapiz('marcaPunto', [id, /final/i.test(t) ? 'f' : 'e'], /final/i.test(t) ? 'el final' : 'el inicio')); return; }
      a.after(' ', lapiz('editaFicha', null, parking ? 'este parking' : 'este punto'));
    });
  }
  function rojo() {
    const w = document.createTreeWalker(cj, NodeFilter.SHOW_TEXT), ns = []; let n;
    while ((n = w.nextNode())) { DUDA.lastIndex = 0; if (DUDA.test(n.nodeValue) && !n.parentElement.closest('.sinver,script,style,textarea,select,option')) ns.push(n); }
    ns.forEach(n => { const f = document.createDocumentFragment(); let i = 0; const s = n.nodeValue;
      s.replace(DUDA, (m, a, b, c, pos) => { f.append(s.slice(i, pos)); const x = document.createElement('span'); x.className = 'sinver'; x.textContent = m; f.append(x); i = pos + m.length; return m; });
      f.append(s.slice(i)); n.replaceWith(f); });
  }
  let pend = false;
  new MutationObserver(() => { if (pend) return; pend = true; Promise.resolve().then(() => { pend = false; junto(); rojo(); }); }).observe(cj, {childList: true, subtree: true});
  // Aviso antes de ir: la fila del GPS dice que está sin verificar o es un posible parking; o es un punto de inicio y no hay parking de fiar.
  function dudoso(a) {
    const fila = a.closest('.pkr'), t = a.getAttribute('aria-label') || a.textContent || '', p = (typeof FICHA !== 'undefined' && FICHA) || null;
    if (fila && (fila.classList.contains('pkdedr') || fila.classList.contains('pkapx') || fila.querySelector('.sinver'))) return true;
    if (/posible|aproximad|orientativo|alternativo/i.test(t + ' ' + a.textContent)) return true;
    if (/parking|aparcamiento/i.test(t) || !p) return false;
    // Dot 2026-12-31 19:49 (La Trona): «no deducido» no es «verificado»; si el origen lo dice sin verificar, no cuenta.
    const fiable = x => x && !x.d && !acDud(p, x) && !/sin (verificar|comprobar|contrastar)|sin confirmar/i.test(x.fu || '');
    return !(fiable(p.ps) || fiable(p.pi) || (p.ofc && (p.ofc.pa || p.ofc.pb || p.ofc.p || p.ofc.o1)));
  }
  ficha.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="google.com/maps/dir"]'); if (!a || !dudoso(a)) return;
    e.preventDefault(); e.stopPropagation();
    const d = document.createElement('div'); d.id = 'gpsDuda'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="c"><p><b>⚠️ Punto GPS sin verificar.</b><br>Conviene comprobarlo antes de ir.</p><a target="_blank" rel="noopener">Ir igualmente</a> <button type="button">Cancelar</button></div>';
    const ir = d.querySelector('a'); ir.href = a.href; ir.addEventListener('click', () => setTimeout(() => d.remove(), 0));
    d.querySelector('button').onclick = () => d.remove(); d.addEventListener('click', ev => { if (ev.target === d) d.remove(); });
    document.body.appendChild(d);
  }, true);
  const top = document.getElementById('fichaEdTop'); if (top) top.onclick = () => window.editaFicha();
})();
