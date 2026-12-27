// Nacherzählen (seit 26.12.45): hören, aus dem Kopf schreiben, vergleichen. Die Stimme ist eine Attrappe, die sofort fertig ist.
const { test, expect, APP, seed, richDB } = require('./helpers');
const voice = () => {
  window.__log = [];
  const fake = { speak:u => { window.__log.push(u.text); setTimeout(() => u.onend && u.onend(), 30); }, cancel:() => {}, getVoices:() => [{ lang:'sv-SE', name:'sv' }, { lang:'es-ES', name:'es' }], addEventListener:() => {}, onvoiceschanged:null };
  Object.defineProperty(window, 'speechSynthesis', { value:fake, configurable:true });
  window.SpeechSynthesisUtterance = function(t){ this.text = t; };
};
// Nur diese Geschichte ist noch nicht erzählt, sonst entscheidet die Hörstufe
const { loadApp } = require('../helpers/load.js'), TELL = loadApp().get('TELL');
const only = (lang, id) => { const db = richDB(lang); db.tell = { [lang]:{ at:Object.fromEntries(TELL[lang].filter(x => x.id !== id).map(x => [x.id, '2026-01-01'])) } }; return db; };
const open = async page => { await page.click('[data-a=tab][data-v=extra]'); await page.click('[data-a=tell]'); };
test('Nacherzählen: Text verborgen, ganz vorgelesen, Entwurf übersteht Verlassen und Neuladen, danach Satz für Satz nebeneinander', async ({ page }) => {
  await page.addInitScript(voice);
  await seed(page, only('sv', 'gruva'));
  await page.goto(APP);
  await open(page);
  await expect(page.locator('.nz-t')).toHaveText('Mannen i gruvan');
  await expect(page.locator('#app')).not.toContainText('gruvarbetare');
  await page.click('[data-a=tellplay]');
  await expect(page.locator('.dsub')).toContainText('Einmal gehört', { timeout:10000 });
  expect((await page.evaluate(() => window.__log)).length).toBe(6);
  await page.click('[data-a=tellwrite]');
  await page.fill('#ttext', 'År 1719 hittade några gruvarbetare en död man nere i Falu gruva. Han såg ut som om han hade dött dagen innan.');
  await page.click('.backbar .x');
  await open(page);
  await expect(page.locator('#ttext')).toHaveValue(/dött dagen innan/);
  await page.reload();
  await open(page);
  await expect(page.locator('.kicker')).toHaveText('Dein Entwurf von vorhin');
  await page.click('[data-a=tellcmp]');
  await expect(page.locator('.nz-sum')).toContainText('2 von 6 Sätzen erzählt');
  await expect(page.locator('.nz > li')).toHaveCount(6);
  await expect(page.locator('.nz > li').first().locator('.nz-u b')).toHaveCount(0);
  await expect(page.locator('.nz > li').first().locator('.nz-o b')).toHaveText(['djupt']);
  await expect(page.locator('.nz-u.none')).toHaveCount(4);
  await expect(page.locator('.nz-h')).toContainText('Fet-Mats');
  await page.route('https://api.languagetool.org/**', r => r.fulfill({ headers:{ 'Access-Control-Allow-Origin':'*' }, json:{ matches:[] } }));
  await page.click('[data-a=telllt]');
  await expect(page.locator('.lt-ok')).toHaveText('Keine Fehler gefunden.');
  await page.click('[data-a=tellnext]');
  await expect(page.locator('.nz-t')).not.toHaveText('Mannen i gruvan');
});
test('Nacherzählen: „Lieber lesen“ zeigt den Text, beim Schreiben ist er weg', async ({ page }) => {
  await seed(page, only('es', 'sodeto'));
  await page.goto(APP);
  await open(page);
  const link = page.locator('[data-a=tellread]');
  if (await page.locator('[data-a=tellplay]').count()) await link.click();
  await expect(page.locator('.nz-read')).toContainText('amas de casa');
  await page.click('[data-a=tellwrite]');
  await expect(page.locator('#app')).not.toContainText('amas de casa');
  await page.click('[data-a=tellkey]');
  await expect(page.locator('.nz-key')).toContainText('el gordo');
});
