// Behalten im Sprach-Tab (24.141.0): Urteil als Zeile, Wochen antippen, über acht Wochen zum Wischen mit der jüngsten Woche im Bild,
// Tabelle nach Übungsform und Stand, „erwartet“ erklärt sich auf Tipp.
const { test, expect, APP, seed, behaltenDB } = require('./helpers');

async function open(page){
  await seed(page, behaltenDB('sv'));
  await page.goto(APP);
  await page.click('[data-a=tab][data-v=progress]');
  await page.click('[data-a=ptab][data-t=sv]');
  const card = page.locator('.rtcard');
  await card.scrollIntoViewIfNeeded();
  return card;
}

test('Behalten: Zeile statt Absatz, Wochen zum Wischen ab der jüngsten, Woche antippen und zurück', async ({ page }) => {
  const card = await open(page);
  await expect(card.locator('.pcstat')).toContainText(/^\d+\s% (deutlich )?(unter|über) dem Ziel von 90\s%$/);
  await expect(card.locator('.rtsub')).toHaveText(/^\d+ von \d+ fälligen Sätzen beim ersten Versuch gewusst\.$/);
  await expect(card).not.toContainText('Meine ist auch richtig');
  const strip = card.locator('#rtscroll');
  await expect.poll(() => strip.evaluate(e => e.scrollWidth - e.clientWidth - e.scrollLeft)).toBeLessThan(2);
  expect(await strip.evaluate(e => e.scrollWidth > e.clientWidth)).toBe(true);
  const head = card.locator('.rtdet .dc-h');
  await expect(head).toHaveText(/^Seit \d+\. \S+( \d{4})?$/);
  await expect(card.locator('.rtdet tbody th')).toContainText(['Frei übersetzt', 'Lücke, Wortkästchen']);
  const week = card.locator('[data-a=rtpick]').nth(-2);
  await week.click();
  await expect(head).toHaveText('Letzte Woche');
  await expect(week).toHaveAttribute('aria-pressed', 'true');
  await card.locator('[data-a=rtpick]').nth(-2).click();
  await expect(head).toHaveText(/^Seit /);
  await expect(card.locator('[data-a=rtpick][aria-pressed=true]')).toHaveCount(0);
  // Ganz nach links gewischt: Antippen lässt die Stelle stehen (seit 24.143.0 vom rechten Rand aus gemerkt)
  await strip.evaluate(e => { e.scrollLeft = 0; e.dispatchEvent(new Event('scroll')); });
  await card.locator('[data-a=rtpick]').first().click();
  await expect(head).not.toHaveText(/^Seit /);
  expect(await page.locator('#rtscroll').evaluate(e => e.scrollLeft)).toBeLessThan(2);
});

test('Behalten: „erwartet“ erklärt sich auf Tipp', async ({ page }) => {
  const card = await open(page);
  await card.locator('.rtdet [data-a=term][data-k=erwartet]').click();
  await expect(page.locator('.pop .pop-h')).toHaveText('Behalten: erwartet');
  await expect(page.locator('.pop .pop-t').first()).toContainText(/Kommt ein Satz pünktlich, sind es 90\s%\./);
});
