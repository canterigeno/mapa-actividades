// CanterMaps v3.56 (2026-12-11, chat CanterMaps estado barrancos; encargo de Rafael 2026-12-10 23:25 y 23:28): ESTADO DE LAS FUENTES en la ficha del
// barranco, junto al «🌊 Último estado reportado» de los usuarios. Dos partes, que solo se descargan al abrir la ficha de un barranco:
//  · «Según Descente-Canyon (fecha): caudal …» — estado-barrancos.json (solo datos con fecha y enlace, sin copiar textos; > 2 años = antiguo).
//  · «Caudal orientativo (estación de aforo X, puede no reflejar el barranco)» — caudal/indice.json + caudal/e-<código>.json (CEDEX, Anuario
//    de Aforos), con dos gráficas SVG propias: caudal medio de cada mes (y el último año completo) y caudal medio anual por años.
(function () {
  'use strict';
  const E = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const F = d => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? m[3] + '-' + m[2] + '-' + m[1] : ''; };
  const pide = u => fetch(u, {cache: 'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null);
  let EST = null, CAU = null; const EC = Object.create(null);
  const est = () => EST || (EST = pide('estado-barrancos.json').then(j => j || (EST = null)));
  const cau = () => CAU || (CAU = pide('caudal/indice.json').then(j => j || (CAU = null)));
  const estacion = c => EC[c] || (EC[c] = pide('caudal/e-' + encodeURIComponent(c) + '.json'));
  const SAIH = {'Ebro': 'https://www.saihebro.com/', 'Júcar': 'https://saih.chj.es/', 'Segura': 'https://www.chsegura.es/es/cuenca/redes-de-control/saih/',
    'Guadalquivir': 'https://www.chguadalquivir.es/saih/', 'Tajo': 'https://saihtajo.chtajo.es/', 'Duero': 'https://www.saihduero.es/',
    'Miño-Sil': 'https://saih.chminosil.es/', 'Guadiana': 'https://www.chguadiana.es/', 'Cantábrico': 'https://www.chcantabrico.es/'};
  const MES = Array.from({length: 12}, (_, i) => new Intl.DateTimeFormat(document.documentElement.lang || 'es', {month: 'narrow'}).format(new Date(2026, i, 15)).toUpperCase());
  const n2 = v => v == null ? '—' : (v >= 10 ? v.toFixed(1) : v.toFixed(2)).replace('.', ',');
  // Gráfica de barras: caudal medio de cada mes (ene–dic) + puntos del último año completo
  // v4.76: el traductor de la página no entra en los SVG: sus textos se traducen aquí
  const T_ = (...a) => window.CMI18N ? CMI18N.t(...a) : a[0].replace(/\{(\d)\}/g, (m, i) => a[+i + 1]);
  function gMes(e) {
    const W = 320, H = 130, L = 30, B = 18, T = 8, ult = e.ult && Array.isArray(e.ult.mes) ? e.ult.mes : null;
    const mx = Math.max(...e.mes.filter(v => v != null), ...(ult || []).filter(v => v != null), 0.01), y = v => T + (H - T - B) * (1 - v / mx), bw = (W - L - 4) / 12;
    let s = `<svg class="cgraf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(T_('Caudal medio de cada mes en m³/s'))}">`;
    s += `<line x1="${L}" y1="${H - B}" x2="${W}" y2="${H - B}" class="cgeje"/><text x="${L - 3}" y="${T + 4}" class="cgt" text-anchor="end">${n2(mx)}</text><text x="${L - 3}" y="${H - B}" class="cgt" text-anchor="end">0</text>`;
    e.mes.forEach((v, i) => { const x = L + 2 + i * bw; if (v != null) s += `<rect x="${(x + 1).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${(H - B - y(v)).toFixed(1)}" class="cgbar"><title>${E(T_('{0}: {1} m³/s (media)', MES[i], n2(v)))}</title></rect>`;
      s += `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 5}" class="cgt" text-anchor="middle">${MES[i]}</text>`; });
    if (ult) { const pts = ult.map((v, i) => v == null ? null : [(L + 2 + i * bw + bw / 2).toFixed(1), y(v).toFixed(1)]);
      let d = '', pen = false; pts.forEach(p => { if (!p) { pen = false; return; } d += (pen ? 'L' : 'M') + p[0] + ' ' + p[1]; pen = true; });
      s += `<path d="${d}" class="cgult"/>` + pts.map((p, i) => p ? `<circle cx="${p[0]}" cy="${p[1]}" r="2.4" class="cgultp"><title>${e.ult.a}, ${MES[i]}: ${n2(ult[i])} m³/s</title></circle>` : '').join(''); }
    return s + '</svg>';
  }
  // Gráfica de líneas: caudal medio anual de los años completos + la media
  function gAnual(e) {
    const A = e.anual || []; if (A.length < 2) return '';
    const W = 320, H = 110, L = 30, B = 18, T = 8, a0 = A[0][0], a1 = A[A.length - 1][0], mx = Math.max(...A.map(a => a[1]), 0.01);
    const x = a => L + 2 + (W - L - 8) * (a - a0) / Math.max(1, a1 - a0), y = v => T + (H - T - B) * (1 - v / mx), med = A.reduce((s, a) => s + a[1], 0) / A.length;
    let s = `<svg class="cgraf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(T_('Caudal medio anual en m³/s'))}">`;
    s += `<line x1="${L}" y1="${H - B}" x2="${W}" y2="${H - B}" class="cgeje"/><text x="${L - 3}" y="${T + 4}" class="cgt" text-anchor="end">${n2(mx)}</text><text x="${L - 3}" y="${H - B}" class="cgt" text-anchor="end">0</text>`;
    s += `<line x1="${L}" y1="${y(med).toFixed(1)}" x2="${W}" y2="${y(med).toFixed(1)}" class="cgmed"><title>${E(T_('Media: {0} m³/s', n2(med)))}</title></line>`;
    let d = '', prev = null; for (const [a, v] of A) { d += (prev != null && a - prev === 1 ? 'L' : 'M') + x(a).toFixed(1) + ' ' + y(v).toFixed(1); prev = a; }   // huecos sin línea
    s += `<path d="${d}" class="cgan"/>` + A.map(([a, v]) => `<circle cx="${x(a).toFixed(1)}" cy="${y(v).toFixed(1)}" r="1.8" class="cganp"><title>${a}: ${n2(v)} m³/s</title></circle>`).join('');
    s += `<text x="${L + 2}" y="${H - 5}" class="cgt">${a0}</text><text x="${W - 2}" y="${H - 5}" class="cgt" text-anchor="end">${a1}</text>`;
    return s + '</svg>';
  }
  function caudalHtml(rel, info, e) {
    const saih = SAIH[info.cuenca] || '';
    let h = `<div class="estbc"><b>💧 Caudal orientativo (estación de aforo ${E(info.n)}${info.rio ? ', río ' + E(info.rio) : ''}, puede no reflejar el barranco)</b>`
      + `<small>${E(rel || '')}${rel ? ' · ' : ''}<a href="${E(info.url)}" target="_blank" rel="noopener">ficha de la estación (CEDEX)</a>`
      + (saih ? ` · <a href="${E(saih)}" target="_blank" rel="noopener">dato en tiempo real (SAIH ${E(info.cuenca)})</a>` : '') + `</small>`
      + `<p class="estbav">⚠️ El caudal cambia en horas; consulta y observa antes de entrar.</p>`;
    if (e && Array.isArray(e.mes)) {
      h += `<div class="cgtit">Caudal medio de cada mes (m³/s)${e.ult ? ` <span class="cgley"><i class="cgl1"></i>media <i class="cgl2"></i>${E(e.ult.a)}</span>` : ''}</div>` + gMes(e);
      const an = gAnual(e); if (an) h += `<div class="cgtit">Caudal medio anual (m³/s, años completos) <span class="cgley"><i class="cgl3"></i>media</span></div>` + an;
      h += `<small class="cgpie">Estación ${E(e.id)} ${E(e.n)}${e.rio ? ' (río ' + E(e.rio) + ')' : ''} · datos ${E(e.periodo)} · fuente: <a href="${E(e.url)}" target="_blank" rel="noopener">${E(e.fuente)}</a></small>`;
    }
    return h + '</div>';
  }
  const DCT = {1: 'demasiada agua, impracticable', 2: 'caudal muy alto', 3: 'caudal alto', 4: 'caudal correcto (se puede ir por el agua)', 5: 'poca agua (un hilo)', 6: 'seco'};
  const DOSA = 2 * 365.25 * 864e5;
  function estadoHtml(L) {
    const hoy = Date.now();
    return `<div class="estbs"><b>📋 Estado según las fuentes</b><small>Observaciones con fecha publicadas en otras webs (solo el dato y el enlace). Lo de hace más de 2 años sale como antiguo.</small>`
      + L.map(x => { const viejo = hoy - Date.parse(x.d) > DOSA;
        return `<div class="estb1${viejo ? ' estbold' : ''}">Según <a href="${E(x.u)}" target="_blank" rel="noopener">${E(x.f)}</a> (${F(x.d)})${viejo ? ' <span class="estbant">antiguo</span>' : ''}: <span>${E(x.tx)}</span>${x.sv ? ' <span>(observado sin hacer el descenso)</span>' : ''}</div>`; }).join('') + '</div>';
  }
  function avisosHtml(p) {
    const fr = /Francia/.test(p.cc || ''), pt = /Portugal/.test(p.cc || '');
    const L = fr ? [['https://vigilance.meteofrance.fr/fr', 'Vigilance Météo-France (crues et pluie)'], ['https://www.vigicrues.gouv.fr/', 'Vigicrues']]
      : pt ? [['https://www.ipma.pt/pt/otempo/prev-sam/', 'Avisos do IPMA']]
      : [['https://www.aemet.es/es/eltiempo/prediccion/avisos', 'Avisos de AEMET (lluvia y tormentas)']];
    if (/Cataluña/.test(p.cc || '')) L.push(['https://aca.gencat.cat/ca/laigua/estat-del-medi-hidric/', 'Estado de los ríos (ACA)']);
    return `<small class="estbavi">Antes de ir, mira los avisos oficiales: ${L.map(([u, t]) => `<a href="${E(u)}" target="_blank" rel="noopener">${E(t)}</a>`).join(' · ')}.</small>`;
  }
  window.CM_ESTB = function (p) {
    const el = document.getElementById('estbF'); if (!el || !p || p.t !== 'b' || !p.id) return; const id = p.id;
    Promise.all([est(), cau()]).then(([ej, cj]) => {
      if (!el.isConnected) return;
      const r = ej && ej.b && Object.prototype.hasOwnProperty.call(ej.b, id) ? ej.b[id] : null;
      const L = r && Array.isArray(r.o) && /^\d+$/.test(r.dc || '') ? r.o.filter(o => Array.isArray(o) && DCT[o[1]]).map(o => ({f: 'Descente-Canyon', d: String(o[0]),
        tx: DCT[o[1]], sv: o[2] === 0, u: 'https://www.descente-canyon.com/canyoning/canyon-debit/' + r.dc + '/observations.html'})) : [];
      const c = cj && cj.b && Object.prototype.hasOwnProperty.call(cj.b, id) ? cj.b[id] : null, info = c && cj.e ? cj.e[c.e] : null;
      const pinta = e => { if (!el.isConnected) return;
        el.innerHTML = (L.length ? estadoHtml(L) : '') + (info ? caudalHtml(c.rel, info, e) : '') + avisosHtml(p);
        el.className = 'estb'; const u = el.parentNode && el.parentNode.querySelector('.uest'); if (u && u.nextSibling !== el) u.after(el); };
      if (info) estacion(c.e).then(pinta); else pinta(null);
    });
  };
})();
