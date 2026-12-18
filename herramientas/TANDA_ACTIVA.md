# Tanda de pruebas ACTIVA (J2, 2026-12-18, piloto 2)
Criterio de aceptación de las ferratas = v5. `prueba_ferratas_v3_gps.py` y `prueba_ferratas_v4_cierres.py` pasan a `historial/` (no se borran; ya NO son criterio).
Activas: `prueba_ferratas_v5_cierres.py` (casos fijos) y `prueba_junta_v5_aceptacion.py` (las 368 ferratas: cierre dentro/fuera de fecha, cierre conserva pin y GPS, parking e inicio como destinos distintos).
Madeira/pernocta: `prueba_pernocta_madeira.js` (carga inicial, controles y ficha; modos trozos y respaldo; se repite 20 veces).
Solo prueban: ni datos, ni app.js, ni index.html, ni sw.js.
