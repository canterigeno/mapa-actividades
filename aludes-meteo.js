// v3.58 (2026-12-11 01:20, chat CanterMaps botón nieve): botón fijo ❄️ en el mapa con panel de la zona visible (ver «BOTÓN FIJO» abajo).
// CanterMaps v3.55 (2026-12-11, chat CanterMaps aludes y meteo): «❄️ Aludes y meteo en esta zona» en las fichas de invierno
// (esquí de travesía, raquetas, alpinismo, crestas, hielo y esquí nórdico) y sección general «Aludes y meteo» (botón del panel, #aludes-meteo).
// - Fuentes por zona ordenadas por fiabilidad (oficial > institucional > modelo automático > comercial); AEMET es UNA fuente más.
//   Todas las URL comprobadas el 2026-12-10 (responden y tienen contenido de la temporada o del día).
// - Nivel de peligro del día (1–5): fichero público de valoraciones máximas por microrregión que agrega EAWS a partir de los boletines
//   oficiales (static.avalanche.report/eaws_bulletins/AAAA-MM-DD/AAAA-MM-DD.ratings.json, CORS abierto). Se pide SOLO al abrir una
//   ficha de invierno o la sección, sin cookies ni referer y sin ningún dato del usuario. Si no hay dato del día, solo enlaces.
// - Microrregiones EAWS (regions.avalanches.org, simplificadas ~550 m) en aludes-zonas.json: el punto de la ficha → su microrregión.
(() => {
  'use strict';
  const RAT = d => `https://static.avalanche.report/eaws_bulletins/${d}/${d}.ratings.json`;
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
    lauegi: ['Centre de Lauegi d\'Aran — boletín de aludes', 'https://lauegi.report/', 'Boletín oficial del Conselh Generau d\'Aran para la Val d\'Aran. Diario en temporada', 'o'],
    aemetCat: ['AEMET — BPA del Pirineo catalán (PDF)', AE + 'BPA_Pirineo_Cat.pdf', 'Boletín de AEMET; diario en campaña (el 10/12/2026 aún mostraba el fin de la campaña anterior)', 'o'],
    aemetNav: ['AEMET — BPA del Pirineo navarro (PDF)', AE + 'BPA_Pirineo_Nav.pdf', 'Único boletín oficial de aludes de Navarra; diario en campaña (el 10/12/2026 aún no había empezado la campaña 2026-27)', 'o'],
    andorra: ['Servei Meteorològic Nacional d\'Andorra — estat de la neu', 'https://www.meteo.ad/estatneu', 'Butlletí oficial del perill d\'allaus de Andorra (3 zonas) y espesores de nieve. Cada 1–2 días', 'o'],
    mfPyr: ['Météo-France — BERA Pirineos (por macizo)', 'https://meteofrance.com/meteo-montagne/pyrenees/risques-avalanche', 'Boletín oficial francés de riesgo de aludes; elige el macizo en la página. Diario (~16 h)', 'o'],
    mfAlpN: ['Météo-France — BERA Alpes del Norte', 'https://meteofrance.com/meteo-montagne/alpes-du-nord/risques-avalanche', 'Boletín oficial por macizo (elige el macizo en la página). Diario', 'o'],
    mfAlpS: ['Météo-France — BERA Alpes del Sur', 'https://meteofrance.com/meteo-montagne/alpes-du-sud/risques-avalanche', 'Boletín oficial por macizo (elige el macizo en la página). Diario', 'o'],
    aemetPicos: ['AEMET — BPA del P. N. de los Picos de Europa (PDF)', AE + 'BPA_PN_Picos_Europa.pdf', 'Único boletín oficial de aludes de Picos; semanal en campaña (el 10/12/2026 aún no había empezado la de 2026-27)', 'o'],
    aemetCordel: ['AEMET — BPA Sierras del Cordel y Peña Labra (PDF)', AE + 'BPA_sierra_Cordel_PLabra.pdf', 'Solo Alto Campoo y alrededores; semanal en campaña (el 10/12/2026 aún no había empezado)', 'o'],
    aemetGuad: ['AEMET — BPA del P. N. de la Sierra de Guadarrama (PDF)', AE + 'BPA_PN_Guadarrama.pdf', 'Único boletín oficial de aludes de Guadarrama; semanal en campaña (el 10/12/2026 aún no había empezado)', 'o'],
    aemetBPA: ['AEMET — todos los boletines de peligro de aludes', 'https://www.aemet.es/es/eltiempo/prediccion/montana/boletin_peligro_aludes', 'Índice de los PDF de AEMET por zona', 'o'],
    slf: ['SLF — boletín de aludes de Suiza', 'https://www.slf.ch/en/avalanche-bulletin-and-snow-situation/', 'Boletín oficial nacional; dos veces al día (8 h y 17 h)', 'o'],
    whiterisk: ['WhiteRisk (SLF)', 'https://whiterisk.ch/en/conditions', 'Boletín, condiciones y planificación de rutas del SLF', 'o'],
    euregio: ['Euregio avalanche.report (Tirol, Südtirol, Trentino)', 'https://avalanche.report/', 'Boletín oficial transfronterizo; a las 17 h con actualización a las 8 h', 'o'],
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
  const zonaDeId = id => /^ES-AR/.test(id) ? 'arag' : /^ES-CT-L/.test(id) ? 'aran' : /^ES-CT/.test(id) ? 'cat' : /^AD/.test(id) ? 'and' : id === 'ES-NA' ? 'nav' : id === 'ES-PE' ? 'picos' : id === 'ES-CL' ? 'cant' : id === 'ES-GU' ? 'guad'
    : /^FR-(6[4-9]|7\d)/.test(id) ? 'fpyr' : /^FR-4[01]$/.test(id) ? 'fcor' : /^FR/.test(id) ? 'falp' : /^CH/.test(id) ? 'ch' : /^(AT-07|IT-32)/.test(id) ? 'eur' : /^AT/.test(id) ? 'at' : /^DE/.test(id) ? 'de' : /^IT/.test(id) ? 'it' : 'eu';
  // Sin microrregión EAWS: por cajas (lat, lon)
  const CAJAS = [['picos', 43.05, 43.35, -5.2, -4.5], ['nav', 42.7, 43.25, -1.9, -0.72], ['arag', 42.3, 42.95, -0.72, 0.75], ['aran', 42.6, 42.9, 0.6, 1.0], ['and', 42.42, 42.66, 1.4, 1.79], ['cat', 41.9, 42.9, 0.6, 3.3],
    ['cant', 42.6, 43.45, -7.4, -3.3], ['guad', 40.6, 41.3, -4.4, -3.2], ['gred', 40.0, 40.55, -5.95, -4.55], ['snev', 36.85, 37.3, -3.8, -2.55],
    ['iber', 41.3, 42.4, -3.7, -1.4], ['iber', 39.8, 40.6, -1.4, -0.2], ['fpyr', 42.4, 43.3, -1.9, 3.2], ['es', 35.9, 43.9, -9.5, 3.4]];
  const NOMID = id => id.replace(/^(ES-AR|ES-CT-L|ES-CT|AD|FR)-/, '$1 ');
  let ZON = null, zonP = null; const RATS = {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const diaMad = (dd = 0) => { const d = new Date(Date.now() + dd * 864e5); try { return new Intl.DateTimeFormat('en-CA', {timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'}).format(d); } catch (e) { return d.toISOString().slice(0, 10); } };
  const fTxt = d => { const p = d.split('-'); const dd = new Date(+p[0], +p[1] - 1, +p[2]); return ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'][dd.getDay()] + ' ' + p[2] + '/' + p[1]; };
  const opc = {credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache', mode: 'cors'};
  function ratings(d) {
    // v3.63 (revisión Codex): un fallo no se queda guardado: se borra RATS[d] y se reintenta al reabrir el panel o al volver la conexión
    if (!RATS[d]) { const p = RATS[d] = fetch(RAT(d), opc).then(r => r.ok ? r.json() : null).then(j => j && j.maxDangerRatings || null).catch(() => null)
      .then(v => { if (v == null && RATS[d] === p) delete RATS[d]; return v; }); }
    return RATS[d];
  }
  function zonas() {   // v3.63: tras un fallo ZON queda [] para este momento pero zonP se borra: la siguiente llamada lo vuelve a intentar
    if (!zonP) { const p = zonP = fetch('aludes-zonas.json?v=3.55').then(r => r.ok ? r.json() : null).catch(() => null)
      .then(j => { if (j && j.z) return (ZON = j.z); if (zonP === p) zonP = null; return (ZON = ZON && ZON.length ? ZON : []); }); }
    return zonP; }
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
  const chip = t => `<span class="almt" style="background:${TIPO[t][1]}">${TIPO[t][0]}</span>`;
  const enl = (k, la, lo) => { const x = Array.isArray(k) ? (k[0] ? L.aemetM(k[0], k[1]) : ['AEMET — predicción de montaña', 'https://www.aemet.es/es/eltiempo/prediccion/montana', 'Predicción oficial por zonas de montaña de España', 'o']) : L[k]; return x ? `<li><a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a> ${chip(x[3])}<br><small>${esc(x[2])}</small></li>` : ''; };
  const modelos = (la, lo) => la == null ? '' : [['Windy — mapas de modelos (ECMWF, GFS, ICON) en este punto', `https://www.windy.com/${la.toFixed(3)}/${lo.toFixed(3)}`, 'Viento, nieve, isoceros y nubes hora a hora; útil para comparar modelos'],
    ['yr.no (MET Norway) — este punto', `https://www.yr.no/en/forecast/daily-table/${la.toFixed(3)},${lo.toFixed(3)}`, 'Predicción automática por punto, a 10 días']].map(x => `<li><a href="${esc(x[1])}" target="_blank" rel="noopener noreferrer">${esc(x[0])}</a> ${chip('m')}<br><small>${esc(x[2])}</small></li>`).join('');
  const caja = (n, sub) => n && NIV[n] ? `<span class="almn" style="background:${NIV[n][2]};color:${NIV[n][3]}" title="Peligro ${NIV[n][0]} — ${NIV[n][1]} (escala europea 1–5)">${NIV[n][0]} · ${NIV[n][1]}</span>${sub || ''}` : '';
  function nivelTxt(m, id) {
    if (!m || !id) return null; const v = m[id]; if (!v) return null;
    const hi = m[id + ':high'], lo = m[id + ':low'], am = m[id + ':am'], pm = m[id + ':pm'];
    let s = '';
    if (hi && lo && hi !== lo) s += ` <small>(cota alta ${hi}, baja ${lo})</small>`;
    if (am && pm && am !== pm) s += ` <small>(mañana ${am}, tarde ${pm})</small>`;
    return caja(v, s);
  }
  const AVISO = '<p class="almav">⚠️ Consulta siempre el boletín oficial completo antes de salir; el nivel puede cambiar a lo largo del día.</p>';
  function bloqueZona(zk, la, lo, id) {
    const z = Z[zk] || Z.eu, al = z.al.map(k => enl(k)).join('') + `<li><a href="${EAWS[1]}" target="_blank" rel="noopener noreferrer">${esc(EAWS[0])}</a> ${chip('i')}<br><small>${esc(EAWS[2])}</small></li>`;
    const pp = la != null ? [la, lo] : z.p;
    return `${z.nota ? `<p class="almnota">${esc(z.nota)}</p>` : ''}<b>Peligro de aludes</b><ol class="alml">${al}</ol>`
      + `<b>Meteo de montaña</b><ol class="alml">${z.me.map(k => enl(k)).join('')}${pp ? modelos(pp[0], pp[1]) : ''}</ol>`
      + `<details class="almx"><summary>Carreteras, partes de nieve, webcams y emergencias</summary><ul class="alml">${z.ex.map(k => enl(k)).join('')}</ul><p>${z.t}</p></details>`;
  }
  // ── Ficha ──
  let n = 0;
  function ficha(la, lo, cc) {
    if (la == null || lo == null) return '';
    const uid = 'alm' + (++n);
    setTimeout(() => rellena(uid, +la, +lo, cc), 0);
    return `<div class="alm" id="${uid}"><b>❄️ Aludes y meteo en esta zona</b><div class="almc"><small>Cargando las fuentes de la zona…</small></div></div>`;
  }
  // Cerca de la frontera del Pirineo, las microrregiones de un país pueden pasar la raya: se añaden también las fuentes de la zona vecina.
  const PIR = ['nav', 'arag', 'cat', 'aran', 'and', 'fpyr'];
  function vecina(zk, la, lo) {
    if (!PIR.includes(zk)) return ''; const c = CAJAS.find(c => la >= c[1] && la <= c[2] && lo >= c[3] && lo <= c[4]); const zb = c && c[0];
    return zb && zb !== zk && PIR.includes(zb) ? `<details class="almx"><summary>Zona vecina: ${esc(Z[zb].n)} (fuentes)</summary>${bloqueZona(zb, la, lo, null)}</details>` : '';
  }
  async function rellena(uid, la, lo, cc) {
    await zonas(); const el = document.getElementById(uid); if (!el) return;
    const {z: zk, id} = zonaDe(la, lo, cc), z = Z[zk] || Z.eu;
    const c = el.querySelector('.almc');
    c.innerHTML = `<p class="almz">Zona: <b>${esc(z.n)}</b>${id ? ` <small>(microzona EAWS ${esc(NOMID(id))})</small>` : ''}</p><div class="almd"></div>${AVISO}${bloqueZona(zk, la, lo, id)}${vecina(zk, la, lo)}<p><button type="button" class="almtodo">Todas las zonas: aludes y meteo ›</button></p>`;
    c.querySelector('.almtodo').onclick = abre;
    if (!id) { c.querySelector('.almd').innerHTML = `<small>${z.al.length ? 'Nivel del día: no se publica en datos abiertos para esta zona; míralo en el boletín.' : 'Sin boletín oficial de aludes en esta zona.'}</small>`; return; }
    const d0 = diaMad(0), d1 = diaMad(1);
    c.querySelector('.almd').innerHTML = '<small>Buscando el nivel del día…</small>';
    const [m0, m1] = await Promise.all([ratings(d0), ratings(d1)]);
    const h = nivelTxt(m0, id), t = nivelTxt(m1, id), ofi = z.al[0] && L[z.al[0]];
    const e2 = document.getElementById(uid); if (!e2) return; const dd = e2.querySelector('.almd');
    dd.innerHTML = h || t ? `<div class="almdia">${h ? `<div>Hoy, ${fTxt(d0)}: ${h}</div>` : `<div><small>Hoy, ${fTxt(d0)}: sin dato</small></div>`}${t ? `<div>Mañana, ${fTxt(d1)}: ${t}</div>` : ''}</div>`
      + `<small>Peligro máximo de la microzona según el boletín oficial${ofi ? ` (<a href="${esc(ofi[1])}" target="_blank" rel="noopener noreferrer">${esc(ofi[0])}</a>, léelo entero)` : ''}, tomado de los datos abiertos de EAWS.</small>`
      : `<small>Hoy no hay nivel publicado en los datos abiertos para esta microzona (fuera de temporada o boletín sin emitir): mira el boletín oficial.</small>`;
  }
  // ── Sección general ──
  const css = `.alm{margin:8px 0;padding:8px 10px;border:1px solid #7fa7d9;border-left:5px solid #2f6fd0;border-radius:6px;background:#f3f8ff;overflow-wrap:anywhere}
.alm .almz{margin:4px 0}.alm ol.alml,.alm ul.alml,#almD ol.alml,#almD ul.alml{margin:2px 0 6px;padding-left:20px}.alml li{margin:3px 0}
.almt{display:inline-block;color:#fff;border-radius:8px;padding:0 6px;font-size:.72em;vertical-align:middle}
.almn{display:inline-block;border:1px solid #555;border-radius:4px;padding:0 6px;font-weight:bold}
.almav{margin:6px 0;padding:5px 8px;background:#fff3e0;border:1px solid #e65100;border-radius:6px;font-weight:bold;font-size:.9em}
.almnota{margin:4px 0;font-size:.9em;color:#8a2c00}.almdia div{margin:2px 0}.almx summary{cursor:pointer}.almtodo{font-size:.9em}
#almD{position:fixed;inset:0;z-index:4000;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;overflow:auto}
#almD[hidden]{display:none}#almD .almcj{background:#fff;color:#222;width:min(760px,100%);min-height:100%;padding:12px 16px 24px;box-sizing:border-box}
@media(min-width:800px){#almD .almcj{min-height:auto;margin:24px 0;border-radius:10px}}
#almD h2{margin:4px 0 6px;font-size:1.25em}#almD .almX{float:right;font-size:1.2em;padding:4px 10px}
#almD details.almzz{border-top:1px solid #ddd;padding:4px 0}#almD details.almzz>summary{cursor:pointer;font-weight:bold;padding:5px 0}
#almD .almley span{margin-right:4px}
#almBtn{display:block;width:100%;margin:6px 0;padding:7px 10px;text-align:left;background:#e8f1ff;border:1px solid #2f6fd0;color:#123d7a;border-radius:8px;font-weight:bold;cursor:pointer}
@media(prefers-color-scheme:dark){.alm{background:#16233a;border-color:#3b5f99}#almD .almcj{background:#1e1e1e;color:#eee}.almav{background:#3a2200}.almnota{color:#ffb74d}#almBtn{background:#16233a;color:#cfe0ff}}
.nbW{margin-top:6px!important}.nbB{width:40px;height:40px;margin:0;padding:0;font-size:19px;line-height:1;font-weight:bold;border-radius:8px;border:2px solid #0003;background:#fff;color:#123d7a;box-shadow:0 1px 5px #0004;cursor:pointer}
.nbB.nbx{font-size:15px;border-color:#0006}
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
<p class="almley"><small>Escala europea de peligro: ${[1, 2, 3, 4, 5].map(i => caja(i)).join(' ')}</small></p><div class="almlista"><small>Cargando el nivel del día…</small></div>
<p><small>El nivel del día es el <b>máximo</b> de las microzonas de cada zona, de los datos abiertos de EAWS (que recogen los boletines oficiales). Se pide sin cookies ni ningún dato tuyo. Si no hay dato, no se inventa: abre el boletín.</small></p></div>`;
      document.body.append(dlg);
      const cierra = () => { dlg.hidden = true; if (location.hash === '#aludes-meteo') try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} };
      dlg.querySelector('.almX').onclick = cierra; dlg.addEventListener('click', e => { if (e.target === dlg) cierra(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) cierra(); });
    }
    dlg.hidden = false; if (location.hash !== '#aludes-meteo') try { history.replaceState(null, '', '#aludes-meteo'); } catch (e) {}
    lista();
  }
  async function lista() {
    const d0 = diaMad(0), [m0, m1] = await Promise.all([ratings(d0), ratings(diaMad(1))]);
    const rango = (m, zk) => { if (!m) return null; let a = 9, b = 0, k = 0; for (const id in m) { if (id.includes(':') || zonaDeId(id) !== zk || !m[id]) continue; k++; a = Math.min(a, m[id]); b = Math.max(b, m[id]); } return k ? [a, b, k] : null; };
    const txt = (r, et) => r ? `${et}: ${r[0] === r[1] ? caja(r[1]) : caja(r[0]) + ' a ' + caja(r[1])} <small>(${r[2]} microzona${r[2] > 1 ? 's' : ''})</small>` : '';
    const html = ORDEN.map(zk => { const z = Z[zk], r0 = rango(m0, zk), r1 = rango(m1, zk);
      const niv = r0 || r1 ? `<div class="almdia">${r0 ? `<div>${txt(r0, 'Hoy, ' + fTxt(d0))}</div>` : ''}${r1 ? `<div>${txt(r1, 'Mañana')}</div>` : ''}</div>` : `<small>${z.al.length ? 'Sin nivel en datos abiertos hoy: mira el boletín.' : 'Sin boletín oficial de aludes.'}</small>`;
      return `<details class="almzz"><summary>${esc(z.n)} ${r0 ? caja(r0[1]) : ''}</summary>${niv}${bloqueZona(zk, null, null, null)}</details>`; }).join('');
    const l = dlg.querySelector('.almlista'); l.innerHTML = html;
  }
  // ── v3.58 (2026-12-11, chat CanterMaps botón nieve; encargo de Rafael 2026-12-11 00:33): BOTÓN FIJO ❄️ en el mapa ──
  // Solo sale con algún deporte de nieve en los filtros (esquí de travesía, raquetas, alpinismo, crestas, hielo o esquí nórdico).
  // Color: peligro MÁXIMO de hoy de las microzonas EAWS que caen en la pantalla (por su recuadro: aproximado); gris si no hay dato.
  // Al tocarlo, panel con la zona del CENTRO del mapa: nivel del día con fecha y boletín, meteo, carreteras, partes, webcams y rescate.
  // Reutiliza Z, L y bloqueZona; no pide nada más que lo que ya pedía la sección (ratings del día y aludes-zonas.json), sin cookies.
  const EXC = {dgt: 'c', sct: 'c', atudem: 'p', snevP: 'p', valdez: 'p', valdesqui: 'p', leitariegos: 'p', baqueira: 'pw', pinilla: 'pw', aramon: 'w', grandvalira: 'w', snevW: 'w', campoo: 'w', navacerrada: 'w'};
  const NIEVE = () => [...document.querySelectorAll('input.act:checked')].some(e => /^[erach]$/.test(e.value)) || !!document.querySelector('input.t[value="n"]:checked');
  let nbC = null, nbB = null, nbP = null, nbT = 0;
  const mapa = () => { try { return typeof map !== 'undefined' && map && map.getBounds ? map : null; } catch (e) { return null; } };
  function maxVis(m, bb) {
    if (!m || !ZON) return 0; let x = 0;
    for (const z of ZON) { const b = z[1], v = m[z[0]]; if (!v || v <= x) continue;
      if (b[2] < bb.getWest() || b[0] > bb.getEast() || b[3] < bb.getSouth() || b[1] > bb.getNorth()) continue; x = v; }
    return x;
  }
  async function nbColor() {
    const M = mapa(); if (!nbB || !M || nbC.style.display === 'none') return;
    await zonas(); const m = await ratings(diaMad(0)), x = maxVis(m, M.getBounds());
    nbB.style.background = x ? NIV[x][2] : '#fff'; nbB.style.color = x ? NIV[x][3] : '#123d7a'; nbB.classList.toggle('nbx', !!x);
    nbB.textContent = x ? '❄' + x : '❄️';
    nbB.title = x ? `Aludes y meteo — peligro máximo hoy en lo que ves: ${x} (${NIV[x][1]}). Toca para ver la zona` : 'Aludes y meteo de esta zona (sin nivel del día en datos abiertos)';
    nbB.setAttribute('aria-label', nbB.title);
  }
  function nbVer() {
    if (!nbC) return; const on = NIEVE(); nbC.style.display = on ? '' : 'none';
    if (on) nbColor(); else if (nbP && !nbP.hidden) nbP.hidden = true;
  }
  const lis = (t, ks) => `<b>${t}</b>` + (ks.length ? `<ul class="alml">${ks.map(k => enl(k)).join('')}</ul>` : '<p><small>Sin fuente comprobada para esta zona.</small></p>');
  async function nbAbre() {
    const M = mapa(); if (!M) return abre();
    if (!nbP) {
      nbP = document.createElement('div'); nbP.id = 'nbP'; nbP.hidden = true; nbP.setAttribute('role', 'dialog'); nbP.setAttribute('aria-modal', 'true'); nbP.setAttribute('aria-labelledby', 'nbT');
      nbP.innerHTML = '<div class="almcj"><button type="button" class="almX" aria-label="Cerrar">✕</button><h2 id="nbT">❄️ Nieve en esta zona</h2><div class="nbc"></div></div>';
      document.body.append(nbP);
      const cierra = () => { nbP.hidden = true; }; nbP.querySelector('.almX').onclick = cierra; nbP.addEventListener('click', e => { if (e.target === nbP) cierra(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !nbP.hidden) cierra(); });
    }
    nbP.hidden = false; const c = nbP.querySelector('.nbc'); c.innerHTML = '<small>Cargando…</small>';
    await zonas(); const ce = M.getCenter(), la = ce.lat, lo = ce.lng, {z: zk, id} = zonaDe(la, lo, null), z = Z[zk] || Z.eu, t0 = ++nbT;
    const d0 = diaMad(0), d1 = diaMad(1), [m0, m1] = await Promise.all([ratings(d0), ratings(d1)]); if (t0 !== nbT) return;
    const ofi = z.al[0] && L[z.al[0]], h = nivelTxt(m0, id), t = nivelTxt(m1, id), x = maxVis(m0, M.getBounds());
    const niv = (h || t ? `<div class="almdia">${h ? `<div>Hoy, ${fTxt(d0)}: ${h}</div>` : `<div><small>Hoy, ${fTxt(d0)}: sin dato</small></div>`}${t ? `<div>Mañana, ${fTxt(d1)}: ${t}</div>` : ''}</div>`
        : `<p><small>${id ? `Hoy (${fTxt(d0)}) no hay nivel publicado en los datos abiertos para esta microzona: mira el boletín oficial.` : z.al.length ? 'El nivel del día de esta zona no se publica en datos abiertos: míralo en el boletín oficial.' : 'Esta zona no tiene boletín oficial de peligro de aludes.'}</small></p>`)
      + (x ? `<p><small>Peligro máximo hoy (${fTxt(d0)}) en lo que ves en pantalla: ${caja(x)}</small></p>` : '')
      + (ofi ? `<p><small>Boletín oficial: <a href="${esc(ofi[1])}" target="_blank" rel="noopener noreferrer">${esc(ofi[0])}</a>${h || t || x ? ' — nivel tomado de los datos abiertos de EAWS, que recogen los boletines oficiales' : ''}.</small></p>` : '');
    const ex = z.ex, de = f => ex.filter(k => (EXC[k] || '').includes(f));
    c.innerHTML = `<p class="almz">Centro del mapa: <b>${esc(z.n)}</b>${id ? ` <small>(microzona EAWS ${esc(NOMID(id))})</small>` : ''}<br><small>Mueve el mapa y vuelve a tocar ❄️ para otra zona.</small></p>`
      + `<p class="almav">⚠️ Consulta siempre el boletín oficial completo antes de salir; el nivel puede cambiar a lo largo del día.</p>`
      + (z.nota ? `<p class="almnota">${esc(z.nota)}</p>` : '') + `<b>Peligro de aludes del día</b>${niv}`
      + `<b>Boletines de aludes</b><ol class="alml">${z.al.map(k => enl(k)).join('')}<li><a href="${EAWS[1]}" target="_blank" rel="noopener noreferrer">${esc(EAWS[0])}</a> ${chip('i')}<br><small>${esc(EAWS[2])}</small></li></ol>`
      + `<b>Meteo de montaña</b><ol class="alml">${z.me.map(k => enl(k)).join('')}${modelos(la, lo)}</ol>`
      + lis('🚗 Puertos y carreteras', de('c')) + lis('📋 Partes de nieve', de('p')) + lis('📷 Webcams', de('w'))
      + `<b>🆘 Rescate</b><p>${z.t}</p>${vecina(zk, la, lo)}`
      + `<p><button type="button" class="almtodo">❄️ Aludes y meteo: todas las zonas</button></p>`;
    c.querySelector('.almtodo').onclick = () => { nbP.hidden = true; abre(); };
  }
  function nbInicia() {
    const M = mapa(), LF = window.L; if (!M || !LF) return;   // ojo: aquí «L» es la tabla de fuentes
    const C = LF.Control.extend({options: {position: 'topright'}, onAdd() {
      const d = LF.DomUtil.create('div', 'leaflet-control nbW'); nbB = LF.DomUtil.create('button', 'nbB', d); nbB.type = 'button'; nbB.textContent = '❄️';
      LF.DomEvent.disableClickPropagation(d); LF.DomEvent.disableScrollPropagation(d); nbB.onclick = nbAbre; return d; }});
    new C().addTo(M); nbC = nbB.parentNode; nbC.style.display = 'none';
    let tm = 0; M.on('moveend', () => { clearTimeout(tm); tm = setTimeout(nbColor, 400); });
    document.addEventListener('change', e => { if (e.target && e.target.matches && e.target.matches('input.act, input.t')) nbVer(); });
    nbVer(); setTimeout(nbVer, 1500); setTimeout(nbVer, 5000);   // la selección guardada se restaura al cargar
  }
  window.cmAludes = {ficha, abre, nieve: nbAbre};
  function inicia() {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const b = document.createElement('button'); b.id = 'almBtn'; b.type = 'button'; b.textContent = '❄️ Aludes y meteo de montaña'; b.title = 'Boletines de peligro de aludes y meteo de montaña por zonas'; b.onclick = abre;
    const ancla = document.getElementById('amBtn') || document.getElementById('novP') || document.querySelector('.cabh');
    if (ancla && ancla.parentNode) ancla.parentNode.insertBefore(b, ancla.nextSibling);
    if (location.hash === '#aludes-meteo') abre();
    try { nbInicia(); } catch (e) {}
    addEventListener('hashchange', () => { if (location.hash === '#aludes-meteo') abre(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else setTimeout(inicia, 0);
})();
