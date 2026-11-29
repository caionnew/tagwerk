// Postkarten: Ankunft am Ende des Tagwerks (Lucia am 13. Dezember), umdrehen, auf Deutsch, Satz ins Tagwerk, Album und Reise.
// Bilder von upload.wikimedia.org werden abgefangen. Ohne Service Worker, weil Firefox dessen Anfragen nicht an route() gibt.
const { test, expect, APP, seed, richDB, freshDB, answerWrong, stored } = require('./helpers');
test.use({ serviceWorkers:'block' });
const PIC = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640"><rect width="960" height="640" fill="#7a8fa6"/></svg>';
const pics = (ctx, ok = true) => ctx.route('https://upload.wikimedia.org/**', r => ok ? r.fulfill({ status:200, headers:{ 'Access-Control-Allow-Origin':'*', 'Content-Type':'image/svg+xml' }, body:PIC }) : r.abort());
async function daily(page){
  await page.click('[data-a=daily]');
  for (let k = 0; k < 90 && await page.$('.runbar'); k++) { await answerWrong(page); await page.click('[data-a=next]'); }
  await expect(page.locator('.done-h')).toHaveText('Tagwerk erledigt');
}
const luciaDB = () => { const db = richDB('sv'); db.post = { sv:{ n:1, got:[{ id:'sv-stockholm', d:'2026-12-08' }] } }; return db; };

test('Lucia: Karte am Tag, auch kurz nach der letzten; umdrehen, Deutsch, Satz ins Tagwerk', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2026-12-13T18:00:00'));
  await seed(page, luciaDB());
  await page.goto(APP);
  await daily(page);
  await expect(page.locator('h2.grp', { hasText:'Post von Elin' })).toBeVisible();
  const card = page.locator('.ppost .pcard');
  await expect(card).toHaveAttribute('data-id', 'sv-lucia');
  await expect(card.locator('.pb')).toHaveAttribute('aria-hidden', 'false');
  await expect(card.locator('.psign')).toHaveText('Kram, Elin');
  await expect(card.locator('.pmark textPath').first()).toHaveText('GÖTEBORG');
  // Umdrehen ohne neues Zeichnen: das Bild vorn, die Rückseite für Screenreader verborgen
  await page.click('.ppost [data-a=postflip]');
  await expect(card).toHaveClass(/flipped/);
  await expect(card.locator('.pf')).toHaveAttribute('aria-hidden', 'false');
  await expect(card.locator('.pb')).toHaveAttribute('aria-hidden', 'true');
  await expect(card.locator('.pimg')).toHaveClass(/on/);
  await page.click('.ppost [data-a=postflip]');
  await expect(card).not.toHaveClass(/flipped/);
  await page.click('.ppost [data-a=postde]');
  await expect(page.locator('.ppost .pde')).toContainText('Lucia');
  await page.click('.ppost [data-a=postadd]');
  await expect(page.locator('.ppost .kadd.on')).toHaveText('✓ Im Tagwerk');
  await page.waitForTimeout(300);
  const db = await stored(page);
  expect(db.post.sv.got.map(g => g.id)).toEqual(['sv-stockholm', 'sv-lucia']);
  expect(db.post.sv.n).toBe(0);
  const own = db.own.sv.find(o => o.src === 'post');
  expect(own.target).toMatch(/lussekatter/);
});

test('Album: neueste zuerst, Blatt mit Rückweg, Reise mit Strecke', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2026-12-20T10:00:00'));
  const db = richDB('sv'); db.post = { sv:{ n:2, got:[{ id:'sv-stockholm', d:'2026-11-29' }, { id:'sv-lucia', d:'2026-12-13' }] } };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=ref][data-r=post]');
  await expect(page.locator('.lead-s')).toHaveText('2 Karten von Elin.');
  await expect(page.locator('.ptile')).toHaveCount(2);
  await expect(page.locator('.ptile').first()).toHaveAttribute('data-id', 'sv-lucia');
  await page.click('.ptile >> nth=1');
  await expect(page.locator('.postpop .pcard')).toHaveAttribute('data-id', 'sv-stockholm');
  // Umdrehen, Deutsch und Übernehmen im Blatt: Das Blatt bleibt offen
  await page.click('.postpop [data-a=postflip]');
  await expect(page.locator('.postpop .pcard')).toHaveClass(/flipped/);
  await page.click('.postpop [data-a=postde]');
  await expect(page.locator('.postpop .pde')).toBeVisible();
  await expect(page.locator('.postpop .pcard')).toHaveClass(/flipped/);
  await page.click('.postpop [data-a=postadd]');
  await expect(page.locator('.postpop .kadd.on')).toHaveText('✓ Im Tagwerk');
  await page.click('.postpop [data-a=postflip]');
  // Ein Wort nachschlagen und zurück zur Karte
  await page.click('.postpop .ptext [data-a=lookup] >> nth=0');
  await page.click('.pop:not(.postpop) [data-a=popclose] >> nth=-1');
  await expect(page.locator('.postpop')).toBeVisible();
  await page.click('.postpop .popfoot [data-a=popclose]');
  await expect(page.locator('.postpop')).toHaveCount(0);
  await page.click('[data-a=posttab][data-t=map]');
  await expect(page.locator('.pmap .proute')).toHaveCount(1);
  await expect(page.locator('.pmap .pcur')).toHaveCount(1);
});

test('Ohne Bild (offline, noch nicht geladen): Ort und Motiv statt eines leeren Rahmens', async ({ page, context }) => {
  await pics(context, false);
  await page.clock.setFixedTime(new Date('2026-12-20T10:00:00'));
  const db = richDB('sv'); db.post = { sv:{ n:2, got:[{ id:'sv-lucia', d:'2026-12-13' }] } };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=ref][data-r=post]');
  await expect(page.locator('.ptile .ptimg')).toHaveClass(/noimg/);
  await page.click('.ptile');
  await page.click('.postpop [data-a=postflip]');
  await expect(page.locator('.postpop .pmat')).toHaveClass(/noimg/);
  await expect(page.locator('.postpop .pnone')).toContainText('Göteborg');
});

test('Keine Karte im Sommer, kein Album ohne Karten', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2027-06-15T10:00:00'));
  await seed(page, freshDB('es'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await expect(page.locator('[data-a=ref][data-r=post]')).toHaveCount(0);
  await page.click('[data-a=tab][data-v=home]');
  await daily(page);
  await expect(page.locator('.ppost')).toHaveCount(0);
  await page.waitForTimeout(300);
  expect((await stored(page)).post.es).toEqual({ n:1, got:[], t:'2027-06-15' });
});

test('Bild verschiebt nichts: Karte vor und nach dem Laden gleich hoch, auch bei einem Hochformat', async ({ page, context }) => {
  const tall = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1200"><rect width="600" height="1200" fill="#7a8fa6"/></svg>';
  let release; const gate = new Promise(r => { release = r; });
  await context.route('https://upload.wikimedia.org/**', async r => { await gate; await r.fulfill({ status:200, headers:{ 'Access-Control-Allow-Origin':'*', 'Content-Type':'image/svg+xml' }, body:tall }); });
  await page.clock.setFixedTime(new Date('2026-12-13T18:00:00'));
  await seed(page, luciaDB());
  await page.goto(APP);
  await daily(page);
  const size = () => page.evaluate(() => [document.querySelector('.ppost .pin').offsetHeight, document.querySelector('.ppost .pex').offsetTop]);
  const before = await size();
  release();
  await expect(page.locator('.ppost .pimg')).toHaveClass(/on/);
  expect(await size()).toEqual(before);
});
