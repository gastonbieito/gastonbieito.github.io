// Fiesta de fin de año: el viernes 18/12/2026 es el acto y el último día de clases.
// Guirnalda de luces que titilan, fuegos artificiales y papelitos al entrar (una vez por día) y un cartel que tira más fuegos al tocarlo.
// Del 18 al 31/12. Liviano para celus viejos: un solo canvas que se borra solo, CSS que solo cambia opacidad.
// Para probar: ?fecha=2026-12-18 (como fin.js) o ?fiesta
(function () {
  'use strict';
  var m = /[?&]fecha=([\d\-T:]+)/.exec(location.search), forzar = /[?&]fiesta\b/.test(location.search);
  var H = m ? new Date(m[1].length > 10 ? m[1] : m[1] + 'T09:00') : new Date();
  var ES_ACTO = forzar || (H.getFullYear() === 2026 && H.getMonth() === 11 && H.getDate() === 18);
  if (window.VERANO && !forzar) return;
  if (!ES_ACTO && (H < new Date(2026, 11, 18) || H >= new Date(2027, 0, 1))) return;
  var QUIETO = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COL = ['#ff5d8f', '#ffd23f', '#4fc3f7', '#8ee59b', '#b48cff', '#ff9a3c'];
  function colegio() { try { return JSON.parse(localStorage.getItem('portalMiColegio') || '""'); } catch (e) { return ''; } }

  var css = document.createElement('style');
  css.textContent =
    // guirnalda colgando debajo del encabezado
    '.luces{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;overflow:hidden;z-index:1}' +
    '.luces svg{position:absolute;left:0;top:0;width:100%;height:14px}' +
    '.luces i{position:absolute;top:6px;width:10px;height:15px;margin-left:-5px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:luz 1.6s ease-in-out infinite;animation-delay:var(--d)}' +
    '.luces i::before{content:"";position:absolute;left:2px;top:-4px;width:6px;height:5px;border-radius:2px;background:#4a4560}' +
    '@keyframes luz{0%,100%{opacity:1}50%{opacity:.35;box-shadow:none}}' +
    '@media (prefers-reduced-motion:reduce){.luces i{animation:none}}' +
    // cartel de la fiesta
    '.fiesta{position:relative;overflow:hidden;margin:4px 0 20px;padding:22px 24px;border-radius:26px;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent;' +
    'background:radial-gradient(circle at 85% 15%,rgba(255,210,63,.35),transparent 45%),radial-gradient(circle at 10% 90%,rgba(255,93,143,.35),transparent 50%),linear-gradient(135deg,#1b1745,#3a2370 60%,#59267a);box-shadow:0 16px 36px rgba(40,20,90,.35)}' +
    '.fiesta::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.8) 0 1px,transparent 1.6px) 0 0/46px 38px,radial-gradient(circle,rgba(255,227,154,.7) 0 1px,transparent 1.6px) 23px 19px/46px 38px;opacity:.5}' +
    '.fiesta .fc{position:relative;display:flex;align-items:center;gap:16px}' +
    '.fiesta .fe{font-size:54px;line-height:1;flex:none;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}' +
    '.fiesta h2{margin:0;font-size:clamp(22px,5.4vw,32px);line-height:1.15;background:linear-gradient(100deg,#ffe39a,#fff 30%,#ffd23f 55%,#ff9ac0 80%,#ffe39a);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:fbrillo 4s linear infinite}' +
    '@keyframes fbrillo{to{background-position:-200% 0}}' +
    '@media (prefers-reduced-motion:reduce){.fiesta h2{animation:none}}' +
    '.fiesta p{margin:6px 0 0;font-weight:700;color:#e4dcff;font-size:16px;line-height:1.35}' +
    '.fiesta .fb{position:relative;display:inline-flex;align-items:center;gap:8px;margin-top:14px;min-height:44px;padding:10px 20px;border:0;border-radius:999px;font:800 16px Nunito,"Segoe UI",sans-serif;color:#3a2208;background:linear-gradient(135deg,#ffe39a,#ffb02e);box-shadow:0 6px 18px rgba(255,176,46,.45);cursor:pointer}' +
    '.fiesta .fb:active{transform:scale(.96)}' +
    '@media (max-width:480px){.fiesta{padding:16px;margin-bottom:16px;border-radius:22px}.fiesta .fc{align-items:flex-start;gap:10px}.fiesta .fe{font-size:32px}.fiesta h2{font-size:20px}.fiesta p{font-size:14px;margin-top:4px}.fiesta .fb{width:100%;justify-content:center;margin-top:10px;margin-left:-42px;width:calc(100% + 42px)}}' +
    '.fuegos{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}';
  document.head.appendChild(css);

  // --- Guirnalda de luces ---
  var head = document.querySelector('header');
  function guirnalda() {
    if (!head || head.querySelector('.luces')) return;
    var g = document.createElement('div'); g.className = 'luces'; g.setAttribute('aria-hidden', 'true');
    var n = Math.max(8, Math.min(28, Math.round(innerWidth / 52))), html = '<svg viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M0 2' + (function () { var d = ''; for (var i = 0; i < n; i++) d += ' Q' + ((i + .5) * 100 / n).toFixed(2) + ' 13 ' + ((i + 1) * 100 / n).toFixed(2) + ' 2'; return d; })() + '" fill="none" stroke="#4a4560" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>';
    for (var i = 0; i < n; i++) html += '<i style="left:' + ((i + .5) * 100 / n).toFixed(2) + '%;--c:' + COL[i % COL.length] + ';--d:' + (-(i * 0.37) % 1.6).toFixed(2) + 's"></i>';
    g.innerHTML = html; head.appendChild(g);
  }
  guirnalda();
  var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { var g = head && head.querySelector('.luces'); if (g) g.remove(); guirnalda(); }, 300); });

  // --- Fuegos artificiales y papelitos (un canvas que se va solo cuando no queda nada) ---
  var cv = null, cx = null, parts = [], cohetes = [], corriendo = false, dpr = 1;
  function lienzo() {
    if (cv) return;
    cv = document.createElement('canvas'); cv.className = 'fuegos'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv); cx = cv.getContext('2d'); medir();
  }
  function medir() { if (!cv) return; dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  addEventListener('resize', medir);
  function explotar(x, y, c) {
    var k = innerWidth < 500 ? 42 : 64;
    for (var i = 0; i < k; i++) { var a = Math.PI * 2 * i / k + Math.random() * .2, v = 2 + Math.random() * 3.2; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .05, r: 2.2, c: Math.random() < .25 ? '#fff' : c, vida: 60 + Math.random() * 30, t: 0, tipo: 0 }); }
    if (interactuo && !ES_SILENCIO()) pum();
  }
  function cohete(x, alto) { cohetes.push({ x: x, y: innerHeight + 10, vy: -(7 + Math.random() * 3), tope: alto || innerHeight * (.15 + Math.random() * .3), c: COL[Math.floor(Math.random() * COL.length)] }); arrancar(); }
  function papelitos(n) {
    for (var i = 0; i < n; i++) parts.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .5, vx: (Math.random() - .5) * 1.5, vy: 1.5 + Math.random() * 2, g: .02, r: 4 + Math.random() * 4, c: COL[i % COL.length], vida: 400, t: 0, tipo: 1, rot: Math.random() * 6, vr: (Math.random() - .5) * .3 });
    arrancar();
  }
  function arrancar() { if (QUIETO) { parts = []; cohetes = []; return; } lienzo(); if (!corriendo) { corriendo = true; requestAnimationFrame(paso); } }
  function paso() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = cohetes.length - 1; i >= 0; i--) {
      var r = cohetes[i]; r.y += r.vy; r.vy *= .985;
      cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2.6, 0, 7); cx.fill();
      cx.fillStyle = 'rgba(255,220,150,.5)'; cx.fillRect(r.x - 1, r.y + 3, 2, 10);
      if (r.y <= r.tope || r.vy > -1.5) { explotar(r.x, r.y, r.c); cohetes.splice(i, 1); }
    }
    for (var j = parts.length - 1; j >= 0; j--) {
      var p = parts[j]; p.t++; p.vy += p.g; p.x += p.vx; p.y += p.vy;
      if (p.tipo === 0) { p.vx *= .97; p.vy *= .97; cx.globalAlpha = Math.max(0, 1 - p.t / p.vida); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); }
      else { p.vx += Math.sin(p.t / 18) * .03; p.rot += p.vr; cx.globalAlpha = 1; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.fillStyle = p.c; cx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); cx.restore(); }
      if (p.t > p.vida || p.y > innerHeight + 20) parts.splice(j, 1);
    }
    cx.globalAlpha = 1;
    if (parts.length || cohetes.length) requestAnimationFrame(paso);
    else { corriendo = false; cv.remove(); cv = null; }
  }
  function show(fuerte) {
    var n = fuerte ? 5 : 3, w = innerWidth;
    for (var i = 0; i < n; i++) (function (i) { setTimeout(function () { cohete(w * (.15 + .7 * Math.random())); }, i * 420); })(i);
    papelitos(innerWidth < 500 ? 50 : 90);
  }

  // Sonidito de "pum" (solo después de que la persona tocó algo; los celus no dejan sonar antes)
  var interactuo = false, ac = null;
  function ES_SILENCIO() { try { return JSON.parse(localStorage.getItem('portalMute') || 'false') || +JSON.parse(localStorage.getItem('portalVolSfx') || '1') === 0; } catch (e) { return false; } }
  function pum() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(320 + Math.random() * 200, t); o.frequency.exponentialRampToValueAtTime(60, t + .35);
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .4);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .42);
    } catch (e) { }
  }

  // --- Cartel ---
  var app = document.getElementById('app');
  function cartel(visitante) {
    var el = document.createElement('section'); el.className = 'fiesta'; el.setAttribute('role', 'button'); el.tabIndex = 0;
    var t, p;
    if (ES_ACTO) {
      t = '¡Hoy es el acto de fin de año!';
      p = visitante ? 'Bienvenidos al <b>Rincón Digital</b>: los juegos y proyectos de informática que hicimos este año. ¡Gracias por venir a festejar!' : 'Último día de clases. Gracias por todo lo que creamos, jugamos y aprendimos en este 2026.';
    } else {
      t = '¡Felices vacaciones y felices fiestas!';
      p = visitante ? 'Bienvenidos al <b>Rincón Digital</b>: los juegos y proyectos de informática que hicimos este año.' : 'Gracias por este 2026. ¡Nos vemos a la vuelta!';
    }
    el.innerHTML = '<div class="fc"><span class="fe" aria-hidden="true">🎉</span><div><h2>' + t + '</h2><p>' + p + '</p>' +
      '<button class="fb" type="button">🎆 ¡Tirá fuegos artificiales!</button></div></div>';
    el.addEventListener('click', function (e) {
      interactuo = true;
      if (e.target.closest('.fb')) show(true); else cohete(e.clientX, Math.max(60, e.clientY - 40));
    });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); interactuo = true; show(true); } });
    return el;
  }
  function poner() {
    if (!app) return;
    var ruta = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), col = colegio();
    var ya = app.querySelector('.fiesta');
    if (ruta.length || col === 'mta') { return; }
    var sub = app.querySelector('.sub'); if (!sub) return;
    var el = ya || cartel(!col);
    var fin = app.querySelector('.fin');
    // Va justo debajo del subtítulo y arriba de la cuenta regresiva (sin moverlo si ya está bien: si no, se repite sin fin).
    if (fin ? el.nextSibling === fin : el.previousSibling === sub) return;
    sub.parentNode.insertBefore(el, fin || sub.nextSibling);
  }
  if (app) { new MutationObserver(function () { poner(); }).observe(app, { childList: true }); poner(); }
  document.addEventListener('pointerdown', function () { interactuo = true; }, { once: true, passive: true });

  // Al entrar: fuegos y papelitos una vez por día en cada aparato (en el acto, cada vez que se abre la página).
  var clave = 'portalFiesta' + H.toDateString(), visto = false;
  try { visto = !!localStorage.getItem(clave); localStorage.setItem(clave, '1'); } catch (e) { }
  if (ES_ACTO || !visto) setTimeout(function () { show(false); }, 700);
})();
