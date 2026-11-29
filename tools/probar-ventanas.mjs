// Celular: globo de Bit, ventana de ideas (tipo y clase antes de escribir), fondo quieto y sin teclado automático.
import { chromium } from 'playwright-core'; import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, 'tests-out', 'celu'); fs.mkdirSync(out, { recursive: true });
const base = pathToFileURL(path.join(root, 'index.html')).href;
const b = await chromium.launch({ channel: 'msedge', headless: true }); let fails = 0; const fail = m => { fails++; console.log('  FALLA:', m); };
const foco = p => p.evaluate(() => document.activeElement && document.activeElement.tagName);
for (const celu of [true, false]) {
  const ctx = await b.newContext(celu ? { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); const n = celu ? 'celu' : 'pc';
  await p.addInitScript(() => { localStorage.setItem('portalPerfil', JSON.stringify({ v: 1, n: 'Juli', e: 'adventurer', o: { adventurer: {} }, fondo: 'cielo', marco: 'nada', ins: '', color: '#9b7bff' })); localStorage.setItem('portalMiColegio', '"scjm"'); });
  await p.goto(base); await p.waitForTimeout(1000);
  // Globo de Bit
  await p.click('.robo'); await p.waitForTimeout(700);
  const g = await p.evaluate(() => { const r = document.querySelector('.globo').getBoundingClientRect(); return [r.left, r.right, innerWidth]; });
  if (g[0] < 0 || g[1] > g[2]) fail(`${n}: el globo de Bit se sale (${g.map(Math.round)})`);
  await p.screenshot({ path: path.join(out, `v-${n}-bit.png`) });
  await p.mouse.click(5, 300); await p.waitForTimeout(300);
  // Idea
  await p.evaluate(() => scrollTo(0, 300)); await p.waitForTimeout(200); const y0 = await p.evaluate(() => scrollY);
  await p.click('#ideaBtn', { force: true }); await p.waitForTimeout(500);
  if (await foco(p) === 'TEXTAREA') fail(`${n}: abre el teclado de entrada`);
  if (!(await p.$eval('#fIdea textarea', t => t.disabled))) fail(`${n}: se puede escribir sin elegir tipo y clase`);
  await p.screenshot({ path: path.join(out, `v-${n}-idea1.png`) });
  await p.click('#fIdea input[name=tipo] + span'); await p.click('#fIdea input[name=grado] + span'); await p.waitForTimeout(300);
  if (await p.$eval('#fIdea textarea', t => t.disabled)) fail(`${n}: no se habilita para escribir`);
  if (celu && await foco(p) === 'TEXTAREA') fail(`${n}: abre el teclado al elegir la clase`);
  await p.mouse.move(180, 400); await p.mouse.wheel(0, 600); await p.waitForTimeout(300);
  if (await p.evaluate(() => scrollY) !== y0) fail(`${n}: se mueve la página de atrás`);
  await p.screenshot({ path: path.join(out, `v-${n}-idea2.png`) });
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  // Cine
  await p.goto(base + '#/scjm/6'); await p.waitForTimeout(800); await p.click('.cine'); await p.waitForTimeout(300);
  if (celu && await foco(p) === 'INPUT') fail(`${n}: la película abre el teclado de entrada`);
  if (!celu && await foco(p) !== 'INPUT') fail(`${n}: en la compu la contraseña ya no queda lista para escribir`);
  if (errs.length) fail(n + ': ' + errs.join(' | '));
  await ctx.close();
}
await b.close(); console.log(fails ? fails + ' fallas' : 'Todo bien');
