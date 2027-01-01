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
];
