// Última semana de clases 2026 (14 al 18/12): tema de fin de año, cuenta regresiva y un cartel propio en cada clase del SCJM.
// Se apaga solo el 1/1/2027. Para probar otra fecha: ?fecha=2026-12-16 (y la hora con ?fecha=2026-12-16T10:00)
(function () {
  'use strict';
  var m = /[?&]fecha=([\d\-T:]+)/.exec(location.search);
  var ahora = function () { return m ? new Date(m[1].length > 10 ? m[1] : m[1] + 'T09:00') : new Date(); };
  var H0 = ahora();
  if (window.VERANO || H0 < new Date(2026, 11, 12) || H0 >= new Date(2027, 0, 1)) return;
  var VAC = new Date(2026, 11, 19, 0, 0, 0); // el viernes 18 es el último día
  var INI = new Date(2026, 2, 2);
  var DIAS = [
    { d: 14, n: 'Lun', t: 'Acto cultural 🎭', s: '6.º: El último vuelo ✈' },
    { d: 15, n: 'Mar', t: 'Última de Multigrado 🎈', s: 'El museo de nuestros logros 🏛', k: 'inicial' },
    { d: 16, n: 'Mié', t: 'Última de informática 3.º-5.º ⭐', s: 'La cápsula digital 💾', k: '345' },
    { d: 17, n: 'Jue', t: 'Última de informática 6.º 🎟', k: '6' },
    { d: 18, n: 'Vie', t: 'Acto de fin de año 🎉', s: 'Última de fotografía 📸 · ¡Último día!' }
  ];
  var CLASE = {
    inicial: { e: '🎈', h: '¡Última semana de juegos!', p: 'El <b>martes 15</b> es nuestra última clase de informática: ¡vamos a recorrer <b>El museo de nuestros logros</b>! ¡Gracias por todas las ideas, Multigrado! (¡La juguetería de Lawl fue idea de ustedes!)' },
    '345': { e: '⭐', h: '¡Qué año, 3.º, 4.º y 5.º!', p: '<b>Miércoles 16</b>: última clase de informática, con <b>La cápsula digital de 2026</b> · <b>Viernes 18</b>: última de fotografía. Aprovechen los juegos que más les gustaron.' },
    '6': { e: '🎓', h: 'Egresados 2026', p: 'Se termina el colegio y empieza el liceo. Gracias por este viaje.', fila: [['Lun 14', 'El último vuelo ✈', '11:00'], ['Jue 17', 'Sorpresa 🎁', 'se revela el lunes', 'Clase libre 🎟', '¡ganada!'], ['Vie 18', 'Última de fotografía 📸', 'cierre']] }
  };
  function colegio() { try { return JSON.parse(localStorage.getItem('portalMiColegio') || '""'); } catch (e) { return ''; } }

  document.documentElement.classList.add('fin26');
  var css = document.createElement('style');
  css.textContent =
    // guirnalda de banderines arriba de todo y fondo con destellos dorados quietos
    'html.fin26 header{position:relative;padding-top:24px}@media (max-width:560px){html.fin26 header{padding-top:22px}}' +
    'html.fin26 header::before{content:"";position:absolute;left:0;right:0;top:0;height:14px;pointer-events:none;z-index:1;background:linear-gradient(135deg,#ff5d8f 25%,transparent 25%) 0 0/36px 14px,linear-gradient(225deg,#ff5d8f 25%,transparent 25%) 0 0/36px 14px,linear-gradient(135deg,#ffd23f 25%,transparent 25%) 18px 0/36px 14px,linear-gradient(225deg,#ffd23f 25%,transparent 25%) 18px 0/36px 14px;opacity:.85}' +
    'html.fin26 body{background-image:radial-gradient(circle at 8% 22%,rgba(255,210,63,.16) 0 2px,transparent 3px),radial-gradient(circle at 92% 30%,rgba(255,93,143,.16) 0 2px,transparent 3px),radial-gradient(circle at 80% 78%,rgba(79,195,247,.18) 0 2px,transparent 3px),radial-gradient(circle at 15% 85%,rgba(142,229,155,.2) 0 2px,transparent 3px);background-size:180px 180px,220px 220px,200px 200px,240px 240px}' +
    '.fin{position:relative;margin:4px 0 22px;padding:22px 26px 20px;border-radius:26px;background:var(--glass,linear-gradient(135deg,rgba(255,255,255,.85),rgba(255,255,255,.6)));box-shadow:var(--rim,inset 0 0 0 1px rgba(255,255,255,.6)),var(--soft,0 10px 30px rgba(36,32,74,.12));overflow:hidden;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}' +
    '.fin::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 100% 0,rgba(255,210,63,.28),transparent 40%),radial-gradient(circle at 0 100%,rgba(255,93,143,.18),transparent 45%)}' +
    '.fin .top{position:relative;display:flex;align-items:center;gap:18px;flex-wrap:wrap}' +
    '.fin .num{font:900 64px/1 Nunito,"Segoe UI",sans-serif;background:linear-gradient(135deg,#ff5d8f,#ffb02e);-webkit-background-clip:text;background-clip:text;color:transparent;min-width:52px;text-align:center}' +
    '.fin h2{margin:0;font-size:24px}.fin .sub2{color:var(--dim);font-weight:700;font-size:15px}' +
    '.fin .reloj{margin-left:auto;text-align:right;font-weight:800;color:var(--dim);font-size:14px}' +
    '.fin .reloj b{display:block;font:900 26px ui-monospace,Consolas,monospace;color:var(--ink);letter-spacing:1px}' +
    '.fin .semana{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:16px}' +
    '.fin .dia{border-radius:16px;padding:10px 12px;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1px rgba(36,32,74,.08);font-size:13px;font-weight:700;color:var(--dim);transition:transform .2s}' +
    'html.oscuro .fin .dia{background:rgba(255,255,255,.06)}' +
    '.fin .dia:hover{transform:translateY(-3px)}' +
    '.fin .dia b{display:block;font-size:15px;color:var(--ink)}.fin .dia i{display:block;font-style:normal;color:var(--ink);font-weight:800;margin-top:3px}' +
    '.fin .dia.hoy{background:linear-gradient(135deg,#ffd23f,#ffb02e);color:#4a2e08;box-shadow:0 8px 20px rgba(255,176,46,.4)}.fin .dia.hoy b,.fin .dia.hoy i{color:#3a2208}' +
    '.fin .dia.ya{opacity:.55}.fin .dia.ya b::after{content:" ✓";color:#3cc47c}' +
    '.fin .dia.mia{box-shadow:inset 0 0 0 3px #ff5d8f}' +
    '.fin .barra{position:relative;margin-top:16px;height:12px;border-radius:99px;background:rgba(36,32,74,.1)}' +
    '.fin .barra span{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#4fc3f7,#8ee59b,#ffd23f,#ff5d8f);transition:width 1.6s cubic-bezier(.2,.8,.2,1)}' +
    '.fin .barra em{position:absolute;top:-13px;font-style:normal;font-size:24px;transform:translateX(-50%);transition:left 1.6s cubic-bezier(.2,.8,.2,1)}' +
    '.fin .pie{position:relative;margin-top:12px;font-size:14px;font-weight:700;color:var(--dim)}' +
    // carteles de cada clase
    '.finK{position:relative;display:flex;gap:16px;align-items:center;margin:2px 0 20px;padding:16px 22px;border-radius:22px;background:var(--glass,rgba(255,255,255,.8));box-shadow:var(--rim,none),var(--soft,0 8px 24px rgba(36,32,74,.1));border-left:8px solid var(--kc,#ffd23f);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}' +
    '.finK .e{font-size:44px;line-height:1}.finK h3{margin:0;font-size:21px}.finK p{margin:3px 0 0;font-weight:700;color:var(--dim)}.finK p b{color:var(--ink)}' +
    // 6.º: egresados, azul noche y dorado
    '.finK.egre{display:block;padding:26px 30px;border:0;background:linear-gradient(135deg,#141a3e,#2a1f5c 55%,#3b2368);color:#fff;box-shadow:0 18px 40px rgba(20,16,60,.35);overflow:hidden}' +
    '.finK.egre::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 12% 20%,rgba(255,255,255,.7) 0 1px,transparent 2px) 0 0/90px 70px,radial-gradient(circle at 60% 60%,rgba(255,230,160,.6) 0 1px,transparent 2px) 0 0/130px 90px}' +
    '.finK.egre .cab{position:relative;display:flex;align-items:center;gap:16px}' +
    '.finK.egre .e{font-size:58px;filter:drop-shadow(0 6px 12px rgba(0,0,0,.4))}' +
    '.finK.egre h3{font:400 44px/1.25 Georgia,"Times New Roman",serif;padding-bottom:4px;background:linear-gradient(100deg,#c8902c 0%,#ffe39a 18%,#d9a441 30%,#c8902c 42%,#fff8dc 50%,#c8902c 58%,#d9a441 70%,#ffe39a 82%,#c8902c 100%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:egreBrillo 5s linear infinite;filter:drop-shadow(0 0 10px rgba(255,214,120,.35))}' +
    '@keyframes egreBrillo{from{background-position:100% 0}to{background-position:-150% 0}}' +
    '@media (prefers-reduced-motion:reduce){.finK.egre h3{animation:none}}' +
    '.finK.egre p{color:#d9d2ff}' +
    '.finK.egre .fila{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:18px}' +
    '.finK.egre .fila div{border-radius:16px;padding:12px 14px;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,227,154,.25);font-weight:800}' +
    '.finK.egre .fila small{display:block;color:#ffe39a;font-size:12px;letter-spacing:2px;text-transform:uppercase}' +
    '.finK.egre .fila span{display:block;color:#a99be0;font-size:13px;font-weight:700}' +
    '.finK.egre .fila div.hoy{background:linear-gradient(135deg,rgba(255,227,154,.3),rgba(255,227,154,.12));box-shadow:inset 0 0 0 2px #ffe39a}' +
    '.fin .dia .s{display:block}' +'html.oscuro .fin{background:linear-gradient(160deg,#211a4d,#151236 70%);box-shadow:inset 0 0 0 1px rgba(255,210,63,.28),0 0 26px rgba(255,176,46,.12),0 14px 30px rgba(0,0,0,.4)}' +'html.oscuro .fin::before{background:radial-gradient(circle at 100% 0,rgba(255,210,63,.16),transparent 40%),radial-gradient(circle at 0 100%,rgba(255,93,143,.12),transparent 45%)}' +'html.oscuro .fin .dia{background:rgba(255,255,255,.07);color:#b9b2e6}html.oscuro .fin .dia b,html.oscuro .fin .dia i{color:#eef0ff}' +'html.oscuro .fin .dia.ya{opacity:.45}' +'html.oscuro .fin .dia.hoy{background:linear-gradient(135deg,#ffd23f,#ffb02e);color:#4a2e08;box-shadow:0 0 22px rgba(255,190,60,.45)}html.oscuro .fin .dia.hoy b,html.oscuro .fin .dia.hoy i{color:#2e1a04}' +'html.oscuro .fin .barra{background:rgba(255,255,255,.1)}' +'.finK.egre .fila div.ya{opacity:.5}' +'@media (max-width:700px){' +'.fin{padding:16px 16px 14px;margin-bottom:18px;border-radius:22px}.fin .top{gap:4px 12px;flex-wrap:wrap;align-items:center}.fin .top>div:not(.reloj){flex:1 1 0;min-width:0}.fin .num{font-size:46px;min-width:0}.fin h2{font-size:19px;line-height:1.2}.fin .sub2{display:none}' +'.fin .reloj{position:relative;flex:1 0 100%;margin:6px 0 0;text-align:left;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:13px}.fin .reloj b{display:inline;font-size:18px}' +'.fin .semana{display:flex;gap:8px;margin-top:12px}.fin .dia{flex:1 1 0;min-width:0;padding:9px 11px}.fin .dia.ya{display:none}.fin .dia .s{display:none}.fin .dia:hover{transform:none}' +'.fin.ultimo .semana{display:none}.fin .barra{margin-top:14px;height:8px}.fin .barra em{font-size:18px;top:-9px}.fin .pie{display:none}' +'.finK{padding:14px 16px;gap:12px}.finK .e{font-size:34px}.finK h3{font-size:18px}.finK p{font-size:14px}' +'.finK.egre{padding:18px 16px}.finK.egre .cab{gap:12px}.finK.egre .e{font-size:38px}.finK.egre h3{font-size:30px}.finK.egre p{font-size:14px}' +'.finK.egre .fila{display:flex;gap:8px;margin-top:14px}.finK.egre .fila div{flex:1 1 0;min-width:0;padding:10px 11px;font-size:14px}.finK.egre .fila div.ya{display:none}.finK.egre .fila small{font-size:10px;letter-spacing:1px}.finK.egre .fila span{font-size:12px}' +'}';
  document.head.appendChild(css);

  function diasQuedan(h) { var n = 0; DIAS.forEach(function (x) { if (new Date(2026, 11, x.d, 23, 59) >= h) n++; }); return n; }
  function reloj(h) { var s = Math.max(0, Math.floor((VAC - h) / 1000)); return Math.floor(s / 86400) + 'd ' + String(Math.floor(s / 3600) % 24).padStart(2, '0') + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function hoyD(h) { return h.getMonth() === 11 ? h.getDate() : 0; }
  function cartelInicio() {
    var h = ahora(), q = diasQuedan(h), pct = Math.min(100, (h - INI) / (VAC - INI) * 100), d = hoyD(h), clase = '';
    try { clase = (JSON.parse(localStorage.getItem('portalClase') || '""') || '').split('/')[1] || ''; } catch (e) { }
    var el = document.createElement('section'); el.className = 'fin' + (q <= 1 ? ' ultimo' : '');
    if (h >= VAC) {
      el.innerHTML = '<div class="top"><span class="num">❤</span><div><h2>¡Terminamos el 2026!</h2><div class="sub2">Gracias por cada clase, cada idea y cada juego. ¡Felices vacaciones!</div></div></div>';
      return el;
    }
    el.innerHTML = '<div class="top"><span class="num">' + q + '</span><div><h2>' + (q === 1 ? '¡Hoy es el último día de clases!' : 'Quedan ' + q + ' días de clase') + '</h2><div class="sub2">No es para estar tristes: ¡es para festejar todo lo que hicimos este año! 🎉</div></div>' +
      '<div class="reloj">Para las vacaciones 🏖<b data-fin-reloj>' + reloj(h) + '</b></div></div>' +
      '<div class="semana">' + DIAS.map(function (x) {
        return '<div class="dia' + (x.d === d ? ' hoy' : x.d < d ? ' ya' : '') + (x.k && x.k === clase ? ' mia' : '') + '"><b>' + x.n + ' ' + x.d + (x.d === d ? ' · hoy' : '') + '</b><i>' + x.t + '</i>' + (x.s ? '<span class="s">' + x.s + '</span>' : '') + '</div>';
      }).join('') + '</div>' +
      '<div class="barra"><span style="width:0"></span><em style="left:0">✈</em></div>' +
      '<div class="pie">El año de clases va por el <b>' + pct.toFixed(1).replace('.', ',') + '%</b>. ¡Último tramo!</div>';
    setTimeout(function () { el.querySelector('.barra span').style.width = pct + '%'; el.querySelector('.barra em').style.left = pct + '%'; }, 120);
    return el;
  }
  function cartelClase(id, color) {
    var C = CLASE[id]; if (!C) return null; var el = document.createElement('section'), d = hoyD(ahora());
    if (id === '6') {
      el.className = 'finK egre';
      el.innerHTML = '<div class="cab"><span class="e">' + C.e + '</span><div><h3>' + C.h + '</h3><p>' + C.p + '</p></div></div><div class="fila">' +
        C.fila.map(function (f) { return '<div' + (+f[0].slice(4) === d ? ' class="hoy"' : +f[0].slice(4) < d ? ' class="ya"' : '') + '><small>' + f[0] + (+f[0].slice(4) === d ? ' · hoy' : '') + '</small>' + (f[3] && ahora() >= new Date(2026, 11, 14, 12, 0) ? f[3] + '<span>' + f[4] : f[1] + '<span>' + f[2]) + '</span></div>'; }).join('') + '</div>';
    } else { el.className = 'finK'; el.style.setProperty('--kc', color); el.innerHTML = '<span class="e">' + C.e + '</span><div><h3>' + C.h + '</h3><p>' + C.p + '</p></div>'; }
    return el;
  }
  var app = document.getElementById('app'); if (!app) return;
  function poner() {
    if (app.querySelector('.fin,.finK')) return;
    var p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), col = colegio();
    if (col === 'mta' || p[0] === 'mta') return;
    var sub = app.querySelector('.sub'); if (!sub) return;
    var el = null;
    if (!p.length) { if (col === 'scjm') el = cartelInicio(); }
    else if (p[0] === 'scjm' && p[1]) { var k = (window.JUEGOS.colegios[0].clases || []).filter(function (x) { return x.id === p[1]; })[0]; el = cartelClase(p[1], k ? k.color : '#ffd23f'); }
    if (el) sub.parentNode.insertBefore(el, sub.nextSibling);
  }
  new MutationObserver(poner).observe(app, { childList: true });
  poner();
  setInterval(function () { var r = document.querySelector('[data-fin-reloj]'); if (r) r.textContent = reloj(ahora()); }, 1000);
})();
