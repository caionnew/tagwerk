// Uhrzeit und Preis hören im Tagwerk (24.117): spielt beim Erscheinen selbst, wenn „Lösung vorlesen“ an ist; die vorgelesene Lösung davor
// endet sofort; „Ohne Ton“ macht daraus die Lesevariante und schaltet Hören und Vorlesen für den Rest der Runde ab.
const { test, expect, APP, seed, richDB } = require('./helpers');
const pad = n => String(n).padStart(2, '0');
const today = () => { const t = new Date(); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; };
const price = (num, say) => ({ type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say, num, answers:[String(num)], full:say, note:'', label:'Hör zu und schreib den Preis als Zahl', trap:'zahl' } });
const clock = { type:'gen', gen:'time_sv', data:{ kind:'time', mode:'hear', say:'Klockan är kvart över sju.', clock:'7:15', h:7, m:15, answers:['7:15'], full:'Klockan är kvart över sju.', note:'', label:'Hör zu und schreib die Uhrzeit als Zahl', trap:'zeit' } };
const withRun = autoplay => {
  const db = richDB('sv');
  db.settings.autoplay = autoplay;
  db.run = { date:today(), lang:'sv', queue:[price(47, 'Det kostar fyrtiosju kronor.'), price(63, 'Det kostar sextiotre kronor.'), clock], idx:0, ok:0, bad:0, res:[], secs:0, combo:0, best:0 };
  return db;
};
const voice = () => {
  window.__log = [];
  const fake = { speak:u => window.__log.push('speak:' + u.text), cancel:() => window.__log.push('cancel'), getVoices:() => [{ lang:'sv-SE', name:'sv' }, { lang:'es-ES', name:'es' }], onvoiceschanged:null, addEventListener(){} };
  Object.defineProperty(window, 'speechSynthesis', { value:fake, configurable:true });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
};
const said = page => page.evaluate(() => window.__log.filter(x => x.startsWith('speak:')).map(x => x.slice(6)));

test('Hören mit „Lösung vorlesen“: spielt von selbst, „Weiter“ beendet die alte Lösung sofort, „Ohne Ton“ gilt für den Rest der Runde', async ({ page }) => {
  await page.addInitScript(voice);
  await seed(page, withRun(true));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await expect.poll(() => said(page)).toEqual(['Det kostar fyrtiosju kronor.']);
  await page.fill('#answer', '47');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await expect.poll(async () => (await said(page)).length).toBe(2);
  await page.evaluate(() => { window.__log = []; });
  await page.click('[data-a=next]');
  // Sofort Stille, der neue Ton kommt nach einer Pause
  expect(await page.evaluate(() => window.__log.slice())).toEqual(['cancel']);
  await expect.poll(() => said(page)).toEqual(['Det kostar sextiotre kronor.']);
  await page.click('[data-a=tquiet]');
  await expect(page.locator('[data-a=tplay]')).toHaveCount(0);
  await expect(page.locator('p.de').first()).toHaveText('Det kostar sextiotre kronor.');
  await expect(page.locator('#answer')).toBeFocused();
  await page.fill('#answer', '63');
  await page.click('[data-a=check]');
  await expect(page.locator('#fb .verdict')).toHaveText('Richtig');
  await page.click('[data-a=next]');
  // Die nächste Hörvariante kommt gleich als Lesevariante, ohne Ton
  await expect(page.locator('p.de').first()).toHaveText('Klockan är kvart över sju.');
  await expect(page.locator('[data-a=tplay]')).toHaveCount(0);
  await page.waitForTimeout(700);
  expect(await said(page)).toEqual(['Det kostar sextiotre kronor.']);
});
test('Hören ohne „Lösung vorlesen“: bleibt still bis zum Antippen', async ({ page }) => {
  await page.addInitScript(voice);
  await seed(page, withRun(false));
  await page.goto(APP);
  await page.click('.today [data-a=daily]');
  await expect(page.locator('[data-a=tquiet]')).toBeVisible();
  await page.waitForTimeout(700);
  expect(await said(page)).toEqual([]);
  await page.click('[data-a=tplay] >> nth=0');
  expect(await said(page)).toEqual(['Det kostar fyrtiosju kronor.']);
});
