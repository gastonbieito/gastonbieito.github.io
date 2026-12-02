// Música de fondo y sonidos de botones del portal.
// La música es propia y se genera en vivo: cada sección elige acordes, arpegio y melodía al azar,
// así nunca suena igual dos veces seguidas y no se nota que se repite. Estilo retro y tranquilo:
// flauta tipo ocarina, arpa, bajo suave, un colchón de fondo y alguna campanita de 8 bits.
// Botón de nota musical al lado de la luna; se guarda en portalMusica. Si el sonido está apagado, la música también.
(function () {
  'use strict';
  var Snd = window.portalSnd; if (!Snd) return;
  var ls = { get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  var rnd = Math.random, pick = function (a) { return a[Math.floor(rnd() * a.length)]; };
  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };

  // ---------- Sonidos de interfaz (tipo consola: cortitos, limpios y con un poquito de brillo) ----------
  var PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
  function tic(f, v, t) {
    var a = Snd.ctx(); if (!a) return;
    var s = a.currentTime + (t || 0), o = a.createOscillator(), g = a.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f * 1.25, s); o.frequency.exponentialRampToValueAtTime(f, s + .018);
    g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v, s + .003); g.gain.exponentialRampToValueAtTime(.0001, s + .07);
    o.connect(g); g.connect(Snd.bus); o.start(s); o.stop(s + .1);
  }
  // Al pasar el mouse: un "tic" suave. En las grillas de tarjetas, cada tarjeta es una nota distinta de una escala,
  // así al recorrerlas suena una melodía. Cada tipo de cosa tiene su propio timbre.
  var ultimo = null, tUlt = 0;
  function hover(el) {
    var now = performance.now(); if (el === ultimo || now - tUlt < 35) { ultimo = el; return; }
    ultimo = el; tUlt = now;
    var grid = el.parentElement, i = grid ? Array.prototype.indexOf.call(grid.children, el) : 0;
    if (el.matches('a.tile, .game, a.game')) { tic(hz(84 + PENTA[i % PENTA.length]), .05); Snd.air(0, .02, 6000, 4000, .05, 3); }
    else if (el.matches('a.mini')) ({ 'pixel-bit': [0, 4, 7, 9, 12], 'orquesta-bit': [0, 7, 4, 12], 'laberinto-bit': [0, 4, 0, 7], 'memoria-bit': [0, 5, 9, 14] }[el.dataset.mini] || [0, 2, 4, 7]).forEach(function (p, n) { setTimeout(function () { tic(hz(84 + p), .05); }, n * 110); }); // cuatro teclas seguidas
    else if (el.matches('a.crumb, a.logo')) tic(hz(91), .04);
    else if (el.matches('a.chip')) tic(hz(88 + PENTA[i % 5]), .04);
    else tic(hz(93), .035);
  }
  // Al hacer clic: "clac" con cuerpo y una campanita arriba. Volver (migas, logo) suena para abajo.
  Snd.sel = function (el) {
    var atras = el && el.matches && el.matches('a.crumb, a.logo');
    Snd.air(0, .016, 5200, 3000, .2, 3);
    if (atras) { Snd.glide(1320, 880, 0, .08, .07); Snd.bell(1318.5, .05, .25, .03); }
    else { Snd.glide(880, 1320, 0, .06, .07); Snd.bell(1760, .045, .35, .04); Snd.bell(2637, .09, .3, .02); }
  };
  var SEL_H = 'a.tile, a.mini, a.game, .game, a.chip, a.crumb, a.logo, button, .me, [role=button], label';
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    var el = e.target.closest && e.target.closest(SEL_H); if (!el) { ultimo = null; return; }
    if (!el.contains(e.relatedTarget)) hover(el);
  });
  // Los botones sueltos (no tarjetas) también hacen clic. Las tarjetas ya lo hacen desde index.html.
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button, label');
    if (el && !el.closest('a') && !el.matches('.mute') && !el.matches('.mezcla label')) Snd.sel(el);
  }, true);

  // ---------- Música ----------
  var on = ls.get('portalMusica', true), M = null, corriendo = false, timer = null;
  var BPM = 74, CORCHEA = 60 / BPM / 2;
  // Acordes (todos con las notas blancas del piano, en clave de Fa lidio / Re dórico).
  var AC = {
    F: [53, 57, 60, 64, 67], G: [55, 59, 62, 64, 67], Em: [52, 55, 59, 62, 64], Am: [57, 60, 64, 67, 71],
    Dm: [50, 53, 57, 60, 64], C: [48, 52, 55, 59, 62], Bdim: [47, 50, 53, 57, 60]
  };
  var PROG = [['F', 'G', 'Em', 'Am'], ['Dm', 'G', 'C', 'Am'], ['F', 'Em', 'Dm', 'G'], ['Am', 'F', 'C', 'G'], ['Dm', 'Am', 'F', 'G'], ['F', 'C', 'Dm', 'Em']];
  var ESCALA = [0, 2, 4, 5, 7, 9, 11];
  var ARP = [[0, 2, 4, 5, 7, 5, 4, 2], [0, 1, 2, 3, 4, 3, 2, 1], [0, 3, 1, 4, 2, 5, 3, 6], [0, 2, 3, 5, 7, 8, 7, 5], [0, -1, 2, -1, 4, -1, 3, 1]];
  var RIT = [[4, 2, 2, 6, 2], [3, 1, 4, 4, 4], [2, 2, 2, 2, 8], [6, 2, 4, 4], [4, 4, 8], [2, 4, 2, 8], [4, -2, 2, 8], [-4, 2, 2, 4, 4]];

  function armar() {
    var a = Snd.ctx(); if (!a) return null;
    if (M) return M;
    var out = a.createGain(); out.gain.value = .0001;
    var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
    out.connect(lp); lp.connect(a.destination);
    var seco = a.createGain(); seco.gain.value = 1; seco.connect(out);
    // eco (tres corcheas) con el agudo apagado en cada vuelta
    var dl = a.createDelay(2), fb = a.createGain(), dlp = a.createBiquadFilter(), eco = a.createGain();
    dl.delayTime.value = CORCHEA * 3; fb.gain.value = .34; dlp.type = 'lowpass'; dlp.frequency.value = 2400; eco.gain.value = .3;
    eco.connect(dl); dl.connect(dlp); dlp.connect(fb); fb.connect(dl); dlp.connect(out);
    // sala (reverb hecha con ruido que se apaga)
    var cv = a.createConvolver(), len = a.sampleRate * 3, ir = a.createBuffer(2, len, a.sampleRate);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / len, 3); }
    cv.buffer = ir; var sala = a.createGain(); sala.gain.value = .35; sala.connect(cv); cv.connect(out);
    var pulso = a.createPeriodicWave(new Float32Array([0, .6, .3, .2, .15, .1, .08]), new Float32Array(7));
    M = { a: a, out: out, seco: seco, eco: eco, sala: sala, pulso: pulso, sec: null, paso: 0, t: 0 };
    return M;
  }
  function nota(dest, f, s, dur, v, o) {
    o = o || {}; var a = M.a, osc = a.createOscillator(), g = a.createGain();
    if (o.ola) osc.setPeriodicWave(o.ola); else osc.type = o.tipo || 'sine';
    osc.frequency.value = f; if (o.det) osc.detune.value = o.det;
    var at = o.at || .005, rel = o.rel || dur;
    g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v, s + at);
    if (o.sus) { g.gain.setValueAtTime(v, s + Math.max(at, dur - .05)); g.gain.exponentialRampToValueAtTime(.0001, s + dur + rel); }
    else g.gain.exponentialRampToValueAtTime(.0001, s + at + rel);
    osc.connect(g); dest.forEach(function (d) { g.connect(d); });
    osc.start(s); osc.stop(s + dur + rel + .1); return osc;
  }
  var arpa = function (m, s, v) { var f = hz(m); nota([M.seco, M.eco, M.sala], f, s, .01, v, { tipo: 'triangle', rel: 1.6 }); nota([M.seco, M.sala], f * 2, s, .01, v * .25, { rel: .5 }); };
  var bajo = function (m, s, dur) { nota([M.seco], hz(m), s, dur, .11, { tipo: 'triangle', at: .02, sus: 1, rel: .3 }); };
  function ocarina(m, s, dur, v) {
    var a = M.a, f = hz(m), osc = nota([M.seco, M.eco, M.sala], f, s, dur, v, { at: .07, sus: 1, rel: .18 });
    nota([M.seco, M.sala], f, s, dur, v * .18, { tipo: 'triangle', at: .07, sus: 1, rel: .15 });
    if (dur > .35) { var lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, s); lg.gain.linearRampToValueAtTime(f * .006, s + Math.min(.5, dur)); lfo.connect(lg); lg.connect(osc.frequency); lfo.start(s); lfo.stop(s + dur + .3); }
    var r = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain(); r.buffer = Snd.nb; bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 2;
    g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v * .25, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + .12); r.connect(bp); bp.connect(g); g.connect(M.seco); r.start(s); r.stop(s + .15);
  }
  var colchon = function (acorde, s, dur) { acorde.slice(1, 4).forEach(function (m) { nota([M.sala, M.seco], hz(m), s, dur, .018, { at: 1.2, sus: 1, rel: 1.4, det: -6 }); nota([M.sala], hz(m), s, dur, .014, { at: 1.4, sus: 1, rel: 1.4, det: 7 }); }); };
  var chispa = function (m, s) { nota([M.eco, M.sala], hz(m), s, .01, .02, { ola: M.pulso, rel: .25 }); };

  // Melodía de 4 acordes: el 1.º y el 3.º comparten ritmo y forma (así suena a canción), el último resuelve.
  function melodia(prog) {
    var res = [], previa = 76, motivo = null;
    function grado(m) { var o = Math.floor((m - 60) / 12), r = ((m - 60) % 12 + 12) % 12, i = ESCALA.indexOf(r); return i < 0 ? null : o * 7 + i; }
    function deGrado(g) { var o = Math.floor(g / 7), i = ((g % 7) + 7) % 7; return 60 + o * 12 + ESCALA[i]; }
    prog.forEach(function (n, ci) {
      var ac = AC[n], rit = ci === 2 && motivo ? motivo.rit : pick(RIT), notas = [], p = 0;
      var tonos = ac.map(function (m) { var x = m; while (x < 70) x += 12; while (x > 86) x -= 12; return x; });
      rit.forEach(function (d, k) {
        if (d < 0) { p += -d; return; }
        var m;
        if (ci === 2 && motivo && motivo.forma[k] !== undefined) m = deGrado(grado(tonos[0]) + motivo.forma[k]);
        else if (k === 0) m = tonos.reduce(function (b, x) { return Math.abs(x - previa) < Math.abs(b - previa) ? x : b; });
        else if (ci === 3 && k === rit.length - 1) m = tonos.reduce(function (b, x) { return Math.abs(x - previa) < Math.abs(b - previa) ? x : b; }, tonos[0]);
        else { var g = grado(previa); if (g === null) g = 10; var paso = pick([-2, -1, -1, 1, 1, 2, 0, 3, -3]); m = deGrado(Math.max(7, Math.min(18, g + paso))); }
        notas.push({ p: ci * 16 + p, d: d, m: m }); previa = m; p += d;
      });
      if (ci === 0) motivo = { rit: rit, forma: notas.map(function (x) { return grado(x.m) - grado(tonos[0]); }) };
      res = res.concat(notas);
    });
    return res;
  }
  var ultProg = -1;
  function nuevaSeccion() {
    var i; do { i = Math.floor(rnd() * PROG.length); } while (i === ultProg); ultProg = i;
    var prog = PROG[i], pausa = rnd() < .18;
    return { prog: prog, arp: pick(ARP), conMel: !pausa && rnd() < .72, pausa: pausa, mel: melodia(prog), oct: pick([0, 0, 12]), bajoPat: pick([[0, 8], [0, 6, 10], [0]]) };
  }
  function pasoMusica(s) {
    var sec = M.sec, p = M.paso, ci = Math.floor(p / 16), ac = AC[sec.prog[ci]], enCh = p % 16;
    if (enCh === 0) colchon(ac, s, CORCHEA * 16);
    if (!sec.pausa) {
      if (sec.bajoPat.indexOf(enCh) >= 0) bajo(ac[0] - 12, s, CORCHEA * (enCh === 0 ? 6 : 4));
      var idx = sec.arp[p % 8];
      if (idx >= 0 && !(rnd() < .08)) { var tonos = ac.slice(1).concat(ac.slice(1).map(function (m) { return m + 12; })); arpa(tonos[idx % tonos.length] + sec.oct, s, .05 + (p % 8 === 0 ? .02 : 0)); }
    } else if (enCh % 4 === 0 && rnd() < .7) arpa(ac[1 + Math.floor(rnd() * 3)] + 12, s, .045);
    if (sec.conMel) sec.mel.forEach(function (n) { if (n.p === p) ocarina(n.m, s, CORCHEA * n.d * .95, .085); });
    if (rnd() < .035) chispa(pick(ac) + 24, s + CORCHEA * .5);
    M.paso++;
    if (M.paso >= 64) { M.paso = 0; M.sec = nuevaSeccion(); }
  }
  function tick() {
    if (!M) return;
    while (M.t < M.a.currentTime + .3) { pasoMusica(M.t); M.t += CORCHEA; }
  }
  // Volumen de la música y de los sonidos (0 a 100), se guardan en esta compu.
  var vol = { mus: ls.get('portalVolMus', 20), sfx: ls.get('portalVolSfx', 80) };
  var curva = function (v) { return Math.pow(v / 100, 1.6); }; // el oído escucha "en curva": así la mitad suena a la mitad
  var nivelMus = function () { return .9 * curva(vol.mus); };
  function aplicarVol() {
    if (Snd.bus) Snd.bus.gain.setTargetAtTime(1.1 * curva(vol.sfx) + .0001, Snd.ac.currentTime, .03);
    if (M && corriendo) { M.out.gain.cancelScheduledValues(M.a.currentTime); M.out.gain.setTargetAtTime(nivelMus() + .0001, M.a.currentTime, .08); }
  }
  var ctxOrig = Snd.ctx; Snd.ctx = function () { var nuevo = !this.ac, a = ctxOrig.call(this); if (a && nuevo) aplicarVol(); return a; };
  function sonando() { return on && vol.mus > 0 && !Snd.off && !document.hidden; }
  function sync() {
    var debe = sonando();
    if (debe && !corriendo) {
      if (!armar()) return;
      corriendo = true; M.sec = M.sec || nuevaSeccion(); M.t = Math.max(M.t, M.a.currentTime + .1);
      M.out.gain.cancelScheduledValues(M.a.currentTime); M.out.gain.setTargetAtTime(nivelMus() + .0001, M.a.currentTime, 1.2);
      timer = setInterval(tick, 60); tick();
    } else if (!debe && corriendo) {
      corriendo = false; clearInterval(timer);
      M.out.gain.cancelScheduledValues(M.a.currentTime); M.out.gain.setTargetAtTime(.0001, M.a.currentTime, .25);
    }
  }
  // El navegador no deja sonar nada hasta que la persona toca algo: arranca con el primer clic o tecla.
  ['pointerdown', 'keydown', 'click'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(sync, 0); }, true); });
  document.addEventListener('visibilitychange', sync);

  // Botón: nota musical, al lado de la luna.
  var b = document.createElement('button'); b.type = 'button'; b.className = 'luna musica';
  function pintar() {
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 18.5V6.5l11-2.5v12" fill="none" stroke="#24204a" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="6.5" cy="18.5" rx="3" ry="2.4" fill="#24204a"/><ellipse cx="17.5" cy="16" rx="3" ry="2.4" fill="#24204a"/>' +
      (on ? '' : '<path d="M3 3l18 18" stroke="#ef476f" stroke-width="2.6" stroke-linecap="round"/>') + '</svg>';
    b.title = on ? 'Apagar la música' : 'Prender la música'; b.setAttribute('aria-label', b.title);
    b.classList.toggle('off', !on);
  }
  b.addEventListener('click', function () { on = !on; ls.set('portalMusica', on); pintar(); if (on && Snd.off) { b.title = 'Prendé el sonido para escuchar la música'; } setTimeout(sync, 0); });
  pintar();
  var luna = document.querySelector('header .luna:not(.musica)'), mute = document.querySelector('header .mute');
  if (luna) luna.parentNode.insertBefore(b, luna.nextSibling); else if (mute) mute.parentNode.insertBefore(b, mute);
  var st = document.createElement('style');
  st.textContent = '.luna.musica:hover{transform:translateY(-2px) rotate(8deg)}.luna.musica.off{opacity:.75}html.oscuro .luna.musica svg path[stroke="#24204a"]{stroke:#eef0ff}html.oscuro .luna.musica svg ellipse{fill:#eef0ff}html.oscuro .luna.musica svg path{fill:none}' +
    '@media (max-width:560px){.luna.musica svg{width:18px;height:18px}}';
  document.head.appendChild(st);
  // ---------- Mezclador: el parlante abre un panel con dos perillas deslizantes ----------
  // Mientras se mueven suenan "tic-tic" como un engranaje: más agudo cuanto más alto el volumen.
  var ultTic = { mus: -1, sfx: -1 }, tTic = 0;
  function engranaje(v, k) {
    var paso = Math.round(v / 4); if (paso === ultTic[k]) return; var sube = paso > ultTic[k]; ultTic[k] = paso;
    var now = performance.now(); if (now - tTic < 22) return; tTic = now;
    var a = Snd.ctx(); if (!a) return;
    var f = 380 + v * 9;
    Snd.air(0, .012, 3800 + v * 30, 2400, .16, 6);                     // el "clic" del diente
    Snd.air(.004, .03, 900 + v * 6, 500, .07, 3);                       // el cuerpo de madera
    Snd.glide(f * (sube ? .97 : 1.03), f, 0, .035, .045);               // la notita que sube o baja
    if (v === 0 || v === 100) Snd.bell(v ? 1760 : 440, .02, .25, .04);  // tope
  }
  var panel = document.createElement('div'); panel.className = 'mezcla'; panel.hidden = true;
  var ICO_M = '<svg viewBox="0 0 24 24"><path d="M9 18.5V6.5l11-2.5v12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="6.5" cy="18.5" rx="3" ry="2.4" fill="currentColor"/><ellipse cx="17.5" cy="16" rx="3" ry="2.4" fill="currentColor"/></svg>';
  var ICO_S = '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 6.6L21 9l-5.2 4.3L17.6 20 12 16.2 6.4 20l1.8-6.7L3 9l6.6-.4z" fill="currentColor"/></svg>';
  panel.innerHTML = '<div class="mzT">Volumen</div>' +
    '<label class="mzF"><span class="mzI">' + ICO_M + '</span><span class="mzN">Música</span><input type="range" min="0" max="100" step="1" data-k="mus"><b data-v="mus"></b></label>' +
    '<label class="mzF"><span class="mzI">' + ICO_S + '</span><span class="mzN">Sonidos</span><input type="range" min="0" max="100" step="1" data-k="sfx"><b data-v="sfx"></b></label>' +
    '<button type="button" class="mzMute"></button>';
  document.body.appendChild(panel);
  function pintarPanel() {
    ['mus', 'sfx'].forEach(function (k) {
      var r = panel.querySelector('input[data-k=' + k + ']'); r.value = vol[k];
      r.style.setProperty('--p', vol[k] + '%'); panel.querySelector('b[data-v=' + k + ']').textContent = vol[k];
    });
    var mb = panel.querySelector('.mzMute'); mb.textContent = Snd.off ? 'Prender todo el sonido' : 'Silenciar todo'; mb.classList.toggle('on', !!Snd.off);
    panel.classList.toggle('mudo', !!Snd.off);
  }
  [].forEach.call(panel.querySelectorAll('input[type=range]'), function (r) {
    r.addEventListener('input', function () {
      var k = r.dataset.k; vol[k] = +r.value; ls.set(k === 'mus' ? 'portalVolMus' : 'portalVolSfx', vol[k]);
      if (k === 'mus' && vol.mus > 0 && !on) { on = true; ls.set('portalMusica', true); pintar(); }
      pintarPanel(); aplicarVol(); sync(); engranaje(vol[k], k);
    });
    r.addEventListener('pointerdown', function () { ultTic[r.dataset.k] = Math.round(+r.value / 4); });
  });
  panel.querySelector('.mzMute').addEventListener('click', function () {
    Snd.off = !Snd.off; ls.set('portalMute', Snd.off); if (Snd.drawMute) Snd.drawMute();
    pintarPanel(); sync(); if (!Snd.off) aplicarVol();
  });
  var muteB = document.querySelector('header .mute');
  function ubicar() { var r = muteB.getBoundingClientRect(); panel.style.top = (r.bottom + 10) + 'px'; panel.style.right = Math.max(8, innerWidth - r.right - 4) + 'px'; }
  function abrirPanel() { pintarPanel(); ubicar(); panel.hidden = false; Snd.open(); muteB.classList.add('abierto'); }
  function cerrarPanel() { if (panel.hidden) return; panel.hidden = true; Snd.close(); muteB.classList.remove('abierto'); }
  if (muteB) {
    muteB.setAttribute('aria-label', 'Volumen'); muteB.title = 'Volumen';
    // El parlante ya no apaga de una: abre el mezclador (el silencio total queda adentro).
    document.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('header .mute')) { e.stopPropagation(); e.preventDefault(); panel.hidden ? abrirPanel() : cerrarPanel(); setTimeout(sync, 0); }
      else if (!panel.hidden && !e.target.closest('.mezcla')) cerrarPanel();
    }, true);
    addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarPanel(); });
    addEventListener('resize', function () { if (!panel.hidden) ubicar(); });
  }
  var st2 = document.createElement('style');
  st2.textContent =
    '.mezcla{position:fixed;z-index:60;width:290px;padding:14px 16px 14px;border-radius:22px;background:linear-gradient(135deg,rgba(255,255,255,.92),rgba(255,255,255,.78));backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);box-shadow:inset 0 1px 0 #fff,0 14px 40px rgba(36,32,74,.28);font-family:Nunito,"Segoe UI",sans-serif;color:var(--ink,#24204a);animation:mzIn .22s cubic-bezier(.34,1.56,.64,1)}' +
    '@keyframes mzIn{from{opacity:0;transform:translateY(-8px) scale(.96)}}' +
    '.mzT{font-weight:900;font-size:17px;margin-bottom:6px}' +
    '.mzF{display:grid;grid-template-columns:28px 70px 1fr 34px;align-items:center;gap:6px;padding:7px 0;cursor:pointer}' +
    '.mzI{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;background:#9b7bff;color:#fff}.mzF:nth-of-type(2) .mzI{background:#ffb000}' +
    '.mzI svg{width:17px;height:17px}.mzN{font-weight:800;font-size:15px}.mzF b{font-size:15px;text-align:right;font-variant-numeric:tabular-nums}' +
    '.mezcla input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:99px;background:linear-gradient(90deg,#9b7bff var(--p),rgba(36,32,74,.14) var(--p));outline:none;cursor:pointer;margin:0}' +
    '.mzF:nth-of-type(2) input[type=range]{background:linear-gradient(90deg,#ffb000 var(--p),rgba(36,32,74,.14) var(--p))}' +
    '.mezcla input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 6px rgba(36,32,74,.35),inset 0 0 0 3px #24204a22;transition:transform .12s}' +
    '.mezcla input[type=range]:active::-webkit-slider-thumb{transform:scale(1.2)}' +
    '.mezcla input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 6px rgba(36,32,74,.35)}' +
    '.mzMute{margin-top:8px;width:100%;border:0;border-radius:14px;padding:9px;font:800 15px Nunito,"Segoe UI",sans-serif;cursor:pointer;background:rgba(36,32,74,.08);color:inherit}' +
    '.mzMute:hover{background:rgba(36,32,74,.14)}.mzMute.on{background:#ef476f;color:#fff}' +
    '.mezcla.mudo .mzF{opacity:.4;pointer-events:none}' +
    'header .mute.abierto{box-shadow:0 0 0 3px #9b7bff,var(--soft)}' +
    'html.oscuro .mezcla{background:linear-gradient(135deg,rgba(44,38,98,.96),rgba(30,26,72,.94));box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 14px 40px rgba(0,0,0,.5)}' +
    'html.oscuro .mezcla input[type=range]{background:linear-gradient(90deg,#9b7bff var(--p),rgba(255,255,255,.14) var(--p))}' +
    'html.oscuro .mzF:nth-of-type(2) input[type=range]{background:linear-gradient(90deg,#ffb000 var(--p),rgba(255,255,255,.14) var(--p))}' +
    'html.oscuro .mzMute{background:rgba(255,255,255,.1)}';
  document.head.appendChild(st2);

  // Para probar desde la consola: portalMusica.sec
  window.portalMusica = { get sec() { return M && M.sec; }, get corriendo() { return corriendo; }, get vol() { return vol; }, get nivel() { return M && M.out.gain.value; }, sync: sync };
})();
