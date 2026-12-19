// Himmel über Stockholm und Madrid (24.169.0, part_sky.js): Ebene hinter allem, Farben und Polarlicht nach dem Sonnenstand,
// Halbton-Sonne mit freiem Text, Glut nach dem Fortschritt, und Gruß, Datum und Karte bleiben zu jeder Stunde lesbar.
const { test, expect, APP, seed, richDB } = require('./helpers');
const at = s => Date.parse(s);
// Neu rechnen wie nach der Rückkehr in die App
const wake = page => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

test('Himmel: eine Ebene hinter allem, Farben und Polarlicht nach dem Sonnenstand über Stockholm', async ({ page }) => {
  await page.clock.setFixedTime(at('2026-12-19T21:00:00+01:00'));
  await seed(page, richDB('sv'));
  await page.goto(APP);
  const sky = page.locator('body > .sky');
  await expect(sky).toHaveCount(1);
  await expect(sky).toHaveAttribute('aria-hidden', 'true');
  await expect(sky).toHaveAttribute('data-mode', 'home');
  const read = () => page.evaluate(() => ({ au:Number(document.querySelector('.sky').style.getPropertyValue('--au')), sk1:document.documentElement.style.getPropertyValue('--sk1'),
    z:getComputedStyle(document.querySelector('.sky')).zIndex, wide:document.documentElement.scrollWidth > document.documentElement.clientWidth }));
  const night = await read();
  expect(night.au).toBe(1);
  expect(night.z).toBe('-1');
  expect(night.wide).toBe(false);
  // Mittag: kein Polarlicht, andere Farben (die Sonne steht im Dezember nur 7° hoch)
  await page.clock.setFixedTime(at('2026-12-19T11:45:00+01:00'));
  await wake(page);
  const noon = await read();
  expect(noon.au).toBe(0);
  expect(noon.sk1).not.toBe(night.sk1);
  // Auf Üben und in der Aufgabe bleibt die Ebene, schwächer und als Streifen
  await page.click('[data-a=tab][data-v=extra]');
  await expect(sky).toHaveAttribute('data-mode', 'tab');
  await page.click('[data-a=tab][data-v=home]');
  await page.click('[data-a=daily]');
  await expect(sky).toHaveAttribute('data-mode', 'strip');
  await expect(page.locator('body > .sky')).toHaveCount(1);
});

test('Spanisch: Sonne als Halbtonraster auf der Tageskarte, Text bleibt frei', async ({ page }) => {
  await page.clock.setFixedTime(at('2026-12-19T14:00:00+01:00'));
  await seed(page, richDB('es'));
  await page.goto(APP);
  const art = page.locator('.today.hero .sky-art.on');
  await expect(art).toHaveCount(1);
  const r = await page.evaluate(() => {
    const cv = document.querySelector('.sky-art'), x = cv.getContext('2d'), c = cv.getBoundingClientRect(), k = cv.width / c.width;
    const all = x.getImageData(0, 0, cv.width, cv.height).data;
    let drawn = 0; for (let i = 3; i < all.length; i += 4) if (all[i]) drawn++;
    // Unter der Zeile „12 Aufgaben“ kein einziger Punkt
    const rg = document.createRange(); rg.selectNodeContents(document.querySelector('.today .num')); const t = rg.getClientRects()[0];
    const d = x.getImageData(Math.round((t.left - c.left) * k), Math.round((t.top - c.top) * k), Math.round(t.width * k), Math.round(t.height * k)).data;
    let under = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) under++;
    return { drawn, under };
  });
  expect(r.drawn).toBeGreaterThan(500);
  expect(r.under).toBe(0);
});

test('Glut: aus vor dem Tagwerk, nach dem Tagwerk voll, mit Funken', async ({ page }) => {
  const db = richDB('es'), d = new Date(), pad = n => String(n).padStart(2, '0'), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  db.done[ds] = true; db.doneLang = { [ds]:{ es:true } }; db.log[ds] = { es:{ n:12, ok:11, secs:500 } };
  await seed(page, db);
  await page.goto(APP);
  const hero = page.locator('.today.hero');
  await expect.poll(() => hero.evaluate(e => Number(e.style.getPropertyValue('--gp')))).toBe(1);
  await expect(page.locator('.today.hero .sky-deco')).toHaveClass(/sky-sparks/, { timeout:4000 });
  // Andere Sprache, nichts geübt: keine Glut
  await page.click('[data-a=lang][data-l=sv]');
  await expect.poll(() => page.locator('.today.hero').evaluate(e => Number(e.style.getPropertyValue('--gi')))).toBe(0);
});

// Kontrast: Text unsichtbar, Hintergrund unter den Textzeilen fotografieren, im Browser den schlechtesten Bildpunkt gegen die
// Textfarbe rechnen. Datum und Kopf der Karte (kleine Schrift) mindestens 4,5 : 1, der Gruß (groß) mindestens 3 : 1.
const NEED = [['.hello-g', 3], ['.hello-d', 4.5], ['.today .eyebrow', 4.5]];
async function worst(page, sel, given){
  const box = given || await page.locator(sel).first().evaluate(e => { const rg = document.createRange(); rg.selectNodeContents(e); const r = [...rg.getClientRects()].find(q => q.width > 2); return r && { x:r.left, y:r.top, width:r.width, height:r.height, color:getComputedStyle(e).color }; });
  if (!box) return 99;
  const tag = await page.addStyleTag({ content:'#app *{ color:transparent !important; text-decoration-color:transparent !important; }' });
  const png = await page.screenshot({ clip:{ x:box.x, y:box.y, width:box.width, height:box.height } });
  await tag.evaluate(n => n.remove());
  return page.evaluate(async ([b64, color]) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const L = (r, g, b) => 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b), t = color.match(/[\d.]+/g).map(Number), lt = L(t[0], t[1], t[2]);
    let w = 99;
    for (let i = 0; i < d.length; i += 4) { const lb = L(d[i], d[i + 1], d[i + 2]); w = Math.min(w, (Math.max(lt, lb) + 0.05) / (Math.min(lt, lb) + 0.05)); }
    return w;
  }, [png.toString('base64'), box.color]);
}
// Alle Textzeilen der Tageskarte (unten liegt die Glut): schlechteste Zeile
async function worstCard(page){
  const lines = await page.evaluate(() => { const out = [], tw = document.createTreeWalker(document.querySelector('.today.hero'), NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) { if (!n.textContent.trim() || n.parentElement.closest('.sky-deco')) continue; const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) if (r.width > 3 && r.bottom < innerHeight) out.push({ x:r.left, y:r.top, width:r.width, height:r.height, color:getComputedStyle(n.parentElement).color, text:n.textContent.trim().slice(0, 30) }); }
    return out; });
  let w = [99, ''];
  for (const l of lines) { const v = await worst(page, null, l); if (v < w[0]) w = [v, l.text]; }
  return w;
}
for (const scheme of ['dark', 'light']) test(`Himmel, ${scheme === 'dark' ? 'dunkel' : 'hell'}: Gruß, Datum und Karte zu jeder Tageszeit lesbar`, async ({ browser }) => {
  test.slow();
  const ctx = await browser.newContext({ viewport:{ width:390, height:844 }, colorScheme:scheme, reducedMotion:'reduce' });
  const bad = [];
  for (const lang of ['sv', 'es']) {
    const page = await ctx.newPage();
    await page.clock.setFixedTime(at('2026-12-19T00:30:00+01:00'));
    await seed(page, richDB(lang));
    await page.goto(APP);
    for (const day of ['2026-12-19T00:30:00+01:00', '2027-07-15T00:30:00+02:00']) for (let h = 0; h < 24; h += 3) {
      await page.clock.setFixedTime(at(day) + h * 36e5);
      await wake(page);
      for (const [sel, need] of NEED) { const w = await worst(page, sel); if (w < need) bad.push(`${lang} ${day.slice(0, 10)} +${h} h ${sel}: ${w.toFixed(2)}`); }
    }
    await page.close();
  }
  // Glut am unteren Rand: Tagwerk geschafft (Madrid, abends) und Valborgsfeuer; jede Zeile der Karte mindestens 4,5 : 1
  for (const [lang, iso, done] of [['es', '2026-12-19T21:00:00+01:00', true], ['sv', '2027-04-30T21:30:00+02:00', false]]) {
    const page = await ctx.newPage(), t = at(iso), db = richDB(lang), d = new Date(t), pad = n => String(n).padStart(2, '0'), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    if (done) { db.done[ds] = true; db.doneLang = { [ds]:{ [lang]:true } }; db.log[ds] = { [lang]:{ n:12, ok:11, secs:500 } }; }
    await page.setViewportSize({ width:390, height:1300 });
    await page.clock.setFixedTime(t);
    await seed(page, db);
    await page.goto(APP);
    await expect(page.locator('.today.hero')).toHaveAttribute('data-fest', done ? '' : 'fire');
    const [w, text] = await worstCard(page);
    if (w < 4.5) bad.push(`${lang} ${iso} Karte „${text}“: ${w.toFixed(2)}`);
    await page.close();
  }
  await ctx.close();
  expect(bad).toEqual([]);
});
