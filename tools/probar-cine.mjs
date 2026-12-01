// Prueba el cine de una clase (por defecto 6.º SCJM):  node tools/probar-cine.mjs <contraseña> [scjm/345] [contraseña de otra clase]
// cartel, contraseña mala, contraseña buena y enlaces.
import { chromium } from 'playwright-core'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, 'tests-out');
const base = pathToFileURL(path.join(root, 'index.html')).href, clave = process.argv[2], clase = process.argv[3] || 'scjm/6', otra = process.argv[4] || '', nom = clase.replace('/', '-');
const b = await chromium.launch({ channel: 'msedge', headless: true }); let fails = 0; const fail = m => { fails++; console.log('  FALLA:', m); };
for (const [w, h] of [[1366, 768], [1024, 600]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => localStorage.setItem('portalPerfil', JSON.stringify({ v: 1, n: 'Juli', e: 'adventurer', o: { adventurer: {} }, fondo: 'cielo', marco: 'nada', ins: '', color: '#9b7bff' })));
  await p.goto(base + '#/' + clase); await p.waitForTimeout(800);
  if (await p.locator('.cine').count() !== 1) fail('no aparece el cartel en ' + clase);
  await p.screenshot({ path: path.join(out, `cine-${nom}-${w}-clase.png`) });
  await p.goto(base + '#/scjm/inicial'); await p.waitForTimeout(500); if (await p.locator('.cine').count()) fail('aparece en Inicial');
  await p.goto(base + '#/' + clase); await p.waitForTimeout(500);
  await p.click('.cine'); await p.fill('.cineM input', 'cualquiera'); await p.click('.cineM .ent'); await p.waitForTimeout(1500);
  if (!(await p.textContent('.cineM .msg')).includes('no es')) fail('acepta una contraseña mala');
  await p.screenshot({ path: path.join(out, `cine-${nom}-${w}-mal.png`) });
  if (otra) { await p.fill('.cineM input', otra); await p.click('.cineM .ent'); await p.waitForTimeout(1500); if (await p.locator('.cineM a.op').count()) fail('entra con la contraseña de la otra clase'); }
  await p.fill('.cineM input', clave); await p.click('.cineM .ent'); await p.waitForTimeout(1500);
  const links = await p.$$eval('.cineM a.op', a => a.map(x => x.href));
  if (links.length < 2 || !links.every(l => /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(l))) fail('no muestra los enlaces: ' + links);
  await p.screenshot({ path: path.join(out, `cine-${nom}-${w}-ok.png`) });
  const sx = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (sx > 0) fail('desborda ' + sx);
  if (errs.length) fail(errs.join(' | '));
}
await b.close(); console.log(fails ? fails + ' fallas' : 'Todo bien');
