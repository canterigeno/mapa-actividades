// CanterMaps — PARCHE DEL SERVIDOR (Apps Script) para que los avisos de fallo NO SE DUPLIQUEN (v3.59, 2026-12-11, chat CanterMaps arreglo satélite).
// ESTADO: PREPARADO, SIN PUBLICAR. Solo se aplica con el OK de Rafael.
//
// Por qué: el 2026-12-11 entre las 00:25 y las 00:27 llegaron TRES avisos casi iguales de un mismo envío. La web (fallo.js v3.59) manda ahora
// en cada aviso un identificador único en datos.idem ("f-" + UUID), el mismo en los reintentos y si la persona pulsa «Enviar» otra vez.
// Este parche hace que el servidor guarde solo el PRIMERO y a los repetidos les conteste lo mismo ({ok:true, id, repetido:true}).
// No cambia nada más: sin datos.idem (versiones viejas de la web, otras acciones) todo sigue exactamente igual.
//
// CÓMO APLICARLO (2 minutos):
//  1. En el proyecto de Apps Script, en Código.gs, renombra la función actual   function doPost(e)   a   function doPost_sinIdem(e)
//     (solo el nombre; su contenido no se toca).
//  2. Pega este fichero entero como un archivo nuevo del proyecto (p. ej. «fallo-idem.gs») y guarda.
//  3. Implementar → Gestionar implementaciones → editar la implementación actual → Versión: «Nueva versión» → Implementar.
//     (Así la URL /exec NO cambia.)
//  4. Prueba: manda un aviso con 🐞 desde la web de pruebas; debe salir una sola fila en el panel (pestaña «Fallos»).
// Para quitarlo: borra este archivo y devuelve el nombre doPost a la función original.

function doPost(e) {
  var idem = null;
  try {
    var b = JSON.parse(e && e.postData && e.postData.contents || 'null');
    var x = b && b.datos && b.datos.idem;
    if (b && b.a === 'fallo' && typeof x === 'string' && /^f-[A-Za-z0-9_-]{8,64}$/.test(x)) idem = 'idem:' + x;
  } catch (err) { idem = null; }
  if (!idem) return doPost_sinIdem(e);

  var cache = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  // El cerrojo evita que dos copias que llegan a la vez (la lenta y su reintento) se guarden las dos.
  if (!lock.tryLock(25000)) return doPost_sinIdem(e);   // si no se consigue, se comporta como antes (mejor duplicado que perdido)
  try {
    var prev = cache.get(idem) || props.getProperty(idem);
    if (prev) {
      var j = JSON.parse(prev); j.repetido = true;
      return ContentService.createTextOutput(JSON.stringify(j)).setMimeType(ContentService.MimeType.JSON);
    }
    var out = doPost_sinIdem(e), txt = out.getContent();
    try {
      var r = JSON.parse(txt);
      if (r && r.ok) {
        var guarda = JSON.stringify({ok: true, id: r.id || ''});
        cache.put(idem, guarda, 21600);                       // 6 h en caché
        props.setProperty(idem, guarda);                      // y en propiedades (se limpian con limpiaIdemFallos)
      }
    } catch (err2) {}
    return out;
  } finally { lock.releaseLock(); }
}

// Opcional: activador semanal. Cada marca ocupa ~70 bytes (límite de propiedades: 500 KB); si hay más de 2000, se borran todas
// (los reintentos llegan en minutos, así que no hace falta guardarlas mucho tiempo).
function limpiaIdemFallos() {
  var props = PropertiesService.getScriptProperties(), todas = props.getKeys().filter(function (k) { return k.indexOf('idem:') === 0; });
  if (todas.length > 2000) todas.forEach(function (k) { props.deleteProperty(k); });
}
