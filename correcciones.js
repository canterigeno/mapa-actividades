// CORRECCIONES A LOS DATOS (visto bueno del Director 2027-01-01 04:27). Se cargan antes que app.js y se aplican en normal(), que es por
// donde pasan TODOS los puntos (trozos, datos.json de respaldo y sin conexión). Cada línea: id, qué quita (ps = parking de arriba o único,
// pi = parking de abajo, p = parking general de la tabla) o qué pone (pon: campos de la tabla), motivo y fecha.
'use strict';
window.CM_CORRECCIONES = [
  {"id": "C-OSM-0734", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-OSM-0925", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-OSM-1023", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-OSM-1160", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-OSM-1707", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-VI-0028", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "C-VI-0031", "quita": ["ps"], "motivo": "Era el inicio de un track del Espeleoclub Viana, no un aparcamiento: sin vía en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2026-12-31"},
  {"id": "B-IB-0039", "quita": ["pi"], "motivo": "Sin vía a 227 m en OpenStreetMap, ortofoto PNOA ni mapa MTN", "fecha": "2027-01-01"},
  {"id": "B-IB-0796", "quita": ["p", "ps"], "motivo": "Sin vía a 115 m en OpenStreetMap, PNOA ni MTN (solo el sendero GR15)", "fecha": "2027-01-01"},
  {"id": "B-OC-0029", "quita": ["ps"], "motivo": "Mismo punto que B-IB-0796", "fecha": "2027-01-01"},
  {"id": "B-DC-0019", "quita": ["ps"], "motivo": "Sin vía a 111 m en OpenStreetMap, PNOA ni MTN", "fecha": "2027-01-01"},
  {"id": "B-OC-0048", "quita": ["p", "ps"], "motivo": "Vía a 181 m (IGN Francia BD TOPO) y 214 m (OpenStreetMap); nada en PNOA ni MTN", "fecha": "2027-01-01"},
  {"id": "B-IB-0692", "quita": ["p", "ps"], "motivo": "Alias de Cot (B-OC-0048): mismo punto, sin vía", "fecha": "2027-01-01"},
  {"id": "C-WD-1782", "pon": {"m_pr": 12, "_cpr": 12, "desc": "Profundidad 12 m (Wikidata). Desarrollo 35 m (Wikidata). Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2761", "pon": {"m_pr": 45, "_cpr": 45, "desc": "Profundidad 45 m (Wikidata). También citada históricamente como «sima de Los Fusiles». Desarrollo 120 m (Wikidata). Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2765", "pon": {"m_pr": 30, "_cpr": 30, "desc": "Profundidad 30 m (Wikidata). Desarrollo 450 m (Wikidata). cueva española en la Sierra de Urbasa. Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-1632", "pon": {"m_pr": 3, "_cpr": 3, "desc": "Profundidad 3 m (Wikidata). Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2759", "pon": {"m_pr": 30, "_cpr": 30, "desc": "Profundidad 30 m (Wikidata). Sima. Sima en Urbasa. Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2771", "pon": {"m_pr": 107, "_cpr": 107, "desc": "Profundidad 107 m (Wikidata). Desarrollo 572 m (Wikidata). cueva en Eguino, Concejo de Aspárrena, Álava, España. Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2879", "pon": {"m_pr": 45, "_cpr": 45, "desc": "Profundidad 45 m (Wikidata). fosa de la Guerra Civil Española en Navarra. Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada. Visible por E-070 (Rafael 2026-11-26): sima de Wikidata sin datos espeleológicos."}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2894", "pon": {"m_pr": 5, "_cpr": 5, "desc": "Profundidad 5 m (Wikidata). Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada.", "url": "https://www.wikidata.org/wiki/Q16518310 ; https://www.aranzadi.eus/catalogo-espeleologico/ficha/0489"}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
  {"id": "C-WD-2923", "pon": {"m_pr": 5, "_cpr": 5, "desc": "Profundidad 5 m (Wikidata). Coordenadas de Wikidata: comprobar acceso y si está protegida o cerrada.", "url": "https://es.wikipedia.org/wiki/Kiputz_IX"}, "motivo": "Faltaba la profundidad (Wikidata), ya puesta en PRUEBAS", "fecha": "2027-01-01"},
];
