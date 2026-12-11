# Encuestas de escalada y barrancos (v3.50): lo que falta en el servidor

2026-12-10 23:55 · chat: CanterMaps encuesta. **Nada de esto está publicado.** El servidor de producción (Apps Script v5.3) no se ha tocado ni se ha cambiado `servidor-config.json`.

## Qué funciona ya, sin tocar el servidor

- Las respuestas viajan dentro del «¿Fuiste?» (`t: "validacion"`, campo `items` JSON): cada item puede llevar `enc = {t: "b"|"z", e: {acc, sal, agua, moj, cau, ins}, fd: "AAAA-MM-DD", d: {…datos propuestos…}}`. Son solo códigos de listas cerradas y, en los parkings, coordenadas. No hay texto libre.
- Comprobado el 2026-12-10 23:32: `?a=leer&t=validacion` devuelve los items tal cual, con sus campos extra (`q`…). Por eso el «Último estado reportado» se leerá de ahí en cuanto llegue la primera respuesta.

## Pendiente (servidor v5.4). Se puede hacer por partes

> **2026-12-11 13:55 · chat paso a estable: el punto 1 queda DESCARTADO.** Decisión de Rafael (13:12): CanterMaps no guarda croquis («no es para eso la web»). Desde la v3.64 la encuesta ya no pide el enlace al croquis y la web borra la cola local `cm-enc-pend-v1` sin enviarla. NO hay que crear el tipo `encuesta` en el servidor. A futuro (cuando funcione info@): contactar con webs externas para que los croquis se guarden en SU web y enlazarlos desde CanterMaps.

1. **Tipo `encuesta` (privado), para el enlace al croquis.** Es texto libre, así que no puede ir en el «¿Fuiste?», que es público. Basta con añadirlo a `servidor-config.json` → `tipos`, sin tocar el .gs:
   ```json
   "encuesta": {"desc": "Croquis propuestos en la encuesta de escalada", "lectura": "privada", "estado_inicial": "pendiente",
     "por_disp_dia": 20, "global_dia": 2000, "otros": "ignorar",
     "campos": {"id": {"t": "texto", "max": 80, "oblig": true}, "k": {"t": "texto", "max": 4}, "n": {"t": "texto", "max": 200},
                "cq": {"t": "texto", "max": 300, "oblig": true}, "app": {"t": "texto", "max": 20}, "fecha": {"t": "texto", "max": 40}}}
   ```
   Comprueba antes que `"lectura": "privada"` y `"estado_inicial": "pendiente"` son los valores que acepta la v5.3, y aplícalo con «panel → g_config_recargar». Hasta entonces, la web guarda los croquis en el móvil (`cm-enc-pend-v1`) y los reintenta sola al arrancar, al enviar y al volver la conexión.
2. **Retirar un estado con «Denunciar».** En la función que asigna `cid` a los comentarios (v5.3), asignar también `ecid = "<id fila>:e<índice>"` a los items que traigan `enc.e`. Además:
   - aceptar ese `ecid` en `a: "denunciar"`, con las mismas reglas que `cid` (una denuncia por dispositivo; con `denuncias_ocultar` se oculta y pasa a «Comentarios para revisar»);
   - quitar `enc.e` de la lectura pública cuando esté oculto.

   La web ya pinta «⚑ Denunciar» junto a cada estado que traiga `ecid` y lo envía con `{a: "denunciar", cid: ecid, t: "validacion"}`.
3. **Validar `enc` en el servidor** (defensa en profundidad):
   - `t` ∈ {b, z};
   - los valores, solo los de las listas de `ENC_Q` en app.js;
   - `fd` con forma de fecha y no futura;
   - las coordenadas `pk_*` numéricas y a menos de 10 km del item;
   - si algo no cuadra, descartar `enc` y conservar el resto del item.

## Cómo publicarlo (cuando Rafael dé el OK)

1. Copia de seguridad del .gs actual (v5.3 desplegado).
2. Pegar los cambios 2 y 3 en el editor de Apps Script → Implementar → Gestionar implementaciones → editar la MISMA implementación → «Versión nueva». Así no cambia la URL.
3. Cambio 1: editar `servidor-config.json` en la web de pruebas → panel → `g_config_recargar`.
4. Probar con `?a=ping` y enviar una encuesta de prueba (id `PRUEBA-BORRAR`).

## Panel

`admin/panel.js` (copia de pruebas) ya enseña en cada «¿Fuiste?» el estado y la propuesta de datos, con «👥 N coinciden» cuando varias personas dicen lo mismo del mismo sitio. Falta:

- copiar ese mismo cambio a `canterigeno/cantermaps-admin` (admin.cantermaps.com), que en esta tarea no se ha subido;

- un botón para aplicar una propuesta de datos a la tabla, que hoy se hace a mano;
- listar los estados con `ecid` en «Comentarios para revisar», que necesita el cambio 2.
