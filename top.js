// Top de los minijuegos, uno por colegio. Los récords viven en el script de Google del profe (tools/top-apps-script.gs).
// Los juegos llaman a portalTop.enviar(juego, puntos). Se manda solo el apodo, el avatar, el color y un código al azar de la compu.
(function () {
  'use strict';
  var URL_T = (window.RINCON || {}).respuestas, D = window.JUEGOS || { colegios: [] }, yo = document.currentScript;
  if (!URL_T) return;
  var ls = { get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  var N = { lluvia: 'Lluvia de palabras', luces: 'Memoria: luces', reves: 'Memoria: al revés', seis: 'Memoria: seis luces', laberinto: 'Laberinto de hoy' };
  // Qué hay que hacer para entrar en cada top.
  var COMO = { lluvia: ['Las teclas de Bit', 'Jugá a Lluvia de palabras y sumá puntos.'], luces: ['La memoria de Bit', 'Jugá a Luces y repetí la fila más larga.'], reves: ['La memoria de Bit', 'Jugá a Al revés y repetí la fila más larga.'], seis: ['La memoria de Bit', 'Jugá a Seis luces y repetí la fila más larga.'], laberinto: ['El laberinto de Bit', 'Jugá al Laberinto de hoy: juntá las 3 pilas con pocas flechas. Empieza de cero cada día.'] };
  var JUEGOS = yo.dataset.juegos ? yo.dataset.juegos.split(',') : Object.keys(N), actual = JUEGOS[0];
  var id = ls.get('portalTopId', ''); if (!id) { while (id.length < 14) id += Math.random().toString(36).slice(2); id = id.slice(0, 14); ls.set('portalTopId', id); }
  var esc = function (s) { return String(s).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); };
  function hoy() { var d = new Date(); return String(d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate()); }
  function perfil() {
    var p = ls.get('portalPerfil', null) || {}, o = {}, po = (p.o || {})[p.e] || {};
    Object.keys(po).forEach(function (k) { if (po[k]) o[k] = String(po[k]); });
    return { n: String(p.n || '').trim().slice(0, 16), c: p.color || '#9b7bff', a: p.e ? { e: p.e, f: p.fondo || 'cielo', o: o } : null };
  }
  function colegio() { var c = ls.get('portalMiColegio', ''); return D.colegios.filter(function (x) { return x.id === c; })[0] || null; }
  function grupo() { var c = colegio(); return c ? c.id + '/todos' : ''; }
  function pedir(d) {
    return fetch(URL_T, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).then(function (r) { return r.json(); }).then(function (r) { if (!r || !r.ok) throw 0; return r; });
  }
  // Lo que no se pudo mandar (sin internet) queda anotado con el apodo de quien jugó.
  function pend() { return ls.get('portalTopPend', []).filter(function (x) { return x.juego !== 'laberinto' || x.dia === hoy(); }); }
  function firma(f) { return JSON.stringify([f.n, f.c, f.a]); }
  var mandando = null, perfilFallo = false;
  function mandar() {
    if (mandando) return mandando;
    var g = grupo(), l = pend(), f = ls.get('portalTopPerf', null); if (!g) return Promise.resolve();
    // Primero, el cambio de avatar o apodo que haya quedado pendiente. Si falla, los puntajes salen igual.
    if (f && !perfilFallo) {
      mandando = pedir({ top: 'perfil', grupo: g, id: id, n: f.n, de: f.de, c: f.c, a: f.a }).then(function () {
        ls.set('portalTopSig', firma(f)); var y = ls.get('portalTopPerf', null);
        if (y && y.v === f.v) ls.set('portalTopPerf', null); else if (y && f.de && y.de === f.de) { y.de = f.n; ls.set('portalTopPerf', y); }
      }, function () { perfilFallo = true; }).then(function () { mandando = null; return mandar(); });
      return mandando;
    }
    if (!l.length) return Promise.resolve();
    var x = l[0];
    mandando = pedir({ top: 'enviar', juego: x.juego, grupo: g, id: id, n: x.n, c: x.c, a: x.a, p: x.p, dia: x.dia }).then(function (r) {
      ls.set('portalTopPend', pend().filter(function (y) { return !(y.juego === x.juego && y.n === x.n && y.p === x.p); }));
      mandando = null; return mandar();
    }, function () { mandando = null; });
    return mandando;
  }
  function enviar(juego, p) {
    var f = perfil(); if (!N[juego] || !(p > 0) || !f.n) return;
    var nom = ls.get('portalTopNom', []); if (nom.indexOf(f.n) < 0) ls.set('portalTopNom', nom.concat(f.n).slice(-20));
    var l = pend().filter(function (y) { return !(y.juego === juego && y.n === f.n && y.p <= p); });
    if (!l.some(function (y) { return y.juego === juego && y.n === f.n; })) l.push({ juego: juego, n: f.n, c: f.c, a: f.a, p: Math.floor(p), dia: hoy() });
    ls.set('portalTopPend', l.slice(-12));
    mandar(); if (bot) { bot.classList.remove('late'); void bot.offsetWidth; bot.classList.add('late'); }
  }

  var st = document.createElement('style');
  st.textContent = '.topB{position:fixed;bottom:12px;z-index:5;width:46px;height:46px;padding:0;border:0;border-radius:50%;cursor:pointer;background:rgba(255,255,255,.88);box-shadow:0 4px 14px rgba(20,16,60,.25);display:grid;place-items:center;transition:transform .18s}.topB:hover{transform:scale(1.1)}.topB svg{width:26px;height:26px}.topB.late{animation:topLate .7s 4 alternate}@keyframes topLate{to{transform:scale(1.2)}}' +
    '.topM{position:fixed;inset:0;z-index:40;display:grid;place-items:center;padding:14px;background:rgba(20,14,60,.6);font:600 17px/1.35 Nunito,"Segoe UI",sans-serif;color:#24204a;text-align:left}' +
    '.topM>div{position:relative;width:min(520px,100%);max-height:100%;overflow:auto;box-sizing:border-box;padding:24px 26px;border-radius:28px;background:linear-gradient(160deg,#fff8e0,#fff 45%);box-shadow:0 24px 60px rgba(20,14,60,.4)}' +
    '.topM h2{margin:0 40px 2px 0;font-size:30px;font-weight:800;color:inherit}.topM .cl{color:#6b6790;margin-bottom:12px}.topM .cl button{padding:0;background:none;color:#7b5cff;text-decoration:underline;font-size:15px}' +
    '.topM button{border:0;border-radius:999px;cursor:pointer;font:800 16px Nunito,"Segoe UI",sans-serif;color:#24204a;background:#eef0fb;padding:8px 14px}.topM .tb{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.topM .tb .on,.topM .si{background:#7b5cff;color:#fff}' +
    '.topM .x{position:absolute;right:16px;top:16px;width:38px;height:38px;padding:0;font-size:22px}' +
    '.topM ol{list-style:none;margin:0;padding:0}.topM li{display:flex;align-items:center;gap:12px;padding:4px 10px;border-radius:14px}.topM li.yo{background:#fff0b8;box-shadow:inset 0 0 0 2px #ffc61a}.topM .pu{width:30px;text-align:center;font-weight:800;font-size:19px}.topM .ci{flex:none;overflow:hidden;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;text-shadow:0 1px 2px rgba(0,0,0,.4)}.topM .ci img{display:block;width:100%;height:100%}.topM .no{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}.topM .pt{font-weight:800;white-space:nowrap}' +
    '.topM .m1{color:#c78a00}.topM .m2{color:#7c86a0}.topM .m3{color:#b0662b}.topM .info{padding:22px 6px;text-align:center;color:#6b6790}.topM .op{display:grid;gap:10px;margin-top:14px}.topM .op button{padding:14px;font-size:19px}' +
    'html.oscuro .topM{color:#eef0ff}html.oscuro .topM>div{background:linear-gradient(160deg,#3a2f55,#201a4c 45%)}html.oscuro .topM .cl,html.oscuro .topM .info{color:#b3afdd}html.oscuro .topM button{background:#3a3378;color:#eef0ff}html.oscuro .topM .cl button{background:none;color:#b9a2ff}html.oscuro .topM .tb .on{background:#7b5cff}html.oscuro .topM li.yo{background:#4a3d1c}';
  document.head.appendChild(st);
  var COPA = '<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="#ffc61a" stroke="#b97a00" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 5.5H3.8c0 3 1.2 4.800 3.5 5.200M17 5.500h3.200c0 3-1.200 4.800-3.500 5.200" fill="none" stroke="#b97a00" stroke-width="1.6"/><path d="M12 14v4M8 20h8" stroke="#b97a00" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var bot = null, M = null, pedido = 0, foco = null;
  if (yo.dataset.x) {
    bot = document.createElement('button'); bot.type = 'button'; bot.className = 'topB'; bot.style.left = yo.dataset.x + 'px'; bot.title = 'Ver el top'; bot.setAttribute('aria-label', 'Ver el top'); bot.innerHTML = COPA; bot.tabIndex = -1;
    bot.addEventListener('mousedown', function (e) { e.preventDefault(); }); bot.onclick = function () { bot.classList.remove('late'); abrir(); };
    document.body.appendChild(bot);
  }
  function cerrar() { if (M) { M.remove(); M = null; pedido++; document.removeEventListener('keydown', tec, true); if (foco && foco.focus) foco.focus(); } }
  // Con el top abierto, las teclas no le llegan al juego.
  function tec(e) { if (e.key === 'Escape') cerrar(); if (e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ') e.preventDefault(); e.stopImmediatePropagation(); }
  function marco(html) { M.firstChild.innerHTML = '<button class="x" aria-label="Cerrar">×</button>' + html; M.querySelector('.x').onclick = cerrar; }
  function abrir(j) {
    if (M) return; foco = document.activeElement; if (j && JUEGOS.indexOf(j) >= 0) actual = j;
    M = document.createElement('div'); M.className = 'topM'; M.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Top"></div>'; M.addEventListener('mousedown', function (e) { if (e.target === M) cerrar(); });
    document.body.appendChild(M); document.addEventListener('keydown', tec, true);
    var c = colegio();
    if (!c || !perfil().n) { marco('<h2>Top</h2><div class="info">Primero elegí tu colegio y tu apodo en el inicio.</div>'); return; }
    tabla();
  }
  // Avatares: primero va la inicial y, cuando carga la librería de dibujos, aparece la cara de cada uno.
  var FONDOS = { cielo: '#e0f3ff,#8fd0ff', durazno: '#ffe6da,#ffab8f', lila: '#efe8ff,#b9a2ff', menta: '#e2fbef,#8fe3c0', sol: '#fff6c9,#ffd23f', chicle: '#ffe3ef,#ff94bf', atardecer: '#ffe27a,#ff8a65 55%,#b392ff', arcoiris: '#ffb3b3,#ffe08a,#b8f0c8,#a8d8ff,#d3bfff', noche: '#2b2766,#6a52e0', puntos: '#a8dcff,#6fb8ff', rayas: '#ffe9dd,#ffd3bf', nube: '#ffffff,#e4e9f7' };
  var cargando = null;
  function libreria() { return window.DiceBear ? Promise.resolve() : cargando || (cargando = new Promise(function (ok, mal) { var s = document.createElement('script'); s.src = new URL('avatar/dicebear.js', yo.src).href; s.onload = ok; s.onerror = function () { cargando = null; mal(); }; document.head.appendChild(s); })); }
  function cara(a) {
    var lib = window.DiceBear.estilos[a.e], pr = lib && lib.schema.properties; if (!lib) return '';
    var op = { seed: 'portal' }; if (a.e === 'bigSmile') { op.scale = 90; op.translateX = -4; }
    Object.keys(pr).forEach(function (k) { var m = /^(.+)Probability$/.exec(k); if (m) op[k] = a.o && a.o[m[1]] ? 100 : 0; });
    Object.keys(a.o || {}).forEach(function (k) { var v = a.o[k], en = pr[k] && pr[k].items && pr[k].items.enum; if (pr[k] && (en ? en.indexOf(v) >= 0 : /^([0-9a-f]{6}|transparent)$/i.test(v))) op[k] = [v]; });
    return window.DiceBear.createAvatar(lib, op).toDataUri();
  }
  function caras(l, mio) { ponCaras(l, function () { return mio === pedido && M; }); }
  function ponCaras(l, donde) {
    if (!l.some(function (x) { return x.a; })) return;
    libreria().then(function () {
      var caja = donde(); if (!caja) return;
      [].forEach.call(caja.querySelectorAll('.ci[data-i]'), function (el) { var x = l[+el.dataset.i], s = ''; try { s = x.a ? cara(x.a) : ''; } catch (e) { } if (s) { var im = new Image(); im.alt = ''; im.src = s; el.textContent = ''; el.style.backgroundImage = 'linear-gradient(160deg,' + (FONDOS[x.a.f] || FONDOS.cielo) + ')'; el.appendChild(im); } });
    }).catch(function () { });
  }
  function puntos(j, p) { if (j !== 'laberinto') return p; var n = Math.floor(p / 1000); return n + (n === 1 ? ' pila' : ' pilas') + ' · ' + (500 - p % 1000) + ' flechas'; }
  function tabla() {
    var c = colegio(), g = grupo(), f = perfil(), mio = ++pedido;
    marco('<h2>Top de ' + esc(c.nombre) + '</h2>' + (JUEGOS.length > 1 ? '<div class="tb">' + JUEGOS.map(function (j) { return '<button data-j="' + j + '"' + (j === actual ? ' class="on"' : '') + '>' + N[j] + '</button>'; }).join('') + '</div>' : '<div class="cl"><b>' + N[actual] + '</b></div>') + '<div class="cl">' + COMO[actual][1] + '</div>' + '<div class="cuerpo"><div class="info">Cargando...</div></div>');
    [].forEach.call(M.querySelectorAll('[data-j]'), function (b) { b.onclick = function () { actual = b.dataset.j; tabla(); }; });
    var j = actual;
    mandar().then(function () { return pedir({ top: 'ver', juego: j, grupo: g, id: id, n: f.n }); }).then(function (r) {
      if (mio !== pedido || !M) return; var pos = -1; r.l.forEach(function (x, i) { if (x.yo) pos = i; });
      var fila = function (x, i) { return '<li class="' + (x.yo ? 'yo' : '') + '"><span class="pu m' + (i + 1) + '">' + (i + 1) + '</span><span class="ci" data-i="' + i + '" style="background:' + (/^#[0-9a-f]{6}$/i.test(x.c) ? x.c : '#9b7bff') + '">' + esc(Array.from(x.n)[0] || '?').toUpperCase() + '</span><span class="no">' + esc(x.n) + (x.yo ? ' (vos)' : '') + '</span><span class="pt">' + esc(puntos(j, x.p)) + '</span></li>'; };
      M.querySelector('.cuerpo').innerHTML = r.l.length ? '<ol>' + r.l.slice(0, 10).map(fila).join('') + (pos >= 10 ? fila(r.l[pos], pos) : '') + '</ol>' : '<div class="info">Todavía no jugó nadie. ¡Podés ser el primer nombre!</div>'; caras(r.l, mio);
    }).catch(function () { if (mio === pedido && M) M.querySelector('.cuerpo').innerHTML = '<div class="info">No se pudo cargar. Fijate si hay internet y probá de nuevo.</div>'; });
  }
  // Inicio: los campeones de cada juego, con su cara y su nombre. Se recuerdan un minuto para no pedirlos a cada rato.
  var IC = { lluvia: '#7b5cff', luces: '#2f86e8', reves: '#2f86e8', seis: '#2f86e8', laberinto: '#1fa774' };
  function pintaCamp(el, tops) {
    var l = [];
    el.innerHTML = Object.keys(N).map(function (j) {
      var t = (tops && tops[j]) || [], u = t[0], i = l.push(u || {}) - 1;
      return '<button type="button" class="camp' + (u ? '' : ' vacia') + '" data-top="' + j + '" style="--c:' + IC[j] + '" title="' + esc(COMO[j][1]) + '"><span class="cj">' + N[j] + '</span>' +
        (u ? '<span class="cf"><svg class="cor" viewBox="0 0 40 24" aria-hidden="true"><path d="M4 21 2 6l9 6 9-10 9 10 9-6-2 15z" fill="#ffc61a" stroke="#b97a00" stroke-width="2" stroke-linejoin="round"/></svg><span class="ci" data-i="' + i + '" style="background:' + (/^#[0-9a-f]{6}$/i.test(u.c) ? u.c : '#9b7bff') + '">' + esc(Array.from(u.n)[0] || '?').toUpperCase() + '</span></span><span class="cn">' + esc(u.n) + '</span><span class="cp">' + esc(j === 'laberinto' ? puntos(j, u.p) : u.p + (j === 'lluvia' ? ' puntos' : u.p === 1 ? ' luz' : ' luces')) + '</span>' + (t.length > 1 ? '<span class="cs">' + t.slice(1).map(function (x, k) { return '<span>' + (k + 2) + '. ' + esc(x.n) + '</span>'; }).join('') + '</span>' : '')
          : '<span class="cf"><span class="ci">?</span></span><span class="cn">' + (tops ? '¡Tu nombre acá!' : '...') + '</span><span class="cp">' + COMO[j][0] + '</span>') + '</button>';
    }).join('');
    ponCaras(l, function () { return document.body.contains(el) && el; });
  }
  function campeones() {
    var el = document.querySelector('[data-campeones]'), g = grupo(); if (!el || !g) return;
    var m = ls.get('portalCamp', null); if (!m || m.g !== g || m.d !== hoy()) m = null;
    pintaCamp(el, m && m.l);
    if (m && Math.abs(Date.now() - m.t) < 60000 && !pend().length) return;
    mandar().then(function () { return pedir({ top: 'campeones', grupo: g }); }).then(function (r) {
      if (!r.tops) throw 0;
      ls.set('portalCamp', { g: g, d: hoy(), t: Date.now(), l: r.tops });
      if (g === grupo() && document.body.contains(el)) pintaCamp(el, r.tops);
    }).catch(function () { if (!m && document.body.contains(el)) el.hidden = true; });
  }
  // El portal avisa cuando alguien guarda su perfil. Si cambió el apodo, se pregunta si es la misma persona (la compu puede ser compartida).
  function cambio(viejo) {
    viejo = String(viejo || '').trim().slice(0, 16); var f = perfil(); if (!f.n) return;
    if (!viejo || viejo === f.n) return actualizar(f, '');
    if (ls.get('portalTopNom', []).indexOf(viejo) < 0 && !ls.get('memoriaBit', null) && !ls.get('laberintoBit', null) && !(ls.get('teclasBit', null) || {}).rec) return actualizar(f, '');
    setTimeout(function () {
      if (M) return; foco = document.activeElement;
      M = document.createElement('div'); M.className = 'topM'; M.innerHTML = '<div role="dialog" aria-modal="true" aria-label="Cambio de apodo"></div>'; document.body.appendChild(M); document.addEventListener('keydown', tec, true);
      marco('<h2>¿Seguís siendo ' + esc(viejo) + '?</h2><div class="cl">Si sos la misma persona, tus récords pasan a llamarse ' + esc(f.n) + '.</div><div class="op"><button class="si" data-si>Sí, cambié mi apodo</button><button data-no>No, soy otra persona</button></div>');
      M.querySelector('[data-si]').onclick = function () { cerrar(); actualizar(f, viejo); };
      M.querySelector('[data-no]').onclick = function () { cerrar(); actualizar(f, ''); };
      M.querySelector('[data-si]').focus();
    }, 2300);
  }
  function actualizar(f, de) {
    var y = ls.get('portalTopPerf', null);
    if (y && y.de && y.n === (de || f.n)) de = y.de;
    if (de) {
      ls.set('portalTopPend', pend().map(function (x) { if (x.n === de || (y && x.n === y.n)) { x.n = f.n; x.a = f.a; x.c = f.c; } return x; }));
      ls.set('portalTopNom', ls.get('portalTopNom', []).filter(function (x) { return x !== de; }).concat(f.n).slice(-20));
    }
    ls.set('portalTopPerf', { n: f.n, de: de, c: f.c, a: f.a, v: Date.now() + Math.random() }); perfilFallo = false;
    ls.set('portalCamp', null); campeones(); mandar();
  }
  window.portalTop = { enviar: enviar, abrir: abrir, campeones: campeones, cambio: cambio };
  // Al entrar al portal: si el perfil no es el último que se mandó (o nunca se mandó), se manda solo.
  if (yo.dataset.modo === 'portal' && perfil().n && !ls.get('portalTopPerf', null) && ls.get('portalTopSig', '') !== firma(perfil())) actualizar(perfil(), '');
  else { campeones(); mandar(); }
})();
