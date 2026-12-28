// Sube un juego nuevo al portal en un paso.
// Uso (desde la carpeta portal):
//   node tools/subir.mjs <clase> "<ruta del .html>" "<Título>" "<Descripción corta>" [ambos]
//   ambos (opcional): el juego anda en la compu y en el celu; sin eso queda "Solo en la compu"
//   clase: inicial | 345 | 6
// Ejemplo:
//   node tools/subir.mjs inicial "C:\Users\gasto\Downloads\La_Fiesta.html" "La fiesta de fin de año" "Festejá todo lo que aprendimos."
import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';

const [clase, html, titulo, desc = '', donde = ''] = process.argv.slice(2); // donde: "ambos" si el juego anda en compu y celu
if (!['inicial', '345', '6'].includes(clase) || !html || !titulo) { console.log('Uso: node tools/subir.mjs inicial|345|6 "archivo.html" "Título" "Descripción"'); process.exit(1); }
if (!fs.existsSync(html)) { console.log('No encuentro el archivo:', html); process.exit(1); }

import { fileURLToPath } from 'node:url';
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jf = path.join(raiz, 'tools', 'juegos.json'), J = fs.readFileSync(jf, 'utf8'), datos = JSON.parse(J);
const hoy = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10); // hora de Uruguay
const limpio = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ñ/gi, 'n');
const slug = limpio(titulo).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const nombre = limpio(titulo).replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
const grupo = { inicial: 'Inicial_1_2', '345': '345', '6': '6' }[clase];
const carpeta = `${hoy}_Rosario_${grupo}_${nombre}`, src = `${carpeta}/${nombre}.html`;

// 1) copiar el juego a Clases de Informatica
const destino = path.join(datos.origen, carpeta); fs.mkdirSync(destino, { recursive: true });
fs.copyFileSync(html, path.join(destino, nombre + '.html'));
console.log('✔ Copiado a', path.join(destino, nombre + '.html'));

// 2) agregarlo arriba de todo en la clase elegida (si ya estaba, solo se actualiza el archivo)
const k = datos.colegios[0].clases.find(c => c.id === clase);
if (k.juegos.some(x => x.slug === slug)) console.log('✔ Ya estaba en el portal: se actualiza');
else {
  const i = J.indexOf(`"id": "${clase}"`), j = J.indexOf('"juegos": [', i) + '"juegos": ['.length;
  if (i < 0 || j < 20) { console.log('No pude encontrar la clase en juegos.json'); process.exit(1); }
  const linea = `\n          ${JSON.stringify({ slug, ...(donde === 'ambos' && { ambos: true }), titulo, desc, src, nuevo: hoy }).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^\{/, '{ ').replace(/\}$/, ' }')},`;
  fs.writeFileSync(jf, J.slice(0, j) + linea + J.slice(j));
  JSON.parse(fs.readFileSync(jf, 'utf8'));
  console.log('✔ Agregado al portal como', slug);
}

// 3) armar y publicar
if (process.env.SIN_PUBLICAR) { console.log('(prueba: no se publica)'); process.exit(0); }
execSync('node tools/armar.mjs', { cwd: raiz, stdio: 'inherit' });
execSync('git add -A', { cwd: raiz, stdio: 'inherit' });
execSync(`git commit -q -m "Juego nuevo: ${titulo.replace(/"/g, '')}"`, { cwd: raiz, stdio: 'inherit' });
execSync('git push -q', { cwd: raiz, stdio: 'inherit' });
console.log(`\n✔ Publicado. En 2 o 3 minutos va a estar en https://gastonbieito.github.io/j/${slug}/ (recargá con Ctrl+F5)`);
