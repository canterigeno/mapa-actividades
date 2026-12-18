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
  const que = p.t === 'f' || p.t === 'r' ? gpsQue(p.t) : '';
  return que ? `<div class="pkr">${bt(p.la, p.lo, que)} <button type="button" class="pkmap" data-on="verPk" data-a="${encA(p.id, 'a')}">🗺 Mapa</button></div>` : '';
}
