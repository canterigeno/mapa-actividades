// CanterMaps — i18n.js v4.20 (2026-12-13, tarea traducción — Rafael por voz 13:52 y 13:53)
// IDIOMAS PROPIOS: español (principal), inglés, francés y portugués. Traducciones hechas a mano (lang/en.js, lang/fr.js, lang/pt.js).
//
// CÓMO FUNCIONA (léelo antes de tocar textos):
//  · El código de la web SIGUE ESCRITO EN ESPAÑOL. No hay claves: la clave es el propio texto en español.
//  · Este archivo mira lo que se pinta en la página (texto, placeholder, title, aria-label, alt) y lo cambia por su traducción
//    si está en el diccionario del idioma elegido. Lo que no está, se queda en español (nunca rompe nada).
//  · Para traducir un texto nuevo: añade "texto en español": "traducción" a lang/en.js, lang/fr.js y lang/pt.js.
//      – Trozos variables: {0}, {1}…   p. ej.  "Hay {0} barrancos": "There are {0} canyons"
//      – Negritas, enlaces, etc. dentro de la frase: <1>…</1>, <2>…</2> (en el orden en que aparecen en español);
//        un elemento sin texto (icono, casilla): <1/>
//      – Los emojis y símbolos del principio y los «:», «…», «▾» del final NO van en la clave (se conservan solos).
//  · Dentro del código, si un texto no va a la página (p. ej. texto para compartir): CMI18N.t('Texto en español').
//  · alert(), confirm() y prompt() se traducen solos.
//  · Idioma: localStorage 'cm-lang' → si no, el del navegador (es/en/fr/pt) → si no, español. ?lang=en en la dirección lo cambia.
//  · TEXTOS DE FUERA (descripciones, notas y avisos de las fuentes): NO se traducen aquí. Se marcan con class="cm-ext"
//    (y lang="xx" si se sabe el idioma): se les pone el idioma detectado y, si no coincide con el elegido, un botón «🌐 Traducir»
//    (traductor integrado del navegador si lo hay; si no, abre el Traductor de Google en otra pestaña).
//  · Lo que NO debe tocarse: translate="no" o class="notranslate".
(function () {
  'use strict';
  var V = '4.32.1';
  var LANGS = ['es', 'en', 'fr', 'pt'];
  var NOMBRES = {es: 'Español', en: 'English', fr: 'Français', pt: 'Português'};
  var CLAVE = 'cm-lang';
  var EN_GOOGLE = /\.translate\.goog$/.test(location.hostname);

  function elige() {
    if (EN_GOOGLE) return 'es';   // dentro del proxy del Traductor de Google manda Google
    var l = null;
    try { var q = new URLSearchParams(location.search).get('lang'); if (q && LANGS.indexOf(q) >= 0) { l = q; try { localStorage.setItem(CLAVE, q); } catch (e) {} } } catch (e) {}
    if (!l) { try { l = localStorage.getItem(CLAVE); } catch (e) {} }
    if (LANGS.indexOf(l) < 0) {
      l = null;
      var navs = [];
      try { navs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || '']; } catch (e) {}
      for (var i = 0; i < navs.length && !l; i++) { var b = String(navs[i] || '').toLowerCase().split('-')[0]; if (LANGS.indexOf(b) >= 0) l = b; }
    }
    return l || 'es';
  }

  var LANG = elige();
  var D = null, PAT = [], cache = new Map(), hechos = new Set(), faltan = new Map();
  var RE_PARTE = null, RE_LETRA = null;
  try {
    RE_PARTE = new RegExp('^((?:\\s|<\\d+/>|[^\\p{L}\\p{N}<{«¿¡("\'\\[])*)([\\s\\S]*?)((?:\\s|<\\d+/>|[:▾▸▼►…])*)$', 'u');
    RE_LETRA = new RegExp('\\p{L}{2}', 'u');
  } catch (e) { LANG = 'es'; }

  var API = window.CMI18N = {
    v: V, lang: LANG, langs: LANGS, nombres: NOMBRES, faltan: faltan,
    t: function (s) { var r = trTexto(String(s)); if (r == null) r = String(s); for (var i = 1; i < arguments.length; i++) r = r.split('{' + (i - 1) + '}').join(arguments[i]); return r; },
    pon: function (l) {
      if (LANGS.indexOf(l) < 0) return;
      try { localStorage.setItem(CLAVE, l); } catch (e) {}
      try { if (window.GC && GC.activo && GC.idioma) GC.idioma(l); } catch (e) {}
      try { var u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u.toString()); } } catch (e) {}
      if (l === LANG && !EN_GOOGLE) return;
      location.reload();
    },
    carga: function (l, dic) { if (l !== LANG) return; D = dic; prepara(); arranca(); },
    pintaSelector: pintaSelector, repasa: function (n) { if (D) anda(n || document.documentElement, true); ext(n || document); },
    detecta: detecta, _tr: null, _vetado: null, serie: function (el) { var st = {els: [], n: 0}; return norm(ser(el, st)); }, parte: function (s) { return RE_PARTE ? RE_PARTE.exec(s) : null; }
  };
  window.t = window.t || API.t;

  try { document.documentElement.lang = LANG; } catch (e) {}

  // ---------- diccionario ----------
  function norm(s) { return s.replace(/\s+/g, ' '); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function prepara() {
    PAT = [];
    for (var k in D) {
      if (!Object.prototype.hasOwnProperty.call(D, k) || k.indexOf('{') < 0 || !/\{\d+\}/.test(k)) continue;
      var trozos = k.split(/\{(\d+)\}/), re = '^', orden = [], lit = '', letras = 0;
      for (var i = 0; i < trozos.length; i++) {
        if (i % 2) { orden.push(+trozos[i]); re += '\u0000'; }
        else { re += escRe(trozos[i]); if (trozos[i].length > lit.length) lit = trozos[i]; letras += trozos[i].replace(/<\/?\d+\/?>/g, '').replace(/[^A-Za-zÀ-ÿ]/g, '').length; }
      }
      // patrones con muy poco texto fijo («{0} de {1}»): los huecos solo admiten números, para no tocar nombres propios
      re = re.replace(/\u0000/g, letras < 6 ? '([\\d.,\\s]+%?)' : '([\\s\\S]+?)') + '$';
      try { PAT.push({re: new RegExp(re), orden: orden, lit: lit, tr: D[k], peso: letras}); } catch (e) {}
    }
    PAT.sort(function (a, b) { return b.peso - a.peso; });
  }
  function tiene(k) { return Object.prototype.hasOwnProperty.call(D, k) ? D[k] : null; }
  // traduce un «núcleo» ya normalizado (sin emojis delante ni «:» detrás); null si no se sabe
  function busca(s, prof) {
    var c = cache.get(s); if (c !== undefined) return c;
    var r = tiene(s);
    if (r == null && s.length < 1500) {
      for (var i = 0; i < PAT.length && r == null; i++) {
        var p = PAT[i]; if (p.lit && s.indexOf(p.lit) < 0) continue;
        var m = p.re.exec(s); if (!m) continue;
        r = p.tr;
        for (var j = 0; j < p.orden.length; j++) {
          var a = m[j + 1], ta = (prof || 0) < 3 ? trTexto(a, (prof || 0) + 1) : null;
          r = r.split('{' + p.orden[j] + '}').join(ta == null ? a : ta);
        }
      }
    }
    if (cache.size > 30000) cache.clear();
    cache.set(s, r == null ? null : r);
    if (r == null && !prof && faltan.size < 5000 && RE_LETRA.test(s) && !hechos.has(s)) faltan.set(s, (faltan.get(s) || 0) + 1);
    return r;
  }
  // traduce un texto completo conservando lo de delante (emojis, símbolos, espacios) y lo de detrás («:», «…», «▾»)
  function trTexto(s, prof) {
    if (!D || !s || !RE_LETRA.test(s)) return null;
    var n = norm(s);
    if (hechos.has(n)) return null;
    var m = RE_PARTE.exec(n); if (!m || !m[2]) return null;
    var r = busca(m[2], prof);
    if (r == null) { r = tiene(n.trim()); if (r == null) return null; r = (/^\s/.test(n) ? ' ' : '') + r + (/\s$/.test(n) ? ' ' : ''); apunta(r); return r; }
    r = m[1] + r + m[3]; apunta(r); return r;
  }
  function apunta(r) { if (hechos.size > 60000) hechos.clear(); hechos.add(r); }
  function trLineas(s) {
    if (!D || s == null) return s; s = String(s);
    var r = trTexto(s); if (r != null) return r;
    if (s.indexOf('\n') < 0) return s;
    return s.split('\n').map(function (l) { var x = trTexto(l); return x == null ? l : x; }).join('\n');
  }

  // ---------- la página ----------
  var TRANSP = {B: 1, I: 1, EM: 1, STRONG: 1, A: 1, SPAN: 1, SMALL: 1, CODE: 1, U: 1, SUB: 1, SUP: 1, ABBR: 1, MARK: 1, Q: 1, CITE: 1, FONT: 1, S: 1, BIG: 1, KBD: 1};
  var NO = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1, PRE: 1, NOSCRIPT: 1, TEMPLATE: 1, svg: 1, SVG: 1, CANVAS: 1, IFRAME: 1};
  var ATRIB = ['placeholder', 'title', 'aria-label', 'alt'];
  function vetado(el) {
    if (NO[el.nodeName]) return true;
    if (el.getAttribute('translate') === 'no') return true;
    var c = el.classList; return !!c && (c.contains('notranslate') || c.contains('cm-ext') || c.contains('cm-trb'));
  }
  API._tr = TRANSP; API._vetado = vetado; API._atrib = ATRIB;
  function conTexto(el) { return /\S/.test(el.textContent); }
  function textoDirecto(el) { for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && RE_LETRA.test(c.data)) return true; return false; }
  function ser(el, st) {
    var out = '';
    for (var c = el.firstChild; c; c = c.nextSibling) {
      if (c.nodeType === 3) out += c.data;
      else if (c.nodeType === 1) {
        var i = ++st.n; st.els[i] = c;
        if (TRANSP[c.nodeName] && !vetado(c) && conTexto(c)) out += '<' + i + '>' + ser(c, st) + '</' + i + '>';
        else out += '<' + i + '/>';
      }
    }
    return out;
  }
  function monta(el, st, full) {
    var toks = full.split(/(<\/?\d+\/?>)/), raiz = {el: el, hijos: []}, pila = [raiz], marcos = [raiz], vistos = 0, m;
    for (var i = 0; i < toks.length; i++) {
      var tk = toks[i]; if (!tk) continue;
      var top = pila[pila.length - 1];
      if ((m = /^<(\d+)\/>$/.exec(tk))) { if (!st.els[+m[1]]) return false; top.hijos.push(st.els[+m[1]]); vistos++; }
      else if ((m = /^<(\d+)>$/.exec(tk))) { if (!st.els[+m[1]]) return false; var f = {el: st.els[+m[1]], hijos: [], n: +m[1]}; top.hijos.push(f.el); pila.push(f); marcos.push(f); vistos++; }
      else if ((m = /^<\/(\d+)>$/.exec(tk))) { if (pila.length < 2 || pila[pila.length - 1].n !== +m[1]) return false; pila.pop(); }
      else top.hijos.push(document.createTextNode(tk));
    }
    if (pila.length !== 1 || vistos !== st.n) return false;   // traducción mal formada: no se toca
    for (var k = 0; k < marcos.length; k++) {
      var fr = marcos[k];
      // solo se rehace el interior de los elementos «transparentes» (y de la raíz); los opacos se mueven enteros
      while (fr.el.firstChild) fr.el.removeChild(fr.el.firstChild);
      for (var h = 0; h < fr.hijos.length; h++) fr.el.appendChild(fr.hijos[h]);
    }
    return true;
  }
  function unidad(el) {
    var st = {els: [], n: 0}, crudo = ser(el, st), S = norm(crudo);
    if (el.__cmT === S || hechos.has(S)) return true;
    if (!RE_LETRA.test(S.replace(/<\/?\d+\/?>/g, ''))) return true;
    var r;
    if (st.n === 0) {   // solo texto
      r = trTexto(S); if (r == null) return false;
      var nodos = []; for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) nodos.push(c);
      nodos[0].data = r; for (var i = 1; i < nodos.length; i++) nodos[i].data = '';
      el.__cmT = r; return true;
    }
    var m = RE_PARTE.exec(S); if (!m || !m[2]) return false;
    r = busca(m[2]); if (r == null) return false;
    var full = m[1] + r + m[3];
    if (!monta(el, st, full)) return false;
    var st2 = {els: [], n: 0}, S2 = norm(ser(el, st2)); el.__cmT = S2; apunta(S2);
    return true;
  }
  function atributos(el) {
    for (var i = 0; i < ATRIB.length; i++) {
      var v = el.getAttribute(ATRIB[i]); if (!v) continue;
      var r = trTexto(v); if (r != null && r !== v) el.setAttribute(ATRIB[i], r);
    }
    if (el.nodeName === 'INPUT' && /^(button|submit|reset)$/.test(el.type) && el.value) { var rv = trTexto(el.value); if (rv != null) el.value = rv; }
  }
  // recorre un elemento; hondo = también lo que cuelga de los elementos que no forman parte de la frase
  function anda(el, hondo) {
    if (!el || el.nodeType !== 1) return;
    if (vetado(el)) { if (el.classList && el.classList.contains('cm-ext')) ext1(el); return; }
    atributos(el);
    var hecho = false;
    if (textoDirecto(el)) {
      hecho = unidad(el);
      if (!hecho) {   // la frase entera no está: se intenta trozo a trozo
        var alguno = false;
        for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && RE_LETRA.test(c.data)) { var r = trTexto(c.data); if (r != null) { c.data = r; alguno = true; } }
        if (!alguno) quizaExt(el);   // ni la frase ni sus trozos son nuestros: texto de fuera (o sin traducir) → «🌐 Traducir»
      } else if (el.__cmB) quitaExt(el);
    }
    for (var h = el.firstElementChild; h; h = h.nextElementSibling) {
      var tr = TRANSP[h.nodeName] && !vetado(h);
      if (hecho && tr) { if (hondo) opacos(h); continue; }
      if (hondo || tr) anda(h, hondo);
    }
  }
  function opacos(el) {   // dentro de una frase ya traducida: atributos y lo que cuelgue de elementos opacos
    atributos(el);
    for (var h = el.firstElementChild; h; h = h.nextElementSibling) { if (TRANSP[h.nodeName] && !vetado(h)) opacos(h); else anda(h, true); }
  }
  function raizDe(n) {
    var el = n.nodeType === 1 ? n : n.parentNode;
    while (el && el.nodeType === 1 && TRANSP[el.nodeName] && el.parentNode && el.parentNode.nodeType === 1) el = el.parentNode;
    return el;
  }
  var pend = new Set(), pendH = new Set(), programado = false;
  function procesa() {
    programado = false;
    var a = Array.from(pendH), b = Array.from(pend); pendH.clear(); pend.clear();
    for (var i = 0; i < a.length; i++) if (a[i].isConnected) { try { anda(a[i], true); } catch (e) {} }
    for (var j = 0; j < b.length; j++) if (b[j].isConnected) { try { anda(b[j], false); } catch (e) {} }
  }
  function programa() { if (!programado) { programado = true; Promise.resolve().then(procesa); } }
  function titulo() { try { var r = trTexto(document.title); if (r != null && r !== document.title) document.title = r; } catch (e) {} }
  var arrancado = false;
  function arranca() {
    if (arrancado || !D) return; arrancado = true;
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'childList') {
            for (var j = 0; j < m.addedNodes.length; j++) {
              var n = m.addedNodes[j];
              if (n.nodeType === 1) { if (n.classList && n.classList.contains('cm-trb')) continue; pendH.add(n); var r = raizDe(n); if (r && r !== n) pend.add(r); }
              else if (n.nodeType === 3) { var r2 = raizDe(n); if (r2) pend.add(r2); }
            }
          } else if (m.type === 'characterData') { var r3 = raizDe(m.target); if (r3) pend.add(r3); }
          else if (m.type === 'attributes' && m.target.nodeType === 1 && !vetado(m.target)) atributos(m.target);
        }
        if (pend.size || pendH.size) programa();
      }).observe(document.documentElement, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRIB});
    } catch (e) {}
    anda(document.documentElement, true); titulo();
    document.addEventListener('DOMContentLoaded', function () { anda(document.documentElement, true); titulo(); });
    ['alert', 'confirm', 'prompt'].forEach(function (f) {
      var o = window[f]; if (typeof o !== 'function') return;
      window[f] = function (msg, def) { return f === 'prompt' ? o.call(window, trLineas(msg), def) : o.call(window, trLineas(msg)); };
    });
  }

  // ---------- selector de idioma ----------
  function pintaSelector(caja) {
    if (!caja) return;
    caja.textContent = ''; caja.setAttribute('translate', 'no'); caja.classList.add('cm-idi');
    var ic = document.createElement('span'); ic.textContent = '🌐'; ic.setAttribute('aria-hidden', 'true'); caja.appendChild(ic);
    LANGS.forEach(function (l) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = NOMBRES[l]; b.lang = l; b.setAttribute('data-cm-lang', l);
      if (l === LANG && !EN_GOOGLE) { b.className = 'act'; b.setAttribute('aria-pressed', 'true'); } else b.setAttribute('aria-pressed', 'false');
      b.onclick = function () { if (EN_GOOGLE && typeof window.irIdiomaPropio === 'function') { window.irIdiomaPropio(l); return; } API.pon(l); };
      caja.appendChild(b);
    });
  }
  function selectores() { var cs = document.querySelectorAll('[data-cm-idiomas]'); for (var i = 0; i < cs.length; i++) pintaSelector(cs[i]); }

  // ---------- textos de fuera: idioma y botón «🌐 Traducir» ----------
  var PAL = {
    es: ' el la los las de del que y en un una por con para no se es al lo como más pero sus le ya o este sí porque esta entre cuando muy sin sobre también hasta hay donde desde todo nos durante uno les ni contra otros ese eso ante ellos e esto antes algunos qué unos yo otro otras otra él tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo nosotros mi mis tú te ti tu tus está están hacia río derecha izquierda aparcamiento rápel rápeles después ',
    en: ' the of and to in is you that it he was for on are as with his they at be this have from or one had by but not what all were we when your can said there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look two more go see no way could my than first been call who its now find long down day did get come made may part the canyon rappel left right before after route access parking ',
    fr: ' le la les de des du un une et en que qui dans pour pas au sur ne se ce il est avec son sa ses plus par je tout nous mais ou comme elle été cette aux ont très sans sous peut entre aussi leur être fait deux après avant depuis où vous gauche droite rappel rappels puis jusqu vers chez cet ces dont alors si y on a à ',
    pt: ' o a os as de do da dos das que e em um uma para com não se na no nas nos por mais mas como foi ao ele das tem à seu sua ou ser quando muito há já está eu também só pelo pela até isso ela entre era depois sem mesmo aos ter seus quem nas me esse eles estão você tinha foram essa num nem suas meu às minha têm numa pelos elas rio direita esquerda estacionamento rapel são ',
    it: ' il lo la i gli le di del della dei delle che e in un una per con non si è al da come più ma sono anche su nel nella alla ha questo questa tra fra dopo prima sinistra destra calata calate fino verso dove quando molto senza ogni essere stato ed ',
    de: ' der die das und in den von zu mit sich des auf für ist im dem nicht ein eine als auch es an werden aus er hat dass sie nach wird bei einer um am sind noch wie einem über einen so zum war haben nur oder aber vor zur bis mehr durch man links rechts abseilen dann ',
    ca: ' el la els les de del dels que i en un una per amb no es és al com més però seu seva ja o aquest aquesta entre quan molt sense sobre també fins hi on des tot ens durant dreta esquerra ràpel després abans cap '
  };
  function detecta(txt) {
    var ps = String(txt).toLowerCase().replace(/[^a-zà-ÿ'’]+/g, ' ').split(' ').filter(Boolean); if (ps.length < 4) return '';
    var pt = {}, mejor = '', m1 = 0, m2 = 0;
    for (var l in PAL) { var n = 0; for (var i = 0; i < ps.length && i < 400; i++) if (PAL[l].indexOf(' ' + ps[i] + ' ') >= 0) n++; pt[l] = n; }
    for (var k in pt) { if (pt[k] > m1) { m2 = m1; m1 = pt[k]; mejor = k; } else if (pt[k] > m2) m2 = pt[k]; }
    var total = Math.min(ps.length, 400);
    if (m1 < 3 || m1 < total * 0.18 || m1 < m2 * 1.25) return '';
    return mejor;
  }
  var T_TR = {es: 'Traducir', en: 'Translate', fr: 'Traduire', pt: 'Traduzir'};
  var T_OR = {es: 'Ver original', en: 'Show original', fr: 'Voir l’original', pt: 'Ver original'};
  var T_EN = {es: 'Traduciendo…', en: 'Translating…', fr: 'Traduction…', pt: 'A traduzir…'};
  function ext1(el) {
    try {
      var txt = norm(textoPropio(el)).trim();
      var lg = el.getAttribute('lang');
      if (lg == null) { lg = detecta(txt); el.setAttribute('lang', lg); }   // lang="" = idioma desconocido (no hereda el de la página)
      var base = (lg || '').toLowerCase().split('-')[0];
      var hace = txt.length >= 12 && RE_LETRA && RE_LETRA.test(txt) && base !== LANG && !el.hasAttribute('data-cm-sinbtn');
      var b = el.__cmB;
      if (b && b.isConnected) { if (!hace && !el.__cmO) { b.remove(); el.__cmB = null; } return; }
      if (!hace) return;
      b = document.createElement('button'); b.type = 'button'; b.className = 'cm-trb'; b.setAttribute('translate', 'no');
      b.textContent = '🌐 ' + T_TR[LANG]; b.onclick = function (ev) { ev.preventDefault(); ev.stopPropagation(); traduceExt(el, b); };
      el.__cmB = b;
      el.appendChild(b);
    } catch (e) {}
  }
  // ---- textos de fuera detectados solos: cualquier frase pintada que no es nuestra (no está en el diccionario) y está en otro idioma ----
  var NODO_EXT = {TD: 1, P: 1, DIV: 1, LI: 1, DD: 1, BLOCKQUOTE: 1, SPAN: 1, SMALL: 1, I: 1, EM: 1, FIGCAPTION: 1, Q: 1, CITE: 1};
  var EXCL = 'a,button,label,select,option,h1,h2,summary,[role="menu"],.leaflet-control,.cm-idi,.cm-trb,[translate="no"],.notranslate,.cm-ext,[data-cm-sinbtn]';
  var cacheDet = new Map();
  function detectaC(t) { var r = cacheDet.get(t); if (r === undefined) { r = detecta(t); if (cacheDet.size > 5000) cacheDet.clear(); cacheDet.set(t, r); } return r; }
  function textoPropio(el) {   // texto del elemento sin el botón «Traducir»
    var t = ''; for (var c = el.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) t += c.data; else if (c.nodeType === 1 && !(c.classList && c.classList.contains('cm-trb')) && !NO[c.nodeName]) t += ' ' + textoPropio(c) + ' '; }
    return t;
  }
  function quitaExt(el) { try { if (el.__cmB) el.__cmB.remove(); } catch (e) {} el.__cmB = null; el.__cmX = null; el.__cmO = null; if (el.__cmLa) { el.removeAttribute('lang'); el.__cmLa = 0; } }
  function quizaExt(el) {
    try {
      if (el.__cmO) return;   // traducido por el usuario: se deja
      var txt = norm(textoPropio(el)).trim();
      if (el.__cmB && el.__cmB.parentNode === el) { if (el.__cmX === txt) return; quitaExt(el); }
      if (txt.length < 12 || !NODO_EXT[el.nodeName] || !RE_LETRA || !RE_LETRA.test(txt)) return;
      if (el.closest(EXCL)) return;
      var lg = detectaC(txt);
      var hace = lg ? lg !== LANG : (LANG !== 'es' && txt.length >= 60 && txt.split(' ').length >= 8);
      if (!hace) return;
      var cerca = el.closest('[lang]'), her = cerca ? (cerca.getAttribute('lang') || '').toLowerCase().split('-')[0] : '';
      if (her !== lg) { el.setAttribute('lang', lg); el.__cmLa = 1; }   // lang="" = idioma desconocido (que no herede el de la página)
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cm-trb'; b.setAttribute('translate', 'no');
      b.textContent = '🌐 ' + T_TR[LANG]; b.onclick = function (ev) { ev.preventDefault(); ev.stopPropagation(); traduceExt(el, b); };
      el.__cmB = b; el.__cmX = txt; el.appendChild(b);
    } catch (e) {}
  }
  function repasaExt(raiz) {   // en español no hay diccionario: se miran las frases nuevas por si están en otro idioma
    try {
      if (!raiz || raiz.nodeType !== 1 || !raiz.isConnected) return;
      var w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT, {acceptNode: function (n) { return (NO[n.nodeName] || (n.classList && (n.classList.contains('cm-trb') || n.classList.contains('cm-ext')))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }}), n = raiz;
      while (n) { if (NODO_EXT[n.nodeName] && (n.__cmB || textoDirecto(n))) quizaExt(n); n = w.nextNode(); }
    } catch (e) {}
  }
  API.repasaExt = repasaExt;
  function ext(raiz) { try { var es = (raiz || document).querySelectorAll('.cm-ext'); for (var i = 0; i < es.length; i++) ext1(es[i]); } catch (e) {} }
  function urlGoogle(txt) { return 'https://translate.google.com/?sl=auto&tl=' + LANG + '&text=' + encodeURIComponent(txt.slice(0, 1800)) + '&op=translate'; }
  function nodosTexto(el) { var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = [], n; while ((n = w.nextNode())) if (/\S/.test(n.data) && !(n.parentNode.classList && n.parentNode.classList.contains('cm-trb'))) r.push(n); return r; }
  function traduceExt(el, b) {
    var txt = norm(textoPropio(el)).trim();
    if (el.__cmO) {   // volver al original
      el.__cmO.forEach(function (p) { p[0].data = p[1]; }); el.__cmO = null;
      if (el.__cmL != null) el.setAttribute('lang', el.__cmL); else el.removeAttribute('lang');
      b.textContent = '🌐 ' + T_TR[LANG]; return;
    }
    var abre = function () { try { window.open(urlGoogle(txt), '_blank', 'noopener'); } catch (e) {} };
    var Tr = window.Translator;
    if (!Tr || typeof Tr.create !== 'function') { abre(); return; }
    var origen = (el.getAttribute('lang') || '').toLowerCase().split('-')[0];
    b.disabled = true; b.textContent = '🌐 ' + T_EN[LANG];
    var fin = function () { b.disabled = false; };
    Promise.resolve().then(function () {
      if (origen) return origen;
      var LD = window.LanguageDetector; if (!LD || typeof LD.create !== 'function') throw new Error('sin idioma');
      return LD.create().then(function (d) { return d.detect(txt); }).then(function (r) { if (!r || !r[0] || !r[0].detectedLanguage || r[0].detectedLanguage === 'und') throw new Error('sin idioma'); return r[0].detectedLanguage.split('-')[0]; });
    }).then(function (src) {
      if (src === LANG) throw new Error('mismo idioma');
      var op = {sourceLanguage: src, targetLanguage: LANG};
      var disp = typeof Tr.availability === 'function' ? Tr.availability(op) : Promise.resolve('available');
      return Promise.resolve(disp).then(function (d) { if (d === 'unavailable' || d === 'no') throw new Error('no disponible'); return Tr.create(op); });
    }).then(function (tr) {
      var ns = nodosTexto(el), orig = [], p = Promise.resolve();
      ns.forEach(function (n) {
        p = p.then(function () {
          var d = n.data, a = /^\s*/.exec(d)[0], z = /\s*$/.exec(d)[0];
          return tr.translate(d.trim()).then(function (r) { orig.push([n, d]); n.data = a + r + z; });
        });
      });
      return p.then(function () { el.__cmO = orig; el.__cmL = el.getAttribute('lang'); el.setAttribute('lang', LANG); b.textContent = '↩ ' + T_OR[LANG]; fin(); });
    }).catch(function () { fin(); b.textContent = '🌐 ' + T_TR[LANG]; abre(); });
  }
  API.ext = ext; API.urlGoogle = urlGoogle;

  // ---------- estilos propios ----------
  try {
    var st = document.createElement('style');
    st.textContent = '.cm-idi{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:8px 0}' +
      '.cm-idi button{font:inherit;font-size:14px;padding:6px 10px;border:1px solid #90a4ae;border-radius:16px;background:#fff;color:#263238;cursor:pointer;min-height:36px}' +
      '.cm-idi button.act{background:#1565c0;border-color:#1565c0;color:#fff;font-weight:600}' +
      '.cm-trb{display:inline-block;font:inherit;font-size:12px;line-height:1.2;padding:3px 8px;margin:3px 0 3px 6px;border:1px solid #90a4ae;border-radius:12px;background:#eef5fb;color:#0d47a1;cursor:pointer;vertical-align:baseline;white-space:nowrap}' +
      '.cm-trb[disabled]{opacity:.6;cursor:default}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}

  // observador propio de los textos de fuera (funciona también en español)
  try {
    var pendE = false, toca = false, colaE = new Set();
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (LANG === 'es' || !D) {
          if (m.type === 'characterData') { if (m.target.parentNode && m.target.parentNode.nodeType === 1) colaE.add(m.target.parentNode); }
          else for (var j = 0; j < m.addedNodes.length; j++) { var n = m.addedNodes[j]; if (n.nodeType === 1) { if (!(n.classList && n.classList.contains('cm-trb'))) colaE.add(n); } else if (n.nodeType === 3 && n.parentNode && n.parentNode.nodeType === 1) colaE.add(n.parentNode); }
        }
        if (m.addedNodes && m.addedNodes.length) toca = true;
      }
      if ((toca || colaE.size) && !pendE) { pendE = true; setTimeout(function () { pendE = false; toca = false; ext(document); selectoresNuevos(); var a = Array.from(colaE); colaE.clear(); for (var k = 0; k < a.length; k++) repasaExt(a[k]); }, 80); }
    }).observe(document.documentElement, {subtree: true, childList: true, characterData: true});
  } catch (e) {}
  function selectoresNuevos() { var cs = document.querySelectorAll('[data-cm-idiomas]:not(.cm-idi)'); for (var i = 0; i < cs.length; i++) pintaSelector(cs[i]); }
  document.addEventListener('DOMContentLoaded', function () { selectores(); ext(document); });

  // ---------- carga del diccionario ----------
  if (LANG !== 'es') {
    var src = 'lang/' + LANG + '.js?v=' + V;
    if (document.readyState === 'loading' && document.currentScript && !document.currentScript.async && !document.currentScript.defer) {
      document.write('<script src="' + src + '"><\/script>');   // antes de pintar nada: sin parpadeo en español
    } else {
      var s = document.createElement('script'); s.src = src; (document.head || document.documentElement).appendChild(s);
    }
  }
})();
