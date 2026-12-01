// Cine de la clase: en la página de una clase con película (cine-datos.js) aparece un cartel con la miniatura.
// Al tocarlo pide la contraseña de esa clase; con la correcta descifra los enlaces de YouTube y muestra
// "Ver la película" y "Ver el tráiler". La contraseña no está en la página: solo se puede comprobar descifrando.
(function () {
  var C = window.CINE || {};
  var esc = function (s) { return String(s).replace(/[<>&"]/g, function (c) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]; }); };
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ''); };
  var bin = function (b) { return Uint8Array.from(atob(b), function (c) { return c.charCodeAt(0); }); };
  var ss = { get: function (k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };

  var css = document.createElement('style');
  css.textContent =
    '.cine{position:relative;display:grid;grid-template-columns:180px minmax(0,1fr) auto;align-items:center;gap:18px;width:100%;margin:0 0 22px;padding:10px 22px 10px 10px;border:0;border-radius:20px;background:linear-gradient(135deg,#1a1214,#2a1416 60%,#120c0e);color:#f4ece4;text-align:left;cursor:pointer;font:inherit;box-shadow:0 0 0 2px rgba(200,40,40,.35),0 8px 22px rgba(60,10,10,.28);transition:transform .2s,box-shadow .2s}' +
    '.cine:hover{transform:translateY(-2px);box-shadow:0 0 0 2px rgba(230,50,50,.6),0 0 24px rgba(200,30,30,.3),0 12px 26px rgba(60,10,10,.35)}' +
    '.cine img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px}' +
    '.cine .tx{display:flex;flex-direction:column;gap:3px;min-width:0}' +
    '.cine .et{font:800 12px Nunito,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#e0574f}' +
    '.cine .ti{font:500 26px/1.1 Georgia,"Times New Roman",serif;letter-spacing:2px;text-transform:uppercase}' +
    '.cine .de{color:#cdb9b0;font-size:15px}' +
    '.cine .va{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:#c62f2f;color:#fff;font-weight:800;font-size:16px;white-space:nowrap;box-shadow:0 4px 0 #7d1818}' +
    '.cine .va svg{width:16px;height:16px}' +
    '.cine .pic{position:relative;display:block}.cine .cplay{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(198,47,47,.92);display:grid;place-items:center;box-shadow:0 0 0 4px rgba(255,255,255,.15);transition:transform .2s}' +
    '.cine:hover .cplay{transform:scale(1.1)}.cine .cplay svg{width:18px;height:18px;margin-left:3px}' +
    '.cineM{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:16px;overflow-y:auto;background:rgba(8,4,6,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}' +
    '.cineM[hidden]{display:none}' +
    '.cineM .bx{position:relative;width:min(560px,100%);padding:28px 26px 24px;border-radius:26px;background:linear-gradient(160deg,#241618,#140c0d);color:#f4ece4;box-shadow:0 0 0 2px rgba(200,40,40,.4),0 30px 70px rgba(0,0,0,.6);animation:cineUp .35s cubic-bezier(.34,1.56,.64,1);display:flex;flex-direction:column;gap:14px}' +
    '.cineM .bx.ancha{width:min(900px,100%)}.cineM .bx.ancha:has(.tres){width:min(1100px,100%)}.cineM .dos.tres{grid-template-columns:repeat(3,1fr)}.cineM .tres .op b{font-size:16px}' +
    '@keyframes cineUp{from{transform:translateY(24px) scale(.96);opacity:0}}' +
    '.cineM .cx{position:absolute;top:12px;right:14px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#f4ece4;font:800 24px Nunito,sans-serif;cursor:pointer}' +
    '.cineM h3{margin:0;font-size:28px;font-weight:800}.cineM p{margin:0;color:#cdb9b0;font-size:17px}' +
    '.cineM .ojo{font-size:56px;line-height:1;text-align:center;animation:cineOjo 2.6s ease-in-out infinite}' +
    '@keyframes cineOjo{0%,100%{transform:translateX(-8px)}50%{transform:translateX(8px)}}' +
    '.cineM form{display:flex;gap:10px;flex-wrap:wrap}' +
    '.cineM input{flex:1 1 220px;font:800 20px Nunito,sans-serif;letter-spacing:2px;color:#fff;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.18);border-radius:16px;padding:12px 16px;outline:none}' +
    '.cineM input:focus{border-color:#e0574f}.cineM input.shake{animation:cineShake .45s ease;border-color:#e0574f}' +
    '@keyframes cineShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}' +
    '.cineM .ent{padding:12px 24px;border:0;border-radius:16px;background:#c62f2f;color:#fff;font:800 18px Nunito,sans-serif;cursor:pointer;box-shadow:0 4px 0 #7d1818}.cineM .ent:disabled{opacity:.5;cursor:wait}' +
    '.cineM .msg{min-height:22px;font-weight:800;color:#ff8a80}' +
    '.cineM .dos{display:grid;grid-template-columns:1fr 1fr;gap:18px}' +
    '.cineM .op{display:flex;flex-direction:column;gap:10px;text-decoration:none;color:#f4ece4;border-radius:18px;padding:10px;background:rgba(255,255,255,.05);transition:transform .2s,background .2s}' +
    '.cineM .op:hover{transform:translateY(-3px);background:rgba(255,255,255,.1)}' +
    '.cineM .op img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;display:block}' +
    '.cineM .op b{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px;border-radius:999px;background:#c62f2f;font-size:18px;box-shadow:0 4px 0 #7d1818}' +
    // Tema ámbar (El Cuarto Secreto): todo en ámbar y los colores de los botones invertidos (película ámbar, bloopers rojo).
    '.cine.ambar{background:linear-gradient(135deg,#1c150c,#2b1d0c 60%,#130e08);box-shadow:0 0 0 2px rgba(214,150,40,.4),0 8px 22px rgba(60,35,5,.28)}.cine.ambar:hover{box-shadow:0 0 0 2px rgba(230,170,50,.7),0 0 24px rgba(214,150,40,.3),0 12px 26px rgba(60,35,5,.35)}.cine.ambar .et{color:#e0a43a}.cine.ambar .de{color:#d2c0a2}.cine.ambar .va{background:#c27a1e;box-shadow:0 4px 0 #6e430c}' +
    '.cineM .bx.ambar{background:linear-gradient(160deg,#241c10,#140f08);box-shadow:0 0 0 2px rgba(214,150,40,.45),0 30px 70px rgba(0,0,0,.6)}.cineM .ambar p{color:#d2c0a2}.cineM .ambar input:focus,.cineM .ambar input.shake{border-color:#e0a43a}.cineM .ambar .ent{background:#c27a1e;box-shadow:0 4px 0 #6e430c}.cineM .ambar .msg{color:#ffc46b}.cineM .ambar .op.pe b{background:#c27a1e;box-shadow:0 4px 0 #6e430c}.cineM .ambar .op.tr b{background:#3a2f22;box-shadow:0 4px 0 #1c160e}.cineM .ambar .op.bl b{background:#c62f2f;box-shadow:0 4px 0 #7d1818}' +
    '.cineM .op.pronto{cursor:default}.cineM .op.pronto:hover{transform:none;background:rgba(255,255,255,.05)}.cineM .op.pronto img{filter:grayscale(.7) brightness(.55)}.cineM .op.pronto b{background:transparent !important;box-shadow:inset 0 0 0 2px rgba(255,255,255,.18) !important;color:#d8c9b5}' +
    '.cineM .ambar h3,.cine.ambar .ti{background:linear-gradient(90deg,#ffe2a0,#f0a531 55%,#ffcf6e);-webkit-background-clip:text;background-clip:text;color:transparent}.cineM .ambar .ojo{animation:cineLlave 2.4s ease-in-out infinite;filter:drop-shadow(0 0 16px rgba(255,190,80,.7))}@keyframes cineLlave{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg) scale(1.08)}}' +
    '.cineM .op.tr b{background:#3a2a2c;box-shadow:0 4px 0 #1c1213}.cineM .op.bl b{background:#c27a1e;box-shadow:0 4px 0 #6e430c}' +
    '.cineM .nota{font-size:15px;text-align:center}' +
    '@media (max-width:760px){.cineM .bx{padding:22px 18px 18px;margin:auto 0}.cineM h3{font-size:22px;padding-right:40px}.cineM .dos{gap:12px}.cine{grid-template-columns:120px 1fr}.cine .va{grid-column:1/-1;justify-self:start}.cineM .dos,.cineM .dos.tres{grid-template-columns:1fr}}';
  document.head.appendChild(css);

  var PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z" fill="#fff"/></svg>';
  var CANDADO = '<svg viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="#fff"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="#fff" stroke-width="2.4" fill="none"/></svg>';

  // Cartel en la página de la clase (lo llama index.html al dibujar una clase).
  window.cinePoner = function (lugar, donde) {
    var p = C[donde]; if (!p) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cine' + (p.tema ? ' ' + p.tema : '');
    b.innerHTML = '<span class="pic"><img src="' + esc(p.posterCartel || p.posterPelicula) + '" width="480" height="270" alt="Miniatura de la película ' + esc(p.titulo) + '"></span>' +
      '<span class="tx"><span class="et">Nuestra película</span><span class="ti">' + esc(p.titulo) + '</span><span class="de">' + esc(p.desc) + '</span></span><span class="va">' + CANDADO + 'Ver la película</span>';
    b.addEventListener('click', function () { abrir(donde); });
    lugar.parentNode.insertBefore(b, lugar);
  };

  var m = document.createElement('div'); m.className = 'cineM'; m.hidden = true; document.body.appendChild(m);
  var actual = null, fallos = 0, hasta = 0;
  m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.cx')) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) { e.stopImmediatePropagation(); cerrar(); } }, true);
  function cerrar() { m.hidden = true; m.innerHTML = ''; }
  window.addEventListener('hashchange', cerrar); // al cambiar de página (o volver atrás) se cierra

  function abrir(donde) {
    actual = donde; var p = C[donde];
    var ya = ss.get('cine:' + donde); if (ya && (!p.posterBloopers || ya.bloopers) && (!p.hayTrailer || ya.trailer)) return mostrar(p, ya); // si se sumó un video nuevo, vuelve a pedir la contraseña
    m.innerHTML = '<div class="bx' + (p.tema ? ' ' + p.tema : '') + '" role="dialog" aria-modal="true" aria-label="Contraseña de la película"><button class="cx" type="button" aria-label="Cerrar">×</button>' +
      // Cada película puede tener su propio aviso (aviso: { ico, tit, txt } en el archivo secreto).
      '<div class="ojo" aria-hidden="true">' + esc((p.aviso && p.aviso.ico) || '👀') + '</div><h3>' + esc((p.aviso && p.aviso.tit) || '¡Epa, con cuidado, amigo!') + '</h3>' +
      '<p>' + esc((p.aviso && p.aviso.txt) || 'Acá no se entra así nomás. Esta película es solo para ' + p.clase + '. Si sos de la clase, el profe te pasó la contraseña secreta.') + '</p>' +
      '<form><input type="password" autocomplete="off" placeholder="Contraseña secreta" aria-label="Contraseña secreta"><button class="ent" type="submit">Entrar</button></form><div class="msg" aria-live="polite"></div></div>';
    m.hidden = false;
    var f = m.querySelector('form'), inp = m.querySelector('input'), msg = m.querySelector('.msg'), ent = m.querySelector('.ent');
    if (!matchMedia('(pointer:coarse)').matches || matchMedia('(pointer:fine)').matches) setTimeout(function () { inp.focus(); }, 60); // en el celu no abrir el teclado solo
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var espera = Math.ceil((hasta - Date.now()) / 1000);
      if (espera > 0) { msg.textContent = 'Demasiados intentos. Esperá ' + espera + ' segundos.'; return; }
      if (!inp.value.trim()) { inp.focus(); return; }
      ent.disabled = true; msg.textContent = 'Revisando…';
      abrirCandado(p, inp.value).then(function (links) {
        fallos = 0; ss.set('cine:' + donde, links); mostrar(p, links);
      }).catch(function () {
        fallos++; ent.disabled = false; inp.value = ''; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); inp.focus();
        if (fallos >= 5) { hasta = Date.now() + 30000; fallos = 0; msg.textContent = 'Esa no es. Esperá 30 segundos para volver a probar.'; }
        else msg.textContent = 'Esa no es la contraseña. Probá de nuevo.';
      });
    });
  }

  // La contraseña correcta es la única que descifra los enlaces (AES-GCM con clave PBKDF2).
  function abrirCandado(p, clave) {
    var s = crypto.subtle;
    return s.importKey('raw', new TextEncoder().encode(norm(clave)), 'PBKDF2', false, ['deriveKey']).then(function (base) {
      return s.deriveKey({ name: 'PBKDF2', salt: bin(p.sal), iterations: p.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    }).then(function (k) { return s.decrypt({ name: 'AES-GCM', iv: bin(p.iv) }, k, bin(p.datos)); })
      .then(function (d) { return JSON.parse(new TextDecoder().decode(d)); });
  }

  function mostrar(p, links) {
    var ok = function (u) { return /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(u) ? u : '#'; };
    m.innerHTML = '<div class="bx ancha' + (p.tema ? ' ' + p.tema : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(p.titulo) + '"><button class="cx" type="button" aria-label="Cerrar">×</button>' +
      '<h3>¡Adelante! Bienvenidos a ' + esc(p.titulo) + '</h3><p>Elegí qué querés ver. Se abre en YouTube.</p><div class="dos' + (links.bloopers ? ' tres' : '') + '">' +
      '<a class="op pe" href="' + esc(ok(links.pelicula)) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(p.posterPelicula) + '" alt=""><b>' + PLAY.replace('<svg', '<svg width="18" height="18"') + 'Ver la película</b></a>' +
      (links.trailer ? '<a class="op tr" href="' + esc(ok(links.trailer)) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(p.posterTrailer) + '" alt=""><b>' + PLAY.replace('<svg', '<svg width="18" height="18"') + 'Ver el tráiler</b></a>'
        : '<div class="op tr pronto" aria-disabled="true"><img src="' + esc(p.posterTrailer) + '" alt=""><b>🎬 Tráiler: muy pronto</b></div>') +
      (links.bloopers ? '<a class="op bl" href="' + esc(ok(links.bloopers)) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(p.posterBloopers) + '" alt=""><b>' + PLAY.replace('<svg', '<svg width="18" height="18"') + esc(p.nombreBloopers || 'Bloopers y proceso') + '</b></a>' : '') +
      '</div><p class="nota">Es un secreto de la clase: no compartas la contraseña ni el enlace.</p></div>';
    m.hidden = false;
  }
})();
