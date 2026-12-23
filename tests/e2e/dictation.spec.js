// Hördiktat: spielt von selbst, eine verhörte Stelle wird zur Lücke und spielt noch einmal, zweiter Versuch, Hörbild am Rundenende
const { test, expect, APP, seed, richDB, stored, bankItems } = require('./helpers');
// Stimme mit Wortgrenzen: meldet jedes Wort wie die Sprachausgabe auf dem Gerät
const voice = page => page.addInitScript(() => {
  window.__spoken = []; let T = [];
  const fake = { cancel(){ T.forEach(clearTimeout); T = []; }, getVoices:() => [{ lang:'sv-SE', name:'sv' }, { lang:'es-ES', name:'es' }], onvoiceschanged:null, addEventListener(){},
    speak(u){ window.__spoken.push(u.text); let t = 20, pos = 0; T.push(setTimeout(() => u.onstart && u.onstart(), 5));
      u.text.split(/(\s+)/).forEach(w => { const at = pos; if (/\S/.test(w)) { T.push(setTimeout(() => u.onboundary && u.onboundary({ name:'word', charIndex:at }), t)); t += 80; } pos += w.length; });
      T.push(setTimeout(() => u.onend && u.onend(), t)); } };
  Object.defineProperty(window, 'speechSynthesis', { value:fake, configurable:true });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
});
const said = page => page.evaluate(() => window.__spoken.slice(-1)[0]);
const count = page => page.evaluate(() => window.__spoken.length);
const bare = t => t.replace(/[.,!?:;–„“”"]/g, '').split(/\s+/).filter(Boolean);
async function open(page, more = {}){
  await voice(page);
  const db = richDB('sv'); db.settings.autoplay = false; Object.assign(db, more);
  // Nur Sätze ohne doppelte Wörter und ohne „i morgon“ (gilt als ein Wort): Die Tests ersetzen einzelne Wörter
  bankItems('sv', 90).forEach(x => { const w = bare(x.target).map(y => y.toLowerCase()); if (w.length < 4 || new Set(w).size < w.length || /(^| )i (dag|morgon|går|kväll|natt|morse)/i.test(x.target)) delete db.st[x.id]; });
  await seed(page, db); await page.goto(APP);
  await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=dict]');
  await expect(page.locator('textarea#answer')).toBeVisible();
  await expect.poll(() => count(page)).toBe(1);
}
test('Hördiktat spielt den Satz von selbst, auch nach „Weiter“; Balken je Wort, Zahl der Wörter beim Tippen', async ({ page }) => {
  await open(page);
  const w = bare(await said(page));
  await expect(page.locator('.dplayer .dp')).toHaveCount(w.length);
  await expect(page.locator('.dcount')).toHaveText(`0 von ${w.length} Wörtern`);
  await page.locator('#answer').pressSequentially(w.slice(0, 2).join(' '));
  await expect(page.locator('.dcount')).toHaveText(`2 von ${w.length} Wörtern`); await expect(page.locator('.dplayer .dp.t')).toHaveCount(2);
  await page.fill('#answer', 'zzz'); await page.click('[data-a=check]');
  await expect(page.locator('#fb')).toBeVisible(); await page.waitForTimeout(500);
  expect(await count(page)).toBe(1);
  await page.click('[data-a=next]'); await expect.poll(() => count(page)).toBe(2);
  await page.click('[data-a=play] >> nth=0'); expect(await count(page)).toBe(3);
  // Ab einem Balken hören
  const all = (await said(page)).split(' '); await page.click('.dplayer .dp >> nth=1'); expect(await said(page)).toBe(all.slice(1).join(' '));
});
test('Eine Stelle verhört: Lücke mit Fokus, genau diese Stelle spielt, richtig ergänzt zählt als zweites Hören', async ({ page }) => {
  await open(page);
  const t = await said(page), w = bare(t), i = w.length - 2;
  await page.fill('#answer', w.map((x, k) => (k === i ? 'zzz' : x)).join(' ')); await page.keyboard.press('Enter');
  const gap = page.locator('.cloze input#answer');
  await expect(gap).toBeFocused(); await expect(gap).toHaveValue(''); await expect(page.locator('.dsub > span')).toHaveText('Du hattest „zzz“');
  await expect.poll(async () => bare(await said(page))).toEqual(w.slice(i - 1, i + 2));
  await expect(page.locator('.dp.cur')).toHaveCount(1); await expect(page.locator('#fb')).toBeHidden();
  await page.click('[data-a=dall]'); expect(await said(page)).toBe(t);
  await gap.fill(w[i]); await page.keyboard.press('Enter');
  await expect(page.locator('#fb .verdict')).toHaveText('Beim zweiten Hören'); await expect(page.locator('.dsub')).toHaveText(`${w.length - 1} von ${w.length} Wörtern gehört`);
  await expect(page.locator('.dsent s')).toHaveText('zzz'); await expect(page.locator('.dsent .w-fix')).toHaveText(w[i]);
  await page.click('[data-a=dspot]'); expect(bare(await said(page))).toEqual(w.slice(i - 1, i + 2));
  // Mitlesen: das gesprochene Wort leuchtet im Satz
  await page.click('[data-a=play] >> nth=0'); await expect(page.locator('.dsent .kar')).toHaveCount(1); await expect(page.locator('.dsent .kar')).toHaveCount(0);
});
test('Runde: falsch Gehörtes kommt am Ende als Lücke wieder, dann Hörbild; nichts davon zählt beim Grammatikthema', async ({ page }) => {
  await open(page, { ear:{ sv:{ l:2, w:{ a:[12, 5], klein:[60, 4] } } } });
  for (let k = 0; k < 10; k++) {
    const n = await count(page), w = bare(await said(page));
    if (k === 1) {
      await page.fill('#answer', ['zzz', ...w.slice(1)].join(' ')); await page.click('[data-a=check]');
      await expect(page.locator('.cloze input#answer')).toBeFocused(); await page.fill('#answer', 'qqq'); await page.click('[data-a=check]'); await expect(page.locator('#fb .verdict')).toHaveText('Falsch');
    } else { await page.fill('#answer', w.join(' ')); await page.click('[data-a=check]'); await expect(page.locator('#fb .verdict')).toHaveText('Richtig'); }
    await page.click('[data-a=next]'); await expect.poll(() => count(page)).toBeGreaterThan(n);
  }
  await expect(page.locator('.topic')).toHaveText('Zweiter Versuch');
  const w = bare(await said(page)); await page.fill('.cloze input#answer', w[0]); await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig'); await page.click('[data-a=next]');
  await expect(page.locator('.hb-r')).toHaveCount(10); await expect(page.locator('.hb .dp.bad')).toHaveCount(1);
  await expect(page.locator('.hb-l')).toHaveText('Eine Stufe höher: jetzt 6 bis 9 Wörter je Satz.'); await expect(page.locator('.rk-2.ok')).toHaveText('Im zweiten Versuch richtig');
  await expect(page.locator('.ear li').first()).toContainText('och und att wie å'); await expect(page.locator('#app')).not.toContainText('Themen dieser Runde');
  const db = await stored(page), day = Object.values(db.tlog).pop().sv;
  expect(day['t:hear']).toEqual([10, 1]); expect(Object.keys(day).filter(k => /^[pwxe]:/.test(k))).toEqual([]);
  await page.click('[data-a=tab][data-v=extra]'); await expect(page.locator('[data-a=dict] .rd')).toHaveText('10 Sätze, 6 bis 9 Wörter je Satz');
});
test('Knopfleiste steht unten im Bild, ohne feste Positionierung', async ({ page }) => {
  await seed(page, richDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=daily]');
  const bar = await page.$eval('.actionbar', el => { const r = el.getBoundingClientRect(); return { pos:getComputedStyle(el).position, bottom:Math.round(r.bottom), vh:innerHeight }; });
  expect(bar.pos).toBe('sticky');
  expect(Math.abs(bar.bottom - bar.vh)).toBeLessThanOrEqual(1);
});
