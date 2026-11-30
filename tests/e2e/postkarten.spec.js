// Postkarten: Ankunft am Ende des Tagwerks (Geschichte und Festkarte), umdrehen, auf Deutsch, Satz ins Tagwerk, Album und Reise.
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
// Fest gewählte Tage, an denen der Zufall eine Karte bringt: 10.12.2026 die zweite Karte der Geschichte (Arvika), 13.12.2027 Lucia.
// Ein fast fertiges Tagwerk (zwei Aufgaben) statt eines ganzen: Die Karte hängt nur am Abschluss, nicht an der Länge der Runde.
const shortRun = (db, day) => { db.run = { date:day, lang:'sv', queue:[{ type:'gen', gen:'time_sv' }, { type:'gen', gen:'time_sv' }], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const storyDB = () => { const db = richDB('sv'); db.post = { sv:{ v:2, n:20, got:[{ id:'sv-goteborg', d:'2026-11-01' }] } }; return shortRun(db, '2026-12-10'); };
const luciaDB = () => { const db = richDB('sv'); db.post = { sv:{ v:2, n:3, got:[{ id:'sv-goteborg', d:'2027-10-01' }, { id:'sv-arvika', d:'2027-11-20' }] } }; return shortRun(db, '2027-12-13'); };

test('Karte am Rundenende: Winterfassung, umdrehen, Wort nachschlagen, Satz ins Tagwerk', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2026-12-10T18:00:00'));
  await seed(page, storyDB());
  await page.goto(APP);
  await daily(page);
  await expect(page.locator('h2.grp', { hasText:'Post von Elin' })).toBeVisible();
  const card = page.locator('.ppost .pcard');
  await expect(card).toHaveAttribute('data-id', 'sv-arvika');
  // Landet, sobald sie im Bild ist
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveClass(/arrive go/);
  await expect(card).toHaveCSS('opacity', '1', { timeout:4000 });
  await expect(card.locator('.pb')).toHaveAttribute('aria-hidden', 'false');
  await expect(card.locator('.ptext')).toContainText('ligger under snö');
  await expect(card.locator('.psign')).toHaveText('Kram, Elin');
  await expect(card.locator('.pmark textPath').first()).toHaveText('ARVIKA');
  // Umdrehen ohne neues Zeichnen: das Bild vorn, die Rückseite für Screenreader verborgen
  await page.click('.ppost .pflip');
  await expect(card).toHaveClass(/flipped/);
  await expect(card.locator('.pf')).toHaveAttribute('aria-hidden', 'false');
  await expect(card.locator('.pb')).toHaveAttribute('aria-hidden', 'true');
  await expect(card.locator('.pimg')).toHaveClass(/on/);
  await expect(page.locator('.ppost .pflip')).toHaveAttribute('aria-pressed', 'true');
  // Vorn reicht ein Tipp aufs Bild, um zurückzudrehen; die Rückseite nimmt dann wieder Tipps an (Wörter nachschlagen)
  await page.click('.ppost .pf');
  await expect(card).not.toHaveClass(/flipped/);
  await expect(page.locator('.ppost .pflip')).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-a=postde]')).toHaveCount(0);
  await page.click('.ppost .ptext [data-a=lookup] >> nth=0');
  await expect(page.locator('.pop')).toBeVisible();
  await page.click('.pop [data-a=popclose] >> nth=-1');
  await page.click('.ppost [data-a=postadd]');
  await expect(page.locator('.ppost .kadd.on')).toHaveText('✓ Im Tagwerk');
  await page.waitForTimeout(300);
  const db = await stored(page);
  expect(db.post.sv.got.map(g => g.id)).toEqual(['sv-goteborg', 'sv-arvika']);
  expect(db.post.sv.n).toBe(0);
  expect(db.own.sv.find(o => o.src === 'post').target).toBe('Det måste vara A:s band!');
});

test('Festkarte an Lucia: Stempel vom Ort der letzten Karte, der Abstand der Geschichte läuft weiter', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2027-12-13T18:00:00'));
  await seed(page, luciaDB());
  await page.goto(APP);
  await daily(page);
  const card = page.locator('.ppost .pcard');
  await expect(card).toHaveAttribute('data-id', 'sv-f-lucia');
  await expect(card.locator('.pmark textPath').first()).toHaveText('ARVIKA');
  await page.waitForTimeout(300);
  const s = (await stored(page)).post.sv;
  expect(s.n).toBe(4);
  expect(s.got[2]).toEqual({ id:'sv-f-lucia', d:'2027-12-13', at:'Arvika' });
});

test('Album: neueste zuerst, Blatt mit Rückweg, Reise mit Strecke', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2026-12-20T10:00:00'));
  const db = richDB('sv'); db.post = { sv:{ v:2, n:2, got:[{ id:'sv-goteborg', d:'2026-11-29' }, { id:'sv-arvika', d:'2026-12-10' }, { id:'sv-f-lucia', d:'2026-12-13', at:'Arvika' }] } };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=ref][data-r=post]');
  await expect(page.locator('.lead-s')).toHaveText('3 Karten von Elin.');
  await expect(page.locator('.ptile')).toHaveCount(3);
  await expect(page.locator('.ptile').first()).toHaveAttribute('data-id', 'sv-f-lucia');
  await expect(page.locator('.ptile .ptcap').first()).toContainText('Lucia');
  await page.click('.ptile >> nth=1');
  await expect(page.locator('.postpop .pcard')).toHaveAttribute('data-id', 'sv-arvika');
  // Umdrehen und Übernehmen im Blatt: Das Blatt bleibt offen, die Karte umgedreht
  await page.click('.postpop .pflip');
  await expect(page.locator('.postpop .pcard')).toHaveClass(/flipped/);
  await page.click('.postpop [data-a=postadd]');
  await expect(page.locator('.postpop .kadd.on')).toHaveText('✓ Im Tagwerk');
  await expect(page.locator('.postpop .pcard')).toHaveClass(/flipped/);
  await page.click('.postpop .pf');
  await expect(page.locator('.postpop .pcard')).not.toHaveClass(/flipped/);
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
  const db = richDB('sv'); db.post = { sv:{ v:2, n:2, got:[{ id:'sv-goteborg', d:'2026-12-13' }] } };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]');
  await page.click('[data-a=ref][data-r=post]');
  await expect(page.locator('.ptile .ptimg')).toHaveClass(/noimg/);
  await page.click('.ptile');
  await page.click('.postpop .pflip');
  await expect(page.locator('.postpop .pmat')).toHaveClass(/noimg/);
  await expect(page.locator('.postpop .pnone')).toContainText('Göteborg');
});

test('Erstes Tagwerk: noch keine Karte (die Geschichte beginnt frühestens beim dritten), kein Album ohne Karten', async ({ page, context }) => {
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
  expect((await stored(page)).post.es).toEqual({ v:2, n:1, got:[], t:'2027-06-15' });
});

test('Bild verschiebt nichts: Karte vor und nach dem Laden gleich hoch, auch bei einem Hochformat', async ({ page, context }) => {
  const tall = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1200"><rect width="600" height="1200" fill="#7a8fa6"/></svg>';
  let release; const gate = new Promise(r => { release = r; });
  await context.route('https://upload.wikimedia.org/**', async r => { await gate; await r.fulfill({ status:200, headers:{ 'Access-Control-Allow-Origin':'*', 'Content-Type':'image/svg+xml' }, body:tall }); });
  await page.clock.setFixedTime(new Date('2026-12-10T18:00:00'));
  await seed(page, storyDB());
  await page.goto(APP);
  await daily(page);
  const size = () => page.evaluate(() => [document.querySelector('.ppost .pin').offsetHeight, document.querySelector('.ppost .pex').offsetTop]);
  const before = await size();
  release();
  await expect(page.locator('.ppost .pimg')).toHaveClass(/on/);
  expect(await size()).toEqual(before);
});

test('Heute nach dem Tagwerk: „Post von Elin“ führt zurück zur Karte', async ({ page, context }) => {
  await pics(context);
  await page.clock.setFixedTime(new Date('2026-12-10T18:00:00'));
  await seed(page, storyDB());
  await page.goto(APP);
  await daily(page);
  await page.click('.actionbar [data-a=tab][data-v=home]');
  const row = page.locator('.ptoday [data-a=postopen]');
  await expect(row).toContainText('Post von Elin');
  await expect(row).toContainText('Arvika');
  await row.click();
  await expect(page.locator('.postpop .pcard')).toHaveAttribute('data-id', 'sv-arvika');
  await expect(page.locator('.postpop .pcard')).not.toHaveClass(/arrive/);
});
