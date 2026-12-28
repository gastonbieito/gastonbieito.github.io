// Acto Cultural 2026 (Zootopia): escenario con telón que se abre y lleva al video completo en YouTube.
// Mientras el video no esté habilitado, el telón queda cerrado y el botón apagado. Se prende con acto-estado.json:
// {"listo": true, "video": "https://youtu.be/…"}. Quien tenga la página abierta ve abrirse el telón solo, sin recargar.
// Sale solo en el colegio de Rosario (scjm): en su inicio y en #/scjm. Nunca en el MTA ni en la pantalla de elegir colegio.
(function () {
  'use strict';
  var estado = null; // null: todavía no se sabe · '': en preparación · enlace: ya se puede ver
  // El QR del afiche abre /?rosario: entra directo al colegio de Rosario, sin tener que elegirlo.
  // (Este archivo se carga antes del código principal de index.html para que valga desde el primer dibujo.)
  if (/[?&]rosario\b/.test(location.search)) {
    try { localStorage.setItem('portalMiColegio', '"scjm"'); localStorage.setItem('portalColegio', '"scjm"'); } catch (e) { }
    try { // la dirección queda limpia: si después cambian de colegio y recargan, no los vuelve a traer
      var q = location.search.slice(1).split('&').filter(function (x) { return !/^rosario\b/.test(x); }).join('&');
      history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + '#/');
    } catch (e) { }
  }
  function colegio() { try { return JSON.parse(localStorage.getItem('portalMiColegio') || '""'); } catch (e) { return ''; } }

  var css = document.createElement('style');
  css.textContent =
    '.acto{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:center;gap:34px;margin:4px 0 22px;padding:22px 34px 22px 22px;border-radius:30px;overflow:hidden;color:#fff;text-decoration:none;' +
    'background:radial-gradient(60% 90% at 30% 0,rgba(96,120,255,.38),transparent 70%),radial-gradient(50% 80% at 100% 100%,rgba(255,138,42,.28),transparent 70%),linear-gradient(135deg,#0d1b45,#14275f 55%,#2a1a52);' +
    'box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 18px 40px rgba(13,27,69,.35);transition:transform .25s,box-shadow .25s;-webkit-tap-highlight-color:transparent}' +
    '.acto:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),0 24px 50px rgba(13,27,69,.45)}' +
    '.acto:focus-visible{outline:4px solid #ffd21f;outline-offset:3px}' +
    // escenario: la miniatura en el medio y el telón recogido a los costados
    '.acto .esc{position:relative;display:block;padding:20px 5% 18px;border-radius:18px;overflow:hidden;background:linear-gradient(#1a0508,#3a0a10);box-shadow:0 14px 30px rgba(0,0,0,.45)}' +
    '.acto .esc img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:6px;box-shadow:0 0 26px rgba(255,214,140,.28)}' +
    '.acto .tel{position:absolute;top:0;bottom:0;width:51%;background:linear-gradient(rgba(0,0,0,0) 70%,rgba(0,0,0,.35)),repeating-linear-gradient(90deg,#7d0d17 0,#c4202c 3.5%,#e2404a 5%,#b01a26 7%,#7d0d17 10%);box-shadow:0 0 18px rgba(0,0,0,.55)}' +
    '.acto .tel.i{left:0;transform-origin:0 50%;transform:scaleX(.085)}.acto .tel.d{right:0;transform-origin:100% 50%;transform:scaleX(.085)}' +
    '.acto.abre .tel{animation:actoTelon 1.9s cubic-bezier(.65,0,.2,1) .5s backwards}' +
    '@keyframes actoTelon{from{transform:scaleX(1)}}' +
    '.acto .cen{position:absolute;left:0;right:0;top:0;height:15px;background:radial-gradient(circle at 50% 0,#d8343f 0 12px,#8d101b 13px 14px,transparent 15px) 50% 0/30px 15px repeat-x;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}' +
    '.acto .pla{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,210,31,.95);box-shadow:0 0 0 8px rgba(255,255,255,.22),0 10px 26px rgba(0,0,0,.45);transition:transform .25s cubic-bezier(.34,1.56,.64,1)}' +
    '.acto:hover .pla{transform:scale(1.1)}.acto .pla svg{width:34px;height:34px;margin-left:5px}' +
    '.acto.abre .pla{animation:actoPla .5s cubic-bezier(.34,1.56,.64,1) 2s backwards}@keyframes actoPla{from{transform:scale(0)}}' +
    '.acto .tx{position:relative;display:block;min-width:0}' +
    '.acto .et{display:block;font-weight:800;font-size:17px;color:#ffd21f}' +
    '.acto .ti{display:block;margin:6px 0 10px;font-weight:800;font-size:clamp(32px,3.7vw,48px);line-height:1.04;letter-spacing:-.5px;text-wrap:balance}' +
    '.acto .de{display:block;font-size:18px;line-height:1.4;color:#d5dcff;text-wrap:pretty}' +
    '.acto .va{display:inline-flex;align-items:center;gap:10px;min-height:50px;margin-top:20px;padding:12px 26px;border-radius:999px;background:#ffd21f;color:#14275f;font-weight:800;font-size:19px;box-shadow:0 5px 0 #b98a00}' +
    '.acto .va svg{width:18px;height:18px}.acto:active .va{transform:translateY(3px);box-shadow:0 2px 0 #b98a00}' +
    '.acto .du{margin-left:16px;color:#d5dcff;font-weight:800;font-size:16px;white-space:nowrap}' +
    // en preparación: telón cerrado, cartelito y botón apagado
    '.acto.espera{cursor:default}.acto.espera:hover{transform:none}.acto.espera .tel.i,.acto.espera .tel.d{transform:none}.acto.espera .esc img{visibility:hidden}' +
    '.acto .car{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%) rotate(-2deg);padding:12px 26px;border-radius:14px;background:#fff6e6;color:#7d0d17;font-weight:800;font-size:clamp(22px,2.5vw,32px);line-height:1.1;white-space:nowrap;box-shadow:0 0 0 4px #ffd21f,0 12px 26px rgba(0,0,0,.5)}' +
    '.acto.espera .va{background:rgba(255,255,255,.14);color:#d5dcff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}.acto.espera:active .va{transform:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}' +
    '.acto .gira{width:18px;height:18px;border-radius:50%;border:3px solid rgba(255,255,255,.28);border-top-color:#ffd21f;animation:actoGira 1.1s linear infinite}@keyframes actoGira{to{transform:rotate(360deg)}}' +
    'html.oscuro .acto{box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),0 0 30px rgba(96,120,255,.16),0 18px 40px rgba(0,0,0,.45)}' +
    '@media (max-width:1000px){.acto .du{display:block;margin:14px 0 0 6px}}' +
    '@media (max-width:760px){.acto{grid-template-columns:minmax(0,1fr);gap:16px;padding:12px 12px 20px;border-radius:24px;margin-bottom:18px}.acto .esc{padding:16px 5% 12px;border-radius:15px}.acto .tx{padding:0 8px}.acto .et{font-size:15px}.acto .ti{font-size:clamp(26px,8vw,34px);margin:3px 0 6px}.acto .de{font-size:16px}.acto .va{display:flex;justify-content:center;margin-top:14px}.acto .du{display:block;margin:10px 0 0;text-align:center;font-size:15px}.acto .pla{width:58px;height:58px;margin:-29px 0 0 -29px;box-shadow:0 0 0 6px rgba(255,255,255,.22),0 8px 20px rgba(0,0,0,.45)}.acto .pla svg{width:26px;height:26px;margin-left:4px}}' +
    '@media (hover:none){.acto:hover{transform:none}.acto img{pointer-events:none;-webkit-user-drag:none}}' +
    '@media (prefers-reduced-motion:reduce){.acto.abre .tel,.acto.abre .pla,.acto .gira{animation:none}}';
  document.head.appendChild(css);

  var PLAY = function (c) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.6v16.8a1 1 0 0 0 1.500.860l14-8.400a1 1 0 0 0 0-1.720l-14-8.400A1 1 0 0 0 6 3.600z" fill="' + c + '"/></svg>'; };
  var abierto = false; // el telón se abre una sola vez por visita
  function crear() {
    var a = document.createElement(estado ? 'a' : 'section');
    var tela = '<span class="tel i"></span><span class="tel d"></span><span class="cen"></span>', foto = function (src) { return '<span class="esc"><img ' + src + 'width="1120" height="630" alt="">' + tela; };
    if (!estado) {
      a.className = 'acto espera';
      a.innerHTML = foto('') + '<span class="car">¡Muy pronto!</span></span>' +
        '<span class="tx"><span class="et">Acto Cultural 2026</span><span class="ti">El telón está por abrirse</span>' +
        '<span class="de">Estamos preparando el video del acto completo. Cuando esté listo, se va a poder ver acá mismo.</span>' +
        '<span class="va" role="status"><span class="gira" aria-hidden="true"></span>Se está preparando</span></span>';
      return a;
    }
    a.className = 'acto' + (abierto ? '' : ' abre'); abierto = true;
    a.href = estado; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'Ver el Acto Cultural 2026 completo en YouTube, 59 minutos');
    a.innerHTML = foto('src="img/acto/zootopia-2026.webp" ') + '<span class="pla">' + PLAY('#14275f') + '</span></span>' +
      '<span class="tx"><span class="et">Acto Cultural 2026</span><span class="ti">¡Se abre el telón otra vez!</span>' +
      '<span class="de">El acto completo, de principio a fin, para volver a verlo en familia las veces que quieras.</span>' +
      '<span class="va">' + PLAY('#14275f') + 'Ver el acto</span><span class="du">Dura 59 minutos</span></span>';
    return a;
  }

  var app = document.getElementById('app'); if (!app) return;
  function poner() {
    if (estado === null) return;
    var p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (p.length ? !(p.length === 1 && p[0] === 'scjm') : colegio() !== 'scjm') return;
    var sub = app.querySelector('.sub'); if (!sub) return;
    var el = app.querySelector('.acto'), fiesta = app.querySelector('.fiesta');
    // Primero de todo, arriba de la fiesta y la cuenta regresiva. Sin cuenta regresiva la fiesta pide ir pegada al subtítulo: ahí va debajo de ella.
    var antes = app.querySelector('.galK') || app.querySelector('.verK') || (fiesta && !app.querySelector('.fin') ? fiesta : sub); // en verano, debajo de Cortitos y de la galería
    if (el && el.previousSibling === antes) return;
    antes.parentNode.insertBefore(el || crear(), antes.nextSibling);
  }
  new MutationObserver(poner).observe(app, { childList: true });

  // Pregunta si ya está habilitado: al entrar y, mientras no lo esté, una vez por minuto con la página a la vista.
  function cambiar(nuevo) {
    if (nuevo === estado) return;
    estado = nuevo;
    var el = app.querySelector('.acto'); if (el) el.remove();
    poner();
  }
  function preguntar() {
    return fetch('acto-estado.json?' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      cambiar(d.listo === true && /^https:\/\/(youtu\.be|www\.youtube\.com|drive\.google\.com)\//.test(d.video) ? d.video : '');
    }).catch(function () { if (estado === null) cambiar(''); });
  }
  preguntar();
  setTimeout(function () { if (estado === null) cambiar(''); }, 2500); // sin señal, no esperar para siempre
  setInterval(function () { if (!estado && !document.hidden) preguntar(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!estado && !document.hidden) preguntar(); });
})();
