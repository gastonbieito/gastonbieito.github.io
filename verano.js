// Modo verano: playa de fondo, toldo arriba, Bit con lentes y el cartel de Cortitos primero de todo.
// Va de "desde" a "hasta" (verano en tools/juegos.json) y se apaga solo. Probar otra fecha: ?fecha=2027-01-15
// Se carga antes que fin.js, fiesta.js y deco.js: con window.VERANO prendido, esos adornos de diciembre no salen.
(function () {
  'use strict';
  var V = (window.JUEGOS || {}).verano; if (!V) return;
  var m = /[?&]fecha=(\d{4}-\d\d-\d\d)/.exec(location.search), d = m ? new Date(m[1] + 'T12:00:00') : new Date();
  if (d < new Date(V.desde + 'T00:00:00') || d >= new Date(V.hasta + 'T00:00:00')) return;
  window.VERANO = true;
  document.documentElement.classList.add('verano');
  var svg = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };
  // Mar y arena: un solo dibujo quieto, repetido a lo ancho. Sin blur ni animaciones sin fin (laptops de la escuela).
  var mar = function (a, b, c, esp, ar, ar2) {
    return svg('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="240" viewBox="0 0 720 240"><path d="M0 26Q90 6 180 26T360 26T540 26T720 26V240H0z" fill="' + a + '"/><path d="M0 70Q60 52 120 70T240 70T360 70T480 70T600 70T720 70V240H0z" fill="' + b + '"/><path d="M0 118Q90 98 180 118T360 118T540 118T720 118V240H0z" fill="' + c + '"/><path d="M0 164Q90 140 180 164T360 164T540 164T720 164V240H0z" fill="' + esp + '"/><path d="M0 174Q90 150 180 174T360 174T540 174T720 174V240H0z" fill="' + ar + '"/><g fill="' + ar2 + '"><circle cx="60" cy="205" r="3"/><circle cx="150" cy="222" r="2"/><circle cx="262" cy="200" r="2.500"/><circle cx="350" cy="225" r="3"/><circle cx="452" cy="204" r="2"/><circle cx="560" cy="221" r="3"/><circle cx="662" cy="203" r="2.500"/></g></svg>');
  };
  var css = document.createElement('style');
  css.textContent =
    'html.verano:not(.oscuro){--bg:#c9efff;--dim:#46507a}html.verano:not(.oscuro) body{background:#c9efff}' +
    'html.verano .blobs{background:radial-gradient(circle at calc(100% - 13vw) 150px,#fff6c2 0 46px,#ffd84f 47px 84px,rgba(255,216,79,.35) 85px 128px,rgba(255,216,79,.16) 129px 178px,transparent 180px),linear-gradient(180deg,#a4e4ff 0,#c9f1ff 42%,#fff1cf 78%)}' +
    'html.verano .blobs::after{content:"";position:absolute;left:0;right:0;bottom:0;height:240px;background:' + mar('#7fd6ea', '#4bc0dd', '#26a5cb', '#f4fdff', '#ffe3a6', '#e9c47a') + ' repeat-x 0 0/720px 240px}' +
    'html.verano.oscuro .blobs{background:radial-gradient(circle at calc(100% - 13vw) 150px,#fff8dc 0 42px,rgba(255,248,220,.16) 43px 78px,transparent 80px),radial-gradient(circle at 20px 30px,#fff 0 1.500px,transparent 2px) 0 0/170px 190px,radial-gradient(circle at 90px 120px,rgba(255,255,255,.7) 0 1px,transparent 1.600px) 0 0/230px 210px,linear-gradient(180deg,#0d1033,#1c1f5c 52%,#4b2f73 82%)}' +
    'html.verano.oscuro .blobs::after{background-image:' + mar('#24407f', '#1d3370', '#172a60', '#7fa3d8', '#4a3a5e', '#63507a') + '}' +
    // en el celu la luna va más chica y contra el borde, para no tapar el saludo
    '@media (max-width:760px){html.verano.oscuro .blobs{background:radial-gradient(circle at calc(100% - 12px) 104px,#fff8dc 0 25px,rgba(255,248,220,.14) 26px 44px,transparent 45px),radial-gradient(circle at 20px 30px,#fff 0 1.500px,transparent 2px) 0 0/170px 190px,linear-gradient(180deg,#0d1033,#1c1f5c 52%,#4b2f73 82%)}}' +
    // toldo de playa arriba de todo
    'html.verano header{position:sticky;padding-top:30px}html.verano header::before{content:"";position:absolute;left:0;right:0;top:0;height:20px;pointer-events:none;background:' + svg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="20"><path d="M0 0H32V10A16 10 0 0 1 0 10z" fill="#ff6b4a"/><path d="M32 0H64V10A16 10 0 0 1 32 10z" fill="#fff"/></svg>') + ' repeat-x 50% 0;filter:drop-shadow(0 2px 2px rgba(20,60,90,.22))}' +
    '@media (max-width:560px){html.verano header{padding-top:26px}}' +
    // cartel de Cortitos
    '.verK{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:stretch;margin:0 0 26px;border-radius:32px;overflow:hidden;color:#fff;text-decoration:none;background:linear-gradient(120deg,#e4472f,#c42f63);box-shadow:0 18px 40px rgba(150,40,60,.3);transition:transform .2s cubic-bezier(.34,1.56,.64,1)}' +
    '.verK:hover{transform:translateY(-4px)}.verK:active{transform:scale(.99)}.verK:focus-visible{outline:4px solid #24204a;outline-offset:3px}' +
    '.verK .tx{padding:28px 10px 28px 32px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:8px}' +
    '.verK .et{font-weight:800;font-size:16px;color:#ffe9a8}.verK .ti{font-weight:800;font-size:clamp(38px,5vw,64px);line-height:1;letter-spacing:-1px}.verK .de{font-size:18px;line-height:1.35;max-width:31ch}' +
    '.verK .pi{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:8px}.verK .va{padding:13px 24px;border-radius:999px;background:#ffe06b;color:#24204a;font-weight:800;font-size:18px;box-shadow:0 5px 0 rgba(90,10,40,.35)}.verK .es{font-weight:800;font-size:16px}' +
    '.verK svg{display:block;width:100%;height:100%;min-height:250px}' +
    'html.oscuro .verK{box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 18px 40px rgba(0,0,0,.45)}' +
    '.verK .bote{animation:bote 2.6s ease-in-out 4;transform-box:fill-box;transform-origin:50% 100%}@keyframes bote{50%{transform:translateY(-6px) rotate(3deg)}}' +
    '@media (max-width:760px){.verK{grid-template-columns:1fr;border-radius:26px;margin-bottom:18px}.verK .dib{order:-1;height:168px}.verK svg{min-height:0}.verK .tx{padding:16px 18px 20px;gap:5px}.verK .ti{font-size:38px}.verK .de{font-size:16px}.verK .va{font-size:17px;padding:12px 22px}}' +
    '@media (hover:none){.verK:hover{transform:none}}@media (prefers-reduced-motion:reduce){.verK .bote{animation:none}}';
  document.head.appendChild(css);

  var ESCENA = '<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="480" height="300" fill="#ffd08a"/><rect width="480" height="96" fill="#ffb27a"/><circle cx="250" cy="118" r="58" fill="#fff0b0"/>' +
    '<path d="M0 118H480V230H0z" fill="#2bb0cf"/><path d="M200 128H300M214 140H288M226 152H276" stroke="#fff0b0" stroke-width="5" stroke-linecap="round"/><path d="M0 146Q30 138 60 146T120 146T180 146T240 146T300 146T360 146T420 146T480 146V230H0z" fill="#1d9abb"/>' +
    // carpincho con flotador
    '<g class="bote"><ellipse cx="116" cy="176" rx="50" ry="17" fill="#fff"/><path d="M68 172a50 17 0 0 1 22-10l6 28a50 17 0 0 1-26-9zM142 162a50 17 0 0 1 22 10l-6 11a50 17 0 0 1-22 7z" fill="#ff5d6c"/><rect x="84" y="106" width="66" height="70" rx="28" fill="#a86f3f"/><circle cx="92" cy="110" r="8" fill="#7a4c28"/><circle cx="140" cy="110" r="8" fill="#7a4c28"/><rect x="90" y="134" width="54" height="36" rx="17" fill="#8d5a31"/><circle cx="102" cy="126" r="4" fill="#1d1a33"/><circle cx="132" cy="126" r="4" fill="#1d1a33"/><ellipse cx="111" cy="144" rx="3" ry="4" fill="#3b2413"/><ellipse cx="123" cy="144" rx="3" ry="4" fill="#3b2413"/><path d="M110 159Q117 165 124 159" stroke="#3b2413" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>' +
    '<path d="M0 212Q60 190 130 206T270 204T400 200T480 208V300H0z" fill="#fff"/><path d="M0 222Q60 200 130 216T270 214T400 210T480 218V300H0z" fill="#ffe3a6"/>' +
    // sombrilla
    '<path d="M388 98L364 268" stroke="#8a5a32" stroke-width="7" stroke-linecap="round"/><path d="M298 128Q312 50 392 60Q466 74 470 154Q442 136 412 146Q386 120 354 136Q328 118 298 128z" fill="#fff"/><path d="M298 128Q312 50 392 60Q350 82 354 136Q328 118 298 128zM392 60Q466 74 470 154Q442 136 412 146Q420 92 392 60z" fill="#e4472f"/>' +
    // Bit con lentes, mirando una pantallita
    '<g transform="translate(222 158) scale(2.050)"><path d="M26 12V5" stroke="#1d1a33" stroke-width="2.500"/><circle cx="26" cy="4.500" r="3.200" fill="#ffd23f" stroke="#1d1a33" stroke-width="1.500"/><rect x="8" y="12" width="36" height="28" rx="11" fill="#7b5cff" stroke="#1d1a33" stroke-width="2.500"/><rect x="13" y="17" width="26" height="17" rx="7" fill="#fff"/><path d="M13 21H39V24Q38 30 32 30Q27 30 26 24Q25 30 20 30Q14 30 13 24z" fill="#1d1a33"/><path d="M17 23L20 26M30 23L33 26" stroke="#7fd3ff" stroke-width="1.600" stroke-linecap="round"/><path d="M21 40v6M31 40v6" stroke="#1d1a33" stroke-width="2.500" stroke-linecap="round"/></g>' +
    '<ellipse cx="275" cy="256" rx="48" ry="6" fill="#e2bd74" opacity=".7"/><g transform="translate(66 250)"><circle r="19" fill="#fff"/><path d="M0 0L0-19A19 19 0 0 1 17-9zM0 0L16 10A19 19 0 0 1 0 19zM0 0L-17 9A19 19 0 0 1-17-9z" fill="#e4472f"/></g></svg>';
  function cartel() {
    var g = {}, h = '', f = new Date(d); try { g = JSON.parse(localStorage.getItem('cortitos') || '{}') || {}; } catch (e) { }
    h = f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0');
    var k = g.d === h ? Object.keys(g.r || {}).filter(function (x) { return g.g && x.indexOf(g.g) === 0; }).length : 0, fin = (g.hechos || []).indexOf(h) >= 0;
    var a = document.createElement('a'); a.className = 'verK'; a.href = 'cortitos/' + (location.protocol === 'file:' ? 'index.html' : '') + (m ? '?fecha=' + m[1] : '');
    a.innerHTML = '<span class="tx"><span class="et">El Rincón está de vacaciones</span><span class="ti">Cortitos</span><span class="de">8 retos de 20 segundos por día. Deslizás, jugás y te llevás una figurita.</span><span class="pi"><span class="va">' + (fin ? 'Ver los de hoy' : k ? 'Seguir' : 'Jugar') + '</span><span class="es">' + (fin ? '¡Hechos! Mañana hay más' : k ? k + ' de 8 hoy' : 'En la compu y en el celu') + '</span></span></span><span class="dib">' + ESCENA + '</span>';
    return a;
  }
  // En el inicio, también antes de elegir colegio: cualquiera que entre puede jugar.
  function poner() {
    var app = document.getElementById('app'); if (!app || location.hash.replace(/^#\/?/, '')) return;
    var sub = app.querySelector('.galK') || app.querySelector('.sub'); if (sub && !app.querySelector('.verK')) sub.parentNode.insertBefore(cartel(), sub.nextSibling);
  }
  function arrancar() { var app = document.getElementById('app'); if (!app) return; new MutationObserver(poner).observe(app, { childList: true }); poner(); }
  arrancar();
})();
