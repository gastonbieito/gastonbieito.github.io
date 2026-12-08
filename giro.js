// Giroscopio en el celu: al mover el teléfono, los botones importantes (elegir colegio, la película,
// el escudo y el avatar) se inclinan apenas y les pasa un brillo, como cuando pasás el mouse en la compu.
// Es suave a propósito: reacciona al MOVIMIENTO y vuelve solo a su lugar cuando dejás el celu quieto.
(function () {
  'use strict';
  var tactil = window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!tactil || quieto || !('DeviceOrientationEvent' in window)) return;

  // Cuánto se mueve cada cosa (1 = lo máximo). Las cards de clase, menos.
  var FUERZA = [['.tile.school', 1], ['.cine', .8], ['.hola .yo', 1.2], ['.tit .te', 1.3], ['.tile.klass', .55]];
  var css = document.createElement('style');
  css.textContent =
    '.giro{will-change:transform;transition:none!important}.giro:not(.tile):not(.cine){position:relative}' +
    '.giro>.glare,.giro>.giroBr{opacity:1!important}' +
    '.giroBr{position:absolute;inset:0;pointer-events:none;border-radius:inherit;z-index:2;opacity:0;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.22),rgba(255,255,255,0) 55%)}' +
    '.hola .yo>.giroBr{border-radius:50%}';
  document.head.appendChild(css);

  var base = null, obj = { x: 0, y: 0 }, act = { x: 0, y: 0 }, lista = [], ultBusca = 0, andando = false;
  var lim = function (v, a) { return v < -a ? -a : v > a ? a : v; };
  function buscar() {
    lista = [];
    FUERZA.forEach(function (f) {
      document.querySelectorAll(f[0]).forEach(function (el) {
        el.classList.add('giro');
        // El brillo: las tarjetas ya tienen .glare (deco.js); al resto le ponemos uno propio.
        if (!el.querySelector(':scope>.glare,:scope>.giroBr') && el.tagName !== 'IMG') { var g = document.createElement('span'); g.className = el.classList.contains('tile') ? 'glare' : 'giroBr'; el.appendChild(g); }
        lista.push([el, f[1]]);
      });
    });
    // El escudo dentro de la tarjeta del colegio se corre un poquito más que la tarjeta: efecto de profundidad.
    document.querySelectorAll('.school .medal').forEach(function (m) { lista.push([m, 'medalla']); });
  }

  window.addEventListener('deviceorientation', function (e) {
    if (e.beta == null || e.gamma == null) return;
    var b = e.beta, g = e.gamma;
    if (!base) base = { b: b, g: g };
    // La "posición de descanso" sigue al celu despacito: si lo dejás quieto, todo vuelve al centro.
    base.b += (b - base.b) * .025; base.g += (g - base.g) * .025;
    obj.y = lim(b - base.b, 18); obj.x = lim(g - base.g, 18);
    if (!andando) { andando = true; requestAnimationFrame(cuadro); }
  });

  function cuadro(t) {
    if (document.hidden) { andando = false; return; }
    if (t - ultBusca > 600) { ultBusca = t; buscar(); }
    act.x += (obj.x - act.x) * .1; act.y += (obj.y - act.y) * .1;
    var fx = act.x / 18, fy = act.y / 18; // de -1 a 1
    lista.forEach(function (p) {
      var el = p[0], k = p[1];
      if (k === 'medalla') { el.style.transform = 'translate(' + (fx * 7).toFixed(2) + 'px,' + (fy * 6).toFixed(2) + 'px)'; return; }
      var r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = 'perspective(800px) rotateX(' + (-fy * 6 * k).toFixed(2) + 'deg) rotateY(' + (fx * 7 * k).toFixed(2) + 'deg)';
      el.style.setProperty('--gx', (50 + fx * 45).toFixed(1) + '%'); el.style.setProperty('--gy', (50 + fy * 45).toFixed(1) + '%');
    });
    if (Math.abs(obj.x - act.x) + Math.abs(obj.y - act.y) > .02 || Math.abs(act.x) + Math.abs(act.y) > .05) requestAnimationFrame(cuadro); else andando = false;
  }

  // En iPhone hay que pedir permiso para leer el movimiento; se pide con el primer toque.
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    var pedir = function () {
      document.removeEventListener('touchend', pedir, true);
      try { DeviceOrientationEvent.requestPermission().catch(function () { }); } catch (e) { }
    };
    document.addEventListener('touchend', pedir, true);
  }
})();
