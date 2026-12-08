// Cartas de despedida del profe: una para 5.º y otra para 6.º del MTA. Sale sola la PRIMERA vez que la compu
// (o el celu) entra a la página de esa clase: un sobre con sello rojo; al tocar el sello aparece la carta.
// Después queda un botoncito "La carta del profe" en esa clase para volver a leerla.
(function () {
  'use strict';
  var clave = function (k) { return 'portalCartaMTA' + k; };
  var leida = function (k) { try { return !!localStorage.getItem(clave(k)); } catch (e) { return true; } };
  var marcar = function (k) { try { localStorage.setItem(clave(k), '1'); } catch (e) { } };
  var mudo = function () { try { return JSON.parse(localStorage.getItem('portalMute') || 'false'); } catch (e) { return false; } };

  var TEXTOS = {
    '5': [
      'Hola, chicos y chicas de 5.º:',
      'Les escribo esto porque no me pude despedir. Me enteré tarde de que la última clase era también el último día, y cuando me di cuenta ya no había vuelta.',
      'Así que se lo dejo acá: gracias. Gracias por las clases, por las preguntas y por las risas. Fue un placer compartir el año con ustedes.',
      'Me quedo con muchos recuerdos lindos. Helvecio, las micro:bit, el Detective Pixel, y cada vez que alguno me llamaba porque le había salido algo.',
      'Los juegos van a seguir acá, así que pueden entrar cuando quieran.',
      'Que tengan unas muy lindas fiestas y unas buenas vacaciones. ¡Y que les vaya muy bien en 6.º!'
    ],
    '6': [
      'Hola, chicos y chicas de 6.º:',
      'Les escribo esto porque no me pude despedir. Me enteré tarde de que la última clase era también el último día, y cuando me di cuenta ya no había vuelta.',
      'Así que se lo dejo acá: gracias. Gracias por las clases, por las preguntas y por las risas. Fue un placer compartir el año con ustedes.',
      'Me quedo con muchos recuerdos lindos. La Estación Helvecia, el robot perdido, El rumor, el Detective Pixel, y cada vez que alguno me llamaba porque le había salido algo.',
      'Los juegos van a seguir acá, así que pueden entrar cuando quieran.',
      'Que tengan unas muy lindas fiestas y unas buenas vacaciones. Ahora termina la escuela y empieza algo nuevo: ¡que les vaya muy bien en el liceo!'
    ]
  };
  var TEXTO = [], CLASE = '';

  var css = document.createElement('style');
  css.textContent =
    '.cartaV{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(ellipse at 50% 40%,rgba(60,30,20,.78),rgba(12,6,4,.9));backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);animation:cartaFade .5s ease;overflow-y:auto}' +
    '@keyframes cartaFade{from{opacity:0}}' +
    '.cartaV.chau{animation:cartaChau .45s ease forwards}@keyframes cartaChau{to{opacity:0}}' +
    '.cEsc{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px;perspective:1400px}' +
    '.cSobre{position:relative;isolation:isolate;width:min(560px,90vw);aspect-ratio:1.55;transition:transform .9s cubic-bezier(.5,0,.3,1),opacity .7s;animation:cartaLlega .9s cubic-bezier(.34,1.3,.64,1)}' +
    '@keyframes cartaLlega{from{transform:translateY(60px) rotate(-6deg) scale(.85);opacity:0}}' +
    '.cSobre.baja{transform:translateY(55vh) scale(.9);opacity:0}' +
    '.cAtras{position:absolute;inset:0;z-index:0;border-radius:10px;background:#d9c39a;box-shadow:0 30px 60px rgba(0,0,0,.55)}' +
    '.cPapel{position:absolute;z-index:2;left:6%;right:6%;top:6%;height:86%;border-radius:6px;background:#fffaf0 repeating-linear-gradient(transparent 0 22px,#efe2c8 22px 23px);box-shadow:0 2px 6px rgba(0,0,0,.15);transition:transform .9s cubic-bezier(.4,0,.2,1);padding:9% 8%;font:italic 600 clamp(12px,2.6vw,16px)/1.5 Georgia,serif;color:#7a5a3a}' +
    '.cSobre.sale .cPapel{transform:translateY(-58%)}' +
    '.cFrente{position:absolute;inset:0;z-index:3;border-radius:10px;pointer-events:none;background:linear-gradient(160deg,#f4e4c1,#e8d3a8);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);box-shadow:inset 0 -2px 0 rgba(0,0,0,.08)}' +
    '.cFrente::before{content:"";position:absolute;inset:0;background:linear-gradient(to top right,transparent 49.6%,rgba(120,80,40,.18) 50%,transparent 50.6%),linear-gradient(to top left,transparent 49.6%,rgba(120,80,40,.18) 50%,transparent 50.6%)}' +
    '.cSolapa{position:absolute;left:0;right:0;top:0;height:58%;transform-origin:top;transition:transform .8s cubic-bezier(.5,0,.3,1),z-index 0s .4s;z-index:6;pointer-events:none}' +
    '.cSolapa::before{content:"";position:absolute;inset:0;background:linear-gradient(#ead5aa,#dfc694);clip-path:polygon(0 0,100% 0,50% 100%);filter:drop-shadow(0 3px 2px rgba(0,0,0,.2))}' +
    '.cSobre.abre .cSolapa{transform:rotateX(180deg);z-index:1}' +
    '.cDest{position:absolute;left:0;right:0;bottom:12%;z-index:4;text-align:center;font:italic 700 clamp(16px,3.6vw,24px)/1.25 Georgia,serif;color:#6b4423;pointer-events:none}' +
    '.cDest small{display:block;font:800 clamp(10px,2vw,12px) Nunito,sans-serif;letter-spacing:3px;text-transform:uppercase;color:#a07a4a;font-style:normal;margin-bottom:4px}' +
    '.cEstampa{position:absolute;right:5%;top:8%;width:15%;aspect-ratio:.82;background:#fff;padding:4px;border:2px dashed #c9a06a;transform:rotate(6deg);z-index:4;pointer-events:none}' +
    '.cEstampa div{width:100%;height:100%;background:linear-gradient(#e0731f,#b8520f);display:grid;place-items:center;color:#fff;font:800 clamp(9px,2vw,13px) Nunito,sans-serif;text-align:center;line-height:1.1}' +
    '.cSello{position:absolute;left:50%;top:56%;width:min(96px,17vw);aspect-ratio:1;margin:calc(min(96px,17vw)/-2) 0 0 calc(min(96px,17vw)/-2);border:0;padding:0;border-radius:50%;cursor:pointer;z-index:7;background:radial-gradient(circle at 38% 32%,#e8453c,#b3161b 55%,#7d0c10);box-shadow:0 6px 14px rgba(80,0,0,.5),inset 0 -5px 10px rgba(0,0,0,.35),inset 0 4px 8px rgba(255,150,140,.35);transition:transform .25s,opacity .4s;animation:selloLat 2s ease-in-out infinite}' +
    '.cSello::before{content:"";position:absolute;inset:-7%;border-radius:47% 53% 50% 48%/52% 46% 54% 48%;background:inherit;z-index:-1;filter:brightness(.85)}' +
    '.cSello span{position:absolute;inset:16%;border-radius:50%;border:2px solid rgba(255,200,190,.45);display:grid;place-items:center;font:italic 700 clamp(22px,5vw,38px) Georgia,serif;color:rgba(255,215,205,.85);text-shadow:0 -1px 0 rgba(0,0,0,.35)}' +
    '.cSello:hover{transform:scale(1.07)}' +
    '@keyframes selloLat{0%,100%{box-shadow:0 6px 14px rgba(80,0,0,.5),0 0 0 0 rgba(255,80,70,.5),inset 0 -5px 10px rgba(0,0,0,.35)}50%{box-shadow:0 6px 14px rgba(80,0,0,.5),0 0 0 14px rgba(255,80,70,0),inset 0 -5px 10px rgba(0,0,0,.35)}}' +
    '.cSello.rompe{animation:none;transform:scale(1.5);opacity:0;pointer-events:none}' +
    '.cPista{font:800 17px Nunito,sans-serif;color:#f3dcc0;letter-spacing:.5px;animation:pista 1.8s ease-in-out infinite;text-align:center}' +
    '@keyframes pista{50%{opacity:.55}}' +
    '.cHoja{position:relative;width:min(640px,100%);max-height:calc(100vh - 32px);overflow-y:auto;border-radius:14px;background:#fffaf0;color:#4a3220;box-shadow:0 30px 80px rgba(0,0,0,.6);padding:clamp(26px,5vw,48px) clamp(22px,5vw,54px) 30px;animation:hojaSube .8s cubic-bezier(.34,1.2,.64,1);background-image:radial-gradient(circle at 100% 0,rgba(224,115,31,.1),transparent 45%),radial-gradient(circle at 0 100%,rgba(194,24,29,.06),transparent 40%);overscroll-behavior:contain}' +
    '@keyframes hojaSube{from{transform:translateY(80px) scale(.9) rotate(-2deg);opacity:0}}' +
    '.cHoja .roto{position:absolute;top:-2px;left:50%;width:70px;height:40px;margin-left:-35px;border-radius:0 0 40px 40px;background:radial-gradient(circle at 50% 0,#c2181d,#8e0f13);box-shadow:0 4px 8px rgba(80,0,0,.35)}' +
    '.cHoja .lug{font:800 12px Nunito,sans-serif;letter-spacing:3px;text-transform:uppercase;color:#b8520f;text-align:center;margin:22px 0 18px}' +
    '.cHoja p{font:400 clamp(16px,2.4vw,18.5px)/1.62 Georgia,"Times New Roman",serif;margin:0 0 14px;opacity:0;animation:linea .7s ease forwards}' +
    '.cHoja p:first-of-type{font-style:italic;font-weight:700;font-size:clamp(18px,2.8vw,21px);color:#8a3a12}' +
    '@keyframes linea{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '.cFirma{display:flex;align-items:center;justify-content:flex-end;gap:14px;margin-top:22px;opacity:0;animation:linea .8s ease forwards}' +
    '.cFirma img{width:64px;height:64px;border-radius:50%;background:#e9dcff;box-shadow:0 0 0 3px #fff,0 4px 10px rgba(0,0,0,.2)}' +
    '.cFirma div{text-align:right;font:italic 400 15px Georgia,serif;color:#7a5a3a}' +
    '.cFirma b{display:block;font:italic 700 clamp(26px,4vw,32px)/1.1 "Segoe Script","Brush Script MT","Snell Roundhand",cursive;color:#2a4fa0}' +
    '.cCerrar{display:block;margin:24px auto 0;border:0;border-radius:999px;padding:13px 30px;background:#c2181d;color:#fff;font:800 17px Nunito,sans-serif;cursor:pointer;box-shadow:0 5px 0 #7d0c10;opacity:0;animation:linea .6s ease forwards}' +
    '.cCerrar:hover{transform:translateY(-2px)}' +
    '.cPill{display:inline-flex;align-items:center;gap:8px;margin:2px 0 14px;padding:7px 15px 7px 11px;border:0;border-radius:999px;background:#fff5e8;color:#8a3a12;font:800 14px Nunito,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #f1d2b0}' +
    '.cPill:hover{background:#ffe9d1}.cPill svg{width:22px;height:22px}' +
    'html.oscuro .cPill,body.oscuro .cPill{background:rgba(255,245,232,.12);color:#ffd2ad;box-shadow:0 0 0 2px rgba(241,210,176,.35)}' +
    '@media (prefers-reduced-motion:reduce){.cSobre,.cHoja,.cHoja p,.cFirma,.cCerrar,.cSello{animation:none!important;opacity:1!important}}';
  document.head.appendChild(css);

  function sonido(notas) {
    if (mudo()) return;
    try {
      var a = sonido.ac || (sonido.ac = new (window.AudioContext || window.webkitAudioContext)());
      if (a.state === 'suspended') a.resume();
      notas.forEach(function (n, i) {
        var t = a.currentTime + i * .13, o = a.createOscillator(), g = a.createGain(), o2 = a.createOscillator(), g2 = a.createGain();
        o.type = 'sine'; o.frequency.value = n; o2.type = 'sine'; o2.frequency.value = n * 2.76;
        g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.09, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 1.6);
        g2.gain.setValueAtTime(.0001, t); g2.gain.linearRampToValueAtTime(.02, t + .01); g2.gain.exponentialRampToValueAtTime(.0001, t + .5);
        o.connect(g); g.connect(a.destination); o2.connect(g2); g2.connect(a.destination); o.start(t); o.stop(t + 1.7); o2.start(t); o2.stop(t + .6);
      });
    } catch (e) { }
  }

  var abierta = null;
  function abrir(directo) {
    TEXTO = TEXTOS[CLASE]; var yo = CLASE;
    if (abierta) return;
    var v = document.createElement('div'); v.className = 'cartaV'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', 'Carta del profe Gastón');
    abierta = v;
    v.innerHTML = '<div class="cEsc"><div class="cSobre"><div class="cAtras"></div><div class="cPapel">Queridos chicos y chicas de 5.º y 6.º...</div><div class="cFrente"></div><div class="cSolapa"></div>' +
      '<div class="cEstampa"><div>MTA<br>2026</div></div><div class="cDest"><small>Una carta para</small>' + CLASE + '.º del MTA</div>' +
      '<button type="button" class="cSello" aria-label="Abrir la carta"><span>G</span></button></div><p class="cPista">Tocá el sello rojo para abrir la carta</p></div>';
    document.body.appendChild(v);
    var prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    var sobre = v.querySelector('.cSobre'), sello = v.querySelector('.cSello'), pista = v.querySelector('.cPista');
    function leer() {
      marcar(yo); sello.classList.add('rompe'); pista.style.visibility = 'hidden'; sonido([523.25, 659.25, 783.99]);
      setTimeout(function () { sobre.classList.add('abre'); }, 300);
      setTimeout(function () { sobre.classList.add('sale'); sonido([1046.5]); }, 1050);
      setTimeout(function () { sobre.classList.add('baja'); }, 2100);
      setTimeout(mostrarHoja, 2600);
    }
    function mostrarHoja() {
      var esc = v.querySelector('.cEsc'); esc.innerHTML = '';
      var h = document.createElement('article'); h.className = 'cHoja';
      h.innerHTML = '<div class="roto"></div><div class="lug">Rincón Digital · Diciembre 2026</div>' +
        TEXTO.map(function (t, i) { return '<p style="animation-delay:' + (.25 + i * .35).toFixed(2) + 's">' + t + '</p>'; }).join('') +
        '<div class="cFirma" style="animation-delay:' + (.4 + TEXTO.length * .35).toFixed(2) + 's"><div>Un abrazo grande,<b>Profe Gastón</b></div><img src="img/profe.svg" alt=""></div>' +
        '<button type="button" class="cCerrar" style="animation-delay:' + (.8 + TEXTO.length * .35).toFixed(2) + 's">Guardar la carta</button>';
      esc.appendChild(h);
      h.querySelector('.cCerrar').addEventListener('click', cerrar);
      sonido([783.99, 987.77, 1174.66, 1567.98]);
    }
    function cerrar() {
      v.classList.add('chau'); document.removeEventListener('keydown', tecla);
      setTimeout(function () { v.remove(); abierta = null; document.documentElement.style.overflow = prevOv; ponerPill(); }, 450);
    }
    function tecla(e) { if (e.key === 'Escape' && v.querySelector('.cHoja')) cerrar(); else if ((e.key === 'Enter' || e.key === ' ') && !sello.classList.contains('rompe') && document.body.contains(sello)) { e.preventDefault(); leer(); } }
    document.addEventListener('keydown', tecla);
    sello.addEventListener('click', leer);
    if (directo) { marcar(yo); mostrarHoja(); }
  }

  // Botoncito para volver a leerla (solo en las páginas del MTA, después de abrirla la primera vez).
  var colegio = '';
  function ponerPill() {
    if (colegio !== 'mta' || !TEXTOS[CLASE] || !leida(CLASE)) return;
    var sub = document.querySelector('#app .sub'); if (!sub || document.querySelector('.cPill')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cPill';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2.5" fill="#f4e4c1" stroke="#c9a06a" stroke-width="1.5"/><path d="M2.8 6l9.2 7 9.2-7" fill="none" stroke="#c9a06a" stroke-width="1.5"/><circle cx="12" cy="12.6" r="3.2" fill="#c2181d"/></svg>La carta del profe';
    b.addEventListener('click', function () { abrir(true); });
    sub.insertAdjacentElement('afterend', b);
  }

  // index.html la llama en cada cambio de página con el colegio y la clase que se están mostrando.
  window.cartaDespedida = function (id, clase) {
    colegio = id || ''; CLASE = clase || '';
    if (colegio !== 'mta' || !TEXTOS[CLASE]) return;
    if (!leida(CLASE)) setTimeout(function () { abrir(false); }, 500); else ponerPill();
  };
})();
