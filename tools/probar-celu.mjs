// Capturas del portal en celular (390x844 y 360x740): inicio, colegio, clase con película, ventanas.
import { chromium } from 'playwright-core'; import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, 'tests-out', 'celu'); fs.mkdirSync(out, { recursive: true });
const base = pathToFileURL(path.join(root, 'index.html')).href, clave = process.argv[2] || '';
const b = await chromium.launch({ channel: 'msedge', headless: true }); let fails = 0; const fail = m => { fails++; console.log('  FALLA:', m); };
for (const [w, h] of [[390, 844], [360, 740]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('portalPerfil', JSON.stringify({ v: 1, n: 'Juli', e: 'adventurer', o: { adventurer: {} }, fondo: 'cielo', marco: 'nada', ins: '', color: '#9b7bff' })); localStorage.setItem('portalMiColegio', '"scjm"'); localStorage.setItem('bitPresentado', '1'); });
  const shot = async (n, full = true) => { const sx = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (sx > 0) fail(`${w} ${n}: desborda ${sx}px`); await p.screenshot({ path: path.join(out, `${w}-${n}.png`), fullPage: full }); };
  for (const [hash, n] of [['', 'inicio'], ['#/scjm', 'colegio'], ['#/scjm/6', 'clase6']]) { await p.goto(base + hash); await p.waitForTimeout(900); await shot(n); }
  await p.click('.cine'); await p.waitForTimeout(300); await shot('clave', false);
  if (clave) { await p.fill('.cineM input', clave); await p.click('.cineM .ent'); await p.waitForTimeout(1500); await shot('peli', false); }
  await p.keyboard.press('Escape'); await p.goto(base + '#/scjm/6'); await p.waitForTimeout(700); await p.locator('.game').first().click(); await p.waitForTimeout(400); if (!(await p.isVisible('.compu'))) fail(w + ': el juego no se bloquea'); if (!p.url().includes('#/scjm/6')) fail(w + ': se abrió el juego'); await shot('bloqueo', false);
  await p.goto(base); await p.waitForTimeout(800); const ib = p.locator('#ideaBtn'); console.log(w, 'sobre la lamparita:', await p.evaluate(() => { const r = document.getElementById('ideaBtn').getBoundingClientRect(); const e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return e.closest('#ideaBtn') ? 'ok' : e.tagName + '.' + e.className + ' / padre ' + document.getElementById('ideaBtn').parentNode.tagName; })); await ib.click({ force: true }); await p.waitForTimeout(400); await shot('idea', false);
  if (errs.length) fail(errs.join(' | '));
}
await b.close(); console.log(fails ? fails + ' fallas' : 'Capturas listas');
