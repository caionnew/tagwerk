// Verbformen (26.12.12): Aufgabe mit Grundform und Zeitform, nach einem Fehler Vergleich, Formenreihe und Erklärung, das Muster
// noch einmal mit einem anderen Verb, Rundenende, ein Muster vom Themenblatt aus üben
const { test, expect, APP, seed, freshDB, stored, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const app = loadApp();
// Aufgabe zu einer festen Form, so wie die App sie baut (fester Zufall: immer dasselbe Subjekt)
const task = (lang, inf, t, i = 0) => JSON.parse(JSON.stringify(app.run(`(() => { const orig = Math.random; Math.random = () => 0; try { return vfTask(vfCells('${lang}').find(c => c.inf === '${inf}' && c.t === '${t}' && c.i === ${i})); } finally { Math.random = orig; } })()`)));
const withRun = (lang, tasks, more = {}) => { const db = freshDB(lang); Object.assign(db.settings, { autoplay:false }, more);
  db.run = { date:dayStr(0), lang, queue:tasks.map(d => ({ type:'gen', gen:lang === 'es' ? 'conj' : 'verb_sv', data:d })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 }; return db; };
const type = async (page, v) => { await page.fill('#answer', v); await page.click('[data-a=check]'); await expect(page.locator('#fb')).toBeVisible(); };

test('Spanisch: Fehler mit Vergleich, Formenreihe und Erklärung; danach dasselbe Muster mit einem anderen Verb; Rundenende nennt beides', async ({ page }) => {
  await seed(page, withRun('es', [task('es', 'tener', 'subj', 2), task('es', 'hablar', 'pres', 0)]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.vline b')).toHaveText('tener'); await expect(page.locator('.vl-de')).toHaveText('haben'); await expect(page.locator('.vl-t')).toHaveText('Subjuntivo');
  await expect(page.locator('.cloze')).toContainText('Es importante que él');
  await type(page, 'tiene');
  await expect(page.locator('#fb .cmp')).toContainText('tiene'); await expect(page.locator('#fb .cmp')).toContainText('Indikativ'); await expect(page.locator('#fb .cmp')).toContainText('Subjuntivo');
  await expect(page.locator('#fb .vtab.v6 > div')).toHaveCount(6); await expect(page.locator('#fb .vtab .on')).toHaveCount(1); await expect(page.locator('#fb .vtab .on')).toHaveText(/él\s*tenga/);
  await expect(page.locator('#fb .expl')).toHaveText('Von der yo-Form des Präsens: tengo → tenga. Genauso: hacer, decir, venir.');
  await expect(page.locator('.cloze .gapdone.fix')).toHaveText('tenga'); await expect(page.locator('.cloze s.gapdone.bad')).toHaveText('tiene');
  // Die Formenreihe ist nicht breiter als die Karte, auch nicht die Erklärung
  expect(await page.evaluate(() => { const c = document.querySelector('#fb').getBoundingClientRect(); return [...document.querySelectorAll('#fb .vtab dd, #fb .expl')].every(e => e.getBoundingClientRect().right <= c.right + 0.5); })).toBe(true);
  // Eine Form der Reihe lässt sich nachschlagen wie ein Wort im Satz
  await page.click('#fb .vtab dd span >> nth=3'); await expect(page.locator('.pop')).toContainText('tengamos'); await page.click('[data-a=popclose] >> nth=0');
  await page.click('[data-a=next]');
  await type(page, 'hablo'); await expect(page.locator('#fb .vtab')).toHaveCount(0);
  await page.click('[data-a=next]');
  // Dritte Aufgabe: dasselbe Muster, anderes Verb, dieselbe Person
  await expect(page.locator('.kicker .hintw')).toHaveText('Gleiches Muster');
  const again = (await page.locator('.vline b').textContent()).trim();
  expect(again).not.toBe('tener'); await expect(page.locator('.vl-t')).toHaveText('Subjuntivo'); await expect(page.locator('.cloze')).toContainText('Es importante que');
  const want = JSON.parse(JSON.stringify(app.run(`esConj('${again}').subj[2]`)));
  await type(page, want); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  await expect(page.locator('.donebox')).toContainText('1 von 2 auf Anhieb richtig');
  await expect(page.locator('.rk.bad .rk-2')).toHaveText(`Danach mit ${again} richtig`);
  await expect(page.locator('.rk.bad .rk-q')).toHaveText('tener (haben), Subjuntivo');
  // Beim Muster zählt nur der erste Versuch, wie bei der Übungsform
  await expect.poll(async () => (await stored(page)).vf).toEqual({ es:{ 'subj:yo':'0', 'pres:reg':'1' } });
  const db = await stored(page);
  expect([db.gen.conj.ok, db.gen.conj.bad]).toEqual([1, 1]);
});

test('Spanisch: ohne Akzent eine andere Form ist falsch (hablo statt habló), ein fehlender Akzent fast richtig; lange Formen passen in die Karte', async ({ page }) => {
  await page.setViewportSize({ width:360, height:740 });
  await seed(page, withRun('es', [task('es', 'hablar', 'indef', 2), task('es', 'comprender', 'ra', 3), task('es', 'tener', 'imp', 0)], { niveau:'fort' }));
  await page.goto(APP); await page.click('[data-a=daily]');
  // „Fortgeschritten“: Zeitform in der Sprache, ohne die deutsche Bedeutung
  await expect(page.locator('.vl-t')).toHaveText('indefinido'); await expect(page.locator('.vl-de')).toHaveCount(0);
  await type(page, 'hablo');
  await expect(page.locator('#fb .verdict')).toHaveText('Incorrecto');
  await expect(page.locator('#fb .cmp')).toHaveText(/hablo\s*Präsens\s*habló\s*Indefinido/);
  await page.click('[data-a=next]');
  await type(page, 'comprendieron');
  await expect(page.locator('#fb .vtab .on')).toHaveText(/nosotros\s*comprendiéramos/);
  // Jede Form in einer Zeile und in der Karte, auch die längste (kräftig gesetzt) und auch bei 320 Pixeln: Die andere Spalte gibt nach
  const fits = () => page.evaluate(() => { const c = document.querySelector('#fb').getBoundingClientRect(); return [...document.querySelectorAll('#fb .vtab dd span')].every(e => e.getBoundingClientRect().right <= c.right + 0.5 && e.getClientRects().length === 1) && document.documentElement.scrollWidth <= window.innerWidth; });
  expect(await fits()).toBe(true);
  await page.setViewportSize({ width:320, height:640 }); expect(await fits()).toBe(true);
  await page.setViewportSize({ width:360, height:740 });
  await page.click('[data-a=next]');
  await type(page, 'tenia');
  await expect(page.locator('#fb .verdict')).toHaveText('Casi correcto'); await expect(page.locator('#fb .vtab')).toHaveCount(0);
});

test('Schwedisch: Stammformen, schwach gebildete Form, zwei richtige Formen; Tastatur und Sonderzeichen', async ({ page }) => {
  await seed(page, withRun('sv', [task('sv', 'dricka', 'past'), task('sv', 'ge', 'sup'), task('sv', 'äta', 'past')]));
  await page.goto(APP); await page.click('[data-a=daily]');
  await expect(page.locator('.vline b')).toHaveText('dricka'); await expect(page.locator('.vl-t')).toHaveText('Präteritum');
  await expect(page.locator('.cloze')).toHaveText(/Igår\s*hon kaffe\./);
  await type(page, 'drickade');
  await expect(page.locator('#fb .cmp')).toHaveText(/drickade\s*schwach gebildet\s*drack\s*starkes Verb/);
  await expect(page.locator('#fb .vtab.v4 > div')).toHaveCount(4); await expect(page.locator('#fb .vtab .on')).toHaveText(/Präteritum\s*drack/);
  await expect(page.locator('#fb .expl')).toHaveText('Reihe i – a – u. Genauso: springa, vinna, hinna.');
  await page.click('[data-a=next]');
  await type(page, 'givit'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig'); await expect(page.locator('.cloze .gapdone.ok')).toHaveText('givit');
  await page.click('[data-a=next]');
  // å über die Zeichenleiste
  await page.click('.chars [data-c="å"]'); await page.locator('#answer').pressSequentially('t');
  await expect(page.locator('#answer')).toHaveValue('åt');
  await page.click('[data-a=check]'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  // Vierte Aufgabe: die Reihe i – a – u mit einem anderen Verb im Präteritum
  await expect(page.locator('.kicker .hintw')).toHaveText('Gleiches Muster'); await expect(page.locator('.vl-t')).toHaveText('Präteritum');
  expect(['springa', 'vinna', 'hinna', 'sitta', 'slippa']).toContain((await page.locator('.vline b').textContent()).trim());
});

test('Ein Muster üben: vom Themenblatt in eine Runde nur mit diesem Muster, der Name steht oben; am Rundenende „Wo es hakt“', async ({ page }) => {
  const db = freshDB('es'); db.settings.autoplay = false;
  db.vf = { es:{ 'indef:stark':'010010', 'pres:reg':'1111', 'ra:3':'0' } };
  await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=ref][data-r=topics]');
  await page.click('[data-a=topic][data-t=konjugation]');
  await page.click('.pop [data-a=toptab][data-t=num]');
  await expect(page.locator('.pop .vfr')).toHaveCount(25);
  const row = page.locator('.pop .vfr[data-k="indef:stark"]');
  await expect(row.locator('.vfr-l')).toHaveText('starker Stamm (tuve, dije)');
  await expect(row.locator('.vfr-t i.bad')).toHaveCount(4); await expect(row.locator('.vfr-t i.ok')).toHaveCount(2); await expect(row.locator('.vfr-t i')).toHaveCount(12);
  await row.click();
  await expect(page.locator('.pop')).toHaveCount(0);
  // Der Kopf ist überall nur die Leiste (seit 26.12.16), der Name des Musters steht nicht mehr als Zeile darunter
  await expect(page.locator('.topic')).toHaveCount(0); await expect(page.locator('.runbar .count')).toHaveText('1/10');
  await expect(page.locator('.vl-t')).toHaveText('Indefinido');
  // Zehn Aufgaben, alle falsch: jede kommt noch einmal, dasselbe Verb in einer anderen Person
  const seen = [];
  for (let k = 0; k < 10; k++) { seen.push((await page.locator('.vline b').textContent()).trim()); await type(page, 'zzz'); await expect(page.locator('#fb .expl')).toContainText('Starker Stamm'); await page.click('[data-a=next]'); }
  await expect(page.locator('.kicker .hintw')).toHaveText('Zweiter Versuch');
  await expect(page.locator('.vline b')).toHaveText(seen[0]);
  await page.click('[data-a=quit]');
  await expect(page.locator('.donebox')).toContainText('Wo es hakt');
  await expect(page.locator('.donebox .vfr')).toHaveCount(1);
  await expect(page.locator('.donebox .vfr .vfr-l')).toHaveText('Indefinido: starker Stamm (tuve, dije)');
  await expect(page.locator('.donebox .vfr .vfr-t i.bad')).toHaveCount(11); await expect(page.locator('.donebox .vfr .vfr-t i.ok')).toHaveCount(1);
  // „Noch eine Runde“ bleibt beim Muster
  await page.click('[data-a=again]');
  await expect(page.locator('.vl-t')).toHaveText('Indefinido'); await expect(page.locator('.runbar .count')).toHaveText('1/10');
});

test('Schwedisch über „Thema üben“: zehn Aufgaben, jede mit Grundform, Zeitform und Lücke; das Thema steht in der Liste', async ({ page }) => {
  const db = freshDB('sv'); db.settings.autoplay = false;
  await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=pickTopic]');
  await expect(page.locator('[data-a=trapgo][data-t=verbform]')).toContainText('Verbformen');
  await page.click('[data-a=trapgo][data-t=verbform]');
  for (let k = 0; k < 10; k++) {
    await expect(page.locator('.vline b')).toBeVisible(); await expect(page.locator('.vl-t')).toHaveText(/^(Präsens|Präteritum|Supinum)$/); await expect(page.locator('input#answer.gapin')).toBeVisible();
    await page.click('[data-a=giveup]'); await expect(page.locator('#fb .vtab.v4')).toBeVisible(); await expect(page.locator('#fb .cmp')).toHaveCount(0);
    await page.click('[data-a=next]');
  }
  // Danach die zweiten Aufgaben
  await expect(page.locator('.kicker .hintw').last()).toHaveText(/^(Zweiter Versuch|Gleiches Muster)$/);
});
