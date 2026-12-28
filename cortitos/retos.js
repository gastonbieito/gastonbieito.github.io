// Preguntas y figuritas de Cortitos. Para sumar un reto alcanza con agregar una línea.
window.RETOS = {
  // Verdad o mentira: [frase, ¿es verdad?, por qué]
  vf: [
    ['El primer mouse de la historia era de madera.', true, 'Lo armaron en 1964: una cajita de madera con dos ruedas.'],
    ['Si borrás una foto que ya mandaste, desaparece de todos los celus.', false, 'Quien la guardó la sigue teniendo. Por eso conviene pensar antes de mandar.'],
    ['Un programa hecho por expertos puede tener errores.', true, 'Todos los programas tienen errores. Por eso existen las actualizaciones.'],
    ['El wifi y el internet son lo mismo.', false, 'Internet es la red del mundo. El wifi es la forma sin cables de llegar a ella.'],
    ['Con 8 bits se pueden escribir 256 números distintos.', true, 'Cada bit que sumás duplica: 2, 4, 8, 16, 32, 64, 128, 256.'],
    ['«Reenviá esto a 10 contactos o te cierran la cuenta» es un aviso de verdad.', false, 'Es una cadena. Ninguna aplicación avisa así.'],
    ['Las inteligencias artificiales nunca se equivocan.', false, 'Se equivocan, y a veces muy seguras. Siempre hay que chequear.'],
    ['La «nube» son computadoras que están en otro lugar.', true, 'Edificios enteros llenos de compus prendidas todo el día.'],
    ['Con más megapíxeles, la foto siempre sale mejor.', false, 'Pesan más la luz y el encuadre. Una buena foto se piensa.'],
    ['El primer Mundial de fútbol se jugó en Uruguay.', true, 'Fue en 1930, y lo ganó Uruguay en el Estadio Centenario.'],
    ['Apagar la pantalla es lo mismo que apagar el celu.', false, 'El celu sigue prendido: recibe mensajes, suena y gasta batería.'],
    ['Para la compu, cada emoji es un número.', true, 'Todos los celus usan la misma lista, así se entienden entre ellos.'],
    ['Si una página tiene candadito, seguro que es buena.', false, 'El candadito dice que la conexión va protegida. Una página trucha también puede tenerlo.'],
    ['Un ratito antes de que baje el sol hay una luz muy linda para fotos.', true, 'Le dicen «la hora dorada»: luz cálida y sombras largas.'],
    ['Un video es un montón de fotos que pasan muy rápido.', true, 'En el cine pasan 24 por segundo y tu ojo las une.'],
    ['Los videos que no se terminan nunca están pensados para que te quedes más.', true, 'Por eso Cortitos tiene final: 8 retos y listo.'],
    ['Si un desconocido te manda un archivo .exe, lo podés abrir tranquilo.', false, 'Un .exe es un programa. Si no sabés de dónde viene, no se abre.'],
    ['El modo avión corta los datos del celu.', true, 'Corta las ondas. En muchos celus después podés volver a prender el wifi.'],
    ['Tetris lo inventó un programador ruso.', true, 'Alekséi Pázhitnov, en 1984, en una compu que ni mostraba dibujos.'],
    ['Está bien mostrarle a cualquiera dónde estás en este momento.', false, 'Tu ubicación, solo a tu familia o a quien ellos te digan.']
  ],
  // Elegir una: [pregunta, [la correcta primero, ...], por qué]
  op: [
    ['¿Cuál contraseña es más difícil de adivinar?', ['mate-nube-tero-42-luna', 'futbol10', '123456'], 'Larga y con palabras que no tienen nada que ver entre ellas.'],
    ['¿Qué ocupa más lugar en el celu?', ['Un video de un minuto', 'Una foto', 'Un mensaje de texto'], 'Un video guarda muchísimas imágenes y además el sonido.'],
    ['¿Cuál es el más grande?', ['1 GB', '1 MB', '1 KB'], 'Kilo, mega, giga: cada uno es unas mil veces el anterior.'],
    ['¿Qué atajo deshace lo último que hiciste?', ['Ctrl + Z', 'Ctrl + C', 'Ctrl + P'], 'Ctrl + C copia y Ctrl + P imprime.'],
    ['Te llega: «¡Ganaste un celu! Poné tu clave acá». ¿Qué hacés?', ['No contesto y le cuento a un adulto', 'Pongo la clave rápido', 'Se lo reenvío a mis amigos'], 'Es una trampa para robar cuentas. Las claves no se le dan a nadie.'],
    ['¿Qué es un algoritmo?', ['Pasos en orden para resolver algo', 'Un virus', 'Una parte del teclado'], 'Una receta de cocina también es un algoritmo.'],
    ['¿Qué hace un sensor?', ['Mide algo: luz, calor, movimiento', 'Guarda fotos', 'Imprime'], 'El celu tiene uno que sabe si lo giraste.'],
    ['REPETIR 3 veces: aplaudir 2 veces. ¿Cuántos aplausos son?', ['6', '5', '3'], 'Tres vueltas de dos aplausos: 2 + 2 + 2.'],
    ['SI llueve, llevo paraguas. SI NO, llevo gorro. Hay sol: ¿qué llevo?', ['Gorro', 'Paraguas', 'Los dos'], 'No llueve, entonces se cumple la parte del SI NO.'],
    ['¿Qué es un píxel?', ['Un puntito de color de la pantalla', 'Un tipo de cable', 'Una red social'], 'Si te acercás mucho a una tele los podés ver.'],
    ['En una foto, ¿dónde queda mejor lo importante?', ['En un cruce de los tercios', 'Siempre justo en el medio', 'Cortado en el borde'], 'Es la regla de los tercios. Podés prender la cuadrícula en la cámara.'],
    ['Querés que un perro chiquito parezca gigante. ¿Desde dónde sacás la foto?', ['Desde abajo', 'Desde arriba', 'Desde muy lejos'], 'Se llama contrapicado y agranda todo.'],
    ['¿Qué formato puede guardar una imagen con fondo transparente?', ['PNG', 'JPG', 'MP3'], 'JPG siempre tiene fondo. MP3 es de sonido.'],
    ['x vale 5. Después: x = x + 2. ¿Cuánto vale x?', ['7', '5', '2'], 'La variable es una cajita: se le suma 2 a lo que tenía adentro.'],
    ['¿Cómo sabés si una noticia es verdad?', ['Busco si la cuentan medios confiables', 'Miro cuántos me gusta tiene', 'La comparto por las dudas'], 'Algo puede tener miles de me gusta y ser mentira.'],
    ['¿Cuál de estos es hardware?', ['El teclado', 'El navegador', 'Un juego'], 'Hardware es lo que podés tocar.'],
    ['¿Qué es un «bug»?', ['Un error en un programa', 'Un cable', 'Un antivirus'], 'Se hizo famoso en 1947, por una polilla adentro de una compu.'],
    ['Corré cada letra un lugar: A es B, B es C… ¿Cómo queda SOL?', ['TPM', 'RNK', 'LOS'], 'Es el cifrado César, el de los mensajes secretos.'],
    ['El sol está justo detrás de tu amiga. ¿Cómo sale en la foto?', ['Oscura, como una sombra', 'Con más colores', 'Más grande'], 'Es un contraluz. Se puede usar a propósito para hacer siluetas.'],
    ['¿Qué parte de la compu hace las cuentas?', ['El procesador', 'La pantalla', 'El parlante'], 'Hace miles de millones por segundo.']
  ],
  // Ordenar: [título, [pasos en el orden correcto], por qué]
  orden: [
    ['Una buena foto', ['Mirar la luz', 'Elegir el encuadre', 'Enfocar', 'Sacar la foto'], 'Los tres primeros pasos son los que hacen la diferencia.'],
    ['Hacer un programa', ['Pensar qué tiene que hacer', 'Escribirlo', 'Probarlo', 'Arreglar los errores'], 'Y después se vuelve a probar, muchas veces.'],
    ['De más chico a más grande', ['Bit', 'Byte', 'Kilobyte', 'Megabyte'], 'Un byte son 8 bits.'],
    ['Hacer una película', ['Escribir el guion', 'Filmar', 'Editar', 'Estrenar'], 'Como las que filmaron en clase.'],
    ['Antes de compartir una noticia', ['Leerla entera', 'Ver quién la publicó', 'Buscar si otros la cuentan', 'Recién ahí, compartir'], 'Así se frena un rumor.'],
    ['Mandar un correo', ['Poner a quién va', 'Escribir el asunto', 'Escribir el mensaje', 'Revisar y enviar'], 'El asunto es el título: ayuda a que lo abran.'],
    ['Día de playa', ['Ponerte protector', 'Esperar un ratito', 'Meterte al agua', 'Volver a ponerte protector'], 'Si cambiás el orden, te quemás. Con los programas pasa parecido.'],
    ['Del más viejo al más nuevo', ['Teléfono de cable', 'Computadora', 'Celular', 'Tablet'], 'El teléfono tiene casi 150 años.'],
    ['Guardar tu trabajo', ['Terminar el trabajo', 'Tocar Guardar', 'Elegir la carpeta', 'Ponerle un buen nombre'], '«tarea final final 2» no es un buen nombre.'],
    ['Armar un sándwich', ['Abrir el pan', 'Poner el queso', 'Cerrar el pan', 'Comerlo'], 'Felicitaciones: acabás de escribir un algoritmo.']
  ],
  // Para los más chicos: casi todo con dibujos. [pregunta, [la correcta primero], qué decir]
  chicos: [
    ['¿Con cuál escribís?', ['⌨️', '🎧', '📷'], '¡El teclado!'],
    ['¿Cuál es el mouse de la compu?', ['🖱️', '🐭', '🧀'], '¡Ese no come queso!'],
    ['¿Cuál saca fotos?', ['📷', '📺', '🎧'], '¡La cámara!'],
    ['¿Con cuál escuchás sin molestar?', ['🎧', '📢', '🔔'], '¡Los auriculares!'],
    ['¿Cuál es un robot?', ['🤖', '🧸', '👽'], '¡Como Bit!'],
    ['El celu se quedó sin energía. ¿Qué necesita?', ['🔌', '🍎', '💧'], '¡Hay que enchufarlo!'],
    ['¿Qué te ponés para ir al sol?', ['🧴', '🧣', '🧤'], '¡Protector solar!'],
    ['¿Cuál es redonda?', ['⚽', '📦', '📐'], '¡La pelota!'],
    ['¿Cuál es el más grande?', ['🐋', '🐜', '🐥'], '¡La ballena!'],
    ['¿Cuál vuela?', ['🦋', '🐢', '🐙'], '¡La mariposa!'],
    ['¿Cuál empieza con S?', ['☀️', '🌙', '🏖️'], '¡Sssol!'],
    ['¿Cuál empieza con P?', ['🐟', '🦀', '🌙'], '¡Pez!'],
    ['¿Cuál imprime tu dibujo?', ['🖨️', '📺', '📞'], '¡La impresora!'],
    ['Algo te asustó en la pantalla. ¿A quién le contás?', ['👨‍👩‍👧', '🤖', '🐟'], '¡A un grande de tu familia!'],
    ['¿Cuándo dormimos y apagamos las pantallas?', ['🌙', '☀️', '🌈'], '¡De noche!'],
    ['¿Cuál tiene ruedas?', ['🚲', '⛵', '🛷'], '¡La bici!']
  ],
  // Misión sin pantalla para cerrar el día
  afuera: [
    'Buscá tres cosas redondas en tu casa y sacales una foto.', 'Encontrá una sombra con forma rara y mostrásela a alguien.', 'Contale a alguien de tu casa un dato que aprendiste hoy.',
    'Dibujá en la arena o en un papel un robot con cuatro patas.', 'Sacá una foto de algo muy chiquito, bien de cerca.', 'Escuchá un minuto en silencio y contá cuántos sonidos distintos hay.',
    'Escribí una receta de cuatro pasos y pedile a alguien que la siga al pie de la letra.', 'Buscá algo de cada color del arcoíris.', 'Sacale una foto a tu lugar preferido, pero acostado en el piso.',
    'Inventá un código secreto y mandale un mensaje a un amigo.', 'Mirá el cielo a la nochecita y contá las primeras estrellas.', 'Enseñale a un grande un truco de la compu que sepas.'
  ]
};

// Álbum: bichos de Uruguay. Cada uno es una carita dibujada con SVG (100 x 100).
(function () {
  var ojo = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 4.5) + '" fill="' + (c || '#1d1a33') + '"/><circle cx="' + (x + 1.5) + '" cy="' + (y - 1.6) + '" r="1.5" fill="#fff"/>'; };
  var ojos = function (y, d, r) { return ojo(50 - d, y, r) + ojo(50 + d, y, r); };
  var el = function (x, y, rx, ry, c, m) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c + '"' + (m || '') + '/>'; };
  var p = function (d, c, m) { return '<path d="' + d + '" fill="' + c + '"' + (m || '') + '/>'; };
  var l = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  window.FIGUS = [
    ['Carpincho', '#8fd3b0', 'Es el roedor más grande del mundo y nada bárbaro.', el(29, 27, 8, 8, '#7a4c28') + el(71, 27, 8, 8, '#7a4c28') + '<rect x="24" y="24" width="52" height="62" rx="24" fill="#a86f3f"/><rect x="29" y="50" width="42" height="36" rx="17" fill="#8d5a31"/>' + ojos(42, 17, 4) + el(43, 60, 3.4, 4.4, '#3b2413') + el(57, 60, 3.4, 4.4, '#3b2413') + l('M50 68V73M43 74Q50 81 57 74', '#3b2413')],
    ['Tero', '#b9dcf5', 'Cuida su nido a los gritos. La selección de rugby se llama Los Teros.', l('M44 24Q34 12 20 14', '#1d1a33', 4) + el(50, 50, 25, 27, '#9aa3b5') + p('M50 23Q66 26 66 44Q50 36 34 44Q34 26 50 23Z', '#1d1a33') + p('M34 72Q50 62 66 72L72 96H28Z', '#1d1a33') + el(37, 47, 7.5, 7.5, '#e23b4e') + el(63, 47, 7.5, 7.5, '#e23b4e') + ojos(47, 13, 4) + p('M43 55H57L50 74Z', '#f07f86') + p('M46.500 65H53.500L50 74Z', '#1d1a33')],
    ['Hornero', '#ffd9a0', 'Hace su nido con barro y pasto. Parece un horno, y de ahí el nombre.', el(50, 52, 28, 29, '#b5713a') + el(50, 72, 19, 14, '#f7e6cd') + l('M27 42Q35 35 44 41M56 41Q65 35 73 42', '#e9c193', 4) + ojos(47, 14) + p('M44 54H56L50 70Z', '#5b4634')],
    ['Cardenal', '#cfe8c4', 'Tiene copete rojo tanto el macho como la hembra.', p('M50 4Q64 18 62 36H34Q40 20 50 4Z', '#e0263c') + el(50, 48, 25, 25, '#e0263c') + p('M27 58Q50 74 73 58Q78 82 64 96H36Q22 82 27 58Z', '#fff') + ojos(45, 13) + p('M42 52H58L50 66Z', '#f2ead9', ' stroke="#8d8576" stroke-width="1.500"')],
    ['Ñandú', '#f3dfa8', 'Es el ave más grande de Sudamérica. No vuela, pero corre rapidísimo.', '<rect x="42" y="50" width="16" height="50" rx="7" fill="#a59a8c"/>' + el(50, 38, 22, 19, '#b9ae9f') + p('M36 24Q50 10 64 24Q50 20 36 24Z', '#6d6257') + ojos(35, 13, 5) + p('M37 44Q50 38 63 44Q60 56 50 57Q40 56 37 44Z', '#7d7266') + l('M40 47Q50 51 60 47', '#4c443b', 2)],
    ['Zorro de campo', '#e2d3f3', 'Come de todo: ratones, bichos y también frutas.', p('M22 12L44 34L24 48Z', '#8a8791') + p('M78 12L56 34L76 48Z', '#8a8791') + p('M26 20L38 34L27 40Z', '#f3c7a2') + p('M74 20L62 34L73 40Z', '#f3c7a2') + p('M50 26Q82 28 78 54Q70 74 50 88Q30 74 22 54Q18 28 50 26Z', '#a19da8') + p('M23 54Q38 52 50 88Q32 76 23 54ZM77 54Q62 52 50 88Q68 76 77 54Z', '#fbf3e7') + ojos(49, 14) + el(50, 80, 6, 5, '#1d1a33')],
    ['Mulita', '#f6c9c0', 'Las crías de una misma camada nacen idénticas, como gemelas.', el(38, 18, 7, 15, '#c99a83') + el(62, 18, 7, 15, '#c99a83') + p('M50 22Q78 26 74 52Q66 74 56 92Q50 96 44 92Q34 74 26 52Q22 26 50 22Z', '#b0856f') + l('M31 38Q50 28 69 38M29 47Q50 37 71 47', '#8a6350', 2.5) + ojos(56, 13, 4) + el(50, 89, 6, 4.5, '#e8a6a0') + el(48, 89, 1.2, 1.6, '#5b2f2a') + el(52, 89, 1.2, 1.6, '#5b2f2a')],
    ['Lobo marino', '#a8e0ee', 'En la Isla de Lobos, frente a Punta del Este, vive una colonia enorme.', el(24, 50, 4, 8, '#3f3029', ' transform="rotate(24 24 50)"') + el(76, 50, 4, 8, '#3f3029', ' transform="rotate(-24 76 50)"') + el(50, 50, 28, 30, '#5a453a') + el(42, 64, 11, 9, '#7a6153') + el(58, 64, 11, 9, '#7a6153') + ojos(45, 13, 5.5) + el(50, 57, 6, 4.5, '#1d1a33') + l('M34 63L16 60M34 67L17 70M66 63L84 60M66 67L83 70', '#e9ddd2', 1.6)],
    ['Sapito de Darwin', '#ffe58a', 'Vive en la arena de la costa. Sus colores avisan: «¡no me comas!».', el(32, 32, 12, 12, '#23202b') + el(68, 32, 12, 12, '#23202b') + el(50, 58, 34, 28, '#23202b') + el(32, 31, 7.5, 7.5, '#fff') + el(68, 31, 7.500, 7.500, '#fff') + ojos(31, 18, 4.5) + el(50, 42, 5, 4, '#ffd23f') + el(27, 58, 5, 4, '#ffd23f') + el(73, 58, 5, 4, '#ffd23f') + p('M24 72Q50 90 76 72Q66 88 50 88Q34 88 24 72Z', '#e8432e') + l('M36 66Q50 74 64 66', '#ffd23f', 3)],
    ['Lechucita', '#d9c7a5', 'Vive en cuevas en el suelo y también anda de día.', el(50, 52, 30, 31, '#93693f') + el(37, 47, 13, 13, '#f7ecd8') + el(63, 47, 13, 13, '#f7ecd8') + l('M25 35Q37 28 47 38M75 35Q63 28 53 38', '#fffaf0', 5) + el(37, 48, 8.5, 8.5, '#ffd23f') + el(63, 48, 8.5, 8.5, '#ffd23f') + ojos(48, 13, 4.5) + p('M45 54H55L50 65Z', '#d8b25c') + el(38, 72, 3, 2, '#f0dfc2') + el(50, 75, 3, 2, '#f0dfc2') + el(62, 72, 3, 2, '#f0dfc2')],
    ['Tortuga verde', '#9be3da', 'Viaja miles de kilómetros y viene a comer algas a la costa uruguaya.', el(50, 66, 42, 30, '#5b7f3a') + l('M20 58L34 48M80 58L66 48M50 40V44M14 74L28 72M86 74L72 72', '#3f5d26', 3) + el(50, 58, 22, 23, '#8fbf6a') + l('M38 46L44 41M62 46L56 41', '#5b7f3a', 3) + ojos(55, 11, 4.5) + p('M42 66Q50 61 58 66Q55 74 50 74Q45 74 42 66Z', '#cfe3a8') + l('M43 68Q50 71 57 68', '#3f5d26', 2)],
    ['Cangrejo', '#ffd0b0', 'Camina de costado porque sus patas se doblan para ese lado.', l('M26 70L12 78M28 78L17 90M74 70L88 78M72 78L83 90M26 54L18 40M74 54L82 40', '#c93a24', 5) + p('M18 42Q2 34 10 16L18 26L26 14Q34 30 18 42Z', '#e8553a') + p('M82 42Q98 34 90 16L82 26L74 14Q66 30 82 42Z', '#e8553a') + l('M40 50V36M60 50V36', '#c93a24', 4) + el(50, 65, 29, 21, '#e8553a') + el(40, 34, 7, 7, '#fff') + el(60, 34, 7, 7, '#fff') + ojos(34, 10, 4) + l('M41 70Q50 78 59 70', '#7e1f10', 3)]
  ];
})();
