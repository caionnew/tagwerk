// Himmel über Stockholm und Madrid (24.169.0, part_sky.js): Ebene hinter allem, Farben und Polarlicht nach dem Sonnenstand,
// Halbton-Sonne mit freiem Text, Glut nach dem Fortschritt, und Gruß, Datum und Karte bleiben zu jeder Stunde lesbar.
const { test, expect, APP, seed, richDB, dayStr } = require('./helpers');
const at = s => Date.parse(s);
// Neu rechnen wie nach der Rückkehr in die App
const wake = page => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));

test('Himmel: eine Ebene hinter allem, Farben und Polarlicht nach dem Sonnenstand über Stockholm', async ({ page }) => {
  await page.clock.setFixedTime(at('2026-12-19T21:00:00+01:00'));
  await seed(page, richDB('sv', new Date(at('2026-12-19T21:00:00+01:00'))));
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
  // Ohne Bewegung ist das Bild sofort fertig; sonst wachsen die Punkte gut eine Sekunde lang (CI vom 19.12.: 209 statt über 500)
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.clock.setFixedTime(at('2026-12-19T14:00:00+01:00'));
  await seed(page, richDB('es', new Date(at('2026-12-19T14:00:00+01:00'))));
  await page.goto(APP);
  const art = page.locator('.today.hero .sky-art.on');
  await expect(art).toHaveCount(1);
  // Wo die Zahlen der Karte Schrift haben (Foto mit und ohne Text), liegt auf der Leinwand kein Punkt
  const box = await page.locator('.today .plan-kpis').evaluate(e => { const rg = document.createRange(); rg.selectNodeContents(e); const q = rg.getBoundingClientRect(); return { x:q.left, y:q.top, width:q.width, height:q.height }; });
  const shown = await page.screenshot({ clip:box });
  const tag = await page.addStyleTag({ content:'#app *{ color:transparent !important; }' });
  const hidden = await page.screenshot({ clip:box });
  await tag.evaluate(n => n.remove());
  const r = await page.evaluate(async ([a64, b64, box]) => {
    const load = async b => { const img = new Image(); img.src = 'data:image/png;base64,' + b; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, c.width, c.height); };
    const A = await load(a64), B = await load(b64), cv = document.querySelector('.sky-art'), c = cv.getBoundingClientRect(), k = cv.width / c.width, s = A.width / box.width;
    const art = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height), all = art.data;
    let drawn = 0, under = 0;
    for (let i = 3; i < all.length; i += 4) if (all[i]) drawn++;
    for (let y = 0; y < A.height; y++) for (let x = 0; x < A.width; x++) {
      const i = (y * A.width + x) * 4;
      if (Math.abs(A.data[i] - B.data[i]) + Math.abs(A.data[i + 1] - B.data[i + 1]) + Math.abs(A.data[i + 2] - B.data[i + 2]) <= 60) continue;
      const cx = Math.round((box.x + x / s - c.left) * k), cy = Math.round((box.y + y / s - c.top) * k);
      if (all[(cy * art.width + cx) * 4 + 3]) under++;
    }
    return { drawn, under };
  }, [shown.toString('base64'), hidden.toString('base64'), box]);
  expect(r.drawn).toBeGreaterThan(500);
  expect(r.under).toBe(0);
});

test('Spanisch: Der Mond zieht wie die Sonne über die Karte, ohne Mond stehen dort Sterne', async ({ page }) => {
  await page.emulateMedia({ reducedMotion:'reduce', colorScheme:'dark' });
  await page.clock.setFixedTime(at('2026-12-23T21:00:00+01:00'));
  await seed(page, richDB('es', new Date(at('2026-12-23T21:00:00+01:00'))));
  await page.goto(APP);
  // Anteil der gezeichneten Punkte und ihr Schwerpunkt (0 links, 1 rechts)
  const read = () => page.evaluate(() => {
    const cv = document.querySelector('.today.hero .sky-art'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0, x = 0;
    for (let i = 3, k = 0; i < d.length; i += 4, k++) if (d[i]) { n += d[i]; x += d[i] * (k % cv.width); }
    return { n:n / (d.length / 4) / 255, x:x / n / cv.width };
  });
  const eve = await read();
  await page.clock.setFixedTime(at('2026-12-24T05:00:00+01:00')); await wake(page);
  const late = await read();
  expect(eve.x).toBeLessThan(0.35); expect(late.x).toBeGreaterThan(0.6);
  // Eine Woche später ist er um 21 Uhr nicht aufgegangen: Milchstraße und Sterne, viel weniger Fläche, aber nicht leer
  await page.clock.setFixedTime(at('2026-12-30T21:00:00+01:00')); await wake(page);
  const none = await read();
  expect(none.n).toBeGreaterThan(0.001); expect(none.n).toBeLessThan(eve.n / 2);
});

test('Glut: aus vor dem Tagwerk, nach dem Tagwerk voll, mit Funken', async ({ page }) => {
  // Feste Uhr an einem Tag ohne Fest (am vierten Advent hätte Schwedisch Kerzen und damit Glut)
  const t = at('2026-12-17T12:00:00+01:00'), db = richDB('es', new Date(t)), d = new Date(t), ds = dayStr(0, d);
  await page.clock.setFixedTime(t);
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

// Kontrast: Textzeilen im Kopf, auf der Tageskarte und die Überschriften sammeln, einmal mit und einmal ohne Text fotografieren. Wo
// sich die Bilder unterscheiden, liegt Schrift; um sie herum (2 px) zählt der Hintergrund. Je Zeile der schlechteste Punkt gegen die
// Textfarbe, nach WCAG: kleine Schrift mindestens 4,5 : 1, große (ab 24 px oder ab 18,7 px fett) 3 : 1. Seit 24.169.3 um die
// Buchstaben statt im ganzen Zeilenkasten: Die Punkte der Sonne weichen der Schrift aus, nicht mehr ganzen Zeilen.
async function contrastBad(page){
  const lines = await page.evaluate(() => {
    const out = [];
    for (const root of document.querySelectorAll('#app .hello, #app .today.hero, #app .topline .vt, #app h2')) {
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        if (!n.textContent.trim() || n.parentElement.closest('.sky-deco')) continue;
        const cs = getComputedStyle(n.parentElement), px = parseFloat(cs.fontSize), big = px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const r of rg.getClientRects()) if (r.width > 3 && r.top >= 0 && r.bottom <= innerHeight) out.push({ x:r.left, y:r.top, w:r.width, h:r.height, color:cs.color, need:big ? 3 : 4.5, text:n.textContent.trim().slice(0, 30) });
      }
    }
    return out;
  });
  const shown = await page.screenshot();
  const tag = await page.addStyleTag({ content:'#app *{ color:transparent !important; text-decoration-color:transparent !important; }' });
  const hidden = await page.screenshot();
  await tag.evaluate(n => n.remove());
  return page.evaluate(async ([a64, b64, lines]) => {
    const load = async b => { const img = new Image(); img.src = 'data:image/png;base64,' + b; await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x; };
    const A = await load(a64), B = await load(b64), k = A.canvas.width / innerWidth;
    const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }, L = (r, g, b) => 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    return lines.map(l => {
      const x0 = Math.round(l.x * k), y0 = Math.round(l.y * k), w = Math.max(1, Math.round(l.w * k)), h = Math.max(1, Math.round(l.h * k));
      const a = A.getImageData(x0, y0, w, h).data, b = B.getImageData(x0, y0, w, h).data, ink = new Uint8Array(w * h), near = new Uint8Array(w * h), R = Math.round(2 * k);
      for (let i = 0; i < w * h; i++) ink[i] = Math.abs(a[i * 4] - b[i * 4]) + Math.abs(a[i * 4 + 1] - b[i * 4 + 1]) + Math.abs(a[i * 4 + 2] - b[i * 4 + 2]) > 60 ? 1 : 0;
      // Umgebung der Schrift: erst waagrecht, dann senkrecht um R ausdehnen
      const row = new Uint8Array(w * h);
      for (let y = 0; y < h; y++) { let last = -1e9; for (let xx = 0; xx < w; xx++) { if (ink[y * w + xx]) last = xx; if (xx - last <= R) row[y * w + xx] = 1; } last = 1e9; for (let xx = w - 1; xx >= 0; xx--) { if (ink[y * w + xx]) last = xx; if (last - xx <= R) row[y * w + xx] = 1; } }
      for (let xx = 0; xx < w; xx++) { let last = -1e9; for (let y = 0; y < h; y++) { if (row[y * w + xx]) last = y; if (y - last <= R) near[y * w + xx] = 1; } last = 1e9; for (let y = h - 1; y >= 0; y--) { if (row[y * w + xx]) last = y; if (last - y <= R) near[y * w + xx] = 1; } }
      // Farben aus color-mix kommen als color(srgb 0–1 …), die übrigen als rgb(0–255 …)
      const t = l.color.match(/[\d.]+/g).map(Number), u = /^color\(/.test(l.color) ? 255 : 1, lt = L(t[0] * u, t[1] * u, t[2] * u);
      let worst = 99;
      for (let i = 0; i < w * h; i++) if (near[i]) { const lb = L(b[i * 4], b[i * 4 + 1], b[i * 4 + 2]); worst = Math.min(worst, (Math.max(lt, lb) + 0.05) / (Math.min(lt, lb) + 0.05)); }
      return worst < l.need ? `„${l.text}“ ${worst.toFixed(2)}` : '';
    }).filter(Boolean);
  }, [shown.toString('base64'), hidden.toString('base64'), lines]);
}
// Zeitpunkte mit allem, was der Himmel kann: Dämmerung, tiefe Wintersonne, Blaue Stunde, Polarlicht; Sommer mit See und Hitze,
// spätem Sonnenuntergang, heller Nacht. Dazu die Karte mit Glut (Tagwerk geschafft) und mit Valborgsfeuer.
const MOMENTS = ['2026-12-19T08:30:00+01:00', '2026-12-19T12:00:00+01:00', '2026-12-19T15:30:00+01:00', '2026-12-19T21:00:00+01:00',
  '2027-07-15T05:00:00+02:00', '2027-07-15T15:00:00+02:00', '2027-07-15T21:45:00+02:00', '2027-07-15T23:30:00+02:00'];
// Vollmond über Madrid (seit 26.12.7 groß hinter der Schrift): tief und orange, links über den Zahlen, hoch in der Mitte; Milchstraße
const MOONS = ['2026-12-23T18:30:00+01:00', '2026-12-23T21:00:00+01:00', '2026-12-24T02:00:00+01:00', '2027-02-08T21:30:00+01:00'];
for (const scheme of ['dark', 'light']) test(`Himmel, ${scheme === 'dark' ? 'dunkel' : 'hell'}: Kopf, Tageskarte, Üben und Fortschritt zu jeder Tageszeit lesbar, auch mit Glut und Feuer`, async ({ browser }) => {
  const ctx = await browser.newContext({ viewport:{ width:390, height:844 }, deviceScaleFactor:1, colorScheme:scheme, reducedMotion:'reduce' });
  const bad = [];
  for (const lang of ['sv', 'es']) {
    const page = await ctx.newPage();
    await page.clock.setFixedTime(at(MOMENTS[0]));
    await seed(page, richDB(lang, new Date(at(MOMENTS[0]))));
    await page.goto(APP);
    for (const m of MOMENTS.concat(lang === 'es' ? MOONS : [])) {
      await page.clock.setFixedTime(at(m));
      await wake(page);
      (await contrastBad(page)).forEach(b => bad.push(`${lang} ${m}: ${b}`));
    }
    // Üben und Fortschritt: oben derselbe Himmel, ab der ersten Überschrift zu 40 % (nachts mit Polarlicht, mittags)
    for (const tab of ['extra', 'progress']) {
      await page.click(`[data-a=tab][data-v=${tab}]`);
      for (const m of [MOMENTS[3], MOMENTS[1]]) {
        await page.clock.setFixedTime(at(m));
        await wake(page);
        (await contrastBad(page)).forEach(b => bad.push(`${lang} ${tab} ${m}: ${b}`));
      }
    }
    await page.close();
  }
  for (const [lang, iso, done] of [['es', '2026-12-19T21:00:00+01:00', true], ['sv', '2027-04-30T21:30:00+02:00', false]]) {
    const page = await ctx.newPage(), t = at(iso), db = richDB(lang, new Date(t)), d = new Date(t), ds = dayStr(0, d);
    if (done) { db.done[ds] = true; db.doneLang = { [ds]:{ [lang]:true } }; db.log[ds] = { [lang]:{ n:12, ok:11, secs:500 } }; }
    await page.setViewportSize({ width:390, height:1300 });
    await page.clock.setFixedTime(t);
    await seed(page, db);
    await page.goto(APP);
    await expect(page.locator('.today.hero')).toHaveAttribute('data-fest', done ? '' : 'fire');
    (await contrastBad(page)).forEach(b => bad.push(`${lang} ${iso}: ${b}`));
    await page.close();
  }
  await ctx.close();
  expect(bad).toEqual([]);
});
