// Top de los minijuegos. Va en un archivo aparte ("Top") del mismo proyecto que ideas-apps-script.gs.
// Guarda solo apodo, avatar, color, puntos y un código al azar de cada compu, en las propiedades del script.
// En doPost van dos líneas: if (d.top) return topPublico(d);  y, después de revisar la clave, if (d.topProfe) return topProfe(d);

var TOP_MAX = { lluvia: 60000, luces: 60, reves: 60, seis: 60, laberinto: 3500 };
var TOP_FEAS = /(put[oa]|mierd|pij|verg|conch|culo|culi|teta|sexo|porno|bolud|pelotud|forro|garch|coger|trolo|idiota|estupid|imbecil|caca|fuck|shit|bitch|nazi|hitler)/;

function topClave(d) {
  if (!TOP_MAX.hasOwnProperty(d.juego) || !/^[a-z]{2,10}\/[a-z0-9-]{1,12}$/.test(d.grupo || '')) return '';
  return 't_' + d.juego + '_' + d.grupo;
}
function topHoy() { return Utilities.formatDate(new Date(), 'America/Montevideo', 'yyyyMMdd'); }
function topLee(props, k) {
  var l = []; try { l = JSON.parse(props.getProperty(k) || '[]'); } catch (x) { }
  // El laberinto cambia cada día: los récords de ayer no cuentan.
  if (k.indexOf('t_laberinto_') === 0) { var h = topHoy(); l = l.filter(function (x) { return x.f === h; }); }
  return l;
}
function topNombre(n) {
  n = String(n || '').replace(/[<>&"'`\\\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16);
  var liso = n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/[^a-z]/g, '');
  return !n || TOP_FEAS.test(liso) ? '' : n;
}

// El avatar viaja como una lista de partes ("pelo: short03"), nunca como imagen: así nadie puede subir una foto.
function topAvatar(a) {
  if (!a || !/^(adventurer|bigSmile|lorelei|notionists)$/.test(a.e)) return '';
  var o = {}, n = 0;
  Object.keys(a.o || {}).forEach(function (k) { if (n < 14 && /^[a-zA-Z]{2,16}$/.test(k) && /^[a-zA-Z0-9-]{1,24}$/.test(a.o[k] || '')) { o[k] = a.o[k]; n++; } });
  return JSON.stringify({ e: a.e, f: /^[a-z]{2,12}$/.test(a.f || '') ? a.f : 'cielo', o: o });
}
// Borra los avatares de quienes ya no están en ningún top.
function topLimpia(props) {
  var t = props.getProperties(), usa = {};
  Object.keys(t).forEach(function (q) { if (q.indexOf('t_') === 0) topLee(props, q).forEach(function (x) { usa['a_' + x.i + '_' + x.n] = 1; }); });
  Object.keys(t).forEach(function (q) { if (q.indexOf('a_') === 0 && !usa[q]) props.deleteProperty(q); });
}

// Los tres primeros de cada juego, en un solo pedido (para el inicio del portal).
function topCampeones(d) {
  if (!/^[a-z]{2,10}\/[a-z0-9-]{1,12}$/.test(d.grupo || '')) return salida({ ok: false });
  var props = PropertiesService.getScriptProperties(), t = props.getProperties(), o = {};
  Object.keys(TOP_MAX).forEach(function (j) {
    o[j] = topLee({ getProperty: function (k) { return t[k]; } }, 't_' + j + '_' + d.grupo).slice(0, 3).map(function (x) { var a = null; try { a = JSON.parse(t['a_' + x.i + '_' + x.n] || 'null'); } catch (e) { } return { n: x.n, p: x.p, c: x.c, a: a }; });
  });
  return salida({ ok: true, tops: o });
}

// Cambió el avatar o el apodo: se actualiza en todos los tops de su colegio. "de" es el apodo viejo.
// Solo toca récords hechos desde esa misma compu (mismo código).
function topPerfil(d) {
  var id = /^[a-z0-9]{8,20}$/.test(d.id || '') ? d.id : '', n = topNombre(d.n), de = topNombre(d.de);
  if (!id || !/^[a-z]{2,10}\/[a-z0-9-]{1,12}$/.test(d.grupo || '')) return salida({ ok: false });
  if (!n) return salida({ ok: true, motivo: 'apodo' });
  var props = PropertiesService.getScriptProperties(), esta = false, c = LockService.getScriptLock();
  if (!c.tryLock(8000)) return salida({ ok: false, ocupado: true });
  try {
    Object.keys(TOP_MAX).forEach(function (j) {
      var k = 't_' + j + '_' + d.grupo, l = topLee(props, k), antes = JSON.stringify(l), mejor = null;
      l.forEach(function (x) { if (x.i === id && (x.n === n || (de && x.n === de)) && (!mejor || x.p > mejor.p)) mejor = x; });
      if (!mejor) return;
      esta = true;
      l = l.filter(function (x) { return x === mejor || !(x.i === id && (x.n === n || (de && x.n === de))); });
      mejor.n = n; if (/^#[0-9a-f]{6}$/i.test(d.c || '')) mejor.c = d.c;
      if (JSON.stringify(l) !== antes) props.setProperty(k, JSON.stringify(l));
    });
    if (esta) {
      var av = topAvatar(d.a); if (av) props.setProperty('a_' + id + '_' + n, av);
      if (de && de !== n) topLimpia(props);
    }
  } finally { c.releaseLock(); }
  return salida({ ok: true });
}

function topPublico(d) {
  if (d.top === 'campeones') return topCampeones(d);
  if (d.top === 'perfil') return topPerfil(d);
  var k = topClave(d), props = PropertiesService.getScriptProperties(), id = /^[a-z0-9]{8,20}$/.test(d.id || '') ? d.id : '', n = topNombre(d.n);
  if (!k) return salida({ ok: false });
  var p = Math.floor(Number(d.p)), guarda = d.top === 'enviar', motivo = '';
  if (guarda && (!id || !(p > 0) || p > TOP_MAX[d.juego])) guarda = false;
  if (guarda && d.juego === 'laberinto' && d.dia !== topHoy()) guarda = false;
  if (guarda && !n) { guarda = false; motivo = 'apodo'; }
  var l;
  if (guarda) {
    var c = LockService.getScriptLock();
    if (!c.tryLock(8000)) return salida({ ok: false, ocupado: true });
    try {
      l = topLee(props, k);
      var yo = l.filter(function (x) { return x.i === id && x.n === n; })[0];
      if (!yo || yo.p < p) {
        if (!yo) { yo = { i: id, n: n }; l.push(yo); }
        yo.p = p; yo.f = topHoy(); yo.c = /^#[0-9a-f]{6}$/i.test(d.c || '') ? d.c : '#9b7bff'; yo.t = Date.now();
        l.sort(function (a, b) { return b.p - a.p || a.t - b.t; });
        var sobra = l.length > 30;
        l = l.slice(0, 30);
        props.setProperty(k, JSON.stringify(l));
        if (sobra) topLimpia(props);
      }
      var ka = 'a_' + id + '_' + n, av = topAvatar(d.a);
      if (av && l.indexOf(yo) >= 0 && props.getProperty(ka) !== av) try { props.setProperty(ka, av); } catch (x) { }
    } finally { c.releaseLock(); }
  } else l = topLee(props, k);
  var t = props.getProperties();
  return salida({ ok: true, motivo: motivo, l: l.map(function (x) { var a = null; try { a = JSON.parse(t['a_' + x.i + '_' + x.n] || 'null'); } catch (e) { } return { n: x.n, p: x.p, c: x.c, a: a, yo: !!id && x.i === id && x.n === n }; }) });
}

function topProfe(d) {
  var props = PropertiesService.getScriptProperties(), k = topClave(d);
  if (k && (d.accion === 'reiniciar' || d.accion === 'borrar')) {
    var c = LockService.getScriptLock(); c.waitLock(10000);
    try {
      if (d.accion === 'reiniciar') props.deleteProperty(k);
      else props.setProperty(k, JSON.stringify(topLee(props, k).filter(function (x) { return !(x.n === d.n && x.p === d.p); })));
      topLimpia(props);
    } finally { c.releaseLock(); }
  }
  var out = [];
  Object.keys(props.getProperties()).sort().forEach(function (q) {
    var m = /^t_([a-z]+)_(.+)$/.exec(q); if (!m) return;
    var l = topLee(props, q); if (l.length) out.push({ juego: m[1], grupo: m[2], l: l.map(function (x) { return { n: x.n, p: x.p }; }) });
  });
  return salida({ ok: true, tops: out });
}
