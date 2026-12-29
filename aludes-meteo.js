// v3.71 (2026-12-11 19:40, tarea en la nube ALUDES CADUCADOS; encargo de Rafael 19:22 tras la auditoría de las 19:18): un boletín SOLO se da
//   por actual si está VIGENTE según la hora de validez de su fuente («desde»/«hasta» = validTime del CAAML, también el agregado EAWS),
//   comparada con la hora de ese momento en cada consulta (con la vista abierta cuando vence, a medianoche y sin red). Sin vigencia
//   acreditada no vale, tampoco de respaldo. Sin dato vigente: «Sin boletín vigente — último: …, caducado» en capa, ficha y ❄️, sin color
//   de riesgo; el anterior solo como HISTÓRICO marcado. Rutas sin orientación o fuera de zona con boletín: «ruta no evaluada».
//   Las cachés (selector, filtro) se invalidan al pasar cada «desde»/«hasta» y a medianoche, no solo al cambiar el paquete.
// v3.68 (2026-12-11 15:00–, chat aludes capa + fuentes + filtros nieve; encargo y decisión de Rafael 14:38–14:47): el nivel del día lo trae UN
//   paquete (aludes-hoy.json, workflow sin IA cada 1–2 h con TODAS las fuentes; aludes-fuentes.json = tabla editable y recomendada por zona).
//   CAPA de peligro por microrregión (colores EAWS) que se pone y quita, selector de fuente recordado, explicación sencilla (frase por nivel,
//   problemas con icono, rosa de orientaciones, cotas, fecha y enlace al boletín), todas las fuentes del punto con la ⭐ recomendada, y
//   cmAludes.peligro() para el filtro «Evitar las orientaciones peligrosas». El móvil ya no pide nada a static.avalanche.report.
// v3.58 (2026-12-11 01:20, chat CanterMaps botón nieve): botón fijo ❄️ en el mapa con panel de la zona visible (ver «BOTÓN FIJO» abajo).
// CanterMaps v3.55 (2026-12-11, chat CanterMaps aludes y meteo): «❄️ Aludes y meteo en esta zona» en las fichas de invierno
// (esquí de travesía, raquetas, alpinismo, crestas, hielo y esquí nórdico) y sección general «Aludes y meteo» (botón del panel, #aludes-meteo).
// - Fuentes por zona ordenadas por fiabilidad (oficial > institucional > modelo automático > comercial); AEMET es UNA fuente más.
//   Todas las URL comprobadas el 2026-12-10 (responden y tienen contenido de la temporada o del día).
// - (Hasta la v3.67) Nivel de peligro del día (1–5): fichero público de valoraciones máximas por microrregión que agrega EAWS a partir de los boletines
//   oficiales (static.avalanche.report/eaws_bulletins/AAAA-MM-DD/AAAA-MM-DD.ratings.json, CORS abierto). Se pide SOLO al abrir una
//   ficha de invierno o la sección, sin cookies ni referer y sin ningún dato del usuario. Si no hay dato del día, solo enlaces.
// - Microrregiones EAWS (regions.avalanches.org, simplificadas ~550 m) en aludes-zonas.json: el punto de la ficha → su microrregión.
(() => {
  'use strict';
  const NIV = {1: ['1', 'Débil', '#ccff66', '#222'], 2: ['2', 'Limitado', '#ffff00', '#222'], 3: ['3', 'Notable', '#ff9900', '#222'], 4: ['4', 'Fuerte', '#ff0000', '#fff'], 5: ['5', 'Muy fuerte', '#000', '#fff']};
  const TIPO = {o: ['oficial', '#1b5e20'], i: ['institucional', '#0d47a1'], m: ['modelo automático', '#6a1b9a'], c: ['comercial', '#616161']};
  const AE = 'https://www.aemet.es/documentos/es/eltiempo/prediccion/montana/boletin_peligro_aludes/';
  const AEM = p => 'https://www.aemet.es/es/eltiempo/prediccion/montana?w=&p=' + p;
  const EAWS = ['EAWS — mapa europeo de peligro de aludes', 'https://www.avalanches.org/', 'Agrega los boletines oficiales de cada país o región; útil para comparar zonas vecinas', 'i'];
  const L = {   // [nombre, url, qué da, tipo]
    aludesAr: ['Centro de Aludes de Aragón (Gobierno de Aragón)', 'https://aludes.aragon.es/', 'Boletín oficial de peligro de aludes del Pirineo aragonés por 20 microzonas: grado, problemas y recomendaciones. Diario, a las 17:00', 'o'],
    aemetAr: ['AEMET — BPA del Pirineo aragonés (PDF)', AE + 'BPA_PirineoAragones.pdf', 'Copia en PDF del mismo boletín de Aragón', 'o'],
    alurte: ['A Lurte — Centro de gestión de riesgos de montaña', 'https://www.alurte.es/', 'Observación, formación y gestión del riesgo en el Pirineo aragonés; no emite boletín propio (remite al de Aragón)', 'i'],
    icgc: ['ICGC — Butlletí de perill d\'allaus (Pirineu de Catalunya)', 'https://bpa.icgc.cat/', 'Boletín oficial de aludes de la Generalitat por zonas del Pirineo catalán. Diario en temporada', 'o'],
    lauegi: ['Centre de Lauegi d\'Aran — boletín de aludes', 'https://lauegi.report/bulletin/latest', 'Boletín oficial del Conselh Generau d\'Aran para la Val d\'Aran. Diario en temporada', 'o'],
    aemetCat: ['AEMET — BPA del Pirineo catalán (PDF)', AE + 'BPA_Pirineo_Cat.pdf', 'Boletín de AEMET; diario en campaña (el 10/12/2026 aún mostraba el fin de la campaña anterior)', 'o'],
    aemetNav: ['AEMET — BPA del Pirineo navarro (PDF)', AE + 'BPA_Pirineo_Nav.pdf', 'Único boletín oficial de aludes de Navarra; diario en campaña (el 10/12/2026 aún no había empezado la campaña 2026-27)', 'o'],
    andorra: ['Servei Meteorològic Nacional d\'Andorra — estat de la neu', 'https://www.meteo.ad/es/estadonieve', 'Butlletí oficial del perill d\'allaus de Andorra (3 zonas) y espesores de nieve. Cada 1–2 días', 'o'],
    mfPyr: ['Météo-France — BERA Pirineos (por macizo)', 'https://meteofrance.com/meteo-montagne/pyrenees/risques-avalanche', 'Boletín oficial francés de riesgo de aludes; elige el macizo en la página. Diario (~16 h)', 'o'],
    mfAlpN: ['Météo-France — BERA Alpes del Norte', 'https://meteofrance.com/meteo-montagne/alpes-du-nord/risques-avalanche', 'Boletín oficial por macizo (elige el macizo en la página). Diario', 'o'],
    mfAlpS: ['Météo-France — BERA Alpes del Sur', 'https://meteofrance.com/meteo-montagne/alpes-du-sud/risques-avalanche', 'Boletín oficial por macizo (elige el macizo en la página). Diario', 'o'],
    aemetPicos: ['AEMET — BPA del P. N. de los Picos de Europa (PDF)', AE + 'BPA_PN_Picos_Europa.pdf', 'Único boletín oficial de aludes de Picos; semanal en campaña (el 10/12/2026 aún no había empezado la de 2026-27)', 'o'],
    aemetCordel: ['AEMET — BPA Sierras del Cordel y Peña Labra (PDF)', AE + 'BPA_sierra_Cordel_PLabra.pdf', 'Solo Alto Campoo y alrededores; semanal en campaña (el 10/12/2026 aún no había empezado)', 'o'],
    aemetGuad: ['AEMET — BPA del P. N. de la Sierra de Guadarrama (PDF)', AE + 'BPA_PN_Guadarrama.pdf', 'Único boletín oficial de aludes de Guadarrama; semanal en campaña (el 10/12/2026 aún no había empezado)', 'o'],
    aemetBPA: ['AEMET — todos los boletines de peligro de aludes', 'https://www.aemet.es/es/eltiempo/prediccion/montana/boletin_peligro_aludes', 'Índice de los PDF de AEMET por zona', 'o'],
    slf: ['SLF — boletín de aludes de Suiza', 'https://www.slf.ch/en/avalanche-bulletin-and-snow-situation/', 'Boletín oficial nacional; dos veces al día (8 h y 17 h)', 'o'],
    whiterisk: ['WhiteRisk (SLF)', 'https://whiterisk.ch/en/conditions', 'Boletín, condiciones y planificación de rutas del SLF', 'o'],
    euregio: ['Euregio avalanche.report (Tirol, Südtirol, Trentino y Carintia)', 'https://es.avalanche.report/bulletin/latest', 'Boletín oficial transfronterizo; a las 17 h con actualización a las 8 h', 'o'],
    lawinen: ['Lawinenwarndienste Österreich', 'https://www.lawinen.at/', 'Portal de los servicios de aludes de cada Land de Austria', 'o'],
    bayern: ['Lawinenwarndienst Bayern', 'https://lawinenwarndienst.bayern.de/', 'Boletín oficial de los Alpes bávaros. Diario', 'o'],
    meteomont: ['Meteomont (Carabinieri)', 'https://meteomont.carabinieri.it/', 'Boletín de aludes de Italia (Apeninos y zonas sin servicio regional)', 'o'],
    // meteo
    aemetM: (p, n) => ['AEMET — predicción de montaña: ' + n, AEM(p), 'Predicción oficial por zona: cielo, viento en altura, isoceros, temperaturas. Diaria', 'o'],
    meteocat: ['Meteocat — predicción del Pirineu', 'https://www.meteo.cat/prediccio/pirineu', 'Predicción oficial de montaña por franjas horarias y cotas', 'o'],
    meteomuntanya: ['MeteoMuntanya (Meteocat + FEEC)', 'https://meteomuntanya.cat/', 'Meteorología y seguridad en montaña en Cataluña; boletín dos veces por semana', 'i'],
    meteoNav: ['Meteo Navarra — predicción del Pirineo', 'https://meteo.navarra.es/predicciones/pirineo.cfm', 'Predicción del Pirineo navarro (de AEMET) y observación de las estaciones de Navarra. Diaria', 'o'],
    meteoAd: ['Servei Meteorològic Nacional d\'Andorra', 'https://www.meteo.ad/', 'Predicción oficial de Andorra', 'o'],
    mfMPyr: ['Météo-France montagne — Pirineos', 'https://meteofrance.com/meteo-montagne/pyrenees', 'Predicción oficial de montaña de la vertiente francesa, nieve y aludes', 'o'],
    mfM: ['Météo-France montagne', 'https://meteofrance.com/meteo-montagne', 'Predicción oficial de montaña de Francia por macizos', 'o'],
    meteogal: ['MeteoGalicia — predicción de montaña', 'https://www.meteogalicia.gal/web/predicion/montana', 'Predicción oficial de montaña de Galicia (Ancares, Courel, Manzaneda…)', 'o'],
    meteoswiss: ['MeteoSwiss', 'https://www.meteoswiss.admin.ch/', 'Predicción oficial de Suiza', 'o'],
    mfCerredo: ['Mountain-Forecast — Torre de Cerredo', 'https://www.mountain-forecast.com/peaks/Torre-de-Cerredo/forecasts/2648', 'Predicción automática por cotas en la cima', 'c'],
    mfAneto: ['Mountain-Forecast — Aneto', 'https://www.mountain-forecast.com/peaks/Aneto/forecasts/3404', 'Predicción automática por cotas en la cima', 'c'],
    // extra
    dgt: ['DGT — estado de carreteras y puertos', 'https://etraffic.dgt.es/etrafficWEB/', 'Cortes, cadenas y puertos de montaña en tiempo real', 'o'],
    sct: ['Servei Català de Trànsit', 'https://transit.gencat.cat/ca/inici', 'Estado del tráfico y de los puertos en Cataluña', 'o'],
    atudem: ['ATUDEM — partes de nieve', 'https://www.atudem.es/20151009/Partes-nieve.aspx', 'Partes de nieve de las estaciones de España', 'i'],
    aramon: ['Aramón — webcams', 'https://www.aramon.com/listado-de-webcams.html', 'Webcams de Formigal-Panticosa, Cerler, Javalambre y Valdelinares', 'c'],
    baqueira: ['Baqueira Beret', 'https://www.baqueira.es/', 'Parte de nieve y webcams de la estación', 'c'],
    grandvalira: ['Grandvalira — webcams', 'https://www.grandvalira.com/es/estacion/webcams', 'Webcams de la estación', 'c'],
    snevW: ['Sierra Nevada — webcams', 'https://sierranevada.es/es/invierno/la-estacion/en-directo/webcams/', 'Webcams de la estación (Cetursa)', 'c'],
    snevP: ['Sierra Nevada — parte de nieve', 'https://sierranevada.es/es/invierno/la-estacion/en-directo/parte-nieve/', 'Parte diario de la estación', 'c'],
    valdez: ['Valdezcaray — parte de nieve', 'https://www.valdezcaray.es/parte-de-nieve/', 'Parte diario (Sierra de la Demanda)', 'c'],
    campoo: ['Alto Campoo — webcams', 'https://altocampoo.com/webcams/', 'Webcams de la estación', 'c'],
    leitariegos: ['Leitariegos — parte y webcams', 'https://www.leitariegos.net/parte.php', 'Parte de nieve de la estación', 'c'],
    navacerrada: ['Puerto de Navacerrada — webcams', 'https://puertonavacerrada.com/temporada/webcam/', 'Webcams del puerto', 'c'],
    valdesqui: ['Valdesquí — hoy', 'https://valdesqui.es/valdesqui-hoy', 'Parte del día de la estación', 'c'],
    pinilla: ['La Pinilla', 'https://www.lapinilla.es/', 'Parte y webcams de la estación', 'c']};
  const T112 = '📞 Emergencias y rescate: <b>112</b>', T112es = T112 + ' (en España el rescate en montaña lo hacen la Guardia Civil —GREIM— y los servicios autonómicos; llama siempre al 112)';
  const Z = {
    arag: {n: 'Pirineo aragonés', al: ['aludesAr', 'aemetAr', 'alurte', 'mfPyr'], me: [['arn1', 'Pirineo aragonés'], 'mfMPyr', 'mfAneto'], ex: ['dgt', 'aramon', 'atudem'], t: T112es, p: [42.63, -0.1]},
    nav: {n: 'Pirineo navarro', al: ['aemetNav', 'mfPyr'], me: ['meteoNav', ['nav1', 'Pirineo navarro'], 'mfMPyr'], ex: ['dgt', 'atudem'], t: T112es, p: [42.92, -0.85], nota: 'Navarra no tiene servicio de aludes propio: el boletín es el de AEMET. El de Météo-France (macizos Pays Basque y Aspe-Ossau) sirve de referencia para la vertiente norte.'},
    cat: {n: 'Pirineo catalán', al: ['icgc', 'aemetCat'], me: ['meteocat', 'meteomuntanya', ['cat1', 'Pirineo catalán']], ex: ['sct', 'dgt', 'atudem'], t: T112 + ' (rescate: Bombers de la Generalitat, GRAE)', p: [42.4, 1.6]},
    aran: {n: 'Val d\'Aran', al: ['lauegi', 'icgc', 'aemetCat'], me: ['meteocat', 'mfMPyr', ['cat1', 'Pirineo catalán']], ex: ['baqueira', 'sct', 'dgt'], t: T112 + ' (rescate: Bombers de la Generalitat, GRAE)', p: [42.72, 0.85]},
    and: {n: 'Andorra', al: ['andorra', 'icgc', 'mfPyr'], me: ['meteoAd', 'meteocat', 'mfMPyr'], ex: ['grandvalira'], t: T112 + ' (Andorra)', p: [42.55, 1.55]},
    fpyr: {n: 'Pirineo francés', al: ['mfPyr'], me: ['mfMPyr'], ex: [], t: T112 + ' (en Francia, rescate en montaña: PGHM / CRS por el 112)', p: [42.85, 0.1]},
    falp: {n: 'Alpes franceses', al: ['mfAlpN', 'mfAlpS'], me: ['mfM'], ex: [], t: T112 + ' (en Francia, rescate en montaña: PGHM / CRS por el 112)', p: [45.6, 6.6]},
    fcor: {n: 'Córcega', al: [], me: ['mfM'], ex: [], t: T112, p: [42.2, 9.0]},
    picos: {n: 'Picos de Europa', al: ['aemetPicos'], me: [['peu1', 'Picos de Europa'], 'mfCerredo'], ex: ['dgt'], t: T112es, p: [43.19, -4.82], nota: 'El único boletín oficial es el semanal de AEMET: en temporada, mira también la predicción diaria antes de salir.'},
    cant: {n: 'Cordillera Cantábrica', al: ['aemetCordel', 'aemetBPA'], me: [['peu1', 'Picos de Europa (la más cercana)'], 'meteogal'], ex: ['dgt', 'campoo', 'leitariegos', 'atudem'], t: T112es, p: [43.0, -5.6], nota: 'Fuera de Picos y de Alto Campoo (Cordel y Peña Labra) no hay boletín oficial de aludes: valora tú la nieve y la meteo.'},
    guad: {n: 'Sierra de Guadarrama', al: ['aemetGuad'], me: [['mad2', 'Guadarrama y Somosierra']], ex: ['dgt', 'navacerrada', 'valdesqui', 'pinilla'], t: T112es, p: [40.8, -3.97]},
    gred: {n: 'Sierra de Gredos', al: [], me: [['gre1', 'Gredos']], ex: ['dgt'], t: T112es, p: [40.25, -5.27], nota: 'Gredos NO tiene boletín oficial de peligro de aludes (ni de AEMET ni de EAWS): valora tú la nieve y la meteo.'},
    snev: {n: 'Sierra Nevada', al: [], me: [['nev1', 'Sierra Nevada']], ex: ['snevP', 'snevW', 'dgt'], t: T112es, p: [37.05, -3.3], nota: 'Sierra Nevada NO tiene boletín oficial de peligro de aludes: valora tú la nieve y la meteo.'},
    iber: {n: 'Sistema Ibérico', al: [], me: [['rio1', 'Ibérica riojana'], ['arn2', 'Ibérica aragonesa']], ex: ['valdez', 'aramon', 'dgt'], t: T112es, p: [41.8, -1.8], nota: 'El Sistema Ibérico (Demanda, Urbión, Moncayo, Gúdar, Javalambre) NO tiene boletín oficial de aludes: valora tú la nieve y la meteo.'},
    es: {n: 'Montaña de España', al: ['aemetBPA'], me: [['', 'todas las zonas']], ex: ['dgt'], t: T112es, p: null, nota: 'Esta zona no tiene boletín oficial de aludes propio.'},
    ch: {n: 'Alpes suizos', al: ['slf', 'whiterisk'], me: ['meteoswiss'], ex: [], t: T112 + ' (Suiza: también 1414, Rega)', p: [46.5, 8.0]},
    eur: {n: 'Tirol, Südtirol y Trentino', al: ['euregio', 'lawinen'], me: [], ex: [], t: T112, p: [47.0, 11.4]},
    at: {n: 'Alpes austriacos', al: ['lawinen'], me: [], ex: [], t: T112 + ' (Austria: también 140, rescate en montaña)', p: [47.3, 13.0]},
    de: {n: 'Alpes bávaros', al: ['bayern'], me: [], ex: [], t: T112, p: [47.5, 11.0]},
    it: {n: 'Italia', al: ['meteomont'], me: [], ex: [], t: T112, p: null},
    eu: {n: 'Europa', al: [], me: [], ex: [], t: T112, p: null}};
  const ORDEN = ['arag', 'nav', 'cat', 'aran', 'and', 'fpyr', 'picos', 'cant', 'guad', 'gred', 'snev', 'iber', 'falp', 'fcor', 'ch', 'eur', 'at', 'de', 'it'];
  // microrregión EAWS → zona
  const zonaDeId = id => /^ES-AR/.test(id) ? 'arag' : /^ES-CT-L-0[1-3]$/.test(id) ? 'aran' : /^ES-CT/.test(id) ? 'cat' : /^AD/.test(id) ? 'and' : id === 'ES-NA' ? 'nav' : id === 'ES-PE' ? 'picos' : id === 'ES-CL' ? 'cant' : id === 'ES-GU' ? 'guad'
    : /^FR-(6[4-9]|7\d)/.test(id) ? 'fpyr' : /^FR-4[01]$/.test(id) ? 'fcor' : /^FR/.test(id) ? 'falp' : /^CH/.test(id) ? 'ch' : /^(AT-07|IT-32)/.test(id) ? 'eur' : /^AT/.test(id) ? 'at' : /^DE/.test(id) ? 'de' : /^IT/.test(id) ? 'it' : 'eu';
  // Sin microrregión EAWS: por cajas (lat, lon)
  const CAJAS = [['picos', 43.05, 43.35, -5.2, -4.5], ['nav', 42.7, 43.25, -1.9, -0.72], ['arag', 42.3, 42.95, -0.72, 0.75], ['aran', 42.6, 42.9, 0.6, 1.0], ['and', 42.42, 42.66, 1.4, 1.79], ['cat', 41.9, 42.9, 0.6, 3.3],
    ['cant', 42.6, 43.45, -7.4, -3.3], ['guad', 40.6, 41.3, -4.4, -3.2], ['gred', 40.0, 40.55, -5.95, -4.55], ['snev', 36.85, 37.3, -3.8, -2.55],
    ['iber', 41.3, 42.4, -3.7, -1.4], ['iber', 39.8, 40.6, -1.4, -0.2], ['fpyr', 42.4, 43.3, -1.9, 3.2], ['es', 35.9, 43.9, -9.5, 3.4]];
  const NOMID = id => id.replace(/^(ES-AR|ES-CT-L|ES-CT|AD|FR)-/, '$1 ');
  // ══ v3.68 (2026-12-11, chat aludes capa + fuentes + filtros nieve; encargo de Rafael 14:38–14:47) ══
  // El nivel del día YA NO se pide desde el móvil: lo trae UN paquete, aludes-hoy.json, que genera cada 1–2 h el workflow «Aludes —
  // paquete del día» (sin IA) con TODAS las fuentes (Lauegi, ICGC, Centro de Aludes de Aragón, AEMET, Andorra, Météo-France y el
  // agregado EAWS). El service worker lo guarda: sin conexión se ve el último, con su fecha. Tabla de fuentes y RECOMENDADA por zona
  // en aludes-fuentes.json (editable). Aquí: CAPA por microrregión (colores EAWS), explicación sencilla, todas las fuentes de un punto
  // con la ⭐ recomendada, selector de fuente (recordado) y window.cmAludes.peligro() para el filtro «Evitar orientaciones peligrosas».
  let ZON = null, zonP = null, PAQ = null, FUE = null, paqP = null, paqT = 0;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const diaMad = (dd = 0) => { const d = new Date(Date.now() + dd * 864e5); try { return new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'}).format(d); } catch (e) { return d.toISOString().slice(0, 10); } };
  const fTxt = d => { const p = d.split('-'); const dd = new Date(+p[0], +p[1] - 1, +p[2]); return ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][dd.getDay()] + ' ' + p[2] + '/' + p[1]; };
  const fHora = s => { if (!s) return ''; const d = new Date(s); if (isNaN(d)) return esc(s); try { return d.toLocaleString('es-ES', {timeZone: 'Europe/Madrid', day: '2-digit', month: '2-digit', year: 'numeric', hour: /T/.test(s) ? '2-digit' : undefined, minute: /T/.test(s) ? '2-digit' : undefined}); } catch (e) { return d.toISOString().slice(0, 16).replace('T', ' '); } };
  const ls = {get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }};
  function paquete(forzar) {
    if (forzar || (paqP && PAQ && Date.now() - paqT > 30 * 60e3)) paqP = null;   // la página abierta mucho rato: se relee cada 30 min
    if (!paqP) { const p = paqP = Promise.all([
      fetch('aludes-hoy.json', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null),
      FUE ? FUE : fetch('aludes-fuentes.json?v=4.32.1', {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null)]).then(([a, f]) => {
        if (f && f.fuentes) FUE = f; const nuevo = a && a.b && (!PAQ || a.generado !== PAQ.generado); if (a && a.b) PAQ = a;
        if (!PAQ || !FUE) { if (paqP === p) paqP = null; } else { paqT = Date.now(); if (nuevo) { RGX.clear(); EPOCA++; CORTE = corte(); HAYV = null; PCACHE.clear(); try { dispatchEvent(new CustomEvent('cm-aludes')); } catch (e) {} } }
        return PAQ; }); }
    return paqP;
  }
  function zonas() {   // v3.63: tras un fallo ZON queda [] para este momento pero zonP se borra: la siguiente llamada lo vuelve a intentar
    if (!zonP) { const p = zonP = fetch('aludes-zonas.json?v=3.55').then(r => r.ok ? r.json() : null).catch(() => null)
      .then(j => { if (j && j.z) return (ZON = j.z); if (zonP === p) zonP = null; return (ZON = ZON && ZON.length ? ZON : []); }); }
    return zonP; }
  const todo = () => Promise.all([zonas(), paquete()]);
  function dentro(la, lo, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) c = !c; } return c; }
  function region(la, lo) {
    if (!ZON) return null; let mejor = null, md = 0.015 * 0.015;
    for (const z of ZON) { const b = z[1]; if (lo < b[0] - .03 || lo > b[2] + .03 || la < b[1] - .03 || la > b[3] + .03) continue;
      for (const r of z[2]) { if (lo >= b[0] && lo <= b[2] && la >= b[1] && la <= b[3] && dentro(la, lo, r)) return z[0];
        for (const p of r) { const d = (p[0] - lo) ** 2 + (p[1] - la) ** 2; if (d < md) { md = d; mejor = z[0]; } } } }
    return mejor;   // a menos de ~1,5 km de una microrregión (los bordes están simplificados)
  }
  function zonaDe(la, lo, cc) {
    const id = region(la, lo); if (id) return {z: zonaDeId(id), id};
    for (const c of CAJAS) if (la >= c[1] && la <= c[2] && lo >= c[3] && lo <= c[4]) return {z: c[0], id: null};
    return {z: cc === 'AD' ? 'and' : cc === 'FR' ? 'falp' : cc === 'CH' ? 'ch' : cc === 'AT' ? 'at' : cc === 'DE' ? 'de' : cc === 'IT' ? 'it' : 'eu', id: null};
  }
  // ── Datos del paquete ──
  const RGX = new Map();
  function regla(id) {
    if (RGX.has(id)) return RGX.get(id); let r = {fuentes: ['eaws'], motivo: '', nom: ''};
    for (const z of (FUE && FUE.zonas) || []) { try { if (new RegExp(z.re).test(id)) { r = z; break; } } catch (e) {} }
    RGX.set(id, r); return r; }
  const fuentesDe = id => { const f = [...regla(id).fuentes]; if (!f.includes('eaws')) f.push('eaws'); return f; };
  const nomF = s => (FUE && FUE.fuentes[s] && FUE.fuentes[s].n) || s;
  // ══ v3.71: VIGENCIA. Reloj = Date.now() en CADA consulta (las pruebas lo simulan). «hasta» = fin de validez del boletín (validTime.endTime
  // del CAAML, o lo que dice el PDF); «desde» = inicio. Sin «hasta» la vigencia NO está acreditada: no vale como actual (ni de respaldo).
  const ahora = () => Date.now();
  const tms = s => { const t = Date.parse(s || ''); return isNaN(t) ? null : t; };
  const vig = (e, t) => { const f = tms(e.hasta); if (f == null || t >= f) return false; const i = tms(e.desde); return i == null || t >= i; };
  const lista0 = (src, id) => (PAQ && PAQ.b && PAQ.b[src] && PAQ.b[src][id]) || [];
  function entrada(src, id, t) {   // la entrada VIGENTE en t; si hay varias (hoy y mañana sin «desde»), la que vence antes
    let b = null; for (const e of lista0(src, id)) if (vig(e, t) && (!b || tms(e.hasta) < tms(b.hasta))) b = e; return b; }
  function siguiente(src, id, t) {   // el boletín ya publicado para mañana (día de Madrid), aún no vencido y distinto del vigente
    const cur = entrada(src, id, t), d1 = diaMad(1);
    return lista0(src, id).find(e => e !== cur && e.d === d1 && tms(e.hasta) != null && tms(e.hasta) > t) || null; }
  function ultimaDe(src, id, t) {   // el último boletín que YA NO vale (caducado o sin vigencia acreditada), para mostrarlo como histórico
    let b = null, bk = -Infinity, d0 = diaMad(0);
    for (const e of lista0(src, id)) { if (e.n == null || vig(e, t)) continue; const f = tms(e.hasta);
      if (f != null ? f > t : e.d > d0) continue;   // aún no ha empezado (boletín de mañana): no es «último»
      const k = f != null ? 1e15 + f : (tms(e.d + 'T23:59:59') || 0); if (k > bk) { bk = k; b = e; } }   // antes los de vigencia acreditada (con «hasta»)
    return b; }
  const srcsDe = (id, modo) => modo === 'rec' || modo === 'max' ? fuentesDe(id) : Object.keys((PAQ && PAQ.b) || {}).filter(s => s === modo || ((FUE && FUE.fuentes[s]) || {}).grupo === modo);
  function valor(id, modo, cuando) {   // {n, src, e} VIGENTE ahora (cuando = 0) o para mañana (1) según el selector: «rec» recomendada (y si no tiene
    // dato vigente, la siguiente que lo tenga), «max» la más alta, o una fuente. Nada caducado ni sin vigencia acreditada.
    if (!PAQ || !FUE || !id) return null; const t = ahora(); if (t >= CORTE) revisaHora();
    const pick = s => { const e = cuando ? siguiente(s, id, t) : entrada(s, id, t); return e && e.n != null ? e : null; };
    let best = null;
    for (const s of srcsDe(id, modo)) { const e = pick(s); if (!e) continue;
      if (modo !== 'max') return {n: e.n, src: s, e, id}; if (!best || e.n > best.n) best = {n: e.n, src: s, e, id}; }
    return best; }
  function ultimo(id, modo) {   // {n, src, e} del último boletín ya no vigente (histórico), de las fuentes del selector
    if (!PAQ || !FUE || !id) return null; const t = ahora(); let b = null;
    for (const s of srcsDe(id, modo)) { const e = ultimaDe(s, id, t); if (!e) continue; const k = tms(e.hasta) != null ? 1e15 + tms(e.hasta) : tms(e.d + 'T23:59:59') || 0;
      if (!b || k > b.k) b = {n: e.n, src: s, e, k, id}; }
    return b; }
  // Próximo instante en que cambia lo vigente: un «desde» o «hasta» del paquete, o la medianoche de Madrid (cambia «hoy»/«mañana»).
  let EPOCA = 0, CORTE = -Infinity, HAYV = null, tmH = 0;
  function medianoche(t) {
    try { const p = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'}).formatToParts(new Date(t));
      const g = k => +(p.find(x => x.type === k) || {}).value || 0; return t + (86400 - (g('hour') * 3600 + g('minute') * 60 + g('second'))) * 1000 - (t % 1000); } catch (e) { return t + 3600e3; } }
  function corte() {
    const t = ahora(); let c = medianoche(t);
    if (PAQ && PAQ.b) for (const s in PAQ.b) for (const id in PAQ.b[s]) for (const e of PAQ.b[s][id]) for (const x of [tms(e.hasta), tms(e.desde)]) if (x != null && x > t && x < c) c = x;
    return c; }
  function revisaHora() {   // si ha pasado un corte: nueva época, cachés fuera y se repinta todo lo abierto (en diferido: nunca dentro de un filtrado)
    if (ahora() < CORTE) return false; EPOCA++; CORTE = corte(); HAYV = null; PCACHE.clear();
    setTimeout(() => { try { dispatchEvent(new CustomEvent('cm-aludes')); } catch (e) {} }, 0); return true; }
  function programa() { clearTimeout(tmH); tmH = setTimeout(() => { revisaHora(); programa(); }, Math.min(Math.max(CORTE - ahora() + 50, 1000), 60e3)); }   // como mucho cada minuto: aguanta móviles dormidos
  function hayVigente() {   // ¿algún boletín vigente ahora en el paquete?
    if (!PAQ) return undefined; if (ahora() >= CORTE) revisaHora(); if (HAYV != null) return HAYV; const t = ahora(); HAYV = false;
    for (const s in PAQ.b) { for (const id in PAQ.b[s]) if (PAQ.b[s][id].some(e => e.n != null && vig(e, t))) { HAYV = true; return HAYV; } }
    return HAYV; }
  const finTxt = e => e.hasta ? `<b>caducado</b> (válido hasta ${fHora(e.hasta)})` : '<b>sin vigencia acreditada</b>';
  const sinVigTxt = u => u ? `⛔ <b>Sin boletín vigente</b> — último: ${u.e.pdf ? 'PDF' : 'boletín'} para el ${fTxt(u.e.d)}, ${finTxt(u.e)}` : '⛔ <b>Sin boletín vigente</b>';
  const cajaHist = n => n == null ? '' : `<span class="almn almnH" title="Histórico: ya no vale">${n === 0 ? 'sin nieve / sin nivel' : n + ' · ' + NIV[n][1]} — histórico</span>`;
  const pdfSinNivel = (s, id, t) => { const e = entrada(s, id, t); return e && e.pdf && e.n == null ? e : null; };   // PDF oficial vigente cuyo nivel no se lee
  function sinVigHTML(id, modo) {
    const t = ahora();
    for (const s of srcsDe(id, modo)) { const e = pdfSinNivel(s, id, t); if (!e) continue;
      return `<div class="almsinv">📄 <b>Hay boletín oficial vigente en PDF</b> <small>(el mapa no lee su nivel)</small></div>` + fechaBol(e, s, id); }
    const u = ultimo(id, modo);
    return `<div class="almsinv">${sinVigTxt(u)}</div>` + (u ? `<details class="almx almhist"><summary>Ver el último como histórico (no vale para ahora)</summary><div class="almhis"><b>HISTÓRICO</b> ${cajaHist(u.n)} <small>(${esc(nomF(u.src))})</small>${fechaBol(u.e, u.src, id)}</div></details>` : ''); }
  const PROB = {new_snow: ['❄️', 'Nieve reciente', 'La nieve nueva aún no se ha asentado: aludes durante la nevada y los días siguientes.'],
    wind_slab: ['🌬️', 'Placas de viento', 'El viento acumula nieve en placas (detrás de crestas, collados y cambios de pendiente): rompen al pisarlas.'],
    persistent_weak_layers: ['🧱', 'Capas débiles persistentes', 'Una capa frágil enterrada puede romper con poco peso y días después de nevar; no se ve desde fuera.'],
    wet_snow: ['💧', 'Nieve húmeda', 'Con calor, sol o lluvia la nieve se empapa y cae: más aludes a mediodía y por la tarde.'],
    gliding_snow: ['↘️', 'Deslizamiento basal', 'Todo el manto resbala sobre hierba o losas (grietas «boca de pez»): no te pares debajo.'],
    cornices: ['🏔️', 'Cornisas', 'Las cornisas pueden romper y arrastrarte o soltar un alud.'],
    favourable_situation: ['✅', 'Situación favorable', 'Sin problema destacado, pero el peligro no es cero.'],
    no_distinct_avalanche_problem: ['➖', 'Sin problema destacado', '']};
  const FRASE = {0: 'Sin nieve o sin nivel evaluado por el servicio.',
    1: 'Situación casi siempre favorable. Aun así, en pendientes muy empinadas y terreno extremo un alud pequeño puede arrastrarte.',
    2: 'Condiciones mayormente favorables: valora con cuidado las pendientes empinadas, sobre todo en las orientaciones y cotas marcadas.',
    3: 'El nivel con más accidentes. Evita pendientes de más de 30° en las orientaciones y cotas marcadas; elige el terreno con mucha experiencia.',
    4: 'Condiciones muy críticas: aludes probables con poco peso y espontáneos. Quédate en terreno de menos de 30° y lejos de las zonas de llegada.',
    5: 'Situación extraordinaria: grandes aludes espontáneos. No vayas a terreno de aludes.'};
  const RECUERDA = '<p class="almrec">ℹ️ Válido <b>fuera de pistas</b>. Con nieve, el peligro <b>nunca es cero</b>.</p>';
  const OE = window.CMI18N && window.CMI18N.lang === 'en' ? 'W' : 'O';   // en inglés el oeste es W («NO» se leería «no»)
  const A2E = {N: 'N', NE: 'NE', E: 'E', SE: 'SE', S: 'S', SW: 'S' + OE, W: OE, NW: 'N' + OE}, ASP = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const cotaTxt = v => v == null ? '' : /^\d+$/.test(String(v)) ? (+v).toLocaleString('es-ES') + ' m' : String(v) === 'treeline' ? 'el límite del bosque' : esc(v);
  function aspectos(e) {   // orientaciones peligrosas del boletín (problemas activos + aspects del nivel), con la cota más baja que se cita
    const s = new Set(e.asr || []); let min = null, todasCotas = false;
    for (const p of e.pr || []) { if (/favourable|no_distinct/.test(p[0])) continue; (p[1] || []).forEach(a => s.add(a));
      const lo = /^\d+$/.test(String(p[2] || '')) ? +p[2] : null; if (lo == null) todasCotas = true; else min = min == null ? lo : Math.min(min, lo); }
    return {s, min: todasCotas ? null : min}; }
  function rosa(e, n) {   // rosa de 8 sectores: en color las orientaciones peligrosas
    const {s} = aspectos(e); if (!s.size) return ''; const c = n > 0 ? NIV[n][2] : '#9e9e9e', R = 30, C = 34;
    const tr = x => window.CMI18N ? window.CMI18N.t(x) : x, pel = tr('peligrosa');
    const sec = ASP.map((a, i) => { const a0 = (i * 45 - 22.5 - 90) * Math.PI / 180, a1 = (i * 45 + 22.5 - 90) * Math.PI / 180;
      return `<path d="M${C},${C} L${(C + R * Math.cos(a0)).toFixed(1)},${(C + R * Math.sin(a0)).toFixed(1)} A${R},${R} 0 0,1 ${(C + R * Math.cos(a1)).toFixed(1)},${(C + R * Math.sin(a1)).toFixed(1)} Z" fill="${s.has(a) ? c : '#eceff1'}" stroke="#607d8b" stroke-width=".8"><title>${A2E[a]}${s.has(a) ? ': ' + pel : ''}</title></path>`; }).join('');
    const t = (x, y, l) => `<text x="${x}" y="${y}" font-size="9" text-anchor="middle" dominant-baseline="middle" fill="#263238" font-weight="bold">${l}</text>`;
    return `<svg class="almrosa" width="68" height="68" viewBox="0 0 68 68" role="img" aria-label="${tr('Orientaciones peligrosas')}: ${[...s].map(a => A2E[a]).join(', ')}">${sec}${t(34, 9, 'N')}${t(59, 34, 'E')}${t(34, 59, 'S')}${t(9, 34, OE)}</svg>`; }
  const caja = (n, sub) => n != null && (NIV[n] || n === 0) ? (n === 0 ? `<span class="almn almn0" title="Sin nieve o sin nivel">sin nieve / sin nivel</span>` : `<span class="almn" style="background:${NIV[n][2]};color:${NIV[n][3]}" title="Peligro ${NIV[n][0]} — ${NIV[n][1]} (escala europea 1–5)">${NIV[n][0]} · ${NIV[n][1]}</span>`) + (sub || '') : '';
  function detalleNivel(e) {   // «≥2.000 m: 3; por debajo: 2» y mañana / tarde
    let s = '';
    if (e.alto != null && e.bajo != null && e.alto !== e.bajo) s += `<div class="almcot">Por encima de ${e.cota ? cotaTxt(e.cota) : 'la cota alta'}: <b>${e.alto}</b>; por debajo: <b>${e.bajo}</b> <small>(se pinta el peor)</small></div>`;
    if (e.am != null && e.pm != null && e.am !== e.pm) s += `<div class="almcot">Por la mañana: <b>${e.am}</b>; por la tarde: <b>${e.pm}</b></div>`;
    return s; }
  function viejoTxt(e) {   // aviso de dato desfasado: publicado hace más de 24 h y ya fuera de su validez (o sin validez conocida)
    const t = Date.parse(e.pub || e.d); if (isNaN(t)) return ''; const h = (Date.now() - t) / 36e5, fin = Date.parse(e.hasta || '');
    return h > 24 && (isNaN(fin) || fin < Date.now()) ? '<div class="almviejo">⚠️ Dato de hace más de 24 h: puede estar desfasado.</div>' : ''; }
  // v4.12 (2026-12-13, enlaces de aludes; encargo de Rafael 16:38): el enlace lleva al boletín de ESA microzona (macizo/región), no a la portada.
  //   Plantilla de aludes-fuentes.json: «porZona» [expresión, url] manda sobre «bol»; {d} día del boletín («latest» sin dato), {id} microzona, {p} día de publicación.
  //   Se calcula aquí (no se fía del «url» guardado en el paquete, que podía venir con una ruta vieja rota, p. ej. aludes.aragon.es/bulletin/…).
  const diaP = s => { try { return new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date(s)); } catch (x) { return String(s).slice(0, 10); } };
  function urlF(src, id, e) {
    const f = (FUE && FUE.fuentes[src]) || {}; let t = f.bol;
    for (const z of f.porZona || []) { try { if (id && new RegExp(z[0]).test(id)) { t = z[1]; break; } } catch (x) {} }
    if (!t) return (e && e.url) || f.web || '';
    const p = e && e.pub && !isNaN(Date.parse(e.pub)) ? diaP(e.pub) : null;
    if (/\{p\}/.test(t) && !p) return f.web || '';
    if (!id) t = t.replace(/[?&]region=\{id\}/, '');
    return t.replace('{d}', e && /^\d{4}-\d\d-\d\d$/.test(e.d || '') ? e.d : 'latest').replace('{id}', id || '').replace('{p}', p || ''); }
  function fechaBol(e, src, id) {
    const url = urlF(src, id, e);
    return `<div class="almfch">📅 ${e.pdf ? 'Boletín del ' + fHora(e.d) : e.pub ? `Boletín publicado el ${fHora(e.pub)}` : `Máximo de los boletines del ${fHora(e.d)} (EAWS)`}${e.hasta ? ` · válido hasta ${fHora(e.hasta)}` : ' · <b>sin vigencia acreditada</b>'}${url ? ` · <a href="${esc(url)}" target="_blank" rel="noopener noreferrer">boletín original ›</a>` : ''}</div>`; }
  function explica(v, compacto) {   // nivel + frase + problemas + rosa + fecha (la «explicación sencilla»)
    const e = v.e, n = v.n, {s, min} = aspectos(e);
    const pr = (e.pr || []).filter(p => PROB[p[0]]).map(p => { const P = PROB[p[0]], c = p[2] && /^\d/.test(p[2]) ? ` por encima de ${cotaTxt(p[2])}` : p[3] && /^\d/.test(p[3]) ? ` por debajo de ${cotaTxt(p[3])}` : '';
      return `<li><span class="almpi" aria-hidden="true">${P[0]}</span> <b>${P[1]}</b>${c}${p[1] && p[1].length && p[1].length < 8 ? ` <small>(${p[1].map(a => A2E[a]).join(', ')})</small>` : p[1] && p[1].length === 8 ? ' <small>(todas las orientaciones)</small>' : ''}${compacto || !P[2] ? '' : `<br><small>${P[2]}</small>`}</li>`; }).join('');
    const ros = n > 0 ? rosa(e, n) : '';
    return `<div class="almexp"><div class="almexn">${caja(n)}${e.auto ? ' <small>(leído del PDF; compruébalo)</small>' : ''}</div>${detalleNivel(e)}<p class="almfr">${FRASE[n] || ''}</p>`
      + (pr || ros ? `<div class="almpr">${ros ? `<div class="almrw">${ros}<small>${s.size === 8 ? 'Todas las orientaciones' : 'Orientaciones peligrosas'}${min ? `<br>por encima de ${cotaTxt(min)}` : ''}</small></div>` : ''}${pr ? `<ul class="almpl">${pr}</ul>` : ''}</div>` : '')
      + fechaBol(e, v.src, v.id) + viejoTxt(e) + '</div>'; }
  function estadoFuente(s, id) {   // texto corto de una fuente sin boletín vigente ahora
    if ((regla(id).aviso || {}).sin === s) return 'sin boletín propio: lo publica temporalmente el ICGC';
    if (pdfSinNivel(s, id, ahora())) return 'boletín vigente en PDF: ábrelo';
    const f = PAQ.f && PAQ.f[s] || {}; if (f.pdf && f.pdf.campana === false) return `fuera de campaña${f.pdf.fecha ? ' (último PDF del ' + fHora(f.pdf.fecha) + ')' : ''}`;
    const u = ultimaDe(s, id, ahora()), ut = u ? ` — último: para el ${fTxt(u.d)}, ${finTxt(u)}` : '';
    if (f.ok === false) return 'sin boletín vigente; no se pudo leer en la última pasada' + (f.ultimo_ok ? ' (último dato bueno: ' + fHora(f.ultimo_ok) + ')' : '') + ut;
    if (FUE.fuentes[s] && FUE.fuentes[s].pdf && !(FUE.fuentes[s].eaws)) return 'sin boletín vigente: mira el PDF' + ut;
    return 'sin boletín vigente para esta microzona' + ut; }
  function fuentesHTML(id) {   // TODAS las fuentes que cubren el punto, con la ⭐ recomendada y si no coinciden (solo boletines VIGENTES)
    const r = regla(id), fs = fuentesDe(id), rec = fs[0], vs = [], t = ahora();
    const li = fs.map(s => { const f = FUE.fuentes[s] || {}, e0 = entrada(s, id, t), e = e0 && e0.n != null ? e0 : null, url = urlF(s, id, e);
      if (e && e.n != null && s !== 'eaws') vs.push([s, e.n]);
      return `<li${s === rec ? ' class="almrecf"' : ''}>${s === rec ? '<b class="almstar">⭐ recomendada para esta zona</b><br>' : ''}<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(f.n || s)}</a> ${e && e.n != null ? caja(e.n) : `<small>— ${estadoFuente(s, id)}</small>`}`
        + `${e ? `<br><small>${e.pdf ? 'PDF del ' + fHora(e.d) : e.pub ? 'publicado ' + fHora(e.pub) : 'máximo de los boletines del ' + fHora(e.d)} · válido hasta ${fHora(e.hasta)} · ${esc(f.cada || '')}</small>` : `<br><small>${esc(f.cada || '')}</small>`}${s === rec && r.motivo ? `<br><small class="almpor">Por qué: ${esc(r.motivo)}</small>` : ''}</li>`; }).join('');
    const dist = [...new Set(vs.map(x => x[1]))];
    const desac = dist.length > 1 ? `<p class="almdes">⚖️ No coinciden: ${vs.map(x => `${esc(nomF(x[0]).split(' — ')[0])}: <b>${x[1]}</b>`).join(' · ')}. Lee los dos boletines; ante la duda, el más alto.</p>` : '';
    return `<b>Todas las fuentes de este punto</b>${desac}<ol class="alml almfu">${li}</ol>`; }
  function paqAviso() {   // paquete viejo o fuera de temporada
    if (!PAQ) return '<p class="almviejo">Sin el paquete de aludes (sin conexión y sin copia guardada): solo enlaces.</p>';
    const h = (Date.now() - Date.parse(PAQ.generado)) / 36e5;
    return (h > 24 ? `<p class="almviejo">⚠️ Datos de aludes de hace más de 24 h (${fHora(PAQ.generado)}): pueden estar desfasados.</p>` : '')
      + (PAQ.temporada ? '' : '<p class="almnota">❄️ <b>Fuera de temporada</b>: ningún servicio publica hoy boletín de aludes. Con nieve, valora tú el peligro.</p>'); }
  // Aviso de la zona (aludes-fuentes.json, «aviso»): sale mientras la fuente «sin» no tenga boletín vigente. No da nivel.
  const avisoZona = id => { const a = regla(id).aviso; return a && !entrada(a.sin, id, ahora()) ? `<p class="almnota">📢 ${esc(a.txt)}</p>${a.nota && !entrada(a.por, id, ahora()) ? `<p class="almnota">${esc(a.nota)}</p>` : ''}<p class="almnota"><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.enl)}</a></p>` : ''; };
  // Bloque principal para un punto (ficha, panel ❄️ o al tocar la capa)
  function nivelHTML(la, lo, id, compacto) {
    if (!id) return '<p class="almsinv">⛔ <b>Sin boletín</b>: este punto no cae en ninguna microzona con boletín de aludes en datos abiertos. Mira los enlaces de abajo.</p>' + RECUERDA;
    const r = regla(id), v0 = valor(id, 'rec', 0), v1 = valor(id, 'rec', 1);
    const cab = `<p class="almz">${r.nom ? `<b>${esc(r.nom)}</b> · ` : ''}<small>microzona EAWS ${esc(NOMID(id))}</small></p>`;
    const hoy = v0 ? `<div class="almdh"><b>Vigente ahora</b> <small>(boletín para el ${fTxt(v0.e.d)} · ${esc(nomF(v0.src))})</small>${explica(v0, compacto)}</div>` : sinVigHTML(id, 'rec');
    const man = v1 ? `<div class="almdm"><b>Mañana, ${fTxt(v1.e.d)}:</b> ${caja(v1.n)} <small>(${esc(nomF(v1.src))})</small>${compacto ? '' : detalleNivel(v1.e)}</div>` : '';
    return cab + avisoZona(id) + paqAviso() + hoy + man + RECUERDA + (compacto ? '' : fuentesHTML(id)); }
  const chip = t => `<span class="almt" style="background:${TIPO[t][1]}">${TIPO[t][0]}</span>`;
  const enl = (k, la, lo) => { const x = Array.isArray(k) ? (k[0] ? L.aemetM(k[0], k[1]) : ['AEMET — predicción de montaña', 'https://www.aemet.es/es/eltiempo/prediccion/montana', 'Predicción oficial por zonas de montaña de España', 'o']) : L[k]; return x ? `<li><a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a> ${chip(x[3])}<br><small>${esc(x[2])}</small></li>` : ''; };
  const modelos = (la, lo) => la == null ? '' : [['Windy — mapas de modelos (ECMWF, GFS, ICON) en este punto', `https://www.windy.com/${la.toFixed(3)}/${lo.toFixed(3)}`, 'Viento, nieve, isoceros y nubes hora a hora; útil para comparar modelos'],
    ['yr.no (MET Norway) — este punto', `https://www.yr.no/en/forecast/daily-table/${la.toFixed(3)},${lo.toFixed(3)}`, 'Predicción automática por punto, a 10 días']].map(x => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a> ${chip('m')}<br><small>${esc(x[2])}</small></li>`).join('');
  const AVISO = '<p class="almav">⚠️ Consulta siempre el boletín oficial completo antes de salir; el nivel puede cambiar a lo largo del día.</p>';
  function bloqueZona(zk, la, lo, id) {
    const z = Z[zk] || Z.eu, al = z.al.map(k => enl(k)).join('') + `<li><a href="${EAWS[1]}" target="_blank" rel="noopener noreferrer">${esc(EAWS[0])}</a> ${chip('i')}<br><small>${esc(EAWS[2])}</small></li>`;
    const pp = la != null ? [la, lo] : z.p;
    return `${z.nota ? `<p class="almnota">${esc(z.nota)}</p>` : ''}<details class="almx"><summary>Más enlaces de aludes de la zona</summary><ol class="alml">${al}</ol></details>`
      + `<b>Meteo de montaña</b><ol class="alml">${z.me.map(k => enl(k)).join('')}${pp ? modelos(pp[0], pp[1]) : ''}</ol>`
      + `<details class="almx"><summary>Carreteras, partes de nieve, webcams y emergencias</summary><ul class="alml">${z.ex.map(k => enl(k)).join('')}</ul><p>${z.t}</p></details>`;
  }
  // ── Ficha ──
  let n = 0;
  function ficha(la, lo, cc, ev) {   // v3.71: ev = {or: [orientaciones de la ruta], am: altitud máx.} para «ruta no evaluada»
    if (la == null || lo == null) return '';
    const uid = 'alm' + (++n); FICHAS.set(uid, [+la, +lo, cc, ev || null]);
    setTimeout(() => rellena(uid, +la, +lo, cc, ev), 0);
    return `<div class="alm" id="${uid}"><b>❄️ Aludes y meteo en esta zona</b><div class="almc"><small>Cargando…</small></div></div>`;
  }
  // Cerca de la frontera del Pirineo, las microrregiones de un país pueden pasar la raya: se añaden también las fuentes de la zona vecina.
  const PIR = ['nav', 'arag', 'cat', 'aran', 'and', 'fpyr'];
  function vecina(zk, la, lo) {
    if (!PIR.includes(zk)) return ''; const c = CAJAS.find(c => la >= c[1] && la <= c[2] && lo >= c[3] && lo <= c[4]); const zb = c && c[0];
    return zb && zb !== zk && PIR.includes(zb) ? `<details class="almx"><summary>Zona vecina: ${esc(Z[zb].n)} (fuentes)</summary>${bloqueZona(zb, la, lo, null)}</details>` : '';
  }
  const FICHAS = new Map();   // v3.71: fichas pintadas (para repintarlas si el boletín vence con la ficha abierta)
  function evalua(la, lo, or, am) {   // ¿se puede decir algo de las orientaciones de esta ruta con el boletín VIGENTE?
    const pz = peligro(la, lo); if (pz === undefined) return {ok: false, motivo: 'cargando los boletines'};
    if (!region(la, lo)) return {ok: false, motivo: 'no cae en ninguna zona con boletín de aludes'};
    if (!pz) return {ok: false, motivo: 'su zona no tiene boletín vigente ahora'};
    if (pz.n >= 2 && !pz.asp.size) return {ok: false, motivo: 'el boletín vigente no da orientaciones'};
    if (!or || !or.length) return {ok: false, motivo: 'falta la orientación de la ruta'};
    if (!pz.asp.size) return {ok: true, pel: false, n: pz.n};
    if (pz.min != null && am != null && am < pz.min) return {ok: true, pel: false, n: pz.n, cota: pz.min};
    return {ok: true, pel: or.some(x => pz.asp.has(x)), n: pz.n}; }
  function rutaHTML(la, lo, ev) {
    if (!ev) return ''; const r = evalua(la, lo, ev.or, ev.am);
    return `<p class="almruta">🧭 Orientaciones peligrosas del boletín vigente: ${!r.ok ? `<b>ruta no evaluada</b> (${esc(r.motivo)})`
      : r.pel ? `<b>la orientación de esta ruta (${esc(ev.or.join(', '))}) está entre las peligrosas</b>` : r.cota ? `la ruta no llega a la cota del problema (${cotaTxt(r.cota)})` : 'la orientación de esta ruta no está entre las peligrosas'}</p>`; }
  async function rellena(uid, la, lo, cc, ev) {
    await todo(); const el = document.getElementById(uid); if (!el) { FICHAS.delete(uid); return; }
    const {z: zk, id} = zonaDe(la, lo, cc), z = Z[zk] || Z.eu;
    el.querySelector('.almc').innerHTML = `<p class="almz">Zona: <b>${esc(z.n)}</b></p>${nivelHTML(la, lo, id)}${rutaHTML(la, lo, ev)}${capaBoton()}${AVISO}${bloqueZona(zk, la, lo, id)}${vecina(zk, la, lo)}<p><button type="button" class="almtodo">Todas las zonas: aludes y meteo ›</button></p>`;
    el.querySelector('.almtodo').onclick = abre; enlazaCapa(el);
  }
  // ── Sección general ──
  const css = `.alm{margin:8px 0;padding:8px 10px;border:1px solid #7fa7d9;border-left:5px solid #2f6fd0;border-radius:6px;background:#f3f8ff;overflow-wrap:anywhere}
.alm .almz{margin:4px 0}.alm ol.alml,.alm ul.alml,#almD ol.alml,#almD ul.alml{margin:2px 0 6px;padding-left:20px}.alml li{margin:3px 0}
.almt{display:inline-block;color:#fff;border-radius:8px;padding:0 6px;font-size:.72em;vertical-align:middle}
.almn{display:inline-block;border:1px solid #555;border-radius:4px;padding:0 6px;font-weight:bold}.almn0{background:#eceff1;color:#37474f;font-weight:normal}
.almav{margin:6px 0;padding:5px 8px;background:#fff3e0;border:1px solid #e65100;border-radius:6px;font-weight:bold;font-size:.9em}
.almnota{margin:4px 0;font-size:.9em;color:#8a2c00}.almdia div{margin:2px 0}.almx summary{cursor:pointer}.almtodo{font-size:.9em}
.almexp{margin:4px 0 6px}.almexn .almn{font-size:1.15em;padding:2px 10px}.almfr{margin:4px 0;font-size:.95em}.almcot{font-size:.92em;margin:2px 0}
.almpr{display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;margin:4px 0}.almrw{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:.85em;max-width:96px}
ul.almpl{margin:0;padding-left:4px;list-style:none;flex:1;min-width:180px}ul.almpl li{margin:2px 0}.almpi{font-size:1.15em}
.almfch{font-size:.85em;color:#37474f;margin:3px 0}.almviejo{margin:4px 0;padding:3px 8px;border-radius:6px;background:#fff8e1;border:1px solid #ffb300;font-size:.88em;font-weight:bold;color:#6d4c00}
.almrec{margin:6px 0;font-size:.88em;padding:3px 8px;background:#e3f2fd;border-radius:6px}.almdm{margin:4px 0}.almdh{margin:4px 0}
ol.almfu{padding-left:20px}ol.almfu li.almrecf{background:#fffde7;border-radius:6px;padding:2px 4px}.almstar{color:#8d6e00;font-size:.85em}.almpor{color:#455a64}
.almdes{margin:4px 0;padding:3px 8px;background:#fce4ec;border-radius:6px;font-size:.9em}
.almcb{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0;padding:5px 8px;border:1px dashed #2f6fd0;border-radius:8px;font-size:.92em}
.almcb select{font-size:.95em;max-width:100%}
#almD{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto}
#almD[hidden]{display:none}#almD .almcj{background:#fff;color:#222;width:min(760px,100%);min-height:100%;padding:12px 16px 24px;box-sizing:border-box}
@media(min-width:800px){#almD .almcj{min-height:auto;margin:24px 0;border-radius:10px}}
#almD h2{margin:4px 0 6px;font-size:1.25em}#almD .almX{float:right;font-size:1.2em;padding:4px 10px}
#almD details.almzz{border-top:1px solid #ddd;padding:4px 0}#almD details.almzz>summary{cursor:pointer;font-weight:bold;padding:5px 0}
#almD .almley span{margin-right:4px}
#almBtn{display:block;width:100%;margin:6px 0;padding:7px 10px;text-align:left;background:#e8f1ff;border:1px solid #2f6fd0;color:#123d7a;border-radius:8px;font-weight:bold;cursor:pointer}
.almLey{background:#fff;color:#222;padding:6px 8px;border-radius:8px;box-shadow:0 1px 5px #0004;font-size:12px;max-width:min(270px,70vw);line-height:1.35}
.almLey b{font-size:13px}.almLey .almlc{display:flex;flex-wrap:wrap;gap:3px;margin:4px 0}.almLey .almlc span{display:inline-block;min-width:18px;text-align:center;border:1px solid #555;border-radius:3px;padding:0 3px;font-weight:bold}
.almLey select{font-size:12px;max-width:100%;margin:2px 0}.almLey .almlx{float:right;border:0;background:none;font-size:14px;cursor:pointer;padding:0 2px}.almLey small{display:block}
.almLey details>summary{cursor:pointer;list-style:none}.almLey details>summary::-webkit-details-marker{display:none}
.leaflet-popup-content .almpop{max-width:280px;font-size:13px}.almpop .almfr{font-size:12.5px}
.frow.almrow label{font-weight:normal}.almrowS{margin:0 0 6px 24px}.almrowS select{max-width:100%}
.nvork,.nvevT{display:block;margin:3px 0;font-size:.85em;opacity:.9}.nvev label:has(input:disabled){opacity:.55}
@media(prefers-color-scheme:dark){.almsinv,.nbS{background:#263238;color:#eceff1}.almn.almnH{background:#263238;color:#b0bec5}.almsinvS{color:#b0bec5}
.alm{background:#16233a;border-color:#3b5f99}#almD .almcj{background:#1e1e1e;color:#eee}.almav{background:#3a2200}.almnota{color:#ffb74d}#almBtn{background:#16233a;color:#cfe0ff}
.almLey{background:#1e1e1e;color:#eee}.almrec{background:#16233a}ol.almfu li.almrecf{background:#2e2a12}.almviejo{background:#3a2e00;color:#ffe082}.almdes{background:#3a1622}.almfch{color:#b0bec5}.almn0{background:#37474f;color:#eceff1}}
.nbW{margin-top:6px!important}.nbB{width:40px;height:40px;margin:0;padding:0;font-size:19px;line-height:1;font-weight:bold;border-radius:8px;border:2px solid #0003;background:#fff;color:#123d7a;box-shadow:0 1px 5px #0004;cursor:pointer}
.nbB.nbx{font-size:15px;border-color:#0006}
.nbS{margin-top:3px;max-width:76px;padding:1px 4px;border-radius:6px;background:#eceff1;border:1px dashed #546e7a;color:#263238;font-size:10px;line-height:1.2;text-align:center;font-weight:bold;box-shadow:0 1px 4px #0003}.nbS[hidden]{display:none}
.almsinv{margin:4px 0;padding:4px 8px;border-radius:6px;background:#eceff1;border:1px dashed #546e7a;color:#263238;font-size:.92em}.almsinvS{color:#455a64;font-weight:bold}
.almn.almnH{background:#fafafa;color:#616161;border-style:dashed;font-weight:normal}.almhis{opacity:.8;padding:3px 6px;border-left:3px solid #9e9e9e;margin:3px 0}
.almruta{margin:6px 0;font-size:.92em}.almLey .almlc span.almlsv{background:#eceff1;color:#37474f;border-style:dashed;font-weight:normal;font-size:10px}
#nbP{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}
#nbP[hidden]{display:none}#nbP .almcj{background:#fff;color:#222;width:min(560px,100%);max-height:85vh;overflow:auto;padding:12px 16px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box;border-radius:12px 12px 0 0;overflow-wrap:anywhere}
@media(min-width:800px){#nbP{align-items:center}#nbP .almcj{border-radius:10px}}
#nbP h2{margin:4px 0 6px;font-size:1.2em}#nbP .almX{float:right;font-size:1.2em;padding:4px 10px}#nbP ol.alml,#nbP ul.alml{margin:2px 0 8px;padding-left:20px}#nbP p{margin:4px 0 8px}
@media(prefers-color-scheme:dark){#nbP .almcj{background:#1e1e1e;color:#eee}}`;
  let dlg = null;
  function abre() {
    if (!dlg) {
      dlg = document.createElement('div'); dlg.id = 'almD'; dlg.hidden = true; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', 'almT');
      dlg.innerHTML = `<div class="almcj"><button type="button" class="almX" aria-label="Cerrar">✕</button><h2 id="almT">❄️ Aludes y meteo de montaña</h2>
<p><small>Para esquí de travesía, raquetas, alpinismo, hielo y esquí nórdico. Fuentes de cada zona ordenadas por fiabilidad: ${chip('o')} servicio público con boletín propio · ${chip('i')} institución o asociación · ${chip('m')} predicción automática por modelo · ${chip('c')} estación o web comercial.</small></p>${AVISO}
<p class="almley"><small>Escala europea de peligro: ${[1, 2, 3, 4, 5].map(i => caja(i)).join(' ')}</small></p><div class="almcapa"></div><div class="almlista"><small>Cargando el nivel del día…</small></div>
<p><small>El nivel del día es el <b>máximo</b> de las microzonas de cada zona según la fuente recomendada de cada microzona. Lo trae un paquete que se genera cada 1–2 h en el servidor (sin IA) con los boletines oficiales; tu móvil no se conecta a los servicios de aludes. Si no hay dato, no se inventa: abre el boletín.</small></p></div>`;
      document.body.append(dlg);
      const cierra = () => { dlg.hidden = true; if (location.hash === '#aludes-meteo') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} };
      dlg.querySelector('.almX').onclick = cierra; dlg.addEventListener('click', e => { if (e.target === dlg) cierra(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) cierra(); });
    }
    dlg.hidden = false; if (location.hash !== '#aludes-meteo') try { history.replaceState(null, '', '#aludes-meteo'); } catch (e) {}
    lista();
  }
  async function lista() {
    await todo(); const d1 = diaMad(1);
    const rango = (cu, zk) => { if (!ZON || !PAQ) return null; let a = 9, b = -1, k = 0; for (const z of ZON) { if (zonaDeId(z[0]) !== zk) continue; const v = valor(z[0], 'rec', cu); if (!v) continue; k++; a = Math.min(a, v.n); b = Math.max(b, v.n); } return k ? [a, b, k] : null; };
    const caduca = zk => ZON && PAQ && ZON.some(z => zonaDeId(z[0]) === zk && ultimo(z[0], 'rec'));
    const txt = (r, et) => r ? `${et}: ${r[0] === r[1] ? caja(r[1]) : caja(r[0]) + ' a ' + caja(r[1])} <small>(${r[2]} microzona${r[2] > 1 ? 's' : ''})</small>` : '';
    const html = ORDEN.map(zk => { const z = Z[zk], r0 = rango(0, zk), r1 = rango(1, zk), cad = !r0 && caduca(zk);
      const zav = ZON && PAQ && ZON.find(x => zonaDeId(x[0]) === zk && avisoZona(x[0]));
      const niv = (zav ? avisoZona(zav[0]) : '') + `<div class="almdia">${r0 ? `<div>${txt(r0, 'Vigente ahora')}</div>` : cad ? '<div class="almsinv">⛔ <b>Sin boletín vigente</b> — el último ya ha caducado: no se muestra como actual.</div>' : ''}${r1 ? `<div>${txt(r1, 'Mañana, ' + fTxt(d1))}</div>` : ''}</div>`
        + (r0 || r1 || cad ? '' : `<small>${z.al.length ? 'Sin boletín vigente en el paquete: mira el boletín.' : 'Sin boletín oficial de aludes.'}</small>`);
      return `<details class="almzz"><summary>${esc(z.n)} ${r0 && r0[1] > 0 ? caja(r0[1]) : cad ? '<small class="almsinvS">sin boletín vigente</small>' : ''}</summary>${niv}${bloqueZona(zk, null, null, null)}</details>`; }).join('');
    dlg.querySelector('.almcapa').innerHTML = paqAviso() + capaBoton(); enlazaCapa(dlg.querySelector('.almcapa'));
    dlg.querySelector('.almlista').innerHTML = html;
  }
  // ══ CAPA DE PELIGRO POR MICRORREGIÓN (v3.68) ══
  // Se pone y quita en el panel de capas (junto a los deportes de nieve), en el panel ❄️ y en cada ficha. Colores oficiales EAWS,
  // semitransparente; gris claro = sin nieve / sin nivel. Selector de fuente (Recomendada por zona · La más alta · una fuente), recordado.
  const LS_C = 'cm-aludes-capa', LS_F = 'cm-aludes-fuente';
  const SEL = [['rec', 'Recomendada por zona'], ['max', 'La más alta de todas'], ['lauegi', 'Lauegi (Arán)'], ['icgc', 'ICGC (Cataluña)'], ['aragon', 'Centro de Aludes de Aragón'], ['aemet', 'AEMET'], ['andorra', 'Andorra'], ['meteofrance', 'Météo-France'], ['eaws', 'EAWS (agregado europeo)']];
  const modoSel = () => { const m = ls.get(LS_F); return SEL.some(s => s[0] === m) ? m : 'rec'; };
  let capa = null, capaPol = [], ley = null, capaDia = 0;
  const capaOn = () => ls.get(LS_C) === '1';
  const selHTML = cls => `<select class="${cls}" aria-label="Fuente de la capa de aludes">${SEL.map(s => `<option value="${s[0]}"${s[0] === modoSel() ? ' selected' : ''}>${esc(s[1])}</option>`).join('')}</select>`;
  function capaBoton() { return `<div class="almcb"><label><input type="checkbox" class="almCapaT"${capaOn() ? ' checked' : ''}> 🗺️ Ver el peligro de aludes en el mapa</label> <span>Fuente: ${selHTML('almFuenteS')}</span></div>`; }
  function enlazaCapa(raiz) { if (!raiz) return; raiz.querySelectorAll('.almCapaT').forEach(c => { c.checked = capaOn(); c.onchange = () => ponCapa(c.checked); });
    raiz.querySelectorAll('.almFuenteS').forEach(s => { s.value = modoSel(); s.onchange = () => ponFuente(s.value); }); }
  function sincroniza() { document.querySelectorAll('.almCapaT').forEach(c => { c.checked = capaOn(); }); document.querySelectorAll('.almFuenteS').forEach(s => { s.value = modoSel(); }); }
  function ponFuente(m) { ls.set(LS_F, m); sincroniza(); if (capa) pinta(); nbColor(); }
  async function ponCapa(on) {
    ls.set(LS_C, on ? '1' : '0'); sincroniza(); const M = mapa(); if (!M) return;
    if (!on) { if (capa) M.removeLayer(capa); if (ley) ley.remove(); return; }
    await todo(); if (!ZON || !ZON.length) return; const LF = window.L;
    if (!capa) {
      if (!M.getPane('almPane')) { const p = M.createPane('almPane'); p.style.zIndex = 380; }
      const rnd = LF.canvas({pane: 'almPane', padding: .3}); capa = LF.layerGroup();
      // El lienzo de los puntos de la app está encima y se queda los toques: la capa no es interactiva y el toque se lee en el MAPA
      // (los marcadores DOM no lo propagan; tocar un punto sigue abriendo su ficha).
      for (const z of ZON) { const pol = LF.polygon(z[2].map(r => r.map(p => [p[1], p[0]])), {renderer: rnd, pane: 'almPane', weight: .6, color: '#555', fillOpacity: 0, opacity: 0, interactive: false});
        pol._almId = z[0]; capaPol.push(pol); capa.addLayer(pol); }
      M.on('click', e => { if (!capa || !M.hasLayer(capa) || !e.latlng) return; const id = region(e.latlng.lat, e.latlng.lng); if (!id) return;
        const pol = capaPol.find(p => p._almId === id); if (!pol || (!pol._almV && !pol._almU)) return;
        const fc = document.getElementById('fichaC0'), f0 = fc && fc.firstChild, ll = e.latlng;   // si el toque abrió la ficha de un punto (lienzo), no se tapa con la capa
        setTimeout(() => { if (fc && fc.firstChild !== f0) return; popZona(id, ll); }, 150); }); }
    capa.addTo(M); leyenda(); pinta();
  }
  function pinta() {
    if (!capa || !PAQ) return; const m = modoSel(); let k = 0, ku = 0;
    for (const p of capaPol) { const v = valor(p._almId, m, capaDia); p._almU = null;
      if (!v) { const u = capaDia ? null : ultimo(p._almId, m); p._almV = null;
        if (u) { ku++; p._almU = u; p.setStyle({fillColor: '#90a4ae', fillOpacity: .1, color: '#546e7a', opacity: .85, weight: .9, dashArray: '4 3'}); }   // v3.71: sin boletín vigente → gris discontinuo, sin color de riesgo
        else p.setStyle({fillOpacity: 0, opacity: 0, dashArray: null}); continue; }
      k++; p._almV = v;
      p.setStyle({fillColor: v.n > 0 ? NIV[v.n][2] : '#b0bec5', fillOpacity: v.n > 0 ? .42 : .16, color: v.n === 5 ? '#d50000' : '#455a64', opacity: .75, weight: v.n === 5 ? 1.6 : .6, dashArray: null}); }
    if (ley) leyTexto(k, ku);
  }
  let POPA = null;   // v3.71: el globo abierto, para repintarlo si el boletín vence con él abierto
  function popZona(id, ll) {
    const M = mapa(); if (!M) return; const v = valor(id, modoSel(), capaDia), r = regla(id); POPA = {id, ll};
    const cuerpo = v ? `${capaDia ? `<b>Mañana, ${fTxt(v.e.d)}</b> ` : '<b>Vigente ahora</b> '}<small>${esc(nomF(v.src))}${modoSel() === 'rec' ? ' ⭐' : ''}</small>${explica(v, true)}` : capaDia ? '<small>Sin boletín para mañana con la fuente elegida.</small>' : sinVigHTML(id, modoSel());
    const h = `<div class="almpop"><b>${esc(r.nom || 'Peligro de aludes')}</b> <small>(${esc(NOMID(id))})</small><br>${avisoZona(id)}${cuerpo}${RECUERDA}<button type="button" class="almpopB">Todas las fuentes y la explicación ›</button></div>`;
    const pp = POPA.pp = window.L.popup({maxWidth: 300, autoPanPadding: [20, 60]}).setLatLng(ll).setContent(h).openOn(M);
    setTimeout(() => { const b = pp.getElement() && pp.getElement().querySelector('.almpopB'); if (b) b.onclick = () => { M.closePopup(pp); nbAbre(ll); }; }, 0);
  }
  function leyenda() {
    const M = mapa(), LF = window.L; if (!M || !LF) return; if (ley) { ley.addTo(M); leyTexto(); return; }
    const C = LF.Control.extend({options: {position: 'bottomright'}, onAdd() { const d = LF.DomUtil.create('div', 'leaflet-control almLey'); LF.DomEvent.disableClickPropagation(d); LF.DomEvent.disableScrollPropagation(d); return d; }});
    ley = new C(); ley.addTo(M); leyTexto();
  }
  const leyAb = () => { const v = ls.get('cm-aludes-ley'); return v ? v === '1' : innerWidth > 640; };   // en el móvil, la leyenda empieza plegada
  function leyTexto(k, ku) {
    const d = ley && ley.getContainer && ley.getContainer(); if (!d) return; const d1 = diaMad(1), t = ahora();
    const hayMan = PAQ && Object.values(PAQ.b || {}).some(o => Object.values(o).some(l => l.some(e => e.d === d1 && tms(e.hasta) != null && tms(e.hasta) > t)));
    if (capaDia && !hayMan) capaDia = 0;
    const h = PAQ ? (Date.now() - Date.parse(PAQ.generado)) / 36e5 : 99;
    d.innerHTML = `<button type="button" class="almlx" aria-label="Quitar la capa de aludes" title="Quitar la capa">✕</button><details${leyAb() ? ' open' : ''}><summary><b>⚠️ Peligro de aludes</b> <small style="display:inline">▾</small></summary>`
      + `<select class="almDiaS" aria-label="Día"><option value="0">Vigente ahora</option>${hayMan ? `<option value="1"${capaDia ? ' selected' : ''}>Mañana, ${fTxt(d1)}</option>` : ''}</select> ${selHTML('almFuenteS')}`
      + `<div class="almlc">${[1, 2, 3, 4, 5].map(i => `<span style="background:${NIV[i][2]};color:${NIV[i][3]}" title="${NIV[i][1]}">${i}</span>`).join('')}<span style="background:#cfd8dc;color:#37474f;font-weight:normal" title="Sin nieve o sin nivel">–</span><span class="almlsv" title="Sin boletín vigente (caducado): sin color de riesgo">sin boletín vigente</span></div>`
      + `<small>1 débil · 2 limitado · 3 notable · 4 fuerte · 5 muy fuerte. Si cambia con la altitud se pinta el peor. Toca una zona para la explicación.</small>`
      + (PAQ && !PAQ.temporada ? '<small><b>Fuera de temporada</b>: ningún servicio publica boletín hoy.</small>' : '')
      + (h > 24 ? `<small class="almviejo">Dato de hace más de 24 h${PAQ ? ' (' + fHora(PAQ.generado) + ')' : ''}: puede estar desfasado.</small>` : PAQ ? `<small>Datos de ${fHora(PAQ.generado)}</small>` : '')
      + (ku ? `<small class="almsinvS">⛔ ${ku} microzona${ku > 1 ? 's' : ''} sin boletín vigente (gris discontinuo): el último ha caducado; no se pinta como actual.</small>` : '')
      + (k === 0 ? `<small>${capaDia ? 'Esta fuente no tiene boletín para mañana.' : 'Con esta fuente no hay ningún boletín vigente ahora.'}</small>` : '') + '</details>';
    d.querySelector('.almlx').onclick = () => ponCapa(false);
    const dt = d.querySelector('details'); dt.ontoggle = () => ls.set('cm-aludes-ley', dt.open ? '1' : '0');
    d.querySelector('.almDiaS').onchange = e => { capaDia = +e.target.value; pinta(); };
    enlazaCapa(d);
  }
  // ── v3.58: BOTÓN FIJO ❄️ en el mapa (solo con deportes de nieve en los filtros). Color: peligro máximo de hoy (recomendada por zona)
  // de las microzonas que caen en la pantalla (por su recuadro: aproximado); gris si no hay dato. Al tocarlo, panel de la zona del centro.
  const EXC = {dgt: 'c', sct: 'c', atudem: 'p', snevP: 'p', valdez: 'p', valdesqui: 'p', leitariegos: 'p', baqueira: 'pw', pinilla: 'pw', aramon: 'w', grandvalira: 'w', snevW: 'w', campoo: 'w', navacerrada: 'w'};
  const NIEVE = () => [...document.querySelectorAll('input.act:checked')].some(e => /^[erach]$/.test(e.value)) || !!document.querySelector('input.t[value="n"]:checked, input.t[value="u"]:checked');   // v3.70: también esquí alpino
  let nbC = null, nbB = null, nbP = null, nbT = 0, nbS = null, nbLL = null;
  const mapa = () => { try { return typeof map !== 'undefined' && map && map.getBounds ? map : null; } catch (e) { return null; } };
  let VIS = {x: 0, sv: 0, u: null};
  function maxVis(bb) {   // v3.71: solo boletines VIGENTES; cuenta también las microzonas que solo tienen uno caducado
    VIS = {x: 0, sv: 0, u: null}; if (!PAQ || !ZON) return 0; let x = 0;
    for (const z of ZON) { const b = z[1]; if (b[2] < bb.getWest() || b[0] > bb.getEast() || b[3] < bb.getSouth() || b[1] > bb.getNorth()) continue;
      const v = valor(z[0], 'rec', 0); if (v) { if (v.n > x) x = v.n; continue; }
      const u = ultimo(z[0], 'rec'); if (u) { VIS.sv++; if (!VIS.u || u.k > VIS.u.k) VIS.u = u; } }
    VIS.x = x; return x;
  }
  async function nbColor() {
    const M = mapa(); if (!nbB || !M || nbC.style.display === 'none') return;
    await todo(); const x = maxVis(M.getBounds()), sv = !x && VIS.sv > 0;
    nbB.style.background = x ? NIV[x][2] : sv ? '#eceff1' : '#fff'; nbB.style.color = x ? NIV[x][3] : sv ? '#455a64' : '#123d7a'; nbB.classList.toggle('nbx', !!x || sv);
    nbB.textContent = x ? '❄' + x : sv ? '❄–' : '❄️';
    if (nbS) { nbS.hidden = !sv; nbS.textContent = sv ? 'Sin boletín vigente' : ''; }
    nbB.title = x ? `Aludes y meteo — peligro máximo vigente ahora en lo que ves: ${x} (${NIV[x][1]}). Toca para ver la zona`
      : sv ? `Sin boletín vigente en lo que ves — último: para el ${fTxt(VIS.u.e.d)}, ${VIS.u.e.hasta ? 'caducado (válido hasta ' + fHora(VIS.u.e.hasta) + ')' : 'sin vigencia acreditada'}. Toca para ver la zona` : 'Aludes y meteo de esta zona (sin boletín vigente)';
    nbB.setAttribute('aria-label', nbB.title);
  }
  function nbVer() {
    if (!nbC) return; const on = NIEVE(); nbC.style.display = on ? '' : 'none';
    // v3.91 (Rafael 2026-12-13 01:45): con cualquier actividad de nieve en los filtros, la capa de peligro de aludes se pone SOLA mientras
    // el usuario no la haya tocado nunca (sin valor guardado); si la quita, se respeta su elección.
    if (on && ls.get(LS_C) === null) ponCapa(true);
    if (on) nbColor(); else if (nbP && !nbP.hidden) nbP.hidden = true;
  }
  const lis = (t, ks) => `<b>${t}</b>` + (ks.length ? `<ul class="alml">${ks.map(k => enl(k)).join('')}</ul>` : '<p><small>Sin fuente comprobada para esta zona.</small></p>');
  async function nbAbre(ll) {
    const M = mapa(); if (!M) return abre();
    if (!nbP) {
      nbP = document.createElement('div'); nbP.id = 'nbP'; nbP.hidden = true; nbP.setAttribute('role', 'dialog'); nbP.setAttribute('aria-modal', 'true'); nbP.setAttribute('aria-labelledby', 'nbT');
      nbP.innerHTML = '<div class="almcj"><button type="button" class="almX" aria-label="Cerrar">✕</button><h2 id="nbT">❄️ Nieve en esta zona</h2><div class="nbc"></div></div>';
      document.body.append(nbP);
      const cierra = () => { nbP.hidden = true; }; nbP.querySelector('.almX').onclick = cierra; nbP.addEventListener('click', e => { if (e.target === nbP) cierra(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !nbP.hidden) cierra(); });
    }
    nbP.hidden = false; nbLL = ll && ll.lat != null ? ll : null; const c = nbP.querySelector('.nbc'); c.innerHTML = '<small>Cargando…</small>';
    const t0 = ++nbT; await todo(); if (t0 !== nbT) return;
    const ce = ll && ll.lat != null ? ll : M.getCenter(), la = ce.lat, lo = ce.lng, {z: zk, id} = zonaDe(la, lo, null), z = Z[zk] || Z.eu;
    const x = maxVis(M.getBounds()), ex = z.ex, de = f => ex.filter(k => (EXC[k] || '').includes(f));
    c.innerHTML = `<p class="almz">${ll && ll.lat != null ? 'Punto tocado' : 'Centro del mapa'}: <b>${esc(z.n)}</b><br><small>Mueve el mapa y vuelve a tocar ❄️ para otra zona, o pon la capa y toca una zona.</small></p>`
      + capaBoton() + `<b>Peligro de aludes</b>` + nivelHTML(la, lo, id)
      + (x ? `<p><small>Peligro máximo vigente ahora en lo que ves en pantalla: ${caja(x)}</small></p>` : VIS.sv ? `<p class="almsinv">${sinVigTxt(VIS.u)} <small>(en lo que ves en pantalla)</small></p>` : '') + AVISO
      + bloqueZona(zk, la, lo, id)
      + lis('🚗 Puertos y carreteras', de('c')) + lis('📋 Partes de nieve', de('p')) + lis('📷 Webcams', de('w'))
      + `<b>🆘 Rescate</b><p>${z.t}</p>${vecina(zk, la, lo)}`
      + `<p><button type="button" class="almtodo">❄️ Aludes y meteo: todas las zonas</button></p>`;
    c.querySelector('.almtodo').onclick = () => { nbP.hidden = true; abre(); }; enlazaCapa(c);
  }
  function nbInicia() {
    const M = mapa(), LF = window.L; if (!M || !LF) return;   // ojo: aquí «L» es la tabla de fuentes
    const C = LF.Control.extend({options: {position: 'topright'}, onAdd() {
      const d = LF.DomUtil.create('div', 'leaflet-control nbW'); nbB = LF.DomUtil.create('button', 'nbB', d); nbB.type = 'button'; nbB.textContent = '❄️';
      nbS = LF.DomUtil.create('div', 'nbS', d); nbS.hidden = true; nbS.setAttribute('aria-hidden', 'true');   // v3.71: etiqueta «Sin boletín vigente»
      LF.DomEvent.disableClickPropagation(d); LF.DomEvent.disableScrollPropagation(d); nbB.onclick = () => nbAbre(); return d; }});
    new C().addTo(M); nbC = nbB.parentNode; nbC.style.display = 'none';
    let tm = 0; M.on('moveend', () => { clearTimeout(tm); tm = setTimeout(nbColor, 400); });
    document.addEventListener('change', e => { if (e.target && e.target.matches && e.target.matches('input.act, input.t')) nbVer(); });
    nbVer(); setTimeout(nbVer, 1500); setTimeout(nbVer, 5000);   // la selección guardada se restaura al cargar
    if (capaOn()) ponCapa(true);
  }
  // Fila en el panel de capas («Tipo de actividad»), después de los deportes de nieve: casilla de la capa + selector de fuente
  function filaPanel() {
    const ref = document.querySelector('#dActH') || document.querySelector('#dN'); if (!ref || document.querySelector('.almrow')) return;
    const f = document.createElement('div'); f.className = 'frow almrow';
    f.innerHTML = `<label><input type="checkbox" class="almCapaT almNoSel"> ⚠️ Peligro de aludes (capa de colores)</label>`;
    const g = document.createElement('div'); g.className = 'almrowS'; g.innerHTML = `<small>Fuente: ${selHTML('almFuenteS almNoSel')}</small>`;
    ref.after(f); f.after(g); enlazaCapa(f); enlazaCapa(g);
  }
  // ── Para el filtro «⚠️ Evitar las orientaciones peligrosas del boletín de hoy» (app.js) ──
  // peligro(la, lo) → undefined si el paquete aún no ha cargado; null si ese punto no tiene boletín de hoy; si no, {asp: Set de
  // orientaciones en letras de la web (N, NE, E, SE, S, SO, O, NO), min: cota desde la que vale (m) o null, n: nivel, src: fuente}.
  // Con nivel 1 (débil) no se marca ninguna orientación (asp vacío).
  const PCACHE = new Map();
  function peligro(la, lo) {
    if (!PAQ || !ZON) return undefined; if (ahora() >= CORTE) revisaHora();   // v3.71: la caché vale solo hasta el próximo vencimiento
    const k = la.toFixed(3) + ',' + lo.toFixed(3) + '|' + PAQ.generado + '|' + EPOCA; if (PCACHE.has(k)) return PCACHE.get(k);
    if (PCACHE.size > 20000) PCACHE.clear();
    const id = region(la, lo), v = id && valor(id, 'rec', 0); let r = null;
    if (v) { const a = aspectos(v.e); r = {asp: new Set(v.n >= 2 ? [...a.s].map(x => A2E[x]) : []), min: a.min, n: v.n, src: v.src}; }
    PCACHE.set(k, r); return r; }
  const hayBoletin = () => hayVigente();   // v3.71: ¿hay algún boletín VIGENTE ahora? (antes: «es temporada»)
  // estado(la, lo): para las pruebas y la consola — qué sale ahora en ese punto (vigente, o último caducado)
  const estado = (la, lo) => { const id = region(la, lo), v = id && valor(id, 'rec', 0), u = id && !v ? ultimo(id, 'rec') : null;
    return {id, vigente: v ? {n: v.n, src: v.src, d: v.e.d, hasta: v.e.hasta || null} : null, ultimo: u ? {n: u.n, src: u.src, d: u.e.d, hasta: u.e.hasta || null} : null, epoca: EPOCA, corte: CORTE}; };
  window.cmAludes = {ficha, abre, nieve: nbAbre, peligro, hayBoletin, evalua, estado, capa: ponCapa, carga: () => todo(), gen: () => PAQ ? PAQ.generado + '|' + EPOCA : ''};
  function inicia() {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const b = document.createElement('button'); b.id = 'almBtn'; b.type = 'button'; b.textContent = '❄️ Aludes y meteo de montaña'; b.title = 'Boletines de peligro de aludes y meteo de montaña por zonas'; b.onclick = abre;
    const ancla = document.getElementById('amBtn') || document.getElementById('novP') || document.querySelector('.cabh');
    if (ancla && ancla.parentNode) ancla.parentNode.insertBefore(b, ancla.nextSibling);
    if (location.hash === '#aludes-meteo') abre();
    try { filaPanel(); } catch (e) {}
    try { nbInicia(); } catch (e) {}
    addEventListener('hashchange', () => { if (location.hash === '#aludes-meteo') abre(); });
    addEventListener('cm-aludes', () => { PCACHE.clear(); if (capa) pinta(); else if (ley) leyTexto(); nbColor();
      // v3.71: lo que esté abierto se repinta con la vigencia de AHORA (fichas, panel ❄️, sección general, globo de la capa)
      for (const [uid, a] of FICHAS) { if (document.getElementById(uid)) rellena(uid, a[0], a[1], a[2], a[3]); else FICHAS.delete(uid); }
      if (nbP && !nbP.hidden) nbAbre(nbLL); if (dlg && !dlg.hidden) lista();
      const M = mapa(); if (POPA && POPA.pp && M && M.hasLayer(POPA.pp)) popZona(POPA.id, POPA.ll); });
    programa();
    addEventListener('online', () => paquete(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden) return; revisaHora(); programa(); if (PAQ && Date.now() - paqT > 30 * 60e3) paquete(true); });
    // El paquete se pide al arrancar (es pequeño, ~45 KB) para que el filtro de orientaciones y el botón ❄️ lo tengan; sin conexión, la copia del service worker.
    setTimeout(() => todo(), 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else setTimeout(inicia, 0);
})();
