// «Gracias» a quien avisa (Rafael, 2026-12-27): cuando se atiende un aviso, quien lo mandó ve un agradecimiento la siguiente vez que entra.
// gracias.json es público y solo lleva la huella SHA-256 del identificador de dispositivo (campo «disp» del buzón), nunca el correo.
// Solo vale en el mismo navegador y sin borrar sus datos. Para apuntar uno: herramientas/gracias_apunta.py
(() => {
  const DISP = 'e079-dispositivo', VISTOS = 'cm-gracias-vistos';
  const lee = () => { try { const v = JSON.parse(localStorage.getItem(VISTOS) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  async function mira() {
    let d = ''; try { d = localStorage.getItem(DISP) || ''; } catch (e) {}
    if (!d || !window.crypto || !crypto.subtle) return;   // quien nunca ha enviado nada no tiene identificador
    const j = await (await fetch('gracias.json', {cache: 'no-store'})).json();
    const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(d))), b => b.toString(16).padStart(2, '0')).join('');
    const vistos = lee(), nuevos = (j.avisos || []).filter(a => a.h === h && !vistos.includes(a.id));
    if (nuevos.length) pinta(nuevos);
  }
  function pinta(nuevos) {
    const bien = document.getElementById('bienD');
    if (bien && !bien.hidden) return void setTimeout(() => pinta(nuevos), 1000);   // primero la bienvenida
    const caja = document.createElement('div'), txt = document.createElement('p'), ok = document.createElement('button');
    caja.id = 'graciasAviso'; caja.setAttribute('role', 'status');
    Object.assign(caja.style, {position: 'fixed', left: '12px', right: '12px', bottom: '24px', maxWidth: '420px', margin: '0 auto', zIndex: '3000',
      background: '#fff', color: '#222', border: '2px solid #2e7d32', borderRadius: '10px', padding: '12px 14px', boxShadow: '0 4px 18px rgba(0,0,0,.3)', font: '14px system-ui,sans-serif'});
    const sitios = nuevos.map(a => a.t).filter(Boolean);
    txt.textContent = '🙏 ¡Gracias por avisarnos! Ya hemos atendido tu aviso' + (sitios.length ? ' sobre ' + sitios.map(s => '«' + s + '»').join(', ') : '') + '.';
    txt.style.margin = '0 0 8px';
    ok.type = 'button'; ok.textContent = 'Entendido';
    ok.onclick = () => caja.remove();
    caja.append(txt, ok); document.body.appendChild(caja);
    try { localStorage.setItem(VISTOS, JSON.stringify(lee().concat(nuevos.map(a => a.id)).slice(-200))); } catch (e) {}
  }
  setTimeout(() => mira().catch(() => {}), 1500);
})();
