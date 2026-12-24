// 24.54.0: Zeitschätzung aus dem eigenen Tempo; Verbformen als ganze Sätze, vorgelesen wird genau der angezeigte Lösungssatz.
const { test, expect, APP, seed, freshDB, dayStr } = require('./helpers');
const { loadApp } = require('../helpers/load.js');
const ds = k => dayStr(k);

test('Heute: Die Zeitschätzung folgt dem Tempo der letzten Übungstage', async ({ page }) => {
  const db = freshDB('es');
  // Zehn Tage mit je 36 Aufgaben in 5½ Minuten: gut 9 Sekunden je Aufgabe
  for (let k = 1; k <= 10; k++) { db.log[ds(k)] = { es:{ n:36, secs:330 } }; db.done[ds(k)] = true; }
  await seed(page, db);
  await page.goto(APP);
  // Zahl der Aufgaben: die Felder der Leiste (seit 24.171.0 statt „26 Aufgaben“), die Schätzung oben links auf der Karte
  const n = await page.locator('.today .tbar .seg').count();
  await expect(page.locator('.today .ctop .eyebrow')).toHaveText(`Tagwerk · etwa ${Math.max(1, Math.round(n * 330 / 36 * 1.1 / 60))} Min.`);
});

// Je Zeitform eine feste Aufgabe, so wie die App sie baut (fester Zufall: immer das erste Subjekt der Person). Bis 26.12.13 kam die
// Runde aus dem Zufall und der Test kannte nur vier der sieben Signalwörter: Er scheiterte, sobald „Mañana“ gewürfelt wurde.
const app = loadApp();
const verbTask = (inf, t, i) => JSON.parse(JSON.stringify(app.run(`(() => { const orig = Math.random; Math.random = () => 0; try { return vfTask(vfCells('es').find(c => c.inf === '${inf}' && c.t === '${t}' && c.i === ${i})); } finally { Math.random = orig; } })()`)));
const TENSE_TASKS = [['hablar', 'pres', 0, 'Normalmente yo'], ['comer', 'indef', 2, 'Ayer él'], ['vivir', 'imp', 3, 'Antes nosotros siempre'], ['tener', 'subj', 1, 'Es importante que tú'],
  ['salir', 'fut', 5, 'Mañana ellos'], ['poder', 'cond', 0, 'En ese caso, yo'], ['ser', 'ra', 2, 'Ojalá él']];

test('Verbformen: ganzer Satz mit Ergänzung in allen sieben Zeitformen; vorgelesen wird der Lösungssatz, wie er dasteht', async ({ page }) => {
  await page.addInitScript(() => {
    window.__spoken = [];
    const fake = { speak:u => window.__spoken.push(u.text), cancel(){}, getVoices:() => [{ lang:'sv-SE', name:'sv' }, { lang:'es-ES', name:'es' }], onvoiceschanged:null, addEventListener(){} };
    Object.defineProperty(window, 'speechSynthesis', { value:fake, configurable:true });
    window.SpeechSynthesisUtterance = function(t){ this.text = t; };
  });
  const db = freshDB('es'); db.settings.autoplay = true;
  db.run = { date:dayStr(0), lang:'es', queue:TENSE_TASKS.map(([inf, t, i]) => ({ type:'gen', gen:'conj', data:verbTask(inf, t, i) })), idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  await seed(page, db);
  await page.goto(APP);
  await page.click('[data-a=daily]');
  for (const [inf, , , start] of TENSE_TASKS) {
    // Der Satz beginnt mit dem Signalwort seiner Zeitform und hat nach der Lücke noch eine Ergänzung bis zum Punkt
    await expect(page.locator('.vline b')).toHaveText(inf);
    await expect(page.locator('.cloze')).toHaveText(new RegExp('^' + start + '\\s+\\S.*\\.$'));
    await page.fill('#answer', 'zzz');
    await page.click('[data-a=check]');
    // Seit 24.77 steht der Lösungssatz nur noch oben (deine Antwort durchgestrichen, die Lösung an ihrem Platz), nicht noch einmal in der Rückmeldung
    await expect(page.locator('#fb .sol')).toHaveCount(0);
    const sol = (await page.locator('.cloze').evaluate(e => { const c = e.cloneNode(true); c.querySelectorAll('s').forEach(x => x.remove()); return c.textContent; })).replace(/\s+/g, ' ').trim();
    expect(sol).toMatch(/^[A-Z].+\.$/);
    expect(sol.startsWith(start + ' ')).toBe(true);
    await expect.poll(() => page.evaluate(() => window.__spoken[window.__spoken.length - 1])).toBe(sol);
    await expect(page.locator('#fb [data-a=speak]')).toHaveAttribute('data-text', sol);
    await page.click('[data-a=next]');
  }
});
