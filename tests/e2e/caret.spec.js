// Umbauen: Die Schreibmarke steht hinter dem vorgegebenen Satzanfang, nicht davor.
const { test, expect, APP, seed, freshDB } = require('./helpers');
const caret = page => page.$eval('#answer', el => ({ pos:el.selectionStart, len:el.value.length, val:el.value, focused:document.activeElement === el }));
for (const lang of ['sv', 'es']) {
  test(`Umbauen (${lang}): Marke am Ende, auch nach erneutem Antippen; Sonderzeichen hinten`, async ({ page }) => {
    await seed(page, freshDB(lang));
    await page.goto(APP);
    await page.click('[data-a=tab][data-v=extra]');
    await page.click(`[data-a=form][data-g=trans_${lang}]`);
    await expect(page.locator('textarea#answer')).toBeVisible();
    // Nomen tauschen (seit 24.154.0 auch im Umbauen) hat keinen Satzanfang: weiter bis zu einer Aufgabe mit Satzanfang
    for (let k = 0; k < 12 && !(await caret(page)).len; k++) {
      await page.click('[data-a=giveup]'); await page.click('[data-a=next]');
      await expect(page.locator('textarea#answer')).toBeVisible();
    }
    let c = await caret(page);
    const start = c.val;
    expect(c.len).toBeGreaterThan(0);
    expect(c.focused).toBe(true);
    expect(c.pos).toBe(c.len);
    // Feld verlassen und ganz links wieder antippen: Android würde die Marke dorthin setzen
    await page.evaluate(() => document.activeElement.blur());
    await page.click('#answer', { position:{ x:6, y:14 } });
    await page.waitForTimeout(250);
    c = await caret(page);
    expect(c.pos).toBe(c.len);
    const ch = await page.getAttribute('[data-a=char] >> nth=0', 'data-c');
    const before = c.val;
    await page.click('[data-a=char] >> nth=0');
    c = await caret(page);
    expect(c.val).toBe(before + ch);
    // Alles markiert, dann fokussiert (so füllt Playwright ein Feld ohne Fokus): Die Auswahl bleibt, das Getippte ersetzt den
    // Satzanfang. Vorher fiel sie zusammen, und es hieß „Jag tror att zzz qqq“ (CI zu 24.128.0, im Zufallstagwerk)
    await page.fill('#answer', start);
    await page.evaluate(() => document.activeElement.blur());
    await page.fill('#answer', 'zzz qqq');
    expect((await caret(page)).val).toBe('zzz qqq');
  });
}
