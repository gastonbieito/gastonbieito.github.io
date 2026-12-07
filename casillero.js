// Mi casillero: un botón chico (pero distinto a los juegos) debajo de los juegos de 3.º-4.º-5.º y 6.º SCJM.
// Idea de los chicos de 6.º: guardar en la web los archivos de otras clases. Abre /casillero/ (los archivos quedan
// en el navegador de cada compu). En el celu no se abre: sale un aviso propio, distinto al de los juegos.
(function () {
  var CLASES = { 'scjm/345': 1, 'scjm/6': 1 };
  var css = document.createElement('style');
  css.textContent =
    '.casi{display:flex;align-items:center;gap:14px;width:fit-content;max-width:100%;margin:0 auto 22px;padding:10px 18px 10px 10px;border-radius:18px;text-decoration:none;color:#fff;background:linear-gradient(135deg,#5b6b94,#3c4a6e);box-shadow:0 5px 0 #26304d;font:inherit;cursor:pointer;transition:transform .15s,box-shadow .15s}' +
    '.casi:hover{transform:translateY(-2px);box-shadow:0 7px 0 #26304d}' +
    '.casi .pu{width:34px;height:42px;border-radius:7px;background:linear-gradient(180deg,#8a9bc4,#6a7aa4);box-shadow:inset 0 0 0 2px rgba(255,255,255,.2);position:relative;flex:none}' +
    '.casi .pu::before{content:"";position:absolute;left:6px;right:6px;top:7px;height:2px;background:rgba(0,0,0,.25);box-shadow:0 5px 0 rgba(0,0,0,.25)}' +
    '.casi .pu::after{content:"";position:absolute;right:5px;top:22px;width:5px;height:9px;border-radius:2px;background:#ffd34d}' +
    '.casi b{display:block;font-size:18px;font-weight:800}.casi small{display:block;font-size:13px;opacity:.85}' +
    '.casi .pc{margin-left:6px;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.16);font-size:12px;font-weight:800;white-space:nowrap}' +
    '.casiM{position:fixed;inset:0;z-index:30;display:grid;place-items:center;padding:18px;background:rgba(20,16,50,.55)}' +
    '.casiM .bx{max-width:380px;background:#fff;color:#24204a;border-radius:24px;padding:24px 20px;text-align:center;box-shadow:0 6px 0 #b9c3dc}' +
    '.casiM .pu{margin:0 auto 12px;width:46px;height:56px}' +
    '.casiM h3{margin:0 0 8px;font-size:22px}.casiM p{margin:0 0 16px;color:#6b6790}' +
    '.casiM button{border:0;border-radius:999px;padding:11px 24px;background:#3c4a6e;color:#fff;font:800 17px Nunito,sans-serif;cursor:pointer}' +
    '.casi .pc{display:none}.solopc .casi{margin:22px auto 6px}.solopc .casi .pc{display:inline-block;margin:6px 0 0}' +
    '@media (max-width:560px){.casi{width:100%}}';
  document.head.appendChild(css);
  function celu() { return matchMedia('(pointer:coarse)').matches && !matchMedia('(pointer:fine)').matches; }
  window.casilleroPoner = function (lugar, donde) {
    if (!CLASES[donde] || !lugar) return;
    var a = document.createElement('a');
    a.className = 'casi'; a.href = '/casillero/';
    a.innerHTML = '<span class="pu"></span><span><b>Mi casillero</b><small>💡 Idea de 6.º: guardá acá tus archivos de otras clases</small><span class="pc">💻 Solo en la compu</span></span>';
    a.addEventListener('click', function (e) {
      if (!celu()) return;
      e.preventDefault();
      var m = document.createElement('div'); m.className = 'casiM';
      m.innerHTML = '<div class="bx"><div class="casi" style="all:unset"><span class="pu" style="display:block;border-radius:8px;background:linear-gradient(180deg,#8a9bc4,#6a7aa4);margin:0 auto 12px;width:46px;height:56px"></span></div><h3>El casillero se abre en la compu</h3><p>Tus archivos quedan guardados en el navegador de cada compu de la escuela, no en el celu.</p><button>Entendido</button></div>';
      m.onclick = function (ev) { if (ev.target === m || ev.target.tagName === 'BUTTON') m.remove(); };
      document.body.appendChild(m);
    });
    // en la compu va arriba de los juegos (justo abajo de la peli); en el celu, abajo de todo
    lugar.parentNode.insertBefore(a, celu() || document.documentElement.classList.contains('solopc') ? lugar.nextSibling : lugar);
  };
})();
