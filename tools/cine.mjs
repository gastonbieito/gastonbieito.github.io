// Cine de la clase: cifra los enlaces de YouTube de cada película con la contraseña de esa clase
// y genera cine-datos.js. En la página pública solo queda el texto cifrado: sin la contraseña no se ve el enlace.
//   node tools/cine.mjs "C:/Users/gasto/OneDrive/Escritorio/El Túnel/cine-secreto.json"
// El archivo de contraseñas vive FUERA del repo (nunca se sube). Formato: { "scjm/6": { titulo, clase, contrasena, pelicula, trailer, posterPelicula, posterTrailer } }
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = process.argv[2]; if (!src) { console.error('Falta la ruta del archivo de contraseñas.'); process.exit(1); }
const S = JSON.parse(fs.readFileSync(src, 'utf8'));
const ITER = 250000, enc = new TextEncoder(), b64 = u => Buffer.from(u).toString('base64');
// Igual que en cine.js: sin mayúsculas, tildes ni espacios, para que no falle por cómo lo escriben.
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');
const out = {};
const yt = u => /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(u || "") ? u : ""; // "PENDIENTE" o vacío = todavía no está
for (const [donde, p] of Object.entries(S)) {
  if (donde.startsWith("_")) continue;
  if (!/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(p.pelicula || "")) { console.log("  (todavía sin enlaces, no se publica: " + donde + " " + p.titulo + ")"); continue; }
  const sal = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const base = await crypto.subtle.importKey('raw', enc.encode(norm(p.contrasena)), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: sal, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const datos = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ pelicula: p.pelicula, trailer: yt(p.trailer), bloopers: yt(p.bloopers) }))));
  for (const f of [p.posterPelicula, p.posterTrailer, p.posterCartel, yt(p.bloopers) && p.posterBloopers].filter(Boolean)) if (!fs.existsSync(path.join(root, f))) throw new Error('No está la miniatura ' + f);
  out[donde] = { titulo: p.titulo, clase: p.clase, desc: p.desc || "", tema: p.tema || "", posterPelicula: p.posterPelicula, posterCartel: p.posterCartel || p.posterPelicula, posterTrailer: p.posterTrailer, posterBloopers: yt(p.bloopers) ? p.posterBloopers : "", hayTrailer: !!yt(p.trailer), aviso: p.aviso || null, nombreBloopers: p.nombreBloopers || "Bloopers y proceso", iter: ITER, sal: b64(sal), iv: b64(iv), datos: b64(datos) };
}
fs.writeFileSync(path.join(root, 'cine-datos.js'), '// Generado por tools/cine.mjs. Los enlaces van cifrados con la contraseña de cada clase.\nwindow.CINE = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(Object.keys(out).length + ' película(s) cifrada(s) en cine-datos.js');
